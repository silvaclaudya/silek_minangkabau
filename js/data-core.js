/**
 * Data inti: registry foto (sumber & lisensi) dan helper.
 * Semua foto adalah foto/dokumen asli dari Wikimedia Commons (bukan gambar AI).
 * Setiap berkas disimpan lokal di assets/img/ dan halaman sumbernya dicatat di sini.
 */
window.SILEK = window.SILEK || {};

(function (S) {
  // [judul berkas di Wikimedia Commons, lisensi]
  const REGISTRY = [
    ["Silek Harimau.jpg", "CC BY-SA 4.0"],
    ["Silek Harimau Minangkabau.jpg", "CC BY-SA 4.0"],
    ["DOK07383 - Copy.jpg", "CC BY-SA 4.0"],
    ["Foto tempat latihan agam 2.jpg", "CC BY-SA 4.0"],
    ["Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg", "CC BY-SA 4.0"],
    ["SILEK TUO.jpg", "CC BY-SA 4.0"],
    ["Basilek.jpg", "CC BY-SA 4.0"],
    ["Basilek3.jpg", "CC BY-SA 4.0"],
    ["RKM 2781.jpg", "CC BY-SA 4.0"],
    ["RKM 7365.jpg", "CC BY-SA 4.0"],
    ["Silek Lanyah 2020 - Two men performing martial art in a stream.jpg", "CC BY-SA 4.0"],
    ["Sasaran Silek Lintau Rajo Adat Buo - 2024.jpg", "CC BY 4.0"],
    ["SilekLintauAnggunKurniawan.jpg", "CC BY-SA 4.0"],
    ["DevinaswitaSilekSingoBarantai.jpg", "CC BY-SA 4.0"],
    ["Surau Kumango Padang.jpg", "CC BY-SA 4.0"],
    ["Surau Subarang Syekh Abdurrahman Al-Khalidi.jpg", "CC BY-SA 4.0"],
    ["Silek galombang.jpg", "CC BY-SA 4.0"],
    ["Silek Jarami.jpg", "CC BY-SA 4.0"],
    ["Aksi Sang Pesilat Tradisi.jpg", "CC BY-SA 4.0"],
    ["Beladiri Tradisi Warisa Dunia.jpg", "CC BY-SA 4.0"],
    ["Belajar Tadisi Beladiri.jpg", "CC BY-SA 4.0"],
    ["Genersi Pecinta Tradisi.jpg", "CC BY-SA 4.0"],
    ["Silek Tradisi Minangkabau.jpg", "CC BY-SA 4.0"],
    ["Silek Minangkabau.jpg", "CC BY-SA 4.0"],
    ["Beladiri Tradisi Rang Minangkabau.jpg", "CC BY-SA 4.0"],
    ["Wikimedia2020 deni dahniel atraksi silek minagkabau.jpg", "CC BY-SA 4.0"],
    ["Silek Lanyah padang panjang.jpg", "CC BY-SA 4.0"],
    ["Silek Linyah ( Silat Lumpur ).jpg", "CC BY-SA 4.0"],
    ["DSC 6955 - wikimedia2020 deni dahniel tradisi silek minagkabau.jpg", "CC BY-SA 4.0"],
    ["DSC 5691 - wikimedia2020 deni dahniel silek warisan budaya indonesia.jpg", "CC BY-SA 4.0"],
    ["Keris Wiki.jpg", "CC0"],
    ["The Keris.jpg", "CC BY-SA 4.0"],
    ["Kurambiak Minang.jpg", "CC BY-SA 4.0"],
    ["Badik.jpg", "CC BY-SA 3.0"],
    ["Karambit.jpg", "CC0"],
    ["Ruduih Sumatera Barat.jpg", "CC BY-SA 4.0"],
    ["Makam Siti Manggopoh.jpg", "Public domain"],
    ["Sword (Klewang) MET 36.25.1395 001 Mar2017.jpg", "CC0"],
    ["Tombak berburu 05.jpg", "CC BY-SA 4.0"],
    ["Tombak 2.jpg", "CC BY 4.0"],
    ["Tanjak 4.jpg", "CC BY-SA 4.0", "tanjak_4.jpg"],
    ["COLLECTIE TROPENMUSEUM Een opgemaakte gebatikte hoofddoek TMnr 1244-16.jpg", "CC BY-SA 3.0", "saluak_tropenmuseum_1244_16.jpg"],
    ["Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401948.tiff", "CC BY 4.0", "sisampiang_kitlv_1401948.jpg"],
    ["Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401949.tiff", "CC BY 4.0", "sisampiang_kitlv_1401949.jpg"],
    ["Lyon 2e - Musée des Confluences - Le monde en tête, la donation Antoine de Galbert (2019) - Coiffe cérémonielle d'homme, saluak deta batimbo kayu.jpg", "CC0"],
    ["Kain Samping Songket Lelaki.jpg", "CC BY-SA 4.0"],
    ["Tenunan songket khas Minangkabau.jpg", "Public domain"],
    ["Museum Adityawarman 2022 70.jpg", "CC BY-SA 4.0"],
    ["Baju pengulu.jpg", "CC BY-SA 4.0"],
    ["Deta silek gubernur.jpg", "CC BY-SA 4.0"],
    ["Penghulu adat minangkabau.jpg", "CC BY-SA 4.0"],
    ["Pertunjukan randai di halaman Istano Basa Pagaruyung.jpg", "CC BY-SA 4.0"],
    ["Rumah Gadang Dt Rajo Penghulu Lintau 01.jpg", "CC BY-SA 4.0"],
  ];

  const MAP = {};
  REGISTRY.forEach(([title, license, file]) => {
    const local = file || title.replace(/[^\w.\-]/g, "_").toLowerCase();
    MAP[title] = {
      title,
      license,
      src: "assets/img/" + local,
      page: "https://commons.wikimedia.org/wiki/File:" + encodeURIComponent(title.replace(/ /g, "_"))
    };
  });

  MAP["Celana Galembong Minangkabau"] = {
    title: "Celana Galembong Minangkabau",
    license: "Hak cipta pemilik foto produk",
    sourceName: "Katalog Shopee Indonesia",
    src: "assets/img/celana_galembong.jpg",
    page: "https://down-id.img.susercontent.com/file/id-11134207-7r98t-lv1v822lk85900"
  };

  /** Ambil objek foto berdasarkan judul berkas Commons. */
  S.img = function (title) {
    return MAP[title] || { title, license: "", src: "assets/img/hero.jpg", page: "#" };
  };

  S.heroFocus = "72% 50%"; // titik fokus foto banner (pesilat berada di sisi kanan)
  // Foto di luar Wikimedia Commons: kiriman pengelola website (sumber asli belum diketahui).
  S.portrait = {
    src: "assets/img/syekh-abdurrahman-khalidi.jpg",
    alt: "Lukisan potret Syekh Abdurrahman al-Khalidi",
    caption: "Lukisan potret Syekh Abdurrahman al-Khalidi"
  };
  S.extraImages = [
    { src: S.portrait.src, title: "Lukisan potret Syekh Abdurrahman al-Khalidi", license: "Belum diketahui", source: "Kiriman pengelola website; sumber asli belum dicantumkan" },
    { src: "assets/img/celana_galembong.jpg", title: "Celana Galembong Minangkabau (pesak rendah)", license: "Hak cipta pemilik produk", source: '<a href="https://down-id.img.susercontent.com/file/id-11134207-7r98t-lv1v822lk85900" target="_blank" rel="noopener">Katalog Shopee Indonesia</a>' }
  ];
  S.hero = "assets/img/hero.jpg"; // GANTI berkas ini dengan foto utama milik Anda (nama berkas sama).

  S.allImages = function () { return REGISTRY.map((r) => MAP[r[0]]); };
})(window.SILEK);
