/**
 * Data pakaian pesilat. Setiap entri memuat 10 komponen halaman detail.
 * Hanya perlengkapan yang tercatat dalam sumber tentang silek yang dimuat di sini.
 * Rujukan utama: Wikipedia Indonesia, artikel "Silek" dan "Silat Harimau".
 * Bila sumber tidak menguraikan sebuah hal (misalnya makna simbolik), halaman menyatakannya terus terang.
 */
(function (S) {
  const REF_SILEK = { label: "Wikipedia Indonesia, “Silek” (pakaian silek, syarat berguru)", url: "https://id.wikipedia.org/wiki/Silek" };
  const REF_HARIMAU = { label: "Wikipedia Indonesia, “Silat Harimau” (pakaian silek tradisi dan silek olahraga)", url: "https://id.wikipedia.org/wiki/Silat_Harimau" };
  const REF_BUSANA = { label: "Wikipedia Indonesia, “Busana tradisional Minangkabau” (istilah sasampiang)", url: "https://id.wikipedia.org/wiki/Busana_tradisional_Minangkabau" };

  S.pakaian = [
    /* ------------------------------------------------ BAJU HITAM */
    {
      id: "baju-hitam", page: "pakaian-baju-hitam.html",
      name: "Baju Hitam", local: "Pakaian latihan pesilat",
      image: "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg",
      imageCaption: "Rombongan pesilat berseragam hitam dengan aksen emas, versi olahraga Silek Harimau.",
      desc: "Baju hitam yang lazim dikenakan pesilat saat berlatih dan tampil, dari silek tradisi sampai versi olahraga.",
      karakter: "Serba hitam. Pada seragam olahraga ada aksen emas di lengan.",
      sejarah: [
        "Wikipedia Indonesia mencatat bahwa pakaian silek umumnya berwarna hitam. Setelan ini dikenal dengan sebutan <em>endong</em> atau <em>galembong</em>, dan dianggap tahan terpaan. Silek Harimau, yang dibahas lebih rinci dalam artikel tersendiri, membedakan dua macam pakaian: pakaian silek tradisi dan pakaian silek olahraga.",
        "Kapan dan dari mana tepatnya potongan baju ini bermula belum ditemukan dalam catatan tertulis yang kami baca. Karena silek diwariskan lewat tutur, bentuknya juga mungkin berbeda dari satu perguruan ke perguruan lain."
      ],
      bentuk: [
        "Pada silek tradisi, warnanya hitam seluruhnya. Pada silek olahraga, bajunya tetap hitam tetapi diberi hiasan keemasan di lengan, sedangkan ujung celananya mendapat aksen yang sama (Wikipedia Indonesia, <em>Silat Harimau</em>). Foto di halaman ini menunjukkan versi olahraga itu."
      ],
      bagian: [
        ["Baju hitam", "Bagian atas dari setelan pesilat, berwarna hitam."],
        ["Aksen emas", "Hiasan di lengan baju pada seragam silek olahraga."],
        ["Pasangannya", "Celana hitam (<em>galembong</em>) dan kain samping. Keduanya punya halaman sendiri."]
      ],
      fungsi: [
        "Baju ini dipakai ketika berlatih dan tampil. Dalam adat berguru dikenal juga <em>endong sapatagak</em>, yaitu baju silat satu stel yang dibawa calon murid sebagai salah satu syarat. Menurut Wikipedia Indonesia, seorang guru memerlukan pakaian silat yang baik untuk melatih muridnya sampai tamat, jadi murid sepatutnya menyiapkan seragam latihan itu bagi gurunya."
      ],
      silek: [
        "Di sasaran, pakaian hitam menjadi pemandangan yang akrab, baik pada silek tradisi maupun pada seragam perguruan masa kini. Sumber yang ada menyebut pakaian hitam dianggap tahan terpaan, tanpa menguraikan lebih jauh apa maksudnya."
      ],
      nilai: [
        "Catatan yang kami temukan tidak menguraikan lambang atau makna filosofis dari warna hitam pada pakaian silek, sehingga halaman ini tidak menambahkan tafsir tanpa sumber. Nilai yang tercatat jelas ada pada kebiasaan berguru: murid menyediakan seragam bagi gurunya sebagai bentuk hormat."
      ],
      gallery: [
        { img: "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg", cap: "Seragam silek olahraga: baju dan celana hitam dengan aksen emas." }
      ],
      refs: [REF_SILEK, REF_HARIMAU]
    },

    /* ------------------------------------------------ GALEMBONG */
    {
      id: "galembong", page: "pakaian-galembong.html",
      name: "Celana Galembong", local: "Endong / galembong",
      image: "Basilek.jpg",
      imageCaption: "Pesilat bercelana hitam longgar saat berlatih berpasangan.",
      desc: "Celana hitam khas pakaian silek yang pesaknya dibuat rendah.",
      karakter: "Hitam, longgar, pesak (pisak) rendah.",
      sejarah: [
        "Sebutan <em>galembong</em> atau <em>endong</em> merujuk pada pakaian silek berwarna hitam. Wikipedia Indonesia menulis bahwa pakaian ini dianggap tahan terpaan dan bagian celananya, yang disebut pisak (pesak), dibuat rendah.",
        "Asal usul potongan ini belum dijelaskan dalam sumber yang kami baca. Yang bisa dipastikan hanyalah kedudukannya sebagai bagian dari pakaian silek tradisi."
      ],
      bentuk: [
        "Pesak yang rendah adalah ciri yang dicatat sumber. Pada foto, celana pesilat tampak longgar dan berwarna hitam. Seragam olahraga Silek Harimau menambahkan aksen emas pada ujung celananya (Wikipedia Indonesia, <em>Silat Harimau</em>)."
      ],
      bagian: [
        ["Pinggang", "Bagian atas celana, tempat kain samping dikenakan."],
        ["Pesak (pisak) rendah", "Ciri yang disebut Wikipedia Indonesia untuk pakaian silek."],
        ["Ujung celana", "Pada seragam olahraga diberi aksen emas."]
      ],
      fungsi: [
        "Celana ini dikenakan bersama baju hitam ketika berlatih dan tampil. Dalam setelan tradisinya ia juga menjadi pasangan dari kain samping."
      ],
      silek: [
        "Silek mengenal tiga tingkat posisi: tinggi, rendah, dan sangat rendah. Posisi yang paling rendah banyak dipakai pada Silek Harimau (Wikipedia Indonesia, <em>Silek</em>). Sumber tidak menyatakan bahwa pesak rendah dibuat khusus untuk itu. Namun wajar bila keduanya dikaitkan, sebab pesilat yang sering merendah dan membuka kaki tentu butuh celana yang tidak menghalangi gerak."
      ],
      nilai: [
        "Seperti pada baju hitam, sumber yang kami temukan tidak merinci lambang filosofis celana galembong. Yang tercatat adalah anggapan bahwa pakaian hitam ini tahan terpaan, dan halaman ini berhenti pada keterangan itu."
      ],
      gallery: [
        { img: "Basilek.jpg", cap: "Celana hitam longgar dengan list di ujungnya, tampak saat berlatih basilek." }
      ],
      refs: [REF_SILEK, REF_HARIMAU]
    },

    /* ------------------------------------------------ KAIN SAMPING */
    {
      id: "kain-samping", page: "pakaian-kain-samping.html",
      name: "Kain Samping", local: "Kain di pinggang",
      image: "Kain Samping Songket Lelaki.jpg",
      imageCaption: "Kain samping tenun berhias motif. Contoh kain samping, bukan koleksi khusus pesilat.",
      desc: "Kain yang dililitkan di pinggang pada pakaian silek tradisi, dikenakan bersama baju dan celana hitam.",
      karakter: "Kain pendek di pinggang, dililit di luar celana.",
      sejarah: [
        "Wikipedia Indonesia menyebut kain samping sebagai kelengkapan pakaian Silek Harimau tradisi, bersama pakaian hitam yang disebut endong atau galembong. Dalam bahasa Minang, kain semacam ini dikenal pula dengan nama <a href='pakaian-sasampiang.html'><em>sasampiang</em></a> atau <em>sisampiang</em>. Artikel tentang busana tradisional Minangkabau memakai istilah <em>sasampiang</em> untuk kain merah pada pakaian penghulu.",
        "Apakah pesilat di semua perguruan memakai istilah yang sama, dan sejak kapan kain samping menjadi bagian pakaian silek, belum diuraikan secara rinci dalam sumber yang kami baca."
      ],
      bentuk: [
        "Kain samping dililitkan di pinggang dan jatuh di atas paha, dikenakan di luar celana hitam. Warna dan motifnya bisa berbeda-beda. Foto di halaman ini memperlihatkan kain tenun berhias benang keemasan sebagai contoh kainnya; kain yang dipakai pesilat bisa berbeda."
      ],
      bagian: [
        ["Kain", "Selembar kain yang dililitkan di pinggang."],
        ["Lilitan", "Kain dibelitkan mengelilingi pinggang, di luar celana."],
        ["Ujung kain", "Sisa kain di satu sisi yang ikut bergerak ketika pesilat bergerak."]
      ],
      fungsi: [
        "Kain samping melengkapi setelan pakaian silek tradisi. Pada pesilat Harimau, ia dipakai bersama baju dan celana hitam (Wikipedia Indonesia, <em>Silat Harimau</em>)."
      ],
      silek: [
        "Kain samping dikenakan pesilat bersama baju dan celana hitam. Catatan yang ada belum menjelaskan apakah kain ini tetap dipakai pada latihan harian atau terutama untuk tampil, jadi halaman ini tidak menyimpulkannya."
      ],
      nilai: [
        "Sumber yang kami telusuri tidak menguraikan makna simbolik kain samping pada pakaian silek. Karena itu halaman ini sengaja tidak menambahkan tafsir yang tidak bisa dirujuk."
      ],
      gallery: [
        { img: "Kain Samping Songket Lelaki.jpg", cap: "Kain samping tenun dengan motif berpola berulang." },
        { img: "Tenunan songket khas Minangkabau.jpg", cap: "Kain tenun khas Sumatera Barat, contoh tenunan Minangkabau." }
      ],
      refs: [REF_HARIMAU, REF_BUSANA, REF_SILEK]
    },

    /* ------------------------------------------------ SASAMPIANG */
    {
      id: "sasampiang", page: "pakaian-sasampiang.html",
      name: "Sasampiang", local: "Sesamping / sisampiang",
      image: "Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401948.tiff",
      imageCaption: "Pemuda Minangkabau berbusana adat sekitar 1935, dengan sisampiang di pinggang dan salempang di bahu (koleksi KITLV).",
      desc: "Kain adat yang dililitkan di pinggang pada busana penghulu, biasanya berwarna merah. Dalam bahasa Minang juga disebut sesamping atau sisampiang.",
      karakter: "Kain di pinggang, lazimnya merah, kadang diberi benang makau.",
      sejarah: [
        "Menurut Wikipedia Indonesia, sasampiang (sesamping) adalah selembar kain yang dikenakan seperti pada pakaian baju teluk belanga. Ia termasuk busana penghulu, yaitu pemimpin kaum dalam adat Minangkabau. Kain ini lazimnya berwarna merah.",
        "Dari mana asal bentuknya dan sejak kapan dipakai belum diuraikan dalam sumber yang kami baca. Foto tertua di halaman ini berasal dari koleksi KITLV, diperkirakan sekitar tahun 1935, dan menunjukkan bahwa busana semacam itu sudah dikenakan pada masa itu."
      ],
      bentuk: [
        "Sasampiang berupa selembar kain yang dililitkan di pinggang. Wikipedia Indonesia menyebut warnanya biasanya merah, kadang diberi benang makau (benang berwarna-warni) dalam ukuran kecil-kecil, dan panjangnya sampai ke lutut. Pada foto, kain di pinggang tampak bermotif geometris, sedangkan kain lain disampirkan di bahu sebagai salempang."
      ],
      bagian: [
        ["Kain", "Selembar kain yang dililitkan di pinggang."],
        ["Warna merah", "Warna yang lazim dipakai, dalam adat dikaitkan dengan keberanian."],
        ["Benang makau", "Benang berwarna-warni berukuran kecil yang kadang menghiasi kain."],
        ["Panjang sampai lutut", "Ukuran yang disebut dalam keterangan adat."]
      ],
      fungsi: [
        "Sasampiang menjadi bagian dari busana penghulu yang dipakai pada acara adat. Ia dikenakan bersama baju, celana, dan penutup kepala yang serasi."
      ],
      silek: [
        "Sumber tentang silek (Wikipedia Indonesia, <em>Silat Harimau</em>) menyebut kain samping sebagai kelengkapan pakaian silek tradisi, sedangkan istilah sasampiang dipakai untuk kain pada busana penghulu. Karena istilahnya berdekatan, halaman <a href='pakaian-kain-samping.html'>Kain Samping</a> menyinggungnya, tetapi sumber yang kami baca tidak menyatakan bahwa keduanya sama. Wikipedia juga mengutip ungkapan adat yang menyebut <a href='senjata-karih.html'>karih</a> bersama sampiang, tanpa menjelaskan kaitannya dengan latihan silek."
      ],
      nilai: [
        "Wikipedia Indonesia menguraikan makna adatnya. Warna merah menyatakan penghulu yang berani. Benang makau melambangkan ilmu dan keberanian di atas kebenaran dalam nagari. Kain yang indah menandakan hati yang kaya, dan panjangnya yang sampai lutut menandakan penghulu yang rendah hati di hadapan kebenaran. Makna ini milik adat penghulu, bukan keterangan khusus tentang silek."
      ],
      gallery: [
        { img: "Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401948.tiff", cap: "Sisampiang dan salempang pada busana adat, sekitar 1935 (KITLV)." },
        { img: "Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401949.tiff", cap: "Foto lain dari seri yang sama: sisampiang di pinggang, salempang di bahu (KITLV)." }
      ],
      refs: [REF_BUSANA, REF_HARIMAU, REF_SILEK]
    },

    /* ------------------------------------------------ DETA */
    {
      id: "deta", page: "pakaian-deta.html",
      name: "Deta", local: "Ikat kepala",
      image: "Saluak.jpg",
      imageCaption: "Deta (saluak) Minangkabau dari kain bermotif yang sudah dibentuk. Contoh bentuk umum ikat kepala adat.",
      desc: "Ikat kepala dari kain yang dilipat dan dililit. Pada Silek Harimau tradisi dikenal deta harimau, yang ujungnya menyerupai telinga harimau.",
      karakter: "Kain dililit di kepala. Pada deta harimau ujungnya mencuat seperti telinga.",
      sejarah: [
        "Deta, yang juga ditulis destar, adalah penutup kepala dari selembar kain yang dilipat dan dililitkan. Dalam dunia silek, Wikipedia Indonesia mencatat bahwa sebagian tuo silek menganjurkan pakaian sehari-hari yang disertai ikat kepala (<em>kabek kapalo</em>) sebagai bentuk penghormatan. Penutup kepala sejenis dikenal pula di dunia Melayu dengan nama tanjak.",
        "Untuk Silek Harimau tradisi, artikel <em>Silat Harimau</em> di Wikipedia Indonesia menyebut pakaian hitam (endong atau galembong) yang dilengkapi kain samping dan <em>deta harimau</em>, yaitu ikatan kepala yang menyerupai telinga harimau. Asal-usul bentuk ini dan sejak kapan ia dipakai pesilat belum diuraikan dalam sumber yang kami baca."
      ],
      bentuk: [
        "Deta dibuat dari kain yang dilipat lalu dililit, sehingga bentuk akhirnya bergantung pada cara melipatnya. Pada deta harimau, ujung kain dibuat mencuat sehingga tampak seperti telinga harimau. Foto di halaman ini memperlihatkan deta Minangkabau dari kain bermotif dan sebuah deta ceremonial dari kayu di museum."
      ],
      bagian: [
        ["Kain dasar", "Kain yang menjadi bahan pokok ikat kepala."],
        ["Lipatan dan lilitan", "Cara melipat dan membelit kain menentukan bentuk akhir."],
        ["Ujung mencuat", "Pada deta harimau, ujungnya menyerupai telinga harimau."]
      ],
      fungsi: [
        "Deta dikenakan bersama pakaian silek tradisi, terutama ketika tampil. Dalam latihan, Wikipedia Indonesia menulis bahwa sebagian tuo silek menganjurkan ikat kepala sebagai tanda hormat, tanpa mewajibkannya bagi semua perguruan."
      ],
      silek: [
        "Pada Silek Harimau tradisi, deta harimau melengkapi setelan hitam dan kain samping. Silek Harimau meniru gerak dan watak harimau, sehingga ujung deta yang menyerupai telinga harimau sejalan dengan identitas itu. Sumber yang kami baca tidak menjelaskan maknanya secara eksplisit, jadi hubungan ini sebaiknya dibaca sebagai kesesuaian, bukan keterangan resmi."
      ],
      nilai: [
        "Nilai yang tercatat jelas adalah penghormatan: ikat kepala dianjurkan sebagian tuo silek sebagai wujud hormat. Makna simbolik lipatan atau bentuk deta tidak diuraikan dalam sumber tentang silek yang kami baca, sehingga halaman ini tidak menambahkan tafsir tanpa rujukan."
      ],
      gallery: [
        { img: "Saluak.jpg", cap: "Saluak (deta) Minangkabau yang sudah dibentuk. Contoh bentuk umum, bukan khusus silek." },
        { img: "Lyon 2e - Musée des Confluences - Le monde en tête, la donation Antoine de Galbert (2019) - Coiffe cérémonielle d'homme, saluak deta batimbo kayu.jpg", cap: "Deta ceremonial Minangkabau berbahan kayu, awal abad ke-20 (koleksi Musée des Confluences, Lyon)." }
      ],
      refs: [REF_SILEK, REF_HARIMAU, REF_BUSANA]
    }
  ];
})(window.SILEK);
