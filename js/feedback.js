/**
 * Saran & Masukan: tombol melayang, formulir pengunjung, dan kotak masuk admin.
 * Data disimpan oleh server.py (SQLite). Tidak ada penyimpanan tiruan di browser.
 */
(function () {
  "use strict";
  const BASE = ((window.SILEK_CONFIG && window.SILEK_CONFIG.apiBase) || "").replace(/\/+$/, "");
  const OFFLINE = location.protocol === "file:" && !BASE;
  const MAX = 2000;

  const ICON = {
    chat: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/><path d="M8.5 10h8M8.5 13.5h5"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    back: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
    empty: '<svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.1z"/></svg>'
  };

  let isAdmin = false, unread = 0, items = [], root, fab, panel, body, title, backBtn;

  /* Elemen dibuat dengan textContent agar isi pesan pengunjung tidak pernah dijalankan sebagai HTML. */
  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;            // hanya untuk markup statis milik situs
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
    });
    (children || []).forEach((c) => c && n.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
    return n;
  }

  async function api(path, payload) {
    const opts = { credentials: "same-origin", headers: { Accept: "application/json" } };
    if (payload !== undefined) {
      opts.method = "POST";
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(payload);
    }
    let res, data = null;
    try {
      res = await fetch(BASE + path, opts);
      data = await res.json();
    } catch (_) { /* server mati atau bukan server.py */ }
    if (!res || !data) {
      const e = new Error("Kami tidak bisa menghubungi server, jadi pesan Anda belum tersimpan. Coba lagi sebentar lagi.");
      e.status = res ? res.status : 0;
      throw e;
    }
    if (!res.ok || data.ok !== true) {
      const e = new Error(data.error || "Maaf, permintaan tidak berhasil.");
      e.status = res.status;
      throw e;
    }
    return data;
  }

  const fmtDate = (iso) => {
    const d = new Date(iso);
    if (isNaN(d)) return iso;
    return new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" }).format(d);
  };

  function setBadge() {
    const b = fab.querySelector(".fb-fab__badge");
    b.hidden = !(isAdmin && unread > 0);
    b.textContent = unread > 99 ? "99+" : String(unread);
    fab.setAttribute("aria-label", isAdmin ? "Saran & Masukan, buka daftar masukan (admin)" : "Saran & Masukan");
  }

  function show(view, heading, back) {
    title.textContent = heading;
    backBtn.hidden = !back;
    backBtn.onclick = back || null;
    body.replaceChildren(view);
    body.scrollTop = 0;
  }

  /* ------------------------------------------------------------ formulir pengunjung */
  function formView() {
    const name = el("input", { type: "text", id: "fb-name", maxlength: "80", autocomplete: "name", placeholder: "Boleh tidak diisi" });
    const cat = el("select", { id: "fb-cat", required: true },
      ["Saran", "Kritik", "Laporan Masalah"].map((c) => el("option", { value: c, text: c })));
    const msg = el("textarea", { id: "fb-msg", rows: "3", maxlength: String(MAX), required: true, placeholder: "Apa yang bisa kami perbaiki?" });
    const count = el("span", { class: "fb-count", text: "0 / " + MAX });
    const trap = el("input", { type: "text", name: "website", class: "fb-trap", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" });
    const status = el("p", { class: "fb-status", role: "alert" });
    const send = el("button", { type: "submit", class: "btn btn--primary fb-submit", text: "Kirim", disabled: OFFLINE });
    status.hidden = true;
    msg.addEventListener("input", () => { count.textContent = msg.value.length + " / " + MAX; });

    const say = (text) => { status.textContent = text; status.hidden = !text; };
    const form = el("form", { class: "fb-form", novalidate: true }, [
      el("p", { class: "fb-intro", text: "Punya kritik, saran, atau menemukan yang keliru? Tuliskan di sini agar website Silek Minangkabau bisa kami benahi." }),
      el("label", { for: "fb-name" }, ["Nama ", el("small", { text: "(opsional)" })]), name,
      el("label", { for: "fb-cat", text: "Kategori masukan" }), cat,
      el("label", { for: "fb-msg" }, ["Pesan ", el("small", { text: "(wajib diisi)" })]), msg, count, trap, status, send,
      el("button", { type: "button", class: "fb-link", text: isAdmin ? "Lihat daftar masukan" : "Masuk sebagai admin", onclick: () => (isAdmin ? openInbox() : loginView()) })
    ]);
    if (OFFLINE) say("Masukan belum bisa disimpan karena halaman ini dibuka langsung dari berkas. Jalankan “Jalankan Website.bat”, lalu buka http://localhost:8000");

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (msg.value.trim().length < 3) { say("Pesan wajib diisi (minimal 3 karakter)."); msg.setAttribute("aria-invalid", "true"); msg.focus(); return; }
      msg.removeAttribute("aria-invalid");
      say(""); send.disabled = true; send.textContent = "Mengirim...";
      try {
        await api("/api/feedback", { name: name.value, category: cat.value, message: msg.value, page: location.pathname.split("/").pop() || "index.html", website: trap.value });
        if (isAdmin) { unread += 1; setBadge(); }
        successView();
      } catch (err) {
        say(err.message);               // isian tetap ada agar bisa dikirim ulang
        send.disabled = false; send.textContent = "Kirim";
      }
    });
    show(form, "Saran & Masukan");
  }

  function successView() {
    show(el("div", { class: "fb-center" }, [
      el("div", { class: "fb-check", text: "✓", "aria-hidden": "true" }),
      el("h4", { text: "Terima kasih!" }),
      el("p", { text: "Pesan Anda sudah tersimpan. Pengelola website akan membacanya." }),
      el("button", { type: "button", class: "btn btn--outline btn--sm", text: "Tulis masukan lagi", onclick: formView })
    ]), "Saran & Masukan");
  }

  /* ------------------------------------------------------------ admin */
  function loginView() {
    const pw = el("input", { type: "password", id: "fb-pw", autocomplete: "current-password", required: true });
    const status = el("p", { class: "fb-status", role: "alert" });
    status.hidden = true;
    const btn = el("button", { type: "submit", class: "btn btn--primary fb-submit", text: "Masuk", disabled: OFFLINE });
    const form = el("form", { class: "fb-form" }, [
      el("p", { class: "fb-intro", text: "Bagian ini untuk pengelola. Isi kata sandi admin untuk membaca pesan dari pengunjung." }),
      el("label", { for: "fb-pw", text: "Kata sandi admin" }), pw, status, btn
    ]);
    if (OFFLINE) { status.textContent = "Jalankan dulu “Jalankan Website.bat”, kemudian buka http://localhost:8000"; status.hidden = false; }
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      btn.disabled = true;
      try {
        await api("/api/admin/login", { password: pw.value });
        isAdmin = true;
        await openInbox();
      } catch (err) {
        status.textContent = err.message; status.hidden = false; btn.disabled = false; pw.select();
      }
    });
    show(form, "Masuk Admin", formView);
    pw.focus();
  }

  function expired() { isAdmin = false; unread = 0; setBadge(); loginView(); }

  async function openInbox() {
    show(el("p", { class: "fb-center", text: "Memuat masukan..." }), "Masukan Pengunjung");
    try {
      items = (await api("/api/admin/feedback")).items;
      unread = items.filter((i) => !i.is_read).length;
      setBadge();
      listView();
    } catch (err) {
      if (err.status === 401) return expired();
      show(el("div", { class: "fb-center" }, [el("p", { text: err.message }), el("button", { type: "button", class: "btn btn--outline btn--sm", text: "Coba lagi", onclick: openInbox })]), "Masukan Pengunjung");
    }
  }

  function listView() {
    const bar = el("div", { class: "fb-bar" }, [
      el("span", { text: items.length + " masukan · " + unread + " belum dibaca" }),
      el("button", { type: "button", class: "fb-link", text: "Muat ulang", onclick: openInbox })
    ]);
    const content = items.length
      ? el("ul", { class: "fb-list" }, items.map((it) => el("li", {}, [
          el("button", { type: "button", class: "fb-item" + (it.is_read ? "" : " is-unread"), onclick: () => detailView(it) }, [
            el("span", { class: "fb-item__top" }, [el("b", { text: it.name || "Anonim" }), el("span", { class: "fb-tag", text: it.category })]),
            el("span", { class: "fb-item__snippet", text: it.message }),
            el("time", { datetime: it.created_at, text: (it.is_read ? "" : "Baru · ") + fmtDate(it.created_at) })
          ])
        ])))
      : el("div", { class: "fb-center fb-empty" }, [el("span", { html: ICON.empty }), el("h4", { text: "Belum ada masukan" }), el("p", { text: "Begitu ada pengunjung yang menulis, pesannya muncul di sini." })]);

    const foot = el("div", { class: "fb-foot" }, [
      el("button", { type: "button", class: "fb-link", text: "Buka formulir", onclick: formView }),
      el("button", { type: "button", class: "fb-link", text: "Keluar admin", onclick: async () => {
        try { await api("/api/admin/logout", {}); } catch (err) { body.prepend(el("p", { class: "fb-status", role: "alert", text: "Gagal keluar: " + err.message })); return; }
        isAdmin = false; unread = 0; items = []; setBadge(); formView();
      } })
    ]);
    show(el("div", {}, [bar, content, foot]), "Masukan Pengunjung");
  }

  function detailView(it) {
    show(el("article", { class: "fb-detail" }, [
      el("div", { class: "fb-item__top" }, [el("b", { text: it.name || "Anonim" }), el("span", { class: "fb-tag", text: it.category })]),
      el("time", { datetime: it.created_at, text: "Dikirim " + fmtDate(it.created_at) }),
      it.page ? el("small", { text: "Dari halaman: " + it.page }) : null,
      el("p", { class: "fb-detail__msg", text: it.message })
    ]), "Detail Masukan", listView);
    if (!it.is_read) {
      api("/api/admin/feedback/" + it.id + "/read", {}).then(() => {
        it.is_read = 1; unread = Math.max(0, unread - 1); setBadge();
      }).catch((err) => { if (err.status === 401) expired(); });
    }
  }

  /* ------------------------------------------------------------ buka / tutup */
  const isOpen = () => root.classList.contains("is-open");
  function open() {
    root.classList.add("is-open");
    panel.inert = false;
    fab.setAttribute("aria-expanded", "true");
    if (isAdmin) openInbox(); else formView();
    panel.focus({ preventScroll: true });
  }
  function close(restoreFocus) {
    root.classList.remove("is-open");
    panel.inert = true;
    fab.setAttribute("aria-expanded", "false");
    if (restoreFocus) fab.focus({ preventScroll: true });
  }

  function build() {
    fab = el("button", { type: "button", class: "fb-fab", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "fb-panel", "aria-label": "Saran & Masukan", onclick: () => (isOpen() ? close(false) : open()) }, [
      el("span", { class: "fb-fab__icon", html: ICON.chat }),
      el("span", { class: "fb-fab__badge" }),
      el("span", { class: "fb-fab__tip", "aria-hidden": "true", text: "Saran & Masukan" })
    ]);
    title = el("h3", { id: "fb-title" });
    backBtn = el("button", { type: "button", class: "icon-btn", "aria-label": "Kembali", html: ICON.back });
    body = el("div", { class: "fb-panel__body" });
    panel = el("div", { class: "fb-panel", id: "fb-panel", role: "dialog", "aria-labelledby": "fb-title", tabindex: "-1" }, [
      el("div", { class: "fb-panel__head" }, [backBtn, title, el("button", { type: "button", class: "icon-btn", "aria-label": "Tutup", html: ICON.close, onclick: () => close(true) })]),
      body
    ]);
    panel.inert = true;
    root = el("div", { class: "fb" }, [panel, fab]);
    document.body.appendChild(root);
    setBadge();

    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) close(true); });
    // composedPath: tetap benar walau elemen yang diklik sudah diganti saat berpindah tampilan
    document.addEventListener("click", (e) => { if (isOpen() && !e.composedPath().includes(root)) close(false); });

    if (!OFFLINE) {
      api("/api/admin/session").then((s) => { isAdmin = s.admin; unread = s.unread; setBadge(); }).catch(() => {});
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();
