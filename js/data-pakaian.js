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
      image: "Baju pengulu.jpg",
      imageCaption: "Baju hitam tradisional Minangkabau (baju penghulu) berhias sulaman, ditampilkan tersendiri.",
      desc: "Baju hitam yang lazim dikenakan pesilat saat berlatih dan tampil, dari silek tradisi sampai versi olahraga.",
      karakter: "Serba hitam. Pada seragam olahraga ada aksen emas di lengan.",
      sejarah: [
        "Wikipedia Indonesia mencatat bahwa pakaian silek umumnya berwarna hitam. Setelan ini dikenal dengan sebutan <em>endong</em> atau <em>galembong</em>, dan dianggap tahan terpaan. Silek Harimau, yang dibahas lebih rinci dalam artikel tersendiri, membedakan dua macam pakaian: pakaian silek tradisi dan pakaian silek olahraga.",
        "Kapan dan dari mana tepatnya potongan baju ini bermula belum ditemukan dalam catatan tertulis yang kami baca. Karena silek diwariskan lewat tutur, bentuknya juga mungkin berbeda dari satu perguruan ke perguruan lain."
      ],
      bentuk: [
        "Pada silek tradisi, warnanya hitam seluruhnya. Pada silek olahraga, bajunya tetap hitam tetapi diberi hiasan keemasan di lengan, sedangkan ujung celananya mendapat aksen yang sama (Wikipedia Indonesia, <em>Silat Harimau</em>). Foto utama di halaman ini memperlihatkan baju hitam adat Minangkabau secara tersendiri, sedangkan foto pada galeri menampilkan contoh seragam olahraga Silek Harimau."
      ],
      bagian: [
        ["Baju hitam", "Bagian atas dari setelan pesilat, berwarna hitam."],
        ["Aksen emas", "Hiasan di lengan baju pada seragam silek olahraga."],
        ["Pasangannya", "Celana hitam (<em>galembong</em>) dan <em>sasampiang</em> (kain samping). Keduanya punya halaman sendiri."]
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
        { img: "Baju pengulu.jpg", cap: "Baju hitam adat Minangkabau (baju penghulu) ditampilkan tersendiri." },
        { img: "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg", cap: "Contoh pemakaian seragam silek olahraga: baju dan celana hitam dengan aksen emas." }
      ],
      refs: [REF_SILEK, REF_HARIMAU]
    },

    /* ------------------------------------------------ GALEMBONG */
    {
      id: "galembong", page: "pakaian-galembong.html",
      name: "Celana Galembong", local: "Endong / galembong",
      image: "Celana Galembong Minangkabau",
      imageCaption: "Celana galembong hitam khas Minangkabau dengan potongan pesak rendah dan lis keemasan di ujung kaki.",
      desc: "Celana hitam khas pakaian silek yang pesaknya dibuat rendah.",
      karakter: "Hitam, longgar, pesak (pisak) rendah.",
      sejarah: [
        "Sebutan <em>galembong</em> atau <em>endong</em> merujuk pada pakaian silek berwarna hitam. Wikipedia Indonesia menulis bahwa pakaian ini dianggap tahan terpaan dan bagian celananya, yang disebut pisak (pesak), dibuat rendah.",
        "Asal usul potongan ini belum dijelaskan dalam sumber yang kami baca. Yang bisa dipastikan hanyalah kedudukannya sebagai bagian dari pakaian silek tradisi."
      ],
      bentuk: [
        "Pesak yang rendah dan potongan paha yang longgar merupakan ciri utama yang dicatat sumber, seperti terlihat pada foto celana galembong hitam di halaman ini. Seragam olahraga Silek Harimau juga menambahkan aksen emas pada ujung celananya (Wikipedia Indonesia, <em>Silat Harimau</em>)."
      ],
      bagian: [
        ["Pinggang", "Bagian atas celana, tempat sasampiang dikenakan."],
        ["Pesak (pisak) rendah", "Ciri yang disebut Wikipedia Indonesia untuk pakaian silek."],
        ["Ujung celana", "Pada seragam olahraga diberi aksen emas."]
      ],
      fungsi: [
        "Celana ini dikenakan bersama baju hitam ketika berlatih dan tampil. Dalam setelan tradisinya ia juga menjadi pasangan dari sasampiang."
      ],
      silek: [
        "Silek mengenal tiga tingkat posisi: tinggi, rendah, dan sangat rendah. Posisi yang paling rendah banyak dipakai pada Silek Harimau (Wikipedia Indonesia, <em>Silek</em>). Sumber tidak menyatakan bahwa pesak rendah dibuat khusus untuk itu. Namun wajar bila keduanya dikaitkan, sebab pesilat yang sering merendah dan membuka kaki tentu butuh celana yang tidak menghalangi gerak."
      ],
      nilai: [
        "Seperti pada baju hitam, sumber yang kami temukan tidak merinci lambang filosofis celana galembong. Yang tercatat adalah anggapan bahwa pakaian hitam ini tahan terpaan, dan halaman ini berhenti pada keterangan itu."
      ],
      gallery: [
        { img: "Celana Galembong Minangkabau", cap: "Celana galembong hitam berpesak rendah dengan lis emas di ujung kaki." },
        { img: "Basilek.jpg", cap: "Celana hitam longgar saat dikenakan berlatih basilek berpasangan." }
      ],
      refs: [REF_SILEK, REF_HARIMAU]
    },

    /* ------------------------------------------------ SASAMPIANG */
    {
      id: "sasampiang", page: "pakaian-sasampiang.html",
      name: "Sasampiang", local: "Sisampiang / kain samping",
      image: "Kain Samping Songket Lelaki.jpg",
      imageCaption: "Kain tenun songket (kain samping / sasampiang) berhias motif keemasan, ditampilkan langsung sebagai lembar kain.",
      desc: "Kain yang dililitkan di pinggang di luar celana, dikenakan pada pakaian silek tradisi maupun busana penghulu. Dikenal juga sebagai sesamping, sisampiang, atau kain samping.",
      karakter: "Kain di pinggang, dililit di luar celana; pada busana penghulu lazimnya merah berbenang makau.",
      sejarah: [
        "Wikipedia Indonesia tentang busana tradisional Minangkabau menyebut <em>sasampiang</em> (atau <em>sesamping</em>) sebagai selembar kain yang dikenakan di pinggang seperti pada pakaian baju teluk belanga. Kain ini menjadi bagian dari busana penghulu (pemimpin kaum dalam adat Minangkabau) dan lazimnya berwarna merah. Pada artikel terpisah tentang <em>Silat Harimau</em>, perlengkapan kain pinggang yang sama disebut dengan istilah <em>kain samping</em>, melengkapi setelan pakaian hitam yang dikenal sebagai <em>endong</em> atau <em>galembong</em>.",
        "Sejak kapan sasampiang mulai dipadukan dengan pakaian silek, dan apakah seluruh perguruan memakai istilah yang seragam, belum diuraikan rinci dalam sumber tertulis yang kami baca. Foto-foto arsip KITLV (sekitar tahun 1935) pada galeri di bawah turut memperlihatkan bagaimana sisampiang dikenakan pada busana adat Minangkabau."
      ],
      bentuk: [
        "Sasampiang berupa selembar kain yang dililitkan mengelilingi pinggang di luar celana dan jatuh di atas paha hingga sebatas lutut. Pada busana penghulu, Wikipedia Indonesia menyebut warnanya biasanya merah, kadang dihiasi <em>benang makau</em> (benang berwarna-warni berukuran kecil), dan panjangnya sampai ke lutut. Pada pakaian silek, warna serta motif tenunannya bisa berbeda-beda sesuai kebiasaan perguruan. Foto utama memperlihatkan kain samping tenun berpola kepala kain dan pucuk rebung, sedangkan galeri menampilkan tenunan songket merah Minangkabau, koleksi Museum Adityawarman, serta foto arsip KITLV."
      ],
      bagian: [
        ["Kain", "Selembar kain tenun atau songket yang dililitkan di pinggang."],
        ["Lilitan di pinggang", "Kain dibelitkan mengelilingi pinggang di luar celana hingga jatuh di atas paha sampai lutut."],
        ["Benang makau / motif", "Benang berwarna-warni berukuran kecil atau ragam hias tenun tradisional yang menghiasi kain."],
        ["Warna merah (busana penghulu)", "Warna yang lazim dipakai pada busana adat penghulu dan dikaitkan dengan keberanian."]
      ],
      fungsi: [
        "Sasampiang menjadi bagian dari busana penghulu dalam acara adat sekaligus melengkapi setelan pakaian silek tradisi. Pada pesilat Harimau, kain ini dikenakan bersama baju dan celana hitam (<em>galembong</em>) serta penutup kepala <em>deta</em> (Wikipedia Indonesia, <em>Silat Harimau</em>)."
      ],
      silek: [
        "Dalam Silek Harimau tradisi, sasampiang (kain samping) dikenakan pesilat di luar celana hitam <em>galembong</em>. Catatan yang ada belum menjelaskan apakah kain ini tetap dipakai dalam latihan harian di sasaran atau terutama saat tampil di hadapan umum. Wikipedia Indonesia juga mengutip ungkapan adat Minangkabau yang menyebut <a href='senjata-karih.html'>karih</a> bersama <em>sampiang</em>, menunjukkan kedekatan perlengkapan tersebut dalam tradisi Minangkabau."
      ],
      nilai: [
        "Untuk konteks silek sendiri, sumber yang kami telusuri belum menguraikan makna simbolik khusus dari sasampiang. Adapun dalam adat busana penghulu, Wikipedia Indonesia merinci maknanya: warna merah menandakan penghulu yang berani, benang makau melambangkan ilmu dan keberanian di atas kebenaran dalam nagari, kain yang indah melambangkan hati yang kaya, serta panjangnya sampai ke lutut menandakan penghulu yang rendah hati di hadapan kebenaran."
      ],
      gallery: [
        { img: "Kain Samping Songket Lelaki.jpg", cap: "Kain samping tenun berpola kepala kain dan motif keemasan." },
        { img: "Tenunan songket khas Minangkabau.jpg", cap: "Tenunan songket merah khas Sumatera Barat." },
        { img: "Museum Adityawarman 2022 70.jpg", cap: "Koleksi kain songket adat di Museum Adityawarman, Padang." },
        { img: "Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401948.tiff", cap: "Pemakaian sisampiang dan salempang pada busana adat, sekitar 1935 (KITLV)." },
        { img: "Minangkabau man in sisampiang en salempang op Sumatra 's Westkust, KITLV 1401949.tiff", cap: "Foto lain dari seri yang sama: sisampiang di pinggang, salempang di bahu (KITLV)." }
      ],
      refs: [REF_BUSANA, REF_HARIMAU, REF_SILEK]
    },

    /* ------------------------------------------------ DETA */
    {
      id: "deta", page: "pakaian-deta.html",
      name: "Deta", local: "Ikat kepala",
      image: "Tanjak 4.jpg",
      imageCaption: "Destar/tanjak dari kain tenun yang dilipat dan dibentuk (contoh umum ikat kepala tradisional serumpun; deta silek tradisi lazimnya memakai kain gelap).",
      desc: "Ikat kepala dari kain yang dilipat dan dililit. Pada Silek Harimau tradisi dikenal deta harimau, yang ujungnya menyerupai telinga harimau.",
      karakter: "Kain dililit di kepala. Pada deta harimau ujungnya mencuat seperti telinga.",
      sejarah: [
        "Deta, yang juga ditulis destar, adalah penutup kepala dari selembar kain yang dilipat dan dililitkan. Dalam dunia silek, Wikipedia Indonesia mencatat bahwa sebagian tuo silek menganjurkan pakaian sehari-hari yang disertai ikat kepala (<em>kabek kapalo</em>) sebagai bentuk penghormatan. Penutup kepala sejenis dikenal pula di dunia Melayu dengan nama tanjak.",
        "Untuk Silek Harimau tradisi, artikel <em>Silat Harimau</em> di Wikipedia Indonesia menyebut pakaian hitam (endong atau galembong) yang dilengkapi sasampiang (kain samping) dan <em>deta harimau</em>, yaitu ikatan kepala yang menyerupai telinga harimau. Asal-usul bentuk ini dan sejak kapan ia dipakai pesilat belum diuraikan dalam sumber yang kami baca."
      ],
      bentuk: [
        "Deta dibuat dari kain yang dilipat lalu dililit, sehingga bentuk akhirnya bergantung pada cara melipatnya. Pada deta harimau, ujung kain dibuat mencuat sehingga tampak seperti telinga harimau. Foto di halaman ini menampilkan destar/tanjak lipat sebagai contoh bentuk ikat kepala kain, saluak/deta batik koleksi Tropenmuseum, pemakaian deta oleh pesilat Silek Harimau, serta deta seremonial berbahan kayu di Musée des Confluences."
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
        "Pada Silek Harimau tradisi, deta harimau melengkapi setelan hitam dan sasampiang. Silek Harimau meniru gerak dan watak harimau, sehingga ujung deta yang menyerupai telinga harimau sejalan dengan identitas itu. Sumber yang kami baca tidak menjelaskan maknanya secara eksplisit, jadi hubungan ini sebaiknya dibaca sebagai kesesuaian, bukan keterangan resmi."
      ],
      nilai: [
        "Nilai yang tercatat jelas adalah penghormatan: ikat kepala dianjurkan sebagian tuo silek sebagai wujud hormat. Makna simbolik lipatan atau bentuk deta tidak diuraikan dalam sumber tentang silek yang kami baca, sehingga halaman ini tidak menambahkan tafsir tanpa rujukan."
      ],
      gallery: [
        { img: "Tanjak 4.jpg", cap: "Destar/tanjak kain lipat (ilustrasi bentuk umum ikat kepala tradisional)." },
        { img: "COLLECTIE TROPENMUSEUM Een opgemaakte gebatikte hoofddoek TMnr 1244-16.jpg", cap: "Ikat kepala kain batik lipat (saluak/deta) koleksi Tropenmuseum." },
        { img: "Silek Harimau Minangkabau.jpg", cap: "Pesilat Silek Harimau mengenakan ikat kepala deta saat memperagakan jurus." },
        { img: "Lyon 2e - Musée des Confluences - Le monde en tête, la donation Antoine de Galbert (2019) - Coiffe cérémonielle d'homme, saluak deta batimbo kayu.jpg", cap: "Deta ceremonial Minangkabau berbahan kayu, awal abad ke-20 (koleksi Musée des Confluences, Lyon)." }
      ],
      refs: [REF_SILEK, REF_HARIMAU, REF_BUSANA]
    }
  ];
})(window.SILEK);
