/**
 * Saran & Masukan: tombol melayang, formulir pengunjung, dan kartu pesan yang terus berputar.
 *
 * - Tidak ada login. Siapa pun bisa mengirim.
 * - Tiga cara pesan dibagikan ke semua pengunjung, dipilih otomatis:
 *     1) "server": bila server.py aktif (database + Server-Sent Events). Pesan gagal tersimpan tidak pernah tampil.
 *     2) "relay" : tanpa server (mis. GitHub Pages), lewat relay publik ntfy.sh (nama topik di js/config.js).
 *     3) "none"  : tanpa keduanya, pesan hanya tampil di browser ini dan tab lain pada browser yang sama.
 * - Setiap pesan yang dikenal langsung tampil, lalu ikut berputar terus: melayang naik, memudar, muncul lagi.
 */
(function () {
  "use strict";
  const CFG = window.SILEK_CONFIG || {};
  const BASE = (CFG.apiBase || "").replace(/\/+$/, "");
  let topic = CFG.relayTopic || "";
  try { topic = localStorage.getItem("silek-relay-topic") || topic; } catch (_) { /* penyimpanan tidak tersedia */ }
  const RELAY = !BASE && topic ? (CFG.relayUrl || "https://ntfy.sh").replace(/\/+$/, "") + "/" + encodeURIComponent(topic) : "";
  const MAX = 2000, RELAY_MAX = 1000;
  const CATEGORIES = ["Saran", "Kritik", "Laporan Masalah"];
  const URL_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|id|io|xyz|info|biz|ru|cn|top|site|online|shop|link)\b)/i;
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

  /* ------------------------------------------------------------ cara berbagi & status sambungan */
  let mode = "memeriksa";            // "memeriksa" | "server" | "relay" | "none"
  let conn = "memeriksa";            // status sambungan (hanya ditampilkan pada mode server)
  const connListeners = new Set();
  function setConn(next) { if (conn !== next) { conn = next; connListeners.forEach((f) => f(next)); } }
  const CONN_TEXT = {
    memeriksa: "Menyambungkan...",
    online: "Tersambung langsung",
    menyambung: "Sambungan terputus, menyambung ulang...",
    offline: "Server belum bisa dihubungi, mencoba lagi..."
  };

  /* ------------------------------------------------------------ kumpulan pesan & kartu yang berputar */
  const wide = () => matchMedia("(min-width: 768px)").matches;
  const maxVisible = () => (wide() ? 4 : 1);                 // di HP lebih sedikit agar tidak mengganggu bacaan
  const pool = new Map();            // id -> pesan; semua pesan yang pernah diterima ikut berputar
  const fresh = [];                  // pesan baru: tampil segera
  const MAX_POOL = 30, GAP = 450, LOOP_EVERY = 3200;
  let lastId = 0, cursor = 0, pumping = false, loopTimer = null;

  /* Daftar pesan diingat di browser (12 jam) agar putaran langsung berlanjut saat pindah halaman. */
  const KEEP = 12 * 3600 * 1000, PKEY = "silek-fb-pool";
  const stamp = new Map();
  function savePool() {
    try { localStorage.setItem(PKEY, JSON.stringify([...pool.values()].map((it) => [it, stamp.get(it.id) || Date.now()]))); } catch (_) { /* abaikan */ }
  }
  function loadPool() {
    try {
      JSON.parse(localStorage.getItem(PKEY) || "[]").forEach(([it, at]) => {
        const c = clean(it);
        if (c && typeof at === "number" && Date.now() - at < KEEP && !pool.has(c.id)) { pool.set(c.id, c); stamp.set(c.id, at); lastId = Math.max(lastId, c.id); }
      });
    } catch (_) { /* data rusak: abaikan */ }
  }

  function clean(item) {             // data dari luar tidak dipercaya: dicek bentuk, panjang, dan tautannya
    if (!item || typeof item !== "object") return null;
    const id = item.id;
    const message = typeof item.message === "string" ? item.message.trim() : "";
    if (typeof id !== "number" || !isFinite(id) || message.length < 3 || message.length > MAX) return null;
    if (URL_RE.test(message) || URL_RE.test(String(item.name || ""))) return null;
    const category = CATEGORIES.includes(item.category) ? item.category : "Saran";
    return { id, name: String(item.name || "").trim().slice(0, 80), category, message };
  }

  // isNew: true bila pesan baru saja dikirim (tampil segera); pesan lama dari riwayat hanya masuk ke putaran
  function add(raw, isNew) {
    const item = clean(raw);
    if (!item || pool.has(item.id)) return;
    pool.set(item.id, item); stamp.set(item.id, Date.now());
    lastId = Math.max(lastId, item.id);
    while (pool.size > MAX_POOL) pool.delete([...pool.keys()].sort((a, b) => a - b)[0]);
    savePool();
    if (isNew) { fresh.push(item); pump(); }
    scheduleLoop();
  }
  // pesan relay: id berasal dari waktu kirim, jadi yang baru dikirim (< 40 detik) dianggap baru
  const isRecent = (item) => Math.abs(Date.now() - item.id / 1000) < 40000;

  function card(item) {
    const name = (item.name || "").trim() || "Pengunjung";
    const node = el("div", { class: "fb-live__card", role: "status" }, [
      el("div", { class: "fb-live__top" }, [
        el("span", { class: "fb-live__avatar", "aria-hidden": "true", text: name.charAt(0).toUpperCase() }),
        el("b", { class: "fb-live__name", text: name }),
        el("span", { class: "fb-tag", text: item.category })
      ]),
      el("p", { class: "fb-live__msg", text: item.message })
    ]);
    node.dataset.id = String(item.id);
    return node;
  }

  const shownIds = () => new Set([...live.children].filter((c) => !c.classList.contains("is-out")).map((c) => c.dataset.id));

  function pump() {                  // pesan baru muncul berurutan dengan jeda kecil, bukan sekaligus
    if (pumping || !live) return;
    const next = fresh.shift();
    if (!next) return;
    pumping = true;
    if (!shownIds().has(String(next.id))) spawn(next);
    setTimeout(() => { pumping = false; pump(); }, GAP);
  }

  function scheduleLoop() {
    if (loopTimer) return;
    loopTimer = setTimeout(function tick() {
      loopTimer = null;
      if (live && pool.size && !fresh.length) {
        const ids = [...pool.keys()].sort((a, b) => a - b), shown = shownIds();
        if (shown.size < maxVisible()) {
          for (let k = 0; k < ids.length; k++) {
            const id = ids[(cursor + k) % ids.length];
            if (!shown.has(String(id))) { cursor = (cursor + k + 1) % ids.length; spawn(pool.get(id)); break; }
          }
        }
      }
      if (pool.size) loopTimer = setTimeout(tick, LOOP_EVERY);
    }, pool.size ? 1200 : LOOP_EVERY);
  }

  /* Kartu baru muncul di bawah dan menambah tumpukan; kartu lama tetap melayang naik dan memudar sendiri-sendiri. */
  function spawn(item) {
    const node = card(item);
    const dur = wide() ? Math.min(14000, Math.max(6500, 2500 + item.message.length * 60)) : Math.min(8000, Math.max(4500, 2500 + item.message.length * 40));   // menyesuaikan panjang pesan
    node.style.setProperty("--dur", dur + "ms");
    const alive = [...live.children].filter((c) => !c.classList.contains("is-out"));
    if (alive.length >= maxVisible()) alive[0]._leave();

    node.style.maxHeight = "0px";
    live.appendChild(node);
    const h = node.scrollHeight;
    void node.offsetWidth;
    node.style.maxHeight = h + "px";                       // kartu lama bergeser naik dengan halus memberi tempat
    node.classList.add("is-float");

    let done = false;
    const finish = () => {
      if (done) return; done = true;
      node.style.maxHeight = node.offsetHeight + "px";
      void node.offsetWidth;
      node.style.maxHeight = "0px";                        // ruangnya menutup halus, kartu lain tidak melompat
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

  /* Saat formulir terbuka, kartu tidak dihapus: di layar lebar kartu naik ke atas panel, di HP disembunyikan sementara
     (animasinya tetap berjalan dan terlihat lagi begitu formulir ditutup). */

  function lift() {
    if (!live || !panel) return;
    const open = isOpen();
    live.style.bottom = open && wide() ? "calc(100% + " + (panel.offsetHeight + 28) + "px)" : "";
    live.classList.toggle("is-hidden", open && !wide());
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

  function listen(url, onMessage, evt) {
    try { es = new EventSource(url); } catch (_) { setConn("offline"); scheduleRetry(); return; }
    es.addEventListener(evt, (e) => { try { onMessage(JSON.parse(e.data)); } catch (_) { /* abaikan data rusak */ } });
    es.onopen = () => { retryMs = 4000; setConn("online"); };
    es.onerror = () => {
      if (!es) return;
      if (es.readyState === 2) { closeStream(); setConn("menyambung"); scheduleRetry(); }   // ditutup permanen: sambung ulang manual
      else setConn("menyambung");                                                          // browser menyambung ulang sendiri
    };
  }

  async function connect() {
    if (es || document.hidden) return;
    if (mode !== "relay" && mode !== "none" && await backendAlive()) {
      mode = "server"; setConn("memeriksa");
      listen(BASE + "/api/feedback/stream" + (lastId && lastId < 1e12 ? "?last=" + lastId : ""), (item) => add(item, true), "feedback");
      return;
    }
    if (mode === "server") { setConn("menyambung"); scheduleRetry(); return; }      // server tadinya ada: coba lagi nanti
    if (!BASE && RELAY) {
      mode = "relay";
      // riwayat 12 jam terakhir ikut dimuat: semua pesan itu berputar untuk pengunjung baru
      listen(RELAY + "/sse?since=12h", (m) => {
        if (!m || m.event !== "message" || typeof m.message !== "string") return;
        let item = null; try { item = clean(JSON.parse(m.message)); } catch (_) { /* bukan pesan kita */ }
        if (item) add(item, isRecent(item));
      }, "message");
      return;
    }
    if (!BASE) { mode = "none"; return; }                                          // tanpa server dan tanpa relay
    setConn(conn === "online" || conn === "menyambung" ? "menyambung" : "offline");
    scheduleRetry();
  }

  // tab yang lama tersembunyi melepas sambungannya agar server tidak penuh, lalu menyambung lagi saat dibuka
  document.addEventListener("visibilitychange", () => {
    clearTimeout(hiddenTimer);
    if (document.hidden) hiddenTimer = setTimeout(() => { closeStream(); clearTimeout(retryTimer); }, 60000);
    else if (mode !== "none") { retryMs = 1500; connect(); scheduleLoop(); }
  });
  window.addEventListener("online", () => { if (mode !== "none") { clearTimeout(retryTimer); retryMs = 1500; connect(); } });

  /* ------------------------------------------------------------ mengirim */
  async function sendRelay(n, c, m) {
    const item = { id: Date.now() * 1000 + Math.floor(Math.random() * 1000), name: String(n || "").trim().slice(0, 80), category: c, message: String(m).trim().slice(0, RELAY_MAX) };
    if (!clean(item)) {
      const e = new Error("Pesan tidak bisa dikirim. Pastikan pesan berisi teks biasa tanpa tautan.");
      throw e;
    }
    let ok = false;
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const t = ctl && setTimeout(() => ctl.abort(), 12000);
    try {
      const res = await fetch(RELAY, { method: "POST", body: JSON.stringify(item), signal: ctl ? ctl.signal : undefined });
      ok = res.ok;
    } catch (_) { ok = false; } finally { if (t) clearTimeout(t); }
    if (!ok) throw new Error("Kami tidak bisa menghubungi layanan pengiriman, jadi pesan Anda belum terkirim. Periksa koneksi internet Anda lalu coba lagi.");
    return { ok: true, shown: true, item };
  }

  // tanpa server dan tanpa relay: pesan tampil di browser ini dan tab lain pada browser yang sama
  let chan = null;
  try { if ("BroadcastChannel" in window) { chan = new BroadcastChannel("silek-feedback"); chan.onmessage = (e) => add(e.data, true); } } catch (_) { chan = null; }
  function sendLocal(n, c, m) {
    const item = { id: Date.now() * 1000 + Math.floor(Math.random() * 1000), name: String(n || "").trim().slice(0, 80), category: c, message: String(m).trim().slice(0, MAX) };
    if (chan) chan.postMessage(item);
    return { ok: true, shown: true, item };
  }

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
    const apply = (c) => { line.dataset.state = c; text.textContent = CONN_TEXT[c] || ""; line.hidden = mode !== "server"; };
    apply(conn);
    connListeners.add(apply);
    line._off = () => connListeners.delete(apply);
    return line;
  }

  function formView() {
    const name = el("input", { type: "text", id: "fb-name", maxlength: "80", autocomplete: "name", placeholder: "Boleh tidak diisi" });
    const cat = el("select", { id: "fb-cat", required: true }, CATEGORIES.map((c) => el("option", { value: c, text: c })));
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
      el("p", { class: "fb-intro", text: "Punya kritik, saran, atau menemukan yang keliru? Pesan yang terkirim akan tampil di layar semua pengunjung website ini. Jangan menulis data pribadi." }),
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
        if (mode === "memeriksa" && probe) await probe;
        const res = mode === "server"
          ? await api("/api/feedback", { name: name.value, category: cat.value, message: msg.value, page: location.pathname.split("/").pop() || "index.html", website: trap.value })
          : mode === "relay" ? await sendRelay(name.value, cat.value, msg.value) : sendLocal(name.value, cat.value, msg.value);
        if (res.shown && res.item) add(res.item, true);     // hanya setelah penyimpanan/pengiriman dipastikan berhasil
        form._off();
        successView(!!res.shown);
      } catch (err) {
        say(err.message);               // isian tetap ada agar bisa dikirim ulang
        send.disabled = false; send.textContent = "Kirim";
      }
    });
    show(form, "Saran & Masukan");
  }

  function successView(shown) {
    show(el("div", { class: "fb-center" }, [
      el("div", { class: "fb-check", text: "✓", "aria-hidden": "true" }),
      el("h4", { text: "Terima kasih!" }),
      el("p", { text: shown ? "Pesan Anda sudah terkirim dan sebentar lagi tampil di atas tombol ini." : "Pesan Anda sudah tersimpan. Karena memuat tautan, pesan tidak ditampilkan di layar pengunjung lain." }),
      el("button", { type: "button", class: "btn btn--outline btn--sm", text: "Tulis masukan lagi", onclick: () => { clearTimeout(autoClose); formView(); } })
    ]), "Saran & Masukan");
    clearTimeout(autoClose);
    autoClose = setTimeout(() => { if (isOpen()) close(false); }, 2200);
  }
  let autoClose = null;

  /* ------------------------------------------------------------ buka / tutup */
  function isOpen() { return !!root && root.classList.contains("is-open"); }
  function open() {
    root.classList.add("is-open");
    panel.inert = false;
    fab.setAttribute("aria-expanded", "true");
    formView();
    lift();
    panel.focus({ preventScroll: true });
  }
  function close(restoreFocus) {
    clearTimeout(autoClose);
    root.classList.remove("is-open");
    panel.inert = true;
    fab.setAttribute("aria-expanded", "false");
    lift();
    if (restoreFocus) fab.focus({ preventScroll: true });
  }

  let probe = null;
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

    if (window.ResizeObserver) new ResizeObserver(lift).observe(panel);
    window.addEventListener("resize", lift);
    loadPool();
    scheduleLoop();                                        // pesan yang diingat dari halaman sebelumnya langsung berputar
    probe = connect();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
})();







