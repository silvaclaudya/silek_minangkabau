#!/usr/bin/env python3
"""
Server website Silek Minangkabau + backend "Saran & Masukan".

Hanya memakai pustaka bawaan Python 3.8+ (tidak perlu pip install).

  python server.py                 # http://localhost:8000
  python server.py --port 9000
  python server.py --host 0.0.0.0  # agar bisa dibuka dari HP di jaringan Wi-Fi yang sama
  python server.py --open          # sekaligus membuka browser

Data masukan disimpan di data/feedback.db (SQLite).
Kata sandi admin dibaca dari variabel lingkungan SILEK_ADMIN_PASSWORD atau
dari berkas data/admin_password.txt (dibuat otomatis saat pertama dijalankan).
"""

import argparse
import hmac
import json
import mimetypes
import os
import re
import secrets
import sqlite3
import sys
import threading
import time
import webbrowser
from contextlib import closing
from datetime import datetime, timezone
from http import HTTPStatus
from http.cookies import CookieError, SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parent
DATA_DIR = Path(os.environ.get("SILEK_DATA_DIR") or ROOT / "data")
DB_PATH = DATA_DIR / "feedback.db"
PASSWORD_FILE = DATA_DIR / "admin_password.txt"

CATEGORIES = ("Saran", "Kritik", "Laporan Masalah")
MAX_BODY = 16 * 1024
MAX_NAME = 80
MIN_MESSAGE = 3
MAX_MESSAGE = 2000
SESSION_TTL = 8 * 60 * 60
COOKIE = "silek_admin"

# Hanya berkas website yang boleh diunduh. data/, server.py, dan lainnya tidak pernah disajikan.
PUBLIC_DIRS = ("css", "js", "assets")
PUBLIC_EXT = {".html", ".css", ".js", ".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".ico", ".woff", ".woff2"}

SESSIONS = {}          # token -> waktu kedaluwarsa
HITS = {}              # (jenis, ip) -> daftar waktu
LOCK = threading.Lock()
ADMIN_PASSWORD = ""


# --------------------------------------------------------------------------- database
def connect():
    con = sqlite3.connect(DB_PATH, timeout=10)
    con.row_factory = sqlite3.Row
    return con


def init_db():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with closing(connect()) as con, con:
        con.execute(
            """CREATE TABLE IF NOT EXISTS feedback (
                   id         INTEGER PRIMARY KEY AUTOINCREMENT,
                   name       TEXT NOT NULL DEFAULT '',
                   category   TEXT NOT NULL,
                   message    TEXT NOT NULL,
                   page       TEXT NOT NULL DEFAULT '',
                   created_at TEXT NOT NULL,
                   is_read    INTEGER NOT NULL DEFAULT 0
               )"""
        )


def load_password():
    env = os.environ.get("SILEK_ADMIN_PASSWORD", "").strip()
    if env:
        return env, "variabel lingkungan SILEK_ADMIN_PASSWORD"
    if PASSWORD_FILE.exists():
        saved = PASSWORD_FILE.read_text(encoding="utf-8-sig").strip()
        if saved:
            return saved, str(PASSWORD_FILE)
    generated = secrets.token_urlsafe(9)
    PASSWORD_FILE.write_text(generated + "\n", encoding="utf-8")
    return generated, str(PASSWORD_FILE) + " (baru dibuat)"


# --------------------------------------------------------------------------- bantuan
def allow(kind, ip, limit, window):
    """Pembatas laju sederhana: maksimal `limit` permintaan per `window` detik per IP."""
    now = time.time()
    with LOCK:
        recent = [t for t in HITS.get((kind, ip), []) if now - t < window]
        if len(recent) >= limit:
            HITS[(kind, ip)] = recent
            return False
        recent.append(now)
        HITS[(kind, ip)] = recent
        return True


def clean(value, limit):
    if not isinstance(value, str):
        return ""
    value = value.replace("\r\n", "\n").replace("\r", "\n")
    value = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f\ud800-\udfff]", "", value)
    return value.strip()[:limit]


class Handler(BaseHTTPRequestHandler):
    server_version = "SilekServer"
    sys_version = ""

    def log_request(self, code="-", size="-"):
        if self.path.startswith("/api/"):  # permintaan berkas biasa tidak perlu memenuhi layar
            super().log_request(code, size)

    # ---------------------------------------------------------------- respons
    def common_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")

    def send_json(self, status, payload, cookie=None):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        if cookie:
            self.send_header("Set-Cookie", cookie)
        self.common_headers()
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def fail(self, status, message):
        self.send_json(status, {"ok": False, "error": message})

    def read_json(self):
        """Wajib application/json: formulir lintas-situs biasa tidak bisa mengirim tipe ini."""
        ctype = (self.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        if ctype != "application/json":
            self.fail(HTTPStatus.UNSUPPORTED_MEDIA_TYPE, "Format kiriman tidak dikenali (harus JSON).")
            return None
        try:
            length = int(self.headers.get("Content-Length") or 0)
        except ValueError:
            length = -1
        if length <= 0 or length > MAX_BODY:
            self.fail(HTTPStatus.REQUEST_ENTITY_TOO_LARGE if length > MAX_BODY else HTTPStatus.BAD_REQUEST,
                      "Ukuran kiriman tidak sesuai.")
            return None
        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except (UnicodeDecodeError, ValueError):
            self.fail(HTTPStatus.BAD_REQUEST, "Kiriman tidak bisa dibaca.")
            return None
        if not isinstance(data, dict):
            self.fail(HTTPStatus.BAD_REQUEST, "Isi kiriman tidak sesuai.")
            return None
        return data

    # ---------------------------------------------------------------- sesi admin
    def token(self):
        try:
            jar = SimpleCookie(self.headers.get("Cookie") or "")
        except CookieError:
            return ""
        return jar[COOKIE].value if COOKIE in jar else ""

    def is_admin(self):
        token = self.token()
        with LOCK:
            expires = SESSIONS.get(token, 0)
            if expires and expires < time.time():
                SESSIONS.pop(token, None)
                return False
            return bool(expires)

    def cookie_header(self, value, max_age):
        secure = "; Secure" if self.headers.get("X-Forwarded-Proto") == "https" else ""
        return f"{COOKIE}={value}; Path=/; HttpOnly; SameSite=Strict; Max-Age={max_age}{secure}"

    # ---------------------------------------------------------------- GET
    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/health":
            return self.send_json(200, {"ok": True})
        if path == "/api/admin/session":
            admin = self.is_admin()
            unread = 0
            if admin:
                with closing(connect()) as con:
                    unread = con.execute("SELECT COUNT(*) FROM feedback WHERE is_read = 0").fetchone()[0]
            return self.send_json(200, {"ok": True, "admin": admin, "unread": unread})
        if path == "/api/admin/feedback":
            if not self.is_admin():
                return self.fail(HTTPStatus.UNAUTHORIZED, "Silakan masuk dulu sebagai admin.")
            with closing(connect()) as con:
                rows = con.execute(
                    "SELECT id, name, category, message, page, created_at, is_read FROM feedback ORDER BY id DESC"
                ).fetchall()
            return self.send_json(200, {"ok": True, "items": [dict(r) for r in rows]})
        if path.startswith("/api/"):
            return self.fail(HTTPStatus.NOT_FOUND, "Alamat API tidak ditemukan.")
        return self.serve_static(path)

    do_HEAD = do_GET

    def serve_static(self, path):
        parts = [p for p in unquote(path).split("/") if p]
        if not parts:
            parts = ["index.html"]
        bad = any(p.startswith(".") or "\\" in p or ":" in p or "\x00" in p for p in parts)
        allowed = (len(parts) == 1 and parts[0].lower().endswith(".html")) or (len(parts) > 1 and parts[0] in PUBLIC_DIRS)
        if bad or not allowed:
            return self.not_found()
        target = ROOT.joinpath(*parts).resolve()
        if ROOT not in target.parents or target.suffix.lower() not in PUBLIC_EXT or not target.is_file():
            return self.not_found()
        ctype = {".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml"}.get(
            target.suffix.lower()) or mimetypes.guess_type(target.name)[0] or "application/octet-stream"
        if ctype.startswith("text/"):
            ctype += "; charset=utf-8"
        body = target.read_bytes()
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-cache")
        self.common_headers()
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def not_found(self):
        body = b"<!doctype html><meta charset=utf-8><title>404</title><p>Halaman yang Anda cari tidak ada. <a href='/'>Kembali ke Beranda</a></p>"
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.common_headers()
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    # ---------------------------------------------------------------- POST
    def do_POST(self):
        path = urlsplit(self.path).path
        ip = self.client_address[0]
        read_match = re.fullmatch(r"/api/admin/feedback/(\d{1,12})/read", path)

        if path == "/api/feedback":
            data = self.read_json()
            if data is None:
                return None
            if data.get("website"):  # kolom jebakan untuk bot; manusia tidak melihatnya
                return self.fail(HTTPStatus.BAD_REQUEST, "Masukan ditolak.")
            name = clean(data.get("name"), MAX_NAME).replace("\n", " ")
            category = data.get("category")
            raw = data.get("message")
            message = clean(raw, MAX_MESSAGE + 1)
            page = clean(data.get("page"), 200)
            if category not in CATEGORIES:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pilih dulu kategori masukannya.")
            if len(message) < MIN_MESSAGE:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pesan wajib diisi (minimal 3 karakter).")
            if len(message) > MAX_MESSAGE:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pesan terlalu panjang (maksimal 2000 karakter).")
            if not allow("feedback", ip, 5, 60):
                return self.fail(HTTPStatus.TOO_MANY_REQUESTS, "Kiriman Anda terlalu beruntun. Tunggu sebentar, lalu coba lagi.")
            created = datetime.now(timezone.utc).isoformat(timespec="seconds")
            with closing(connect()) as con, con:
                cur = con.execute(
                    "INSERT INTO feedback (name, category, message, page, created_at) VALUES (?, ?, ?, ?, ?)",
                    (name, category, message, page, created),
                )
                new_id = cur.lastrowid
            return self.send_json(201, {"ok": True, "id": new_id, "created_at": created})

        if path == "/api/admin/login":
            data = self.read_json()
            if data is None:
                return None
            if not allow("login", ip, 8, 300):
                return self.fail(HTTPStatus.TOO_MANY_REQUESTS, "Sudah terlalu sering mencoba. Tunggu sekitar 5 menit.")
            given = data.get("password") if isinstance(data.get("password"), str) else ""
            if not hmac.compare_digest(given.encode("utf-8", "replace"), ADMIN_PASSWORD.encode("utf-8")):
                return self.fail(HTTPStatus.UNAUTHORIZED, "Kata sandi salah.")
            token = secrets.token_urlsafe(32)
            with LOCK:
                SESSIONS[token] = time.time() + SESSION_TTL
            return self.send_json(200, {"ok": True}, cookie=self.cookie_header(token, SESSION_TTL))

        if path == "/api/admin/logout":
            if self.read_json() is None:
                return None
            with LOCK:
                SESSIONS.pop(self.token(), None)
            return self.send_json(200, {"ok": True}, cookie=self.cookie_header("", 0))

        if read_match:
            if self.read_json() is None:
                return None
            if not self.is_admin():
                return self.fail(HTTPStatus.UNAUTHORIZED, "Silakan masuk dulu sebagai admin.")
            with closing(connect()) as con, con:
                cur = con.execute("UPDATE feedback SET is_read = 1 WHERE id = ?", (int(read_match.group(1)),))
            if not cur.rowcount:
                return self.fail(HTTPStatus.NOT_FOUND, "Masukan tidak ditemukan.")
            return self.send_json(200, {"ok": True})

        return self.fail(HTTPStatus.NOT_FOUND, "Alamat API tidak ditemukan.")


class Server(ThreadingHTTPServer):
    # Di Windows, "reuse address" membuat dua server bisa memakai port yang sama diam-diam.
    allow_reuse_address = os.name != "nt"


def main():
    global ADMIN_PASSWORD
    parser = argparse.ArgumentParser(description="Server website Silek Minangkabau")
    parser.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    parser.add_argument("--open", action="store_true", help="buka browser otomatis")
    args = parser.parse_args()

    init_db()
    ADMIN_PASSWORD, source = load_password()
    try:
        httpd = Server((args.host, args.port), Handler)
    except OSError as err:
        sys.exit(f"Gagal memakai port {args.port}: {err}\nCoba: python server.py --port 8080")

    url = f"http://localhost:{args.port}/"
    print("=" * 62)
    print(" Website Silek Minangkabau berjalan di:", url)
    print(" Database masukan :", DB_PATH)
    print(" Kata sandi admin : lihat", source)
    print(" Hentikan server  : tekan Ctrl+C")
    print("=" * 62, flush=True)
    if args.open:
        threading.Timer(0.8, webbrowser.open, [url]).start()
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer dihentikan.")
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
