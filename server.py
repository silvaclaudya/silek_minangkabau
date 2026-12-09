#!/usr/bin/env python3
"""
Server website Silek Minangkabau + backend "Saran & Masukan" (waktu nyata).

Hanya memakai pustaka bawaan Python 3.8+ (tidak perlu pip install).

  python server.py                 # http://localhost:8000
  python server.py --port 9000
  python server.py --host 0.0.0.0  # agar bisa dibuka dari HP di jaringan Wi-Fi yang sama
  python server.py --open          # sekaligus membuka browser

Cara kerja:
  * POST /api/feedback        menyimpan masukan ke data/feedback.db (SQLite), lalu menyiarkannya.
  * GET  /api/feedback/stream Server-Sent Events: setiap pengunjung yang membukanya menerima masukan baru
                              seketika, tanpa memuat ulang halaman. Tidak ada login admin.
  * GET  /api/health          pemeriksaan sederhana bahwa server hidup.

Variabel lingkungan (semuanya opsional):
  PORT, HOST                  alamat dan port server
  SILEK_DATA_DIR              folder penyimpanan database
  SILEK_ALLOWED_ORIGINS       daftar asal yang boleh memakai API dari situs lain, dipisah koma
                              (mis. https://nama.github.io). Bawaan: semua asal ("*").
  SILEK_TRUST_PROXY=1         percayai header X-Forwarded-For (pakai bila di belakang proxy hosting)
"""

import argparse
import json
import mimetypes
import os
import queue
import re
import sqlite3
import sys
import threading
import time
import webbrowser
from contextlib import closing
from datetime import datetime, timedelta, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

ROOT = Path(__file__).resolve().parent
DATA_DIR = Path(os.environ.get("SILEK_DATA_DIR") or ROOT / "data")
DB_PATH = DATA_DIR / "feedback.db"

CATEGORIES = ("Saran", "Kritik", "Laporan Masalah")
MAX_BODY = 16 * 1024
MAX_NAME = 80
MIN_MESSAGE = 3
MAX_MESSAGE = 2000

ALLOWED_ORIGINS = [o.strip().rstrip("/") for o in os.environ.get("SILEK_ALLOWED_ORIGINS", "*").split(",") if o.strip()] or ["*"]
TRUST_PROXY = os.environ.get("SILEK_TRUST_PROXY", "").strip() in ("1", "true", "yes")

HEARTBEAT = 15            # detik; menjaga sambungan tetap hidup di balik proxy
REPLAY_WINDOW = 5 * 60    # detik; pesan yang terlewat saat sambungan putus dikirim ulang selama ini
REPLAY_MAX = 20
MAX_STREAMS = 300         # jumlah sambungan waktu nyata sekaligus
MAX_STREAMS_PER_IP = 6

# Hanya berkas website yang boleh diunduh. data/, server.py, dan lainnya tidak pernah disajikan.
PUBLIC_DIRS = ("css", "js", "assets")
PUBLIC_EXT = {".html", ".css", ".js", ".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".ico", ".woff", ".woff2"}

HITS = {}              # (jenis, ip) -> daftar waktu
LOCK = threading.Lock()
SUBSCRIBERS = {}       # queue.Queue -> alamat IP
URL_RE = re.compile(r"(https?://|www\.|[a-z0-9-]+\.(com|net|org|id|co|io|xyz|info|me)/)", re.I)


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
        cols = {r["name"] for r in con.execute("PRAGMA table_info(feedback)")}
        if "visible" not in cols:   # pesan lama tetap aman; kolom baru menandai yang boleh disiarkan
            con.execute("ALTER TABLE feedback ADD COLUMN visible INTEGER NOT NULL DEFAULT 1")


# --------------------------------------------------------------------------- siaran waktu nyata
def public_item(row):
    return {"id": row["id"], "name": row["name"], "category": row["category"],
            "message": row["message"], "created_at": row["created_at"]}


def broadcast(item):
    with LOCK:
        targets = list(SUBSCRIBERS)
    for q in targets:
        try:
            q.put_nowait(item)
        except queue.Full:      # pelanggan yang macet dilewati; ia akan menyusul lewat pemutaran ulang
            pass


def sse(event_id, payload):
    return f"id: {event_id}\nevent: feedback\ndata: {json.dumps(payload, ensure_ascii=False)}\n\n".encode("utf-8")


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
        if len(HITS) > 5000:   # bersihkan catatan lama agar memori tidak membengkak
            for key in [k for k, v in HITS.items() if not v or now - v[-1] > 600]:
                HITS.pop(key, None)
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
        if self.path.startswith("/api/") and "/stream" not in self.path:
            super().log_request(code, size)

    # ---------------------------------------------------------------- bantuan respons
    def client_ip(self):
        if TRUST_PROXY:
            forwarded = (self.headers.get("X-Forwarded-For") or "").split(",")[0].strip()
            if forwarded:
                return forwarded
        return self.client_address[0]

    def cors_origin(self):
        origin = (self.headers.get("Origin") or "").rstrip("/")
        if not origin:
            return None
        if "*" in ALLOWED_ORIGINS:
            return "*"
        return origin if origin in ALLOWED_ORIGINS else None

    def common_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "SAMEORIGIN")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        if self.path.startswith("/api/"):
            allowed = self.cors_origin()
            if allowed:
                self.send_header("Access-Control-Allow-Origin", allowed)
                self.send_header("Vary", "Origin")

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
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

    # ---------------------------------------------------------------- OPTIONS (pra-pemeriksaan CORS)
    def do_OPTIONS(self):
        self.send_response(204)
        allowed = self.cors_origin()
        if allowed:
            self.send_header("Access-Control-Allow-Origin", allowed)
            self.send_header("Vary", "Origin")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Last-Event-ID")
            self.send_header("Access-Control-Max-Age", "86400")
        self.send_header("Content-Length", "0")
        self.end_headers()

    # ---------------------------------------------------------------- GET
    def do_GET(self):
        parts = urlsplit(self.path)
        path = parts.path
        if path == "/api/health":
            return self.send_json(200, {"ok": True, "realtime": True})
        if path == "/api/feedback/stream":
            return self.stream(parse_qs(parts.query))
        if path.startswith("/api/"):
            return self.fail(HTTPStatus.NOT_FOUND, "Alamat API tidak ditemukan.")
        return self.serve_static(path)

    do_HEAD = do_GET

    def stream(self, query):
        """Server-Sent Events. Setiap masukan baru langsung dikirim ke semua pengunjung yang terhubung."""
        ip = self.client_ip()
        q = queue.Queue(maxsize=50)
        with LOCK:
            total = len(SUBSCRIBERS)
            mine = sum(1 for v in SUBSCRIBERS.values() if v == ip)
            if total >= MAX_STREAMS or mine >= MAX_STREAMS_PER_IP:
                busy = True
            else:
                busy = False
                SUBSCRIBERS[q] = ip
        if busy:
            return self.fail(HTTPStatus.SERVICE_UNAVAILABLE, "Sambungan langsung sedang penuh. Coba lagi sebentar lagi.")

        try:
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Cache-Control", "no-cache, no-transform")
            self.send_header("X-Accel-Buffering", "no")
            self.send_header("Connection", "keep-alive")
            self.common_headers()
            self.end_headers()
            self.wfile.write(b"retry: 3000\n\n")
            self.wfile.flush()

            # pesan yang terlewat selama sambungan terputus (hanya yang masih baru dan boleh disiarkan)
            last = self.headers.get("Last-Event-ID") or (query.get("last") or [""])[0]
            if last.isdigit():
                since = (datetime.now(timezone.utc) - timedelta(seconds=REPLAY_WINDOW)).isoformat(timespec="seconds")
                with closing(connect()) as con:
                    rows = con.execute(
                        "SELECT id, name, category, message, created_at FROM feedback "
                        "WHERE id > ? AND visible = 1 AND created_at >= ? ORDER BY id LIMIT ?",
                        (int(last), since, REPLAY_MAX)).fetchall()
                for row in rows:
                    self.wfile.write(sse(row["id"], public_item(row)))
                self.wfile.flush()

            while True:
                try:
                    item = q.get(timeout=HEARTBEAT)
                    self.wfile.write(sse(item["id"], item))
                except queue.Empty:
                    self.wfile.write(b": ping\n\n")
                self.wfile.flush()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError, OSError):
            pass
        finally:
            with LOCK:
                SUBSCRIBERS.pop(q, None)
            self.close_connection = True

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
        ip = self.client_ip()

        if path == "/api/feedback":
            data = self.read_json()
            if data is None:
                return None
            if data.get("website"):  # kolom jebakan untuk bot; manusia tidak melihatnya
                return self.fail(HTTPStatus.BAD_REQUEST, "Masukan ditolak.")
            name = clean(data.get("name"), MAX_NAME).replace("\n", " ")
            category = data.get("category")
            message = clean(data.get("message"), MAX_MESSAGE + 1)
            page = clean(data.get("page"), 200)
            if category not in CATEGORIES:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pilih dulu kategori masukannya.")
            if len(message) < MIN_MESSAGE:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pesan wajib diisi (minimal 3 karakter).")
            if len(message) > MAX_MESSAGE:
                return self.fail(HTTPStatus.BAD_REQUEST, "Pesan terlalu panjang (maksimal 2000 karakter).")
            if not allow("feedback", ip, 5, 60):
                return self.fail(HTTPStatus.TOO_MANY_REQUESTS, "Kiriman Anda terlalu beruntun. Tunggu sebentar, lalu coba lagi.")
            # Pesan berisi tautan tetap disimpan, tetapi tidak disiarkan ke layar pengunjung lain (cegah iklan/spam).
            visible = 0 if URL_RE.search(name + " " + message) else 1
            created = datetime.now(timezone.utc).isoformat(timespec="seconds")
            try:
                with closing(connect()) as con, con:
                    cur = con.execute(
                        "INSERT INTO feedback (name, category, message, page, created_at, visible) VALUES (?, ?, ?, ?, ?, ?)",
                        (name, category, message, page, created, visible),
                    )
                    new_id = cur.lastrowid
            except sqlite3.Error:
                return self.fail(HTTPStatus.INTERNAL_SERVER_ERROR, "Pesan belum bisa disimpan di server. Coba lagi sebentar lagi.")
            item = {"id": new_id, "name": name, "category": category, "message": message, "created_at": created}
            if visible:
                broadcast(item)    # hanya setelah benar-benar tersimpan
            return self.send_json(201, {"ok": True, "id": new_id, "created_at": created, "shown": bool(visible), "item": item if visible else None})

        return self.fail(HTTPStatus.NOT_FOUND, "Alamat API tidak ditemukan.")


class Server(ThreadingHTTPServer):
    # Di Windows, "reuse address" membuat dua server bisa memakai port yang sama diam-diam.
    allow_reuse_address = os.name != "nt"
    daemon_threads = True


def main():
    parser = argparse.ArgumentParser(description="Server website Silek Minangkabau")
    parser.add_argument("--host", default=os.environ.get("HOST", "127.0.0.1"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("PORT", "8000")))
    parser.add_argument("--open", action="store_true", help="buka browser otomatis")
    args = parser.parse_args()

    init_db()
    try:
        httpd = Server((args.host, args.port), Handler)
    except OSError as err:
        sys.exit(f"Gagal memakai port {args.port}: {err}\nCoba: python server.py --port 8080")

    url = f"http://localhost:{args.port}/"
    print("=" * 62)
    print(" Website Silek Minangkabau berjalan di:", url)
    print(" Database masukan :", DB_PATH)
    print(" Masukan baru     : disiarkan langsung ke semua pengunjung (tanpa login)")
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
