/**
 * Saran & Masukan: tombol melayang, formulir pengunjung, dan kartu pesan waktu nyata.
 *
 * - Tidak ada login. Siapa pun bisa mengirim.
 * - Pesan dikirim ke server.py (disimpan di database), lalu server menyiarkannya lewat Server-Sent Events
 *   ke semua pengunjung yang sedang membuka website. Pesan yang gagal tersimpan tidak pernah ditampilkan.
 * - Kartu pesan muncul bergantian di atas tombol, lalu menghilang perlahan.
 */
(function () {
  "use strict";
  const BASE = ((window.SILEK_CONFIG && window.SILEK_CONFIG.apiBase) || "").replace(/\/+$/, "");
  const OFFLINE = location.protocol === "file:" && !BASE;
  const MAX = 2000;
  const REDUCED = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICON = {
    chat: '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5z"/><path d="M8.5 10h8M8.5 13.5h5"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
  };

  let root, fab, panel, body, title, live;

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
    const opts = { headers: { Accept: "application/json" } };
    if (payload !== undefined) {
      opts.method = "POST";
      opts.headers["Content-Type"] = "application/json";
      opts.body = JSON.stringify(payload);
    }
    let res, data = null;
    try {
      res = await fetch(BASE + path, opts);
      data = await res.json();
    } catch (_) { /* server mati, tertidur, atau koneksi terputus */ }
    if (!res || !data) {
      const e = new Error("Kami tidak bisa menghubungi server, jadi pesan Anda belum tersimpan. Periksa koneksi internet Anda lalu coba lagi.");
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

  /* ------------------------------------------------------------ status sambungan */
  // "memeriksa" | "online" | "menyambung" | "offline" | "statis" (situs ini tidak punya server)
  let conn = OFFLINE ? "statis" : "memeriksa";
  const connListeners = new Set();
  function setConn(next) { if (conn !== next) { conn = next; connListeners.forEach((f) => f(next)); } }
  const CONN_TEXT = {
    memeriksa: "Menyambungkan...",
    online: "Tersambung langsung",
    menyambung: "Sambungan terputus, menyambung ulang...",
    offline: "Server belum bisa dihubungi, mencoba lagi...",
    statis: ""
  };

  /* ------------------------------------------------------------ kartu pesan waktu nyata */
  const queue = [];
  /* Setiap pesan hanya boleh tampil satu kali per browser: id yang sudah tampil diingat lintas halaman dan tab. */
  const KEY = "silek-fb-seen";
  const seen = new Set();
  try { JSON.parse(localStorage.getItem(KEY) || "[]").forEach((i) => seen.add(i)); } catch (_) { /* penyimpanan tidak tersedia */ }
  function remember() { try { localStorage.setItem(KEY, JSON.stringify([...seen].slice(-60))); } catch (_) { /* abaikan */ } }
  let showing = false, paused = false, lastId = 0;
  const STALE = 30 * 1000;  // pesan yang menunggu lebih lama dari ini tidak lagi ditampilkan

  function enqueue(item) {
    if (!item || typeof item.id !== "number" || seen.has(item.id)) return;
    seen.add(item.id); remember();
    lastId = Math.max(lastId, item.id);
    queue.push({ item, at: Date.now() });
    while (queue.length > 8) queue.shift();
    pump();
  }

  function card(item) {
    const name = (item.name || "").trim() || "Pengunjung";
    const msg = String(item.message || "");
    return el("div", { class: "fb-live__card", role: "status" }, [
      el("div", { class: "fb-live__top" }, [
        el("span", { class: "fb-live__avatar", "aria-hidden": "true", text: name.charAt(0).toUpperCase() }),
        el("b", { class: "fb-live__name", text: name }),
        el("span", { class: "fb-tag", text: item.category })
      ]),
      el("p", { class: "fb-live__msg", text: msg })
    ]);
  }

  /* Kartu baru muncul di bawah dan menambah tumpukan; kartu lama tetap melayang naik dan memudar sendiri-sendiri. */
  const MAX_VISIBLE = 4, GAP = 450;
  let pumping = false;

  function pump() {
    if (pumping || paused || !live) return;
    let next = queue.shift();
    while (next && Date.now() - next.at > STALE) next = queue.shift();
    if (!next) return;
    pumping = true;
    spawn(next.item);
    setTimeout(() => { pumping = false; pump(); }, GAP);   // pesan yang datang bersamaan muncul berurutan, bukan sekaligus
  }

  function spawn(item) {
    const node = card(item);
    // lama hidup kartu menyesuaikan panjang pesan agar sempat dibaca
    const dur = Math.min(14000, Math.max(6500, 2500 + String(item.message || "").length * 60));
    node.style.setProperty("--dur", dur + "ms");
    const alive = [...live.children].filter((c) => !c.classList.contains("is-out"));
    if (alive.length >= MAX_VISIBLE) alive[0]._leave();   // terlalu banyak: yang tertua dipercepat hilang

    node.style.maxHeight = "0px";
    live.appendChild(node);
    const h = node.scrollHeight;
    void node.offsetWidth;
    node.style.maxHeight = h + "px";                  // kartu lama bergeser naik dengan halus memberi tempat
    node.classList.add("is-float");

    let done = false;
    const finish = () => {
      if (done) return; done = true;
      node.style.maxHeight = node.offsetHeight + "px";
      void node.offsetWidth;
      node.style.maxHeight = "0px";                        // ruangnya menutup dengan halus, kartu lain tidak melompat
      node.classList.add("is-gone");
      setTimeout(() => node.remove(), REDUCED ? 60 : 420);
    };
    const leave = () => {                                  // ditutup lebih awal (diklik, atau formulir dibuka)
      if (done || node.classList.contains("is-out")) return;
      node.classList.remove("is-float");
      node.classList.add("is-out");
      setTimeout(finish, REDUCED ? 60 : 360);
    };
    node._leave = leave;
    node.addEventListener("animationend", (e) => { if (e.animationName === "fbFloat") finish(); });
    node.addEventListener("click", leave);
    setTimeout(finish, dur + 1500);                        // jaga-jaga bila animationend tidak terkirim
  }

  function setPaused(value) {
    paused = value;
    if (value) { [...live.children].forEach((c) => c._leave && c._leave()); }   // formulir terbuka: kartu dilepas agar tidak menutupi panel
    else pump();
  }
  /* ------------------------------------------------------------ sambungan waktu nyata (SSE) */
  let es = null, retryTimer = null, retryMs = 4000, hiddenTimer = null;

  function closeStream() { if (es) { es.close(); es = null; } }

  async function backendAlive() {
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const t = ctl && setTimeout(() => ctl.abort(), 9000);
    try {
      const res = await fetch(BASE + "/api/health", { cache: "no-store", signal: ctl ? ctl.signal : undefined });
      const data = await res.json();
      return !!(data && data.ok === true && data.realtime);
    } catch (_) { return false; } finally { if (t) clearTimeout(t); }
  }

  function scheduleRetry() {
    clearTimeout(retryTimer);
    retryTimer = setTimeout(connect, retryMs);
    retryMs = Math.min(retryMs * 2, 60000);
  }

  async function connect() {
    if (OFFLINE || es || document.hidden) return;
    if (!(await backendAlive())) {
      // tanpa alamat server yang diisi di config.js, situs statis tidak akan pernah punya server: berhenti mencoba
      if (!BASE && location.protocol !== "file:" && conn === "memeriksa") { setConn("statis"); return; }
      setConn(conn === "online" || conn === "menyambung" ? "menyambung" : "offline");
      scheduleRetry();
      return;
    }
    const url = BASE + "/api/feedback/stream" + (lastId ? "?last=" + lastId : "");
    try { es = new EventSource(url); } catch (_) { setConn("offline"); scheduleRetry(); return; }
    es.addEventListener("feedback", (e) => { try { enqueue(JSON.parse(e.data)); } catch (_) { /* abaikan data rusak */ } });
    es.onopen = () => { retryMs = 4000; setConn("online"); };
    es.onerror = () => {
      if (!es) return;
      if (es.readyState === 2) {                 // ditutup permanen oleh browser (mis. server menolak): sambung ulang manual
        closeStream(); setConn("menyambung"); scheduleRetry();
      } else setConn("menyambung");              // browser menyambung ulang sendiri dan mengirim ulang pesan yang terlewat
    };
  }

  // tab yang lama tersembunyi melepas sambungannya agar server tidak penuh, lalu menyambung lagi saat dibuka
  document.addEventListener("visibilitychange", () => {
    clearTimeout(hiddenTimer);
    if (document.hidden) hiddenTimer = setTimeout(() => { closeStream(); clearTimeout(retryTimer); }, 60000);
    else if (!OFFLINE && conn !== "statis") { retryMs = 1500; connect(); }
  });
  window.addEventListener("online", () => { if (!OFFLINE && conn !== "statis") { clearTimeout(retryTimer); retryMs = 1500; connect(); } });

  /* ------------------------------------------------------------ tampilan panel */
  function show(view, heading) {
    title.textContent = heading;
    body.replaceChildren(view);
    body.scrollTop = 0;
  }

  function connLine() {
    const dot = el("span", { class: "fb-conn__dot", "aria-hidden": "true" });
    const text = el("span", {});
    const line = el("p", { class: "fb-conn", role: "status" }, [dot, text]);
    const apply = (c) => { line.dataset.state = c; text.textContent = CONN_TEXT[c]; line.hidden = !CONN_TEXT[c]; };
    apply(conn);
    connListeners.add(apply);
    line._off = () => connListeners.delete(apply);
    return line;
  }

  function formView() {
    const name = el("input", { type: "text", id: "fb-name", maxlength: "80", autocomplete: "name", placeholder: "Boleh tidak diisi" });
    const cat = el("select", { id: "fb-cat", required: true },
      ["Saran", "Kritik", "Laporan Masalah"].map((c) => el("option", { value: c, text: c })));
    const msg = el("textarea", { id: "fb-msg", rows: "3", maxlength: String(MAX), required: true, placeholder: "Apa yang bisa kami perbaiki?" });
    const count = el("span", { class: "fb-count", text: "0 / " + MAX });
    const trap = el("input", { type: "text", name: "website", class: "fb-trap", tabindex: "-1", autocomplete: "off", "aria-hidden": "true" });
    const status = el("p", { class: "fb-status", role: "alert" });
    const send = el("button", { type: "submit", class: "btn btn--primary fb-submit", text: "Kirim" });
    status.hidden = true;
    msg.addEventListener("input", () => { count.textContent = msg.value.length + " / " + MAX; });

    const say = (text) => { status.textContent = text; status.hidden = !text; };
    const line = connLine();
    const form = el("form", { class: "fb-form", novalidate: true }, [
      el("p", { class: "fb-intro", text: "Punya kritik, saran, atau menemukan yang keliru? Pesan yang terkirim akan tampil sebentar di layar semua pengunjung yang sedang membuka website ini. Jangan menulis data pribadi." }),
      el("label", { for: "fb-name" }, ["Nama ", el("small", { text: "(opsional)" })]), name,
      el("label", { for: "fb-cat", text: "Kategori masukan" }), cat,
      el("label", { for: "fb-msg" }, ["Pesan ", el("small", { text: "(wajib diisi)" })]), msg, count, trap, status, send, line
    ]);
    form._off = () => line._off();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (msg.value.trim().length < 3) { say("Pesan wajib diisi (minimal 3 karakter)."); msg.setAttribute("aria-invalid", "true"); msg.focus(); return; }
      msg.removeAttribute("aria-invalid");
      say(""); send.disabled = true; send.textContent = "Mengirim...";
      try {
        const res = (conn === "memeriksa" && probe && await probe, conn === "statis") ? sendLocal(name.value, cat.value, msg.value) : await api("/api/feedback", { name: name.value, category: cat.value, message: msg.value, page: location.pathname.split("/").pop() || "index.html", website: trap.value });
        if (res.shown && res.item) enqueue(res.item);   // hanya setelah server memastikan pesan tersimpan
        form._off();
        successView(!!res.shown);
      } catch (err) {
        say(err.message);               // isian tetap ada agar bisa dikirim ulang
        send.disabled = false; send.textContent = "Kirim";
      }
    });
    show(form, "Saran & Masukan");
  }

  /* Mode presentasi (tanpa server): pesan langsung tampil di layar ini dan di tab lain pada browser yang sama. */
  let chan = null;
  try { if ("BroadcastChannel" in window) { chan = new BroadcastChannel("silek-feedback"); chan.onmessage = (e) => enqueue(e.data); } } catch (_) { chan = null; }
  function sendLocal(n, c, m) {
    const item = { id: Date.now() * 1000 + Math.floor(Math.random() * 1000), name: String(n || "").trim().slice(0, 80), category: c, message: String(m).trim().slice(0, MAX), created_at: new Date().toISOString() };
    if (chan) chan.postMessage(item);
    return { ok: true, shown: true, item };
  }

  function successView(shown) {
    show(el("div", { class: "fb-center" }, [
      el("div", { class: "fb-check", text: "✓", "aria-hidden": "true" }),
      el("h4", { text: "Terima kasih!" }),
      el("p", { text: shown ? "Pesan Anda sudah tersimpan dan sebentar lagi tampil di atas tombol ini." : "Pesan Anda sudah tersimpan. Karena memuat tautan, pesan tidak ditampilkan di layar pengunjung lain." }),
      el("button", { type: "button", class: "btn btn--outline btn--sm", text: "Tulis masukan lagi", onclick: () => { clearTimeout(autoClose); formView(); } })
    ]), "Saran & Masukan");
    clearTimeout(autoClose);
    autoClose = setTimeout(() => { if (isOpen()) close(false); }, 2200);
  }
  let autoClose = null;

  /* ------------------------------------------------------------ buka / tutup */
  const isOpen = () => root.classList.contains("is-open");
  function open() {
    root.classList.add("is-open");
    panel.inert = false;
    fab.setAttribute("aria-expanded", "true");
    setPaused(true);
    formView();
    panel.focus({ preventScroll: true });
  }
  function close(restoreFocus) {
    clearTimeout(autoClose);
    root.classList.remove("is-open");
    panel.inert = true;
    fab.setAttribute("aria-expanded", "false");
    setPaused(false);
    if (restoreFocus) fab.focus({ preventScroll: true });
  }

  function build() {
    fab = el("button", { type: "button", class: "fb-fab", "aria-haspopup": "dialog", "aria-expanded": "false", "aria-controls": "fb-panel", "aria-label": "Saran & Masukan", onclick: () => (isOpen() ? close(false) : open()) }, [
      el("span", { class: "fb-fab__icon", html: ICON.chat }),
      el("span", { class: "fb-fab__tip", "aria-hidden": "true", text: "Saran & Masukan" })
    ]);
    title = el("h3", { id: "fb-title" });
    body = el("div", { class: "fb-panel__body" });
    panel = el("div", { class: "fb-panel", id: "fb-panel", role: "dialog", "aria-labelledby": "fb-title", tabindex: "-1" }, [
      el("div", { class: "fb-panel__head" }, [title, el("button", { type: "button", class: "icon-btn", "aria-label": "Tutup", html: ICON.close, onclick: () => close(true) })]),
      body
    ]);
    panel.inert = true;
    live = el("div", { class: "fb-live", "aria-live": "polite", "aria-atomic": "false" });
    root = el("div", { class: "fb" }, [live, panel, fab]);
    document.body.appendChild(root);

    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && isOpen()) close(true); });
    // composedPath: tetap benar walau elemen yang diklik sudah diganti saat berpindah tampilan
    document.addEventListener("click", (e) => { if (isOpen() && !e.composedPath().includes(root)) close(false); });

    probe = connect();
  }
  let probe = null;

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();





