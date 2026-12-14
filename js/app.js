/**
 * Silek Minangkabau: aplikasi halaman (navigasi, pencarian, render halaman, galeri, animasi).
 * Semua konten berasal dari js/data-*.js.
 */
(function () {
  "use strict";
  const S = window.SILEK;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  document.documentElement.classList.remove("no-js");

  /* ------------------------------------------------------------ ikon */
  const ICON = {
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    search: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
    back: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
    chev: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
    home: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3 2 12h3v8h6v-5h2v5h6v-8h3L12 3z"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    play: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    zoom: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>',
    emblem: '<svg width="31" height="28" viewBox="4 6 32 29" fill="none" focusable="false"><path d="M4 20 Q12 24 16 14 Q20 22 20 6 Q20 22 24 14 Q28 24 36 20 L31 28 H9 Z" fill="#C49A45"/><rect x="11" y="28" width="18" height="7" rx="1" fill="#F5EBDD" fill-opacity=".9"/><path d="M18 35 V30 H22 V35" fill="#650D16"/></svg>',
    close: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
    shield: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 7v6c0 5 3.5 9.2 8 10 4.5-.8 8-5 8-10V7l-8-5z"/><path d="m9 12 2 2 4-4"/></svg>',
    blade: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 3 6V3h3l11.5 11.5"/><path d="m13 19 6-6M16 16l4 4M19 21l2-2"/></svg>',
    shirt: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z"/></svg>',
    home2: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg>'
  };

  /* ------------------------------------------------------------ util */
  const NAV = [
    { key: "beranda", label: "Beranda", href: "index.html", icon: ICON.home2, sub: "Kembali ke halaman depan dan sejarah singkat" },
    { key: "senjata", label: "Senjata", href: "senjata.html", icon: ICON.blade, sub: "Kenali " + S.senjata.length + " senjata tradisional satu per satu" },
    { key: "pakaian", label: "Pakaian", href: "pakaian.html", icon: ICON.shirt, sub: S.pakaian.length + " perlengkapan pakaian pesilat" },
    { key: "silek", label: "Silek Minangkabau", href: "silek.html", icon: ICON.shield, sub: "Harimau, Tuo, Pauh, Lintau, dan Kumango" }
  ];
  const FALLBACK = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 500"><rect width="800" height="500" fill="#4B080D"/><path d="M180 280 Q280 320 350 245 Q400 185 400 130 Q400 185 450 245 Q520 320 620 280 L580 340 L220 340 Z" fill="#C49A45" opacity=".25"/></svg>');
  function imgTag(title, alt, opts) {
    const o = opts || {};
    const m = S.img(title);
    const cls = o.cls ? ' class="' + o.cls + '"' : "";
    return '<img src="' + m.src + '" alt="' + String(alt || "").replace(/"/g, "&quot;") + '"' + cls + (o.eager ? "" : ' loading="lazy"') + ' decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'">';
  }
  const attrEsc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  const stripTags = (s) => String(s).replace(/<[^>]*>/g, "");
  const para = (arr) => arr.map((t) => "<p>" + t + "</p>").join("");
  function blocks(list) {
    return list.map((b) => (b.h ? "<h3>" + b.h + "</h3>" : "") + para(b.p || []) + (b.list ? "<ul>" + b.list.map((x) => "<li>" + x + "</li>").join("") + "</ul>" : "")).join("");
  }
  function showToast(msg) {
    let t = $("#toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("is-visible");
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("is-visible"), 2800);
  }

  /* ------------------------------------------------------------ chrome: header, footer, bottom nav */
  function renderChrome() {
    const b = document.body;
    const active = b.dataset.nav || "";
    const mTitle = b.dataset.mtitle || "Silek Minangkabau";
    const back = b.dataset.back; // fallback href jika tombol kembali dipakai

    const top = document.createElement("div");
    top.innerHTML =
      '<header class="desktop-navbar"><div class="desktop-navbar__inner">' +
      '<a href="index.html" class="brand-logo" aria-label="Beranda Silek Minangkabau"><span class="brand-logo__emblem" aria-hidden="true">' + ICON.emblem + '</span><span class="brand-logo__text">SILEK MINANGKABAU</span></a>' +
      '<nav class="desktop-nav" aria-label="Navigasi Utama">' +
      NAV.map((n) => '<a href="' + n.href + '" class="desktop-nav__link' + (n.key === active ? " is-active" : "") + '"' + (n.key === active ? ' aria-current="page"' : "") + ">" + n.label + "</a>").join("") +
      '<button type="button" class="nav-search-btn" data-open-search aria-label="Cari materi">' + ICON.search + "</button></nav></div></header>" +
      '<header class="mobile-header">' +
      (back ? '<button type="button" class="mobile-header__btn" data-back-btn data-fallback="' + back + '" aria-label="Kembali">' + ICON.back + "</button>" : "") +
      '<a href="index.html" class="brand-logo" aria-label="' + mTitle + ', kembali ke Beranda"><span class="brand-logo__emblem" aria-hidden="true">' + ICON.emblem + '</span><span class="mobile-header__title">' + mTitle + "</span></a>" +
      '<button type="button" class="mobile-header__btn" data-open-search aria-label="Cari materi" style="color:var(--cream)">' + ICON.search + "</button></header>";
    while (top.firstChild) b.insertBefore(top.firstChild, b.firstChild);

    const bottom = document.createElement("div");
    bottom.innerHTML =
      '<footer class="site-footer"><div class="container"><div class="footer-grid">' +
      '<div><div class="brand-logo" style="margin-bottom:14px"><span class="brand-logo__emblem" aria-hidden="true">' + ICON.emblem + '</span><span class="brand-logo__text">SILEK MINANGKABAU</span></div>' +
      '<p style="font-size:.93rem;color:rgba(245,235,221,.85);max-width:380px">Ruang belajar daring tentang silek Minangkabau, supaya warisan ini tetap dikenal dan dirawat oleh generasi sekarang.</p></div>' +
      '<div><h4 class="footer-title">Navigasi</h4><ul class="footer-links">' + NAV.map((n) => '<li><a href="' + n.href + '">' + n.label + "</a></li>").join("") + '<li><a href="sumber-gambar.html">Sumber &amp; Lisensi Gambar</a></li></ul></div>' +
      '<div><h4 class="footer-title">Aliran Silek</h4><ul class="footer-links">' + S.aliran.map((a) => '<li><a href="' + a.page + '">' + a.name + "</a></li>").join("") + "</ul></div>" +
      '</div><div class="footer-bottom"><span>&copy; 2026 Silek Minangkabau · Pelestarian budaya lewat media digital</span><span>Foto: Wikimedia Commons (lisensi terbuka) · Jati Diri, Kekuatan, dan Kehormatan</span></div></div></footer>' +
      '<nav class="mobile-bottom-nav" aria-label="Navigasi Bawah">' +
      NAV.map((n) => '<a href="' + n.href + '" class="mobile-bottom-nav__item' + (n.key === active ? " is-active" : "") + '"' + (n.key === active ? ' aria-current="page"' : "") + '><span class="mobile-bottom-nav__icon" aria-hidden="true">' + n.icon + '</span><span class="mobile-bottom-nav__label">' + n.label + "</span></a>").join("") + "</nav>";
    while (bottom.firstChild) b.appendChild(bottom.firstChild);
    initNavPill();
  }

  /* Penanda kaca yang meluncur di navigasi (desktop dan HP). Ikut bergerak dari menu halaman sebelumnya ke menu halaman ini. */
  function initNavPill() {
    const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setup = (nav, sel, cls, desktop) => {
      if (!nav) return;
      const links = [...nav.querySelectorAll(sel)];
      const pill = document.createElement("span");
      pill.className = cls;
      pill.setAttribute("aria-hidden", "true");
      nav.insertBefore(pill, nav.firstChild);
      const active = links.find((a) => a.classList.contains("is-active"));
      const inset = desktop ? 0 : 3;              // di HP kapsul dibuat sedikit lebih kecil agar selalu di dalam bilah
      const place = (a, instant) => {
        if (!a || !a.offsetWidth) { pill.classList.remove("is-on"); return; }
        if (instant) pill.classList.add("no-anim");
        pill.style.width = a.offsetWidth - inset * 2 + "px";
        pill.style.height = a.offsetHeight - inset * 2 + "px";
        pill.style.transform = "translate(" + (a.offsetLeft + inset) + "px," + (a.offsetTop + inset) + "px)";
        pill.classList.add("is-on");
        if (instant) { void pill.offsetWidth; pill.classList.remove("no-anim"); }
      };
      const rest = () => place(active, false);
      if (desktop) {
        links.forEach((a) => {
          a.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") place(a, !pill.classList.contains("is-on")); });
          a.addEventListener("focus", () => place(a, false));
          a.addEventListener("blur", rest);
        });
        nav.addEventListener("pointerleave", rest);
      }
      place(active, true);

      let leaving = false;
      const go = (a) => {
        if (leaving) return; leaving = true;
        a.classList.add("is-going");
        setTimeout(() => { location.href = a.href; }, 260);
      };
      let swallow = false;                        // klik setelah geser tidak boleh ikut berjalan
      // ketuk: kapsul meluncur ke menu yang diketuk, lalu pindah halaman
      links.forEach((a) => a.addEventListener("click", (e) => {
        if (swallow) { e.preventDefault(); swallow = false; return; }
        if (a === active || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
        if (reduce()) return;
        e.preventDefault();
        place(a, false);
        go(a);
      }));

      if (!desktop) {
        // tahan lalu geser: kapsul kaca membesar dan mengikuti jari, dilepas di menu mana pun akan membuka menu itu
        let id = null, startX = 0, dragging = false, held = null, w = 0;
        const bounds = () => { const f = links[0], l = links[links.length - 1]; return [f.offsetLeft + inset, l.offsetLeft + l.offsetWidth - inset - w]; };
        const under = (x) => links.reduce((best, a) => Math.abs(a.offsetLeft + a.offsetWidth / 2 - x) < Math.abs(best.offsetLeft + best.offsetWidth / 2 - x) ? a : best, links[0]);
        const follow = (clientX) => {
          const r = nav.getBoundingClientRect(), [lo, hi] = bounds();
          const x = Math.min(hi, Math.max(lo, clientX - r.left - w / 2));
          const y = (active || links[0]).offsetTop + inset;
          pill.style.transform = "translate(" + x + "px," + y + "px)";
          const hot = under(x + w / 2);
          if (hot !== held) { links.forEach((a) => a.classList.toggle("is-hot", a === hot)); held = hot; }
        };
        const clear = () => { links.forEach((a) => a.classList.remove("is-hot")); pill.classList.remove("is-held", "is-drag"); nav.classList.remove("is-pressing"); dragging = false; held = null; id = null; };
        nav.addEventListener("pointerdown", (e) => {
          if (e.button || reduce()) return;
          id = e.pointerId; startX = e.clientX; dragging = false;
          w = pill.offsetWidth;
          nav.classList.add("is-pressing");
          pill.classList.add("is-held");           // kapsul langsung membesar saat ditekan
        });
        nav.addEventListener("pointermove", (e) => {
          if (e.pointerId !== id) return;
          if (!dragging && Math.abs(e.clientX - startX) > 6) { dragging = true; pill.classList.add("is-drag"); try { nav.setPointerCapture(id); } catch (_) { /* abaikan */ } }
          if (dragging) follow(e.clientX);
        });
        const end = (e, cancelled) => {
          if (e.pointerId !== id) return;
          const target = dragging && !cancelled ? held : null;
          if (dragging) swallow = true;
          try { nav.releasePointerCapture(id); } catch (_) { /* abaikan */ }
          clear();
          if (!target || cancelled) { place(active, false); setTimeout(() => { swallow = false; }, 50); return; }
          place(target, false);
          setTimeout(() => { swallow = false; }, 50);
          if (target !== active) go(target);
        };
        nav.addEventListener("pointerup", (e) => end(e, false));
        nav.addEventListener("pointercancel", (e) => end(e, true));
      }

      window.addEventListener("resize", () => place(active, true));
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => place(active, true));
    };
    setup(document.querySelector(".desktop-nav"), ".desktop-nav__link", "desktop-nav__pill", true);
    setup(document.querySelector(".mobile-bottom-nav"), ".mobile-bottom-nav__item", "mobile-bottom-nav__pill", false);
  }
  /* ------------------------------------------------------------ modal */
  function modal() {
    let m = $("#modal");
    if (!m) {
      m = document.createElement("div");
      m.id = "modal"; m.className = "modal-backdrop"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = '<div class="modal-dialog"><div class="modal-header"><h3 id="modal-title">Detail</h3><button type="button" class="icon-btn modal-close" aria-label="Tutup">' + ICON.close + '</button></div><div class="modal-body" id="modal-body"></div></div>';
      document.body.appendChild(m);
      const close = () => { m.classList.remove("is-open"); syncLock(); };
      $(".modal-close", m).addEventListener("click", close);
      m.addEventListener("click", (e) => { if (e.target === m || e.target.closest("a[href]")) close(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    }
    return m;
  }
  function openModal(title, html) {
    const m = modal();
    $("#modal-title", m).textContent = title;
    $("#modal-body", m).innerHTML = html;
    m.classList.add("is-open");
    syncLock();
    return m;
  }
  /* Halaman di belakang popup dibuat diam selama popup / pratinjau foto terbuka. */
  function syncLock() {
    document.documentElement.classList.toggle("is-locked", !!$(".modal-backdrop.is-open, .lightbox.is-open"));
  }

  /* ------------------------------------------------------------ pencarian */
  function buildIndex() {
    const idx = [];
    idx.push({ title: "Beranda: Sejarah Singkat", badge: "Beranda", url: "index.html#sejarah", desc: "Sekilas riwayat silek Minangkabau dan perannya.", kw: "beranda sejarah silek minangkabau rumah gadang" });
    idx.push({ title: "Silek Minangkabau: Daftar Aliran", badge: "Aliran", url: "silek.html", desc: "Berkenalan dengan aliran Harimau, Tuo, Pauh, Lintau, dan Kumango.", kw: "aliran silek harimau tuo pauh lintau kumango" });
    idx.push({ title: "Senjata Tradisional", badge: "Senjata", url: "senjata.html", desc: S.senjata.map((x) => x.name).join(", "), kw: "senjata tradisional" });
    idx.push({ title: "Pakaian Silek", badge: "Pakaian", url: "pakaian.html", desc: S.pakaian.map((x) => x.name).join(", "), kw: "pakaian silek pesilat baju hitam celana galembong sasampiang sisampiang sesamping kain samping deta" });
    idx.push({ title: "Syekh Abdurrahman al-Khalidi (Syekh Kumango)", badge: "Tokoh", url: "silek-kumango.html#tokoh", desc: "Pendiri Silek Kumango, ulama tarekat dari Nagari Kumango.", kw: "syekh kumango abdurrahman khalidi pendiri tokoh alam basifat surau subarang" });
    idx.push({ title: "Sumber & Lisensi Gambar", badge: "Info", url: "sumber-gambar.html", desc: "Asal setiap foto dan lisensi pemakaiannya.", kw: "sumber gambar lisensi foto wikimedia" });
    S.aliran.forEach((a) => {
      idx.push({ title: a.name, badge: "Aliran", url: a.page, desc: a.tagline, kw: [a.region, a.cardDesc, a.facts.map((f) => f.join(" ")).join(" "), "tapuak galanggang sasaran tuo silek"].join(" ") });
      a.videos.forEach((v) => idx.push({ title: v.title, badge: "Video", url: a.page + "#video", desc: a.name + " · " + v.source, kw: a.name + " video gerakan youtube" }));
    });
    S.senjata.forEach((x) => idx.push({ title: x.name, badge: "Senjata", url: x.page, desc: x.desc, kw: [x.local, x.karakter, x.bagian.map((b) => b[0]).join(" ")].join(" ") }));
    S.pakaian.forEach((x) => idx.push({ title: x.name, badge: "Pakaian", url: x.page, desc: x.desc, kw: [x.local, x.karakter, x.bagian.map((b) => b[0]).join(" ")].join(" ") }));
    return idx;
  }
  let INDEX = null;
  function search(q) {
    q = (q || "").trim().toLowerCase();
    if (!q) return [];
    INDEX = INDEX || buildIndex();
    const terms = q.split(/\s+/);
    return INDEX.map((it) => {
      const hay = stripTags(it.title + " " + it.badge + " " + it.desc + " " + it.kw).toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return null;
      let score = 0;
      if (it.title.toLowerCase().includes(q)) score += 5;
      if (it.badge !== "Video") score += 1;
      return { it, score };
    }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 8).map((x) => x.it);
  }
  function resultHTML(list, q) {
    if (!q.trim()) return "";
    if (!list.length) return '<div class="search-result"><div><div class="search-result__title">Materi tidak ditemukan</div><div class="search-result__desc" style="white-space:normal">Silakan coba kata lain, misalnya karih, galembong, tombak, atau kumango.</div></div></div>';
    return list.map((r) => '<a class="search-result" href="' + r.url + '"><span class="search-result__badge">' + r.badge + '</span><div style="min-width:0;flex:1"><div class="search-result__title">' + r.title + '</div><div class="search-result__desc">' + stripTags(r.desc) + "</div></div></a>").join("");
  }
  function bindSearch(root) {
    $$("[data-search-box]", root).forEach((box) => {
      if (box._bound) return; box._bound = true;
      const form = $("form", box), input = $("input", box), dd = $("[data-search-dropdown]", box);
      const update = () => { const r = search(input.value); if (!dd) return; dd.innerHTML = resultHTML(r, input.value); dd.classList.toggle("is-open", !!input.value.trim()); };
      input.addEventListener("input", update);
      form.addEventListener("submit", (e) => { e.preventDefault(); const r = search(input.value); if (r.length) window.location.href = r[0].url; else { update(); showToast("Belum ketemu. Coba ketik karih, galembong, atau silek harimau."); } });
      document.addEventListener("click", (e) => { if (dd && !box.contains(e.target)) dd.classList.remove("is-open"); });
    });
  }
  function searchBoxHTML(id, ph) {
    return '<div class="search-box" data-search-box><form class="search-box__form" role="search"><input type="search" class="search-box__input" placeholder="' + ph + '" aria-label="Cari materi Silek Minangkabau" autocomplete="off"><button type="submit" class="search-box__btn" aria-label="Jalankan pencarian">' + ICON.search + '</button></form><div class="search-dropdown" data-search-dropdown></div></div>';
  }

  document.addEventListener("click", (e) => {
    const sb = e.target.closest("[data-open-search]");
    if (sb) {
      const m = openModal("Cari Materi Silek Minangkabau", '<p style="margin-bottom:16px">Mau mencari apa? Anda bisa mengetik, misalnya, <strong>karih</strong>, <strong>kurambiak</strong>, <strong>galembong</strong>, <strong>tombak</strong>, atau nama aliran seperti <strong>kumango</strong>.</p>' + searchBoxHTML("m", "Tulis kata kunci..."));
      const dd = $("[data-search-dropdown]", m);
      dd.style.position = "static"; dd.style.marginTop = "12px"; dd.style.boxShadow = "none";
      bindSearch(m);
      setTimeout(() => { const i = $("input", m); if (i) i.focus(); }, 60);
      return;
    }
    const mb = e.target.closest("[data-open-menu]");
    if (mb) {
      openModal("Daftar Halaman", '<div class="modal-links">' +
        NAV.map((n) => '<a class="modal-link" href="' + n.href + '"><b>' + n.label + "</b><span>" + n.sub + "</span></a>").join("") +
        '<h4 style="margin:12px 0 2px;font-size:1rem">Aliran Silek</h4>' +
        S.aliran.map((a) => '<a class="modal-link" href="' + a.page + '"><b>' + a.name + "</b><span>" + a.region + "</span></a>").join("") +
        '<a class="modal-link" href="sumber-gambar.html"><b>Sumber &amp; Lisensi Gambar</b><span>Asal setiap foto di website ini</span></a></div>');
      return;
    }
    const bk = e.target.closest("[data-back-btn],[data-back-link]");
    if (bk) {
      e.preventDefault();
      const fb = bk.getAttribute("data-fallback") || bk.getAttribute("href") || "index.html";
      if (bk.hasAttribute("data-back-link")) { location.href = fb; return; }
      const same = document.referrer && (location.protocol === "file:" ? document.referrer.startsWith("file:") : document.referrer.indexOf(location.hostname) !== -1);
      if (history.length > 1 && same) history.back(); else location.href = fb;
      return;
    }
    const hist = e.target.closest("[data-open-history]");
    if (hist) {
      openModal("Sejarah & Warisan Silek Minangkabau",
        imgTag("Genersi Pecinta Tradisi.jpg", "Pesilat melompat di lapangan berumput dengan bendera Merah Putih", { eager: true }) +
        '<div class="prose">' +
        "<h3>Tumbuh di nagari</h3><p>Di nagari-nagari Sumatra Barat, silek berpindah dari guru ke murid lewat tutur dan contoh. Tempat latihannya <em>sasaran</em> atau halaman <em>surau</em>. Biasanya anak muda berlatih malam hari, sesudah mengaji dan belajar adat.</p>" +
        "<h3>Cerita asal-usul</h3><p>Orang tua-tua menuturkan bahwa silek pertama kali diramu di Pariangan, Tanah Datar, pada zaman <em>Datuak Suri Dirajo</em>, kira-kira abad ke-12. Karena catatan tertulisnya amat sedikit, tahun dan nama tokoh itu lebih tepat diperlakukan sebagai warisan cerita ketimbang fakta yang sudah pasti (lihat Mid Djamal, 1986, dan artikel <em>Silek</em> di Wikipedia Indonesia).</p>" +
        "<h3>Alam takambang jadi guru</h3><p>Banyak gerak silek lahir dari kebiasaan mengamati alam. Dari sana pesilat belajar menjaga keseimbangan, bergerak tangkas, dan menahan diri. Ilmunya tidak dimaksudkan untuk menyombongkan diri. Ia dipakai menjaga kehormatan pribadi, keluarga, dan kampung halaman.</p>" +
        '<p><a class="btn btn--primary" href="silek.html" style="color:var(--cream);text-decoration:none">Kenali Lima Alirannya ' + ICON.arrow + "</a></p></div>");
    }
  });

  /* ------------------------------------------------------------ lightbox */
  let LB = { items: [], i: 0 };
  function lightbox() {
    let el = $("#lightbox");
    if (!el) {
      el = document.createElement("div");
      el.id = "lightbox"; el.className = "lightbox"; el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-label", "Pratinjau foto");
      el.innerHTML = '<button class="lightbox__btn lightbox__close" aria-label="Tutup">' + ICON.close + '</button><button class="lightbox__btn lightbox__prev" aria-label="Foto sebelumnya">' + ICON.back + '</button><img class="lightbox__img" alt=""><p class="lightbox__cap"></p><p class="lightbox__src"></p><button class="lightbox__btn lightbox__next" aria-label="Foto berikutnya">' + ICON.chev + '</button>';
      document.body.appendChild(el);
      $(".lightbox__close", el).addEventListener("click", closeLB);
      $(".lightbox__prev", el).addEventListener("click", () => stepLB(-1));
      $(".lightbox__next", el).addEventListener("click", () => stepLB(1));
      el.addEventListener("click", (e) => { if (e.target === el) closeLB(); });
      document.addEventListener("keydown", (e) => {
        if (!el.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLB(); if (e.key === "ArrowLeft") stepLB(-1); if (e.key === "ArrowRight") stepLB(1);
      });
    }
    return el;
  }
  function photoCreditHTML(m) {
    return 'Foto: <a href="' + m.page + '" target="_blank" rel="noopener">' + (m.sourceName || "Wikimedia Commons") + "</a> · " + m.license;
  }
  function showLB() {
    const el = lightbox(), it = LB.items[LB.i], m = S.img(it.img);
    const im = $(".lightbox__img", el); im.src = m.src; im.alt = it.cap;
    $(".lightbox__cap", el).textContent = it.cap;
    $(".lightbox__src", el).innerHTML = photoCreditHTML(m);
    const multi = LB.items.length > 1;
    $(".lightbox__prev", el).style.display = $(".lightbox__next", el).style.display = multi ? "grid" : "none";
  }
  function stepLB(d) { LB.i = (LB.i + d + LB.items.length) % LB.items.length; showLB(); }
  function closeLB() { lightbox().classList.remove("is-open"); syncLock(); }
  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-lb]");
    if (!g) return;
    const wrap = g.closest("[data-gallery]");
    const nodes = $$("[data-lb]", wrap);
    LB.items = nodes.map((n) => ({ img: n.getAttribute("data-img"), cap: n.getAttribute("data-cap") }));
    LB.i = nodes.indexOf(g);
    showLB(); lightbox().classList.add("is-open"); syncLock();
  });

  function galleryHTML(items) {
    return '<div class="gallery" data-gallery>' + items.map((g, i) =>
      '<button type="button" class="gallery__item reveal" style="--d:' + (i * 0.06) + 's" data-lb data-img="' + attrEsc(g.img) + '" data-cap="' + attrEsc(g.cap) + '" aria-label="Perbesar foto: ' + attrEsc(g.cap) + '">' +
      imgTag(g.img, g.cap) + '<span class="gallery__zoom" aria-hidden="true">' + ICON.zoom + '</span><span class="gallery__cap">' + g.cap + "</span></button>").join("") + "</div>";
  }

  /* ------------------------------------------------------------ komponen halaman */
  function hero(o) {
    return '<section class="hero' + (o.compact ? " hero--compact" : "") + (o.bg ? ' hero--photo" data-bg="' + attrEsc(o.bg) + '" data-focus="' + attrEsc(o.focus || "center") : "") + '">' +
      (o.bg ? "" : '<div class="hero__overlay"></div>') + '<div class="container"><div class="hero__content">' +
      (o.crumbs ? '<nav class="breadcrumb" aria-label="Breadcrumb">' + o.crumbs.map((c, i) => (c.href ? '<a href="' + c.href + '">' + c.label + "</a>" : "<span>" + c.label + "</span>") + (i < o.crumbs.length - 1 ? '<span aria-hidden="true">/</span>' : "")).join("") + "</nav>" : "") +
      (o.overline ? '<span class="overline">' + o.overline + "</span>" : "") +
      "<h1 class=\"hero__title\">" + o.title + "</h1>" +
      (o.subtitle ? '<p class="hero__subtitle">' + o.subtitle + "</p>" : "") +
      (o.intro ? '<p class="hero__intro">' + o.intro + "</p>" : "") +
      (o.extra || "") + "</div></div></section><div class=\"motif-divider\"></div>";
  }
  function sectionHeader(title, sub, center, overline) {
    return '<div class="section-header' + (center ? " section-header--center" : "") + ' reveal">' + (overline ? '<span class="overline overline--dark">' + overline + "</span>" : "") + '<h2 class="section-title">' + title + '</h2><div class="ornament-rule' + (center ? "" : " ornament-rule--left") + '"><span class="ornament-diamond"></span></div>' + (sub ? '<p class="section-subtitle">' + sub + "</p>" : "") + "</div>";
  }
  function toc(items) {
    return '<aside class="toc" aria-label="Daftar isi"><div class="toc__title">Isi Halaman</div>' + items.map((t) => '<a href="#' + t.id + '"><b>' + t.n + "</b>" + t.label + "</a>").join("") + "</aside>";
  }
  function chapter(id, letter, title, body) {
    return '<section class="chapter reveal" id="' + id + '"><div class="chapter__head"><span class="chapter__letter">' + letter + '</span><h2 class="chapter__title">' + title + '</h2></div><div class="prose">' + body + "</div></section>";
  }
  function refsHTML(refs) {
    return '<ol class="refs" style="list-style:none">' + refs.map((r) => "<li>" + (r.url ? '<a href="' + r.url + '" target="_blank" rel="noopener">' + r.label + "</a>" : r.label) + "</li>").join("") + "</ol>";
  }
  function videoHTML(vs) {
    return '<div class="video-grid">' + vs.map((v, i) =>
      '<article class="video-card reveal" style="--d:' + (i * 0.07) + 's"><a class="video-card__thumb" href="' + v.url + '" target="_blank" rel="noopener" aria-label="Tonton: ' + attrEsc(v.title) + '">' +
      '<img src="' + v.thumb + '" alt="Thumbnail: ' + attrEsc(v.title) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + FALLBACK + '\'"><span class="video-card__play">' + ICON.play + "</span></a>" +
      '<div class="video-card__body"><span class="video-card__kind">' + v.kind + '</span><h3 class="video-card__title">' + v.title + '</h3><p class="video-card__source">Sumber: ' + v.source + '</p><a class="btn btn--primary btn--sm" href="' + v.url + '" target="_blank" rel="noopener">Tonton di YouTube ' + ICON.arrow + "</a></div></article>").join("") + "</div>";
  }

  /* ------------------------------------------------------------ halaman: beranda */
  const HISTORY_SLIDES = [
    {
      title: "Beladiri Tradisi Warisa Dunia.jpg",
      alt: "Dua pesilat melompat di atas kolam dengan masjid dan marawa sebagai latar",
      label: "Atraksi silek tradisi"
    },
    {
      title: "DSC 5691 - wikimedia2020 deni dahniel silek warisan budaya indonesia.jpg",
      alt: "Pesilat memperagakan tendangan silek di depan Rumah Gadang",
      label: "Peragaan silek di nagari"
    },
    {
      title: "DSC 6955 - wikimedia2020 deni dahniel tradisi silek minagkabau.jpg",
      alt: "Atraksi silek berpasangan di halaman Istano Basa Pagaruyung diiringi pemusik tradisi",
      label: "Silek tradisi di Istano Basa Pagaruyung"
    }
  ];

  function pageHome() {
    const counts = { a: S.aliran.length, s: S.senjata.length, p: S.pakaian.length, v: S.aliran.reduce((n, a) => n + a.videos.length, 0) };
    const slidesHTML = HISTORY_SLIDES.map((sl, i) =>
      imgTag(sl.title, sl.alt, { eager: true, cls: "history-slider__slide" + (i === 0 ? " is-active" : "") })
    ).join("");
    const first = HISTORY_SLIDES[0];
    return hero({
      bg: S.hero, focus: S.heroFocus, overline: "Warisan Budaya Minangkabau", title: "Silek Minangkabau", subtitle: "Jati Diri, Kekuatan, dan Kehormatan",
      extra: searchBoxHTML("hero", "Cari karih, galembong, silek harimau...")
    }) +
      '<section id="sejarah" class="section"><div class="container"><div class="history-grid"><div class="reveal"><span class="overline overline--dark">Sejarah Singkat</span><h2 class="section-title">Sejarah Singkat<br>Silek Minangkabau</h2><div class="ornament-rule ornament-rule--left"><span class="ornament-diamond"></span></div>' +
      "<p>Jauh sebelum orang mengenalnya sebagai cabang olahraga, silek sudah diwariskan turun-temurun oleh masyarakat Minangkabau. Usia tradisi bela diri ini mencapai ratusan tahun.</p>" +
      "<p>Membela diri baru satu sisinya. Lewat silek, seorang anak muda juga ditempa wataknya: belajar disiplin, menguasai emosi, dan mendalami sisi rohani yang bersumber pada falsafah adat Minang.</p>" +
      '<p style="margin-top:24px"><button type="button" class="btn btn--primary" data-open-history>Pelajari Lebih Lanjut ' + ICON.arrow + "</button></p></div>" +
      '<figure class="history-media history-media--slider reveal" style="--d:.15s" data-history-slider>' +
      slidesHTML +
      '<figcaption class="photo-credit"><span data-slide-label>' + first.label + '</span> · <a data-slide-link href="' + S.img(first.title).page + '" target="_blank" rel="noopener">Wikimedia Commons</a></figcaption></figure></div></div></section>' +
      '<section class="section section--alt"><div class="container">' + sectionHeader("Jelajahi Warisan Silek Minangkabau", "Anda bisa mulai dari mana saja: aliran silek, senjata, atau pakaian pesilat. Setiap topik punya halaman sendiri, lengkap dengan foto asli dan sumber bacaannya.", true, "Ensiklopedia Digital") +
      '<div class="card-grid card-grid--3">' +
      exploreCard("silek.html", "Silek Harimau.jpg", "Silek Minangkabau", "Lima Aliran", "Ikuti riwayat, falsafah, dan gerak khas Harimau, Tuo, Pauh, Lintau, serta Kumango, berikut videonya.", "Buka Daftar Aliran", 0) +
      exploreCard("senjata.html", "Keris Wiki.jpg", "Senjata Tradisional", counts.s + " Senjata", "Dari karih dan kurambiak sampai kalewang: kenali bagian-bagiannya, kegunaannya, dan makna yang dibawanya.", "Buka Halaman Senjata", 0.08) +
      exploreCard("pakaian.html", "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg", "Pakaian Silek", counts.p + " Perlengkapan", "Baju hitam, celana galembong, sasampiang, dan deta: apa yang tercatat tentang pakaian para pesilat.", "Buka Halaman Pakaian", 0.16) +
      "</div></div></section>" +
      '<section class="section"><div class="container">' + sectionHeader("Lima Aliran Utama", "Silek punya banyak wajah. Tiap aliran dibentuk oleh tempat tumbuhnya, riwayatnya, dan cara pandang para gurunya.", false, "Silek Minangkabau") +
      '<div class="aliran-strip">' + S.aliran.map((a, i) => '<a class="mini-card reveal" style="--d:' + i * 0.07 + 's" href="' + a.page + '">' + imgTag(a.image, a.name) + '<span class="mini-card__label">' + a.name + "<small>Pelajari &rarr;</small></span></a>").join("") + "</div>" +
      '<p style="margin-top:32px;text-align:center" class="reveal"><a class="btn btn--outline" href="silek.html">Lihat Semua Aliran ' + ICON.arrow + "</a></p>" +
      '<div class="facts" style="margin-top:56px;grid-template-columns:repeat(auto-fit,minmax(160px,1fr))">' +
      [["Aliran silek", counts.a], ["Senjata", counts.s], ["Pakaian pesilat", counts.p], ["Video referensi", counts.v]].map((f) => '<dl class="fact reveal" style="text-align:center"><dd style="font-family:var(--font-display);font-size:2.2rem;color:var(--maroon)">' + f[1] + "</dd><dt>" + f[0] + "</dt></dl>").join("") + "</div></div></section>";
  }
  function profileHTML(p) {
    return '<aside class="profile' + (p.photo ? " profile--photo" : "") + ' reveal" id="tokoh" aria-label="Profil ' + attrEsc(p.name) + '">' +
      (p.photo ? '<figure class="profile__photo"><img src="' + S.portrait.src + '" alt="' + S.portrait.alt + '" decoding="async"><figcaption>' + S.portrait.caption + "</figcaption></figure>" : "") +
      '<div class="profile__body"><span class="overline overline--dark">' + (p.overline || "Tokoh Pendiri") + '</span><h2 class="profile__name">' + p.name + '</h2><p class="profile__alias">' + (p.sub || ("Dikenal sebagai " + p.alias)) + "</p>" +
      '<dl class="profile__rows">' + p.rows.map((r) => "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>").join("") + "</dl>" +
      '<div class="prose">' + para(p.text) + "</div></div></aside>";
  }
  function exploreCard(href, img, title, tag, desc, cta, d) {
    return '<article class="card reveal" style="--d:' + d + 's"><div class="card__media"><span class="card__tag">' + tag + "</span>" + imgTag(img, title) + '</div><div class="card__body"><h3 class="card__title">' + title + '</h3><p class="card__desc">' + desc + '</p><a class="card__cta card__link" href="' + href + '">' + cta + " " + ICON.arrow + "</a></div></article>";
  }

  /* ------------------------------------------------------------ halaman: daftar aliran */
  function pageSilek() {
    return hero({ bg: S.img("Silek Lanyah 2020 - Two men performing martial art in a stream.jpg").src, compact: true, crumbs: [{ label: "Beranda", href: "index.html" }, { label: "Silek Minangkabau" }], overline: "Silek Minangkabau", title: "Mengenal Aliran Silek Minangkabau", subtitle: "Satu warisan dengan banyak cabang" }) +
      '<section class="section section--tight"><div class="container"><div class="section-header reveal" style="max-width:860px"><p class="lead">Orang sering menyebut “silek Minang” seolah hanya ada satu. Kenyataannya ia sebuah rumpun besar yang hidup di ratusan nagari di Sumatra Barat. Setiap lembah, surau, dan perguruan punya cara sendiri dalam menurunkan ilmunya.</p>' +
      "<p style='margin-top:1em'>Hiltrud Cordes, Kirstin Pauka, dan peneliti lain mencatat sejumlah aliran utama. Sebagian dinamai menurut tempatnya, seperti Pauh, Lintau, dan Kumango. Harimau diambil dari ciri geraknya, sedangkan <em>Tuo</em> menunjuk pada silek yang dianggap paling tua. Kuda-kuda, jarak bertarung, falsafah, dan cara belajarnya bisa berbeda, namun semuanya tetap berpegang pada adat Minangkabau serta petuah <em>alam takambang jadi guru</em>.</p>" +
      "<p>Silakan pilih satu kartu di bawah. Di dalamnya ada cerita sejarah, falsafah, gerak dan teknik, foto-foto, serta video yang bisa ditonton.</p></div>" +
      '<div class="aliran-grid">' + S.aliran.map((a, i) =>
        '<article class="card reveal" style="--d:' + (i % 3) * 0.08 + 's"><div class="card__media"><span class="aliran-card__num" aria-hidden="true">0' + (i + 1) + '</span><span class="card__tag">' + a.region.split(",")[0] + "</span>" + imgTag(a.image, a.imageCaption) + '</div><div class="card__body"><h2 class="card__title">' + a.name + '</h2><p class="card__sub">' + a.tagline + '</p><p class="card__desc">' + a.cardDesc + '</p><a class="card__cta card__link" href="' + a.page + '">Pelajari Lebih Lanjut ' + ICON.arrow + "</a></div></article>").join("") + "</div>" +
      '<p class="note reveal">Soal foto: semuanya dokumentasi asli dari Wikimedia Commons. Untuk aliran yang belum punya foto khusus, kami memakai foto silek tradisi pada umumnya dan menyebutkannya di keterangan. Daftar sumbernya ada di <a href="sumber-gambar.html" style="text-decoration:underline">halaman sumber gambar</a>.</p></div></section>';
  }

  /* ------------------------------------------------------------ halaman: detail aliran */
  function pageAliran(id) {
    const a = S.aliran.find((x) => x.id === id);
    if (!a) return "<p>Aliran tidak ditemukan.</p>";
    const i = S.aliran.indexOf(a), prev = S.aliran[(i + S.aliran.length - 1) % S.aliran.length], next = S.aliran[(i + 1) % S.aliran.length];
    document.title = a.name + " | Silek Minangkabau";
    const T = [{ id: "sejarah", n: "A", label: "Pengenalan & Sejarah" }, { id: "filosofi", n: "B", label: "Filosofi & Nilai Budaya" }, { id: "gerakan", n: "C", label: "Ciri Khas Gerakan" }, { id: "teknik", n: "D", label: "Teknik & Pembelajaran" }, { id: "galeri", n: "E", label: "Dokumentasi Gerakan" }, { id: "video", n: "F", label: "Video & Referensi" }, { id: "kesimpulan", n: "G", label: "Kesimpulan" }];
    const m = S.img(a.image);
    return hero({ bg: m.src, compact: true, crumbs: [{ label: "Beranda", href: "index.html" }, { label: "Silek Minangkabau", href: "silek.html" }, { label: a.name }], overline: "Aliran Silek Minangkabau", title: a.name, subtitle: a.tagline }) +
      '<section class="section section--tight"><div class="container"><div class="detail-layout">' + toc(T) + "<div>" +
      '<dl class="facts reveal">' + a.facts.map((f) => "<div class=\"fact\"><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>").join("") + "</dl>" +
      (a.tokoh ? profileHTML(a.tokoh) : "") +
      chapter("sejarah", "A", "Pengenalan dan Sejarah", blocks(a.history)) +
      chapter("filosofi", "B", "Filosofi dan Nilai Budaya", blocks(a.filosofi)) +
      chapter("gerakan", "C", "Ciri Khas Gerakan", blocks(a.gerakan)) +
      chapter("teknik", "D", "Teknik dan Pembelajaran", blocks(a.teknik)) +
      '<section class="chapter" id="galeri"><div class="chapter__head reveal"><span class="chapter__letter">E</span><h2 class="chapter__title">Dokumentasi Gerakan</h2></div>' + galleryHTML(a.gallery) + '<p class="note">Ketuk atau klik foto untuk melihatnya lebih besar, lengkap dengan lisensinya dan tautan ke halaman asal di Wikimedia Commons. Jika keterangannya berbunyi “dokumentasi silek umum”, foto itu menggambarkan silek Minangkabau secara umum, belum tentu aliran ini.</p></section>' +
      '<section class="chapter" id="video"><div class="chapter__head reveal"><span class="chapter__letter">F</span><h2 class="chapter__title">Video dan Referensi Gerakan</h2></div><div class="prose reveal"><p>Ingin melihat ' + a.name + ' bergerak? Ada ' + a.videos.length + ' video YouTube yang membahas atau memperagakannya. Hak atas video tetap di tangan pemilik kanal, kami sekadar menautkannya untuk bahan belajar. Kalau ingin benar-benar mempelajari geraknya, datanglah berguru langsung kepada tuo silek.</p></div><div style="height:20px"></div>' + videoHTML(a.videos) + "</section>" +
      '<section class="chapter reveal" id="kesimpulan"><div class="chapter__head"><span class="chapter__letter">G</span><h2 class="chapter__title">Kesimpulan</h2></div><div class="conclusion">' + para(a.kesimpulan) + "</div></section>" +
      '<section class="chapter reveal" id="referensi"><div class="chapter__head"><span class="chapter__letter" style="font-size:1rem">Ref</span><h2 class="chapter__title">Sumber Informasi</h2></div>' + refsHTML(a.refs) + '<p class="note">Riwayat silek banyak diturunkan dari mulut ke mulut, jadi antarsumber kadang tidak sama. Perbedaan seperti itu kami tuliskan apa adanya. Kalau Anda tuo silek atau peneliti dan menemukan kekeliruan, kami senang sekali menerima koreksinya.</p></section>' +
      '<nav class="pager reveal" aria-label="Aliran lainnya"><a href="' + prev.page + '"><small>&larr; Aliran sebelumnya</small><b>' + prev.name + '</b></a><a href="' + next.page + '"><small>Aliran berikutnya &rarr;</small><b>' + next.name + "</b></a></nav>" +
      "</div></div></div></section>";
  }

  /* ------------------------------------------------------------ halaman: daftar senjata / pakaian */
  function itemCard(it, kind, d, wide) {
    const contain = kind === "pakaian" && it.id !== "sasampiang" ? " card--contain" : "";
    return '<article class="card' + (wide ? " card--wide" : "") + contain + ' reveal" style="--d:' + d + 's"><div class="card__media"><span class="card__tag">' + it.local + "</span>" + imgTag(it.image, it.name + ": " + it.imageCaption) + '</div><div class="card__body"><h2 class="card__title">' + it.name + '</h2><p class="card__desc">' + it.desc + '</p><p class="card__meta"><strong>Karakteristik:</strong> ' + it.karakter + '</p><a class="card__cta card__link" href="' + it.page + '" aria-label="Lihat detail ' + attrEsc(it.name) + '">Lihat Detail ' + ICON.arrow + "</a></div></article>";
  }
  function pageList(kind) {
    const isS = kind === "senjata";
    const list = isS ? S.senjata : S.pakaian;
    return hero({
      bg: S.img(isS ? "The Keris.jpg" : "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg").src, compact: true,
      crumbs: [{ label: "Beranda", href: "index.html" }, { label: isS ? "Senjata" : "Pakaian" }],
      overline: isS ? "Tradisi & Pusaka Bela Diri" : "Pakaian Pesilat",
      title: isS ? "Senjata Tradisional Silek Minangkabau" : "Pakaian Silek Minangkabau",
      intro: isS ? "Di tangan pesilat, senjata membawa pesan tentang keberanian, kehormatan, dan hati yang teguh." : "Baju hitam, celana galembong, sasampiang, dan deta: perlengkapan yang tercatat dalam sumber tentang silek."
    }) +
      '<section class="section section--tight"><div class="container"><div class="section-header reveal" style="max-width:820px"><p class="lead">' +
      (isS ? "Ada " + list.length + " senjata yang tercatat berkaitan dengan silek Minangkabau. Buka salah satu kartu untuk membaca asal-usulnya, bentuk dan bagiannya, kegunaannya, kaitannya dengan silek, serta maknanya."
        : "Halaman ini hanya memuat " + list.length + " perlengkapan yang tercatat sebagai pakaian pesilat. Pakaian adat Minangkabau yang tidak punya kaitan jelas dengan silek sengaja tidak dimasukkan. Pilih satu untuk membaca riwayat, bagian-bagiannya, dan catatan sumbernya.") +
      "</p></div>" +
      '<div class="card-grid card-grid--' + (list.length % 3 === 0 || list.length % 2 === 1 ? 3 : 2) + '">' + list.map((it, i) => itemCard(it, kind, (i % 3) * 0.08, list.length % 3 !== 0 && list.length % 2 === 0)).join("") + "</div>" +
      '<p class="note reveal">' + (isS ? 'Sebagian foto senjata hanya ilustrasi umum, bukan dari Minangkabau, dan hal itu kami tandai di halamannya. Semua foto diambil dari <a href="sumber-gambar.html" style="text-decoration:underline">Wikimedia Commons yang berlisensi terbuka</a>.' : 'Sumber dan keterangan masing-masing foto dicatat di <a href="sumber-gambar.html" style="text-decoration:underline">halaman sumber gambar</a>.') + "</p></div></section>";
  }

  /* ------------------------------------------------------------ halaman: detail senjata / pakaian */
  function pageItem(kind, id) {
    const isS = kind === "senjata";
    const list = isS ? S.senjata : S.pakaian;
    const it = list.find((x) => x.id === id);
    if (!it) return "<p>Halaman tidak ditemukan.</p>";
    document.title = it.name + " | " + (isS ? "Senjata" : "Pakaian") + " Silek Minangkabau";
    const m = S.img(it.image);
    const T = [{ id: "foto", n: "1", label: "Foto Utama" }, { id: "sejarah", n: "2", label: "Sejarah & Asal-usul" }, { id: "bentuk", n: "3", label: "Bentuk & Karakteristik" }, { id: "bagian", n: "4", label: "Bagian-bagian" }, { id: "fungsi", n: "5", label: isS ? "Fungsi dalam Tradisi" : "Fungsi & Kegunaan" }, { id: "silek", n: "6", label: "Hubungan dengan Silek" }, { id: "nilai", n: "7", label: isS ? "Nilai Budaya & Filosofi" : "Makna Simbolis & Filosofi" }, { id: "galeri", n: "8", label: "Galeri Foto" }, { id: "referensi", n: "9", label: "Referensi" }];
    const others = list.filter((x) => x.id !== id).slice(0, 3);
    return hero({ compact: true, crumbs: [{ label: "Beranda", href: "index.html" }, { label: isS ? "Senjata" : "Pakaian", href: isS ? "senjata.html" : "pakaian.html" }, { label: it.name }], overline: isS ? "Senjata Tradisional · " + it.local : "Pakaian Silek · " + it.local, title: it.name, intro: it.desc }) +
      '<section class="section section--tight"><div class="container"><div class="detail-layout">' + toc(T) + "<div>" +
      '<p class="reveal" style="margin-bottom:22px"><a class="btn btn--outline btn--sm" href="' + (isS ? "senjata.html" : "pakaian.html") + '" data-back-link>' + ICON.back.replace('width="22" height="22"', 'width="16" height="16"') + " Kembali ke daftar " + (isS ? "senjata" : "pakaian") + "</a></p>" +
      '<section class="chapter reveal" id="foto"><figure class="item-hero-img' + (!isS && it.id !== "sasampiang" ? " item-hero-img--contain" : "") + '">' + imgTag(it.image, it.name, { eager: true }) + "<figcaption>" + it.imageCaption + " " + photoCreditHTML(m) + "</figcaption></figure></section>" +
      chapter("sejarah", "2", "Sejarah dan Asal-usul", para(it.sejarah)) +
      chapter("bentuk", "3", "Bentuk dan Karakteristik", para(it.bentuk)) +
      '<section class="chapter reveal" id="bagian"><div class="chapter__head"><span class="chapter__letter">4</span><h2 class="chapter__title">Bagian-bagian ' + (isS ? "Senjata" : "Pakaian") + '</h2></div><div class="parts">' + it.bagian.map((b) => '<div class="part"><b>' + b[0] + "</b><span>" + b[1] + "</span></div>").join("") + "</div></section>" +
      chapter("fungsi", "5", isS ? "Fungsi dalam Tradisi Minangkabau" : "Fungsi dan Kegunaannya", para(it.fungsi)) +
      chapter("silek", "6", isS ? "Hubungannya dengan Seni Bela Diri Silek" : "Hubungan dengan Tradisi Silek Minangkabau", para(it.silek)) +
      chapter("nilai", "7", isS ? "Nilai Budaya dan Filosofi" : "Makna Simbolis dan Filosofi", para(it.nilai)) +
      '<section class="chapter" id="galeri"><div class="chapter__head reveal"><span class="chapter__letter">8</span><h2 class="chapter__title">Galeri Foto Tambahan</h2></div>' + galleryHTML(it.gallery) + '<p class="note">Buka foto untuk memperbesarnya. Sumber dan lisensinya muncul di bawah gambar.</p></section>' +
      '<section class="chapter reveal" id="referensi"><div class="chapter__head"><span class="chapter__letter">9</span><h2 class="chapter__title">Referensi dan Sumber Informasi</h2></div>' + refsHTML(it.refs) + "</section>" +
      '<h3 class="reveal" style="margin:10px 0 18px">' + (isS ? "Senjata lainnya" : "Pakaian lainnya") + '</h3><div class="card-grid card-grid--3">' + others.map((o, i) => '<article class="card reveal" style="--d:' + i * 0.08 + 's"><div class="card__media">' + imgTag(o.image, o.name) + '</div><div class="card__body"><h3 class="card__title">' + o.name + '</h3><p class="card__sub">' + o.local + '</p><a class="card__cta card__link" href="' + o.page + '">Lihat Detail ' + ICON.arrow + "</a></div></article>").join("") + "</div>" +
      "</div></div></div></section>";
  }

  /* ------------------------------------------------------------ halaman: sumber gambar */
  function pageCredits() {
    const extra = (S.extraImages || []).map((x) => '<tr><td><img src="' + x.src + '" alt="" loading="lazy"></td><td>' + x.title + "</td><td>" + x.license + "</td><td>" + x.source + "</td></tr>").join("");
    const rows = extra + S.allImages().map((m) => '<tr><td><img src="' + m.src + '" alt="" loading="lazy"></td><td>' + m.title + "</td><td>" + m.license + '</td><td><a href="' + m.page + '" target="_blank" rel="noopener">Halaman sumber</a></td></tr>').join("");
    return hero({ compact: true, bg: S.img("Beladiri Tradisi Warisa Dunia.jpg").src, crumbs: [{ label: "Beranda", href: "index.html" }, { label: "Sumber Gambar" }], overline: "Transparansi", title: "Sumber & Lisensi Gambar", intro: "Semua foto di website ini asli, diambil dari Wikimedia Commons yang berlisensi terbuka. Tak satu pun dibuat dengan generator gambar AI." }) +
      '<section class="section section--tight"><div class="container"><div class="prose reveal" style="max-width:860px;margin-bottom:30px"><p>Berkas foto tersimpan di folder <code>assets/img</code>. Tabel di bawah mencantumkan tautan ke halaman aslinya di Wikimedia Commons beserta lisensinya (CC BY, CC BY-SA, CC0, atau domain publik). Untuk CC BY dan CC BY-SA, nama fotografer wajib disebut, dan Anda bisa melihatnya di halaman sumber masing-masing.</p>' +
      "<p><strong>Foto utama beranda:</strong> untuk sementara dipakai foto dokumentasi dari Wikimedia Commons (berkas <code>assets/img/hero.jpg</code>, aslinya <em>Wikimedia2020 deni dahniel atraksi silek minagkabau.jpg</em>, CC BY-SA 4.0). Kalau berkas itu diganti dengan foto lain bernama sama, beranda langsung memakainya.</p>" +
      "<p><strong>Video:</strong> seluruhnya berupa tautan ke YouTube, dan hak ciptanya tetap milik kanal masing-masing.</p></div>" +
      '<div class="table-scroll reveal"><table class="credit-table"><thead><tr><th>Foto</th><th>Judul berkas Commons</th><th>Lisensi</th><th>Sumber</th></tr></thead><tbody>' + rows + "</tbody></table></div></div></section>";
  }

  /* ------------------------------------------------------------ animasi & interaksi */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px 6% 0px", threshold: 0 });
    els.forEach((e) => io.observe(e));
  }
  function initToc() {
    const toc = $(".toc");
    if (!toc) return;
    // Di layar kecil daftar isi samping disembunyikan; sebagai gantinya ada deretan tombol bagian yang menempel di bawah header.
    const content = toc.nextElementSibling;
    if (content) {
      const chips = document.createElement("nav");
      chips.className = "chip-nav"; chips.setAttribute("aria-label", "Loncat ke bagian");
      chips.innerHTML = $$("a", toc).map((a) => '<a href="' + a.getAttribute("href") + '">' + a.innerHTML + "</a>").join("");
      content.insertBefore(chips, content.firstChild);
    }
    const links = $$(".toc a, .chip-nav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = {}; links.forEach((l) => { const id = l.getAttribute("href").slice(1); (map[id] = map[id] || []).push(l); });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!(en.isIntersecting && map[en.target.id])) return;
      links.forEach((l) => l.classList.remove("is-active"));
      map[en.target.id].forEach((l) => l.classList.add("is-active"));
      const chip = map[en.target.id].find((l) => l.closest(".chip-nav")), bar = chip && chip.parentNode;
      if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
    }), { rootMargin: "-20% 0px -65% 0px" });
    Object.keys(map).forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* ------------------------------------------------------------ latar diam & navbar */
  /* Satu lapisan fixed setinggi hero. Tidak ada kerja apa pun saat scroll, sehingga tidak bisa bergeser atau berkedip. */
  function initPageBackground() {
    const h = $(".hero--photo");
    if (!h) return;
    const layer = document.createElement("div");
    layer.className = "page-bg";
    layer.setAttribute("aria-hidden", "true");
    layer.style.backgroundImage = "url(\"" + h.getAttribute("data-bg") + "\")";
    layer.style.backgroundPosition = h.getAttribute("data-focus") || "center";
    document.body.insertBefore(layer, document.body.firstChild);
    const fit = () => { layer.style.height = Math.ceil(h.offsetTop + h.offsetHeight) + "px"; };
    fit();
    if ("ResizeObserver" in window) new ResizeObserver(fit).observe(h);
    window.addEventListener("resize", fit);
  }
  function initNavScroll() {
    const b = document.body;
    b.classList.toggle("no-hero", !$(".hero"));
    let waiting = false;
    const update = () => { waiting = false; b.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener("pageshow", update);
    update();
  }

  function initHistorySlider() {
    const box = $("[data-history-slider]");
    if (!box) return;
    const slides = $$(".history-slider__slide", box);
    const creditEl = $(".photo-credit", box);
    const labelEl = $("[data-slide-label]", box);
    const linkEl = $("[data-slide-link]", box);
    if (slides.length < 2) return;

    let idx = 0, timer = null, paused = false;
    const show = (next) => {
      const prev = idx;
      idx = (next + slides.length) % slides.length;
      if (prev === idx) return;

      slides.forEach((el, i) => {
        el.classList.remove("is-active", "is-prev");
        if (i === prev) el.classList.add("is-prev");
      });
      // Paksa reflow pada slide baru agar transisi opacity & scale selalu mulai halus dari awal
      const incoming = slides[idx];
      void incoming.offsetWidth;
      incoming.classList.add("is-active");

      const meta = HISTORY_SLIDES[idx];
      if (creditEl && labelEl && linkEl) {
        creditEl.classList.add("is-fading");
        setTimeout(() => {
          labelEl.textContent = meta.label;
          linkEl.href = S.img(meta.title).page;
          creditEl.classList.remove("is-fading");
        }, 280);
      }
    };
    const start = () => {
      stop();
      timer = setInterval(() => { if (!paused && !document.hidden) show(idx + 1); }, 3000);
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    box.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch") paused = true; });
    box.addEventListener("pointerleave", () => { paused = false; });
    start();
  }

  /* ------------------------------------------------------------ boot */
  function boot() {
    const b = document.body, page = b.dataset.page, app = $("#app");
    renderChrome();
    let html = "";
    if (page === "home") html = pageHome();
    else if (page === "silek") html = pageSilek();
    else if (page === "aliran") html = pageAliran(b.dataset.id);
    else if (page === "senjata-list") html = pageList("senjata");
    else if (page === "pakaian-list") html = pageList("pakaian");
    else if (page === "senjata-detail") html = pageItem("senjata", b.dataset.id);
    else if (page === "pakaian-detail") html = pageItem("pakaian", b.dataset.id);
    else if (page === "credits") html = pageCredits();
    app.innerHTML = html;
    initPageBackground();
    initNavScroll();
    bindSearch(document);
    initReveal();
    initToc();
    initHistorySlider();
    // pastikan lompatan hash (mis. #video) tetap pas setelah render
    if (location.hash && $(location.hash)) setTimeout(() => $(location.hash).scrollIntoView(), 80);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();





