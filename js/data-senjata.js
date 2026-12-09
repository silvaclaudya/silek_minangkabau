/**
 * Data senjata tradisional. Setiap entri memuat 10 komponen halaman detail.
 * Bila sebuah foto adalah ilustrasi umum (bukan khusus Minangkabau), hal itu disebut pada keterangan foto.
 */
(function (S) {
  const REF_SILEK = { label: "Wikipedia Indonesia, “Silek” (daftar senjata silek, tahapan belajar, perlengkapan)", url: "https://id.wikipedia.org/wiki/Silek" };
  const REF_BLOG = { label: "Blog “Silek Harimau Minangkabau”, halaman “Senjata Silek” (blog tanpa nama penulis; dipakai sebagai pendukung dan dicocokkan dengan sumber lain)", url: "https://silek-spenlibels.blogspot.com/p/blog-page.html" };
  const REF_PASBANA = { label: "Pasbana.com, “Kuku Alang: Senjata Kecil dari Minangkabau yang Menyimpan Filsafat Elang” (16 Januari 2026)", url: "https://www.pasbana.com/2026/01/kuku-alang-senjata-kecil-dari-minangkabau-yang-menyimpan-filsafat-elang.html" };
  const REF_MINANGSATU = { label: "Minangsatu.com, “Kerambit Minangkabau dan Sejarah Silek Harimau”", url: "https://minangsatu.com/kerambit-minangkabau-dan-sejarah-silek-harimau_44779" };
  const REF_WEAPONS = { label: "Wikipedia, “Weapons of pencak silat” (sakin/sokin, tumbuk lada, kerambit)", url: "https://en.wikipedia.org/wiki/Weapons_of_pencak_silat" };
  const REF_DRAEGER = { label: "Draeger, Donn F. (1992). Weapons and Fighting Arts of Indonesia. Tuttle.", url: "" };

  S.senjata = [
    /* ------------------------------------------------ KARIH */
    {
      id: "karih", page: "senjata-karih.html",
      name: "Karih", local: "Keris Minangkabau",
      image: "The Keris.jpg",
      imageCaption: "Sejumlah karih dan keris berhulu ukir, contoh bilah tikam tradisional.",
      desc: "Belati bermata dua yang mirip keris. Dalam adat Minang, ia melambangkan kehormatan penghulu dan melengkapi busana pengantin pria.",
      karakter: "Bilah berkelok, hulu ukir melengkung, sarung berukir.",
      sejarah: [
        "Karih adalah senjata tikam khas Minangkabau, sejenis belati yang tajam di kedua sisinya dan bentuknya dekat dengan keris. Dulu orang membawanya ke medan perang atau sebagai pegangan saat bepergian. Kegunaannya ternyata tidak berhenti di situ. Wikipedia Indonesia mencatat karih juga dipakai dalam urusan sehari-hari, termasuk membantu pekerjaan di dapur.",
        "Pada masa lalu karih merupakan kelengkapan kaum bangsawan dan penghulu. Pandai besi tradisional masih membuatnya sampai sekarang dengan teknik tempa warisan. Seiring berjalannya waktu, perannya sebagai senjata memudar dan karih lebih dikenal sebagai perlengkapan adat serta lambang kehormatan.",
        "Masih satu keluarga dengan keris yang populer di dunia Melayu dan Jawa, karih punya ciri sendiri pada bilah, hulu, dan sarungnya. Soal persebaran dan pengelompokan jenisnya, para peneliti senjata Nusantara masih terus mengkaji."
      ],
      bentuk: [
        "Bilahnya kebanyakan berkelok, hanya saja kelokan (luk) itu sedikit, ada yang nyaris lurus, dan sudutnya lebar. Bagian pangkal melebar lalu menyempit ke ujung. Hulunya berukir dan menunduk melengkung. Sarungnya juga diukir dengan aneka motif, biasanya berwarna cokelat tua atau cokelat muda.",
        "Ukuran serta kehalusan ukiran bergantung pada pembuat dan peruntukannya. Karih untuk pengangkatan penghulu umumnya dihias lebih meriah daripada karih pakaian harian."
      ],
      bagian: [
        ["Bilah", "Mata berkelok yang tajam di dua sisi, lebar di pangkal dan runcing di ujung."],
        ["Hulu (ulu/tangkai)", "Pegangan berukir yang melengkung ke bawah. Pada banyak karih bentuknya sudah disederhanakan secara bergaya."],
        ["Sarung", "Pembungkus bilah yang diukir, lazimnya dari kayu berwarna cokelat tua atau terang."]
      ],
      fungsi: [
        "Karih menjadi bagian dari pakaian kebesaran penghulu dan busana <em>marapulai</em> atau pengantin pria. Kita menjumpainya dalam upacara adat, misalnya <em>batagak pangulu</em> (pengangkatan penghulu) dan pesta pernikahan. Ukiran pada hulu serta sarungnya menyiratkan kedudukan sosial pemakai dan filosofi budayanya.",
        "Di luar upacara, banyak karih disimpan sebagai pusaka keluarga atau kaum, dikoleksi, dan dirawat sebagai warisan budaya. Sebuah blog tentang silek menambahkan bahwa karih sekarang jarang dibawa berperang karena orang Minang enggan kehilangan pusaka warisan leluhur itu."
      ],
      silek: [
        "Keris disebut Wikipedia Indonesia sebagai salah satu senjata yang dikenal dalam silek Minangkabau. Berlatih menghadapi senjata tikam butuh kehati-hatian tinggi. Pesilat belajar menjaga jarak, mengunci lengan lawan yang bersenjata, lalu merebut senjatanya. Pelajaran seperti ini umumnya baru diberikan setelah murid menguasai langkah dan teknik tangan kosong.",
        "Karih juga hadir dalam suasana adat yang tenang, seperti <em>pasambahan</em> (saling berpidato adat) dan pertunjukan. Kehadirannya menegaskan bahwa pesilat bertugas menjaga adat, bukan mencari perkara.",
        "Blog “Silek Harimau Minangkabau” menggolongkan karih sebagai salah satu senjata Silek Tuo yang dipakai pandeka untuk menghadapi lawan yang berniat jahat, dengan gerak seperti menusuk dan menebas. Penulis blog itu tidak disebutkan namanya, jadi keterangan ini kami catat sebagai pendukung saja."
      ],
      nilai: [
        "Secara simbolis karih disebut sebagai <strong>hakim</strong>, pemutus sengketa di dalam kaum dan nagari. Wibawa itu dipegang oleh penghulu yang adil. Bila karih ditegakkan lurus, bentuknya menyerupai huruf <em>alif</em> dalam aksara Arab, yang dimaknai sebagai lambang tauhid atau keesaan Allah.",
        "Pada busana penghulu, keris dan tongkat mewakili sikap tenang serta penghormatan kepada sang penghulu. Dari sini karih menyampaikan pesan bahwa kekuasaan selalu datang bersama tanggung jawab dan keadilan."
      ],
      gallery: [
        { img: "The Keris.jpg", cap: "Hulu berukir pada deretan keris dan belati tradisional." },
        { img: "Keris Wiki.jpg", cap: "Beragam keris berhulu kayu dan emas yang dipamerkan." },
        { img: "Penghulu adat minangkabau.jpg", cap: "Suasana prosesi adat penghulu Minangkabau, salah satu kesempatan karih dikenakan." }
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Karih”", url: "https://id.wikipedia.org/wiki/Karih" },
        { label: "Wikipedia Indonesia, “Busana tradisional Minangkabau”", url: "https://id.wikipedia.org/wiki/Busana_tradisional_Minangkabau" },
        REF_SILEK, REF_BLOG, REF_DRAEGER
      ]
    },

    /* ------------------------------------------------ KURAMBIAK */
    {
      id: "kurambiak", page: "senjata-kurambiak.html",
      name: "Kurambiak", local: "Karambit / Kerambit",
      image: "Kurambiak Minang.jpg",
      imageCaption: "Kurambiak Minangkabau, berbilah lengkung dengan lubang jari di gagangnya.",
      desc: "Pisau genggam yang melengkung mirip cakar harimau. Senjata andalan Silek Harimau ini sekarang sudah dikenal di berbagai negara.",
      karakter: "Bilah melengkung, lubang untuk telunjuk, dipakai pada jarak sangat dekat.",
      sejarah: [
        "Catatan sejarah yang dirangkum Wikipedia Indonesia menyebut kerambit berasal dari Minangkabau, dan cerita rakyat mengatakan bentuknya meniru cakar harimau. Pandangan lain menghubungkannya dengan perkakas tani Nusantara yang sengaja dibengkokkan menyerupai cakar. Keduanya selaras dengan petuah <em>alam takambang jadi guru</em>.",
        "Para perantau Minang membawanya ke Jawa dan Semenanjung Melayu. Lewat jalur dagang Asia Tenggara, kurambiak lalu sampai ke Kamboja, Laos, Malaysia, Myanmar, Filipina, dan Thailand. Catatan tertua yang dikutip artikel tersebut berasal dari <em>Asian Journal British</em> terbitan 1827. Belakangan, film <em>Merantau</em> (2009) membuat banyak orang mengenalnya kembali.",
        "Menurut penuturan tuo silek harimau, kurambiak mula-mula terbuat dari kuku atau taring harimau. Baru kemudian orang menempanya dari besi dan baja.",
        "Minangsatu.com mengutip sumber kebudayaan Pemerintah Provinsi Sumatera Barat yang menyebut kurambiak tidak terpisahkan dari silek Minangkabau. Dahulu, permainan senjata ini hanya dikuasai kalangan tertentu, termasuk datuk dan bangsawan. Media yang sama mencatat laporan TVRI Sumatera Barat tahun 2019 bahwa pengrajin di Kecamatan Lintau Buo Utara, Tanah Datar, masih membuatnya, kini juga sebagai koleksi dan cendera mata."
      ],
      bentuk: [
        "Ukurannya kecil, bilahnya melengkung tajam seperti kuku, dan di gagangnya ada lubang untuk memasukkan telunjuk. Saat digenggam, lengkungan bilah menjulur ke depan dari sisi bawah kepalan. Senjata ini seolah menyatu dengan tangan sehingga sukar direbut.",
        "Bentuknya terus bervariasi, ada yang menyiku dan ada yang melengkung penuh. Artikel Wikipedia memberi dua contoh, yakni <em>kerambit taring harimau</em> dan <em>kerambit cakar harimau</em>.",
        "Blog “Silek Harimau Minangkabau” menyebut adanya dua macam kurambiak, <em>jantan</em> dan <em>batino</em> (betina). Bentuk dan kegunaan keduanya hampir sama. Yang jantan lebih tangguh dan tegas, sedangkan yang batino lebih kecil dan sering mengecoh orang. Menurut blog itu, tidak semua pandeka cocok memakai salah satunya, sebab harus sesuai dengan gerak tubuh dan <em>raso</em> (rasa) masing-masing. Keterangan ini belum kami temukan di sumber lain, jadi sebaiknya dibaca sebagai penuturan pendukung. Satu varian lain, <a href=\"senjata-kuku-alang.html\">Kuku Alang</a>, punya halaman tersendiri."
      ],
      bagian: [
        ["Bilah melengkung", "Mata tajam berbentuk cakar untuk menyayat dan menarik."],
        ["Lubang pegangan", "Tempat telunjuk masuk. Genggaman jadi terkunci dan senjata bisa diputar di jari."],
        ["Gagang", "Pegangan yang bertumpu pada telapak tangan, dari kayu, tanduk, atau bahan modern."]
      ],
      fungsi: [
        "Kurambiak bekerja pada jarak yang amat rapat. Tangan yang berputar setelah mata pisau mengenai sasaran membuat lukanya dalam. Pemakaiannya dalam tradisi karena itu dijaga ketat dan tidak sembarangan dipertontonkan. Karena mungil, ia mudah diselipkan di balik pakaian.",
        "Pada masa sekarang kita lebih sering melihatnya dalam pertunjukan silek atau sebagai koleksi budaya."
      ],
      silek: [
        "Hubungannya paling erat dengan Silek Harimau, yang geraknya meniru harimau lewat kuda-kuda rendah, cakaran, dan serangan jarak dekat. Dalam latihan senjata, pesilat memadukan ayunan lengan dengan langkah sampai kurambiak terasa seperti kuku sendiri.",
        "Yang dilatih antara lain menyayat sambil memutar tangan, gerak menarik, serta menguasai pergelangan lawan dengan tangan yang bebas. Pembahasan tentang alirannya ada di <a href=\"silek-harimau.html\">halaman Silek Harimau</a>.",
        "Blog yang sama bercerita tentang pandeka yang silatnya sudah <em>alah masak</em> (matang) lalu merantau. Kurambiak dibawa karena kecil dan mudah disembunyikan, sebagai penjaga diri dari orang jahat di perjalanan. Disebutkan pula bahwa banyak pandeka Silek Harimau enggan mengajarkan jurus kurambiak kepada umum karena takut disalahgunakan."
      ],
      nilai: [
        "Dari bentuk kurambiak terbaca asal pelajarannya, yaitu alam, dari kuku dan taring harimau. Nilai yang mengiringinya adalah kewaspadaan dan kemampuan menahan diri. Senjata sekecil dan setajam ini menuntut tanggung jawab yang besar dari pemegangnya.",
        "Wajar kalau benda seperti ini lebih pantas dirawat layaknya <em>pusako</em> (pusaka) daripada dipamer-pamerkan."
      ],
      gallery: [
        { img: "Kurambiak Minang.jpg", cap: "Ukiran kepala satwa menghiasi hulu kurambiak Minangkabau ini." },
        { img: "Silek Harimau.jpg", cap: "Pesilat Silek Harimau, aliran yang paling identik dengan kurambiak." },
        { img: "Silek Harimau Minangkabau.jpg", cap: "Kuda-kuda dan tangan yang dibentuk seperti cakar dalam Silek Harimau." }
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Kerambit”", url: "https://id.wikipedia.org/wiki/Kerambit" },
        { label: "Wikipedia Indonesia, “Silat Harimau”", url: "https://id.wikipedia.org/wiki/Silat_Harimau" },
        REF_MINANGSATU, REF_SILEK, REF_BLOG, REF_DRAEGER
      ]
    },

    /* ------------------------------------------------ KUKU ALANG */
    {
      id: "kuku-alang", page: "senjata-kuku-alang.html",
      name: "Kuku Alang", local: "Kuku elang / varian kerambit",
      image: "Karambit.jpg",
      imageCaption: "Kerambit berlubang jari yang ditempa tangan. Foto ini hanya menunjukkan bentuk umum kerambit, bukan Kuku Alang khas Minangkabau.",
      desc: "Salah satu varian kerambit khas Minangkabau yang melengkung seperti kuku burung elang (alang). Kecil, mudah disembunyikan, dan dikenal sebagai senjata “rahasia” dalam tradisi silek.",
      karakter: "Kecil, melengkung seperti kuku elang, berlubang jari di gagang.",
      sejarah: [
        "Kuku Alang adalah senjata tradisional khas Minangkabau yang disebut sebagai salah satu varian kerambit. Pasbana.com, media daring Sumatra Barat, menulis bahwa kalau kerambit pada umumnya dikaitkan dengan cakar harimau, Kuku Alang mengambil bentuk kuku burung elang, yang dalam bahasa Minang disebut <em>alang</em>. Bentuk itu dianggap sejalan dengan petuah <em>alam takambang jadi guru</em>.",
        "Sejauh sumber yang kami temukan, asal-usul dan usia Kuku Alang belum didokumentasikan dalam tulisan akademik. Penjelasan di halaman ini bertumpu pada satu artikel media daring (16 Januari 2026) dan pada keterangan umum tentang kerambit dari Wikipedia Indonesia, sehingga sebaiknya dibaca sebagai gambaran awal."
      ],
      bentuk: [
        "Menurut Pasbana.com, lengkung bilahnya tidak terlalu lebar tetapi tajam dan presisi, dirancang untuk mengait dan merobek dengan cepat. Di ujung gagang ada lubang tempat telunjuk masuk. Ukurannya kecil sehingga mudah disembunyikan.",
        "Pembuatannya disebut dikerjakan manual oleh pandai besi, tanpa mesin modern. Baja pilihan, misalnya baja per atau plat strip, dipanaskan sampai merah membara, ditempa perlahan membentuk lengkung “kuku elang”, lalu disepuh dengan air atau minyak agar keras tetapi tidak rapuh. Gagangnya memakai kayu aren, jati, atau tanduk kerbau, dengan lubang jari yang disesuaikan ukuran telunjuk pemakai."
      ],
      bagian: [
        ["Bilah melengkung", "Lengkung seperti kuku elang untuk mengait dan menarik."],
        ["Lubang jari", "Cincin di ujung gagang tempat telunjuk masuk, sehingga senjata tetap melekat saat tangan bergerak."],
        ["Gagang", "Dari kayu aren, jati, atau tanduk kerbau, dibuat nyaman digenggam."]
      ],
      fungsi: [
        "Kuku Alang digunakan sebagai senjata pertahanan diri pada situasi terdesak. Pasbana.com menyebutnya senjata “rahasia” yang biasanya baru dikeluarkan ketika keadaan genting. Pada masa sekarang, menurut artikel yang sama, ia lebih sering dijumpai sebagai benda koleksi, properti seni bela diri, dan simbol budaya, sementara nilainya tetap hidup dalam latihan silek dan cerita adat yang diwariskan dari surau ke surau."
      ],
      silek: [
        "Cara memegangnya khas. Telunjuk dimasukkan ke lubang di gagang, sedangkan bilah menghadap ke bawah atau ke dalam telapak tangan sehingga sukar terlihat lawan. Teknik utamanya mengait lalu menarik, jarang untuk menusuk. Karena senjata tetap menempel di jari, pesilat masih bebas memakai tangan untuk menangkap, mengunci, dan membanting, gerakan yang memang lazim dalam silek.",
        "Kerabat dekatnya, kurambiak, punya hubungan yang lebih kuat dengan Silek Harimau. Pembahasannya ada di <a href=\"senjata-kurambiak.html\">halaman Kurambiak</a>."
      ],
      nilai: [
        "Pasbana.com merangkum pesan Kuku Alang sebagai pengingat bahwa kekuatan tidak selalu hadir dalam ukuran besar. Yang kecil, tersembunyi, dan diasah dengan falsafah bisa menjadi yang paling menentukan. Di sini terlihat lagi cara berpikir Minangkabau yang menjadikan alam, dalam hal ini elang yang menyambar sekali dan tepat, sebagai guru."
      ],
      gallery: [
        { img: "Karambit.jpg", cap: "Kerambit yang ditempa tangan di atas landasan besi, ilustrasi bentuk umum." },
        { img: "Kurambiak Minang.jpg", cap: "Kurambiak Minangkabau, kerabat dekat Kuku Alang." },
        { img: "Silek Harimau Minangkabau.jpg", cap: "Tangan membentuk cakar dalam Silek Harimau, aliran yang erat dengan kerambit." }
      ],
      refs: [
        REF_PASBANA,
        { label: "Wikipedia Indonesia, “Kerambit”", url: "https://id.wikipedia.org/wiki/Kerambit" },
        REF_MINANGSATU, REF_SILEK
      ]
    },

    /* ------------------------------------------------ PISAU / BADIK */
    {
      id: "pisau", page: "senjata-pisau.html",
      name: "Pisau", local: "Pisau, Badik & Sokin",
      image: "Badik.jpg",
      imageCaption: "Dua bilah badik, belati tradisional Nusantara (foto ilustrasi umum, bukan khusus Minangkabau).",
      desc: "Benda ringkas yang bisa menjadi alat kerja maupun senjata jarak dekat. Dalam adat berguru silek, sebilah pisau termasuk syarat yang dibawa calon murid.",
      karakter: "Bilah pendek, lurus atau sedikit lengkung, mudah disembunyikan.",
      sejarah: [
        "Sejak dahulu pisau menemani manusia untuk bertani, memasak, berburu, juga membela diri. Dalam masyarakat agraris Minangkabau, benda ini bagian dari keseharian. Wikipedia Indonesia mencantumkan <em>pisau siraut</em> di deretan senjata silek.",
        "Belati tradisional semacam badik ditemukan di banyak daerah Nusantara. Foto pada halaman ini hanya ilustrasi umum, dan kami tidak menyatakan bahwa bilah tersebut dibuat atau dipakai khusus di Minangkabau.",
        "Satu jenis pisau yang namanya dikaitkan langsung dengan silek adalah <strong>pisau sokin</strong>. Blog “Silek Harimau Minangkabau” menyebutnya senjata Silek Sikoka Harimau Damam, yang sasarannya berada di Luak Limo Puluah, tepatnya di kaki Gunung Sago, Payakumbuh. Menurut blog itu bentuknya unik, berukir indah, dan sangat tajam. Blog yang sama menulis bahwa banyak aliran Silek Tuo memakai pisau sebagai senjata pokoknya. Wikipedia (<em>Weapons of pencak silat</em>) mencatat sakin atau sokin sebagai pisau tikam ramping berbilah lurus yang dikenal di kalangan Minang."
      ],
      bentuk: [
        "Pisau untuk silek berukuran ringkas, bilahnya pendek sampai sedang, lurus atau sedikit melengkung. Dengan ukuran begitu ia gampang dibawa dan disembunyikan, serta lincah dimainkan pada jarak rapat."
      ],
      bagian: [
        ["Bilah", "Bagian tajam, pada satu atau dua sisi."],
        ["Hulu/gagang", "Pegangan dari kayu atau tanduk."],
        ["Sarung", "Pembungkus bilah, biasanya dari kayu."]
      ],
      fungsi: [
        "Selain untuk bertarung, pisau dipakai dalam pekerjaan sehari-hari. Dalam tradisi berguru silek, calon murid menyertakan sebuah pisau di antara syarat penerimaan, bersama kain putih, cabai, garam, jarum, cermin, dan beberapa benda lain yang masing-masing menyimpan lambang. Pisau membawa harapan agar murid tangguh saat berhadapan dengan senjata tajam."
      ],
      silek: [
        "Memainkan pisau pendek menuntut tangan yang cepat dan arah yang tepat. Pesilat belajar menyerang dan menghindar dari jarak sangat dekat, berikut cara melucuti lawan. Pada ujian tradisional, kemampuan melawan senjata tajam dicoba dalam keadaan sulit, seperti tempat sempit, lantai licin, atau gelap. Latihan bersenjata selalu didahului penguasaan langkah dan tangan kosong."
      ],
      nilai: [
        "Satu pisau bisa menolong atau melukai, tergantung siapa yang memegangnya. Itu sebabnya silek menaruh budi pekerti di atas kecakapan. Senjata baru dipercayakan kepada orang yang sudah bisa menguasai diri."
      ],
      gallery: [
        { img: "Badik.jpg", cap: "Bilah badik, salah satu belati Nusantara (ilustrasi umum)." },
        { img: "Silek Minangkabau.jpg", cap: "Pergumulan jarak dekat dalam silek, situasi tempat senjata pendek berperan." },
        { img: "Silek Jarami.jpg", cap: "Pertarungan di atas jerami sawah, medan yang menguji pijakan." }
      ],
      refs: [REF_SILEK, REF_BLOG, REF_WEAPONS, REF_DRAEGER]
    },

    /* ------------------------------------------------ TOMBAK */
    {
      id: "tombak", page: "senjata-tombak.html",
      name: "Tombak", local: "Tumbak / Tombak Lado",
      image: "Tombak berburu 05.jpg",
      imageCaption: "Mata tombak (foto ilustrasi umum tombak Nusantara).",
      desc: "Senjata bertangkai panjang untuk menahan lawan dari jauh. Draeger mencatat “tombak lada” sebagai tombak yang dianggap asli Minangkabau.",
      karakter: "Tangkai panjang, mata runcing, serangan dari jarak jauh.",
      sejarah: [
        "Tombak tergolong senjata paling tua yang dikenal manusia dan tersebar luas di Nusantara. Merujuk Donn F. Draeger, Wikipedia Indonesia menyebut <em>tombak lada</em>, tombak berukuran kecil, sebagai senjata yang dianggap asli Minangkabau. Tombak biasa juga dikenal dalam silek.",
        "Foto di halaman ini hanya gambaran umum sebuah mata tombak dan tidak dimaksudkan sebagai bukti asal Minangkabau.",
        "Pasbana.com menyebut satu lagi senjata bertangkai dari Minangkabau, yaitu <em>piarik</em>, tombak bermata tiga yang dahulu dipakai dalam peperangan terbuka. Artikel itu menempatkannya sejajar dengan karih dan kuku alang, tetapi tidak merinci pemakaiannya dalam silek."
      ],
      bentuk: [
        "Bentuk dasarnya mata runcing yang dipasang di ujung tangkai kayu atau bambu panjang. Mata tombak ada yang menyerupai daun, ada yang lancip, ada pula yang bermata dua. Panjang keseluruhannya memberi pemegangnya keunggulan jangkauan."
      ],
      bagian: [
        ["Mata tombak", "Logam runcing yang tajam di kedua sisinya."],
        ["Gagang (tangkai)", "Batang panjang dari kayu atau bambu yang dipegang dua tangan."],
        ["Pangkal gagang", "Ujung belakang yang kadang diberi pemberat atau pelindung."]
      ],
      fungsi: [
        "Di masa lampau tombak dipakai berburu, berperang, dan mengawal nagari. Dalam upacara dan pertunjukan, ia kadang tampil sebagai perlengkapan barisan pengawal. Tombak lada yang pendek lebih praktis dibawa bergerak di tempat sempit."
      ],
      silek: [
        "Bermain senjata panjang melatih putaran pergelangan, kerja kaki, dan keseimbangan badan. Pesilat belajar menusuk, menangkis, menyapu, dan memutar tombak sambil tetap menjaga jarak. Wikipedia Indonesia memasukkannya ke dalam senjata yang dikenal silek Minangkabau."
      ],
      nilai: [
        "Pelajaran dari tombak adalah soal jarak, yaitu menahan ancaman sebelum telanjur dekat. Gagasan ini cocok dengan sikap pesilat yang tidak mencari musuh, namun siap bila terpaksa menghadapinya."
      ],
      gallery: [
        { img: "Tombak berburu 05.jpg", cap: "Ujung runcing sebuah tombak buru (ilustrasi umum)." },
        { img: "Tombak 2.jpg", cap: "Mata tombak dari sebuah koleksi (ilustrasi umum)." },
        { img: "Pertunjukan randai di halaman Istano Basa Pagaruyung.jpg", cap: "Randai dipentaskan di halaman Istano Basa Pagaruyung." }
      ],
      refs: [REF_SILEK, REF_PASBANA, REF_DRAEGER]
    },

    /* ------------------------------------------------ KALEWANG */
    {
      id: "kalewang", page: "senjata-kalewang.html",
      name: "Kalewang", local: "Kalewang / Kelewang",
      image: "Sword (Klewang) MET 36.25.1395 001 Mar2017.jpg",
      imageCaption: "Klewang Nusantara koleksi museum (foto ilustrasi umum, bukan khusus Minangkabau).",
      desc: "Pedang bermata satu bergaya golok. Sebuah blog silek menyebutnya senjata utama pasukan Paderi, dan sumber populer mencantumkan pedang di antara senjata yang dipelajari dalam silek.",
      karakter: "Bilah panjang bermata satu, kebanyakan melengkung.",
      sejarah: [
        "Wikipedia Indonesia menjelaskan bahwa kelewang atau klewang adalah pedang tradisional bermata tunggal yang ditemukan di seluruh Kepulauan Melayu. Ukurannya biasanya lebih pendek dari pedang panjang tetapi lebih panjang dari golok (lading). Sebagian berbilah lurus, namun kebanyakan melengkung. Artikel itu juga memuat kisah klewang pada Perang Aceh dan pengembangan klewang militer oleh Belanda pada akhir abad ke-19.",
        "Untuk Minangkabau, blog “Silek Harimau Minangkabau” menulis bahwa kalewang menjadi senjata utama pasukan Paderi ketika Perang Paderi berkecamuk di Sumatra Barat pada abad ke-19, dan perwira Paderi disebut sangat terampil memakainya. Keterangan Paderi ini kami temukan di blog tersebut, belum di sumber lain yang kami baca, jadi sebaiknya dibaca dengan hati-hati. Foto di halaman ini hanyalah ilustrasi umum."
      ],
      bentuk: [
        "Klewang berbilah bermata tunggal dengan lekukan menonjol di dekat ujung. Ukuran, berat, dan bentuknya berada di tengah antara golok dan kampilan (Wikipedia Indonesia). Ada yang bilahnya lurus, tetapi sebagian besar melengkung dengan panjang seperti pedang pada umumnya."
      ],
      bagian: [
        ["Bilah", "Bermata satu, ada yang lurus dan banyak yang melengkung, dengan lekukan di dekat ujung."],
        ["Gagang", "Pegangan dari kayu atau tanduk, pada contoh di foto berhias ukiran kepala satwa."],
        ["Mata tajam", "Hanya satu sisi bilah yang tajam, sisi sebaliknya tumpul."]
      ],
      fungsi: [
        "Kalewang dikenal sebagai senjata perang. Wikipedia Indonesia mencatat keefektifannya dalam pertempuran jarak dekat pada Perang Aceh, dan blog silek mengaitkannya dengan pasukan Paderi di Minangkabau. Kini ia lebih banyak ditemui sebagai benda koleksi dan perlengkapan pertunjukan."
      ],
      silek: [
        "Hubungannya dengan silek Minangkabau didukung sumber populer, belum sumber akademik. Blog “Silek Harimau Minangkabau” memuat kalewang pada halaman senjata silek, dan RRI Padang menulis bahwa Silek Harimau dan Silek Bukik mengajarkan penggunaan pedang di samping golok dan keris. Daftar senjata sasaran di Wikipedia Indonesia sendiri tidak menyebut pedang, sehingga item ini kami tandai sebagai catatan dengan dasar yang lebih lemah dibanding karih atau kurambiak."
      ],
      nilai: [
        "Bagi pasukan Paderi, kalewang berkaitan dengan keberanian dan keterampilan di medan perang. Dalam silek, senjata semacam ini tetap tunduk pada prinsip yang sama: kemahiran harus dibarengi kendali diri."
      ],
      gallery: [
        { img: "Sword (Klewang) MET 36.25.1395 001 Mar2017.jpg", cap: "Klewang yang disimpan museum, sebagai ilustrasi umum." },
        { img: "Silek Tradisi Minangkabau.jpg", cap: "Silek tradisi di pematang sawah, lingkungan tempat senjata dipelajari." }
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Kelewang”", url: "https://id.wikipedia.org/wiki/Kelewang" },
        { label: "RRI Padang, “Ragam Jenis Silek yang Ada di Minangkabau” (artikel berita; sebagian keterangannya tampak kurang teliti)", url: "https://rri.co.id/padang/berita-lain/1188278/ragam-jenis-silek-yang-ada-di-minangkabau" },
        REF_BLOG, REF_SILEK, REF_DRAEGER
      ]
    },

    /* ------------------------------------------------ RUDUIH */
    {
      id: "ruduih", page: "senjata-ruduih.html",
      name: "Ruduih", local: "Ruduih (golok Minang)",
      image: "Ruduih Sumatera Barat.jpg",
      imageCaption: "Ruduih beserta sarungnya, senjata tradisional dari Sumatra Barat.",
      desc: "Senjata berbilah panjang khas Minangkabau yang tercatat dipakai dalam Perang Manggopoh tahun 1908 dan dikaitkan dengan Siti Manggopoh.",
      karakter: "Bilah panjang bermata satu, sisi tajam melengkung cembung.",
      sejarah: [
        "Wikipedia Indonesia menulis bahwa ruduih adalah senjata tradisional dari suku Minangkabau, Sumatra Barat, berbilah panjang menyerupai golok, dengan sisi tajam yang melengkung cembung. Bentuknya mirip kelewang, hanya saja sisi tajam kelewang lurus. Artikel itu menyebut ruduih dipakai dalam Perang Manggopoh pada 1908.",
        "Perang itu pecah di Manggopoh, Kabupaten Agam, sebagai perlawanan atas pajak yang dibebankan Belanda dan tindakan serdadunya yang dianggap melanggar adat. Pemimpinnya adalah seorang perempuan, Siti Manggopoh. Wikipedia menyebut ruduih sebagai senjata yang ia gunakan dan mencatat sebuah ruduih kini tersimpan di Museum Perjuangan Tridaya Eka Dharma."
      ],
      bentuk: [
        "Bilahnya panjang, bermata satu, dan sisi tajamnya cenderung cembung, berbeda dengan kelewang yang sisinya lurus. Menurut Wikipedia Indonesia, lengkung semacam itu membuat serangan ke tubuh lawan lebih mematikan. Foto di halaman ini memperlihatkan bilah lebar dengan sarung kayu."
      ],
      bagian: [
        ["Bilah", "Panjang, bermata satu, sisi tajam melengkung cembung."],
        ["Gagang", "Pegangan dari kayu, pada contoh di foto dengan cincin logam di pangkalnya."],
        ["Sarung", "Pembungkus kayu yang melindungi bilah."]
      ],
      fungsi: [
        "Ruduih dicatat sebagai senjata perang, sedangkan untuk berburu orang biasanya memakai sumpitan (Wikipedia Indonesia). Dalam ingatan masyarakat, ia menjadi simbol perlawanan terhadap pajak yang mencekik rakyat Manggopoh. Blog “Silek Harimau Minangkabau” mengutip ikrar para pejuang Manggopoh yang diawali kalimat <em>Basamo ruduih (pedang) di tangan, di atasnya Al Quran</em>, yaitu bersumpah bersama dengan senjata di tangan dan Al-Quran di atasnya."
      ],
      silek: [
        "Dari sumber yang kami baca, keterkaitan ruduih dengan latihan silek tidak diuraikan secara langsung. Wikipedia Indonesia mencatatnya sebagai senjata perang Minangkabau, sementara blog “Silek Harimau Minangkabau” memuatnya pada halaman senjata silek tanpa menjelaskan aliran atau tekniknya. Kami menyertakannya karena pesilat dan pejuang Minangkabau sama-sama hidup dalam tradisi menjaga nagari, dengan catatan bahwa dasar hubungannya dengan silek masih lemah."
      ],
      nilai: [
        "Nilai yang paling melekat pada ruduih datang dari sejarah: keberanian masyarakat Manggopoh, terutama Siti Manggopoh, dalam melawan ketidakadilan. Sumpah yang diucapkan di atas senjata ini memperlihatkan bahwa bagi mereka perlawanan itu bukan perkara pribadi, melainkan janji bersama yang dijaga dengan keimanan."
      ],
      gallery: [
        { img: "Ruduih Sumatera Barat.jpg", cap: "Ruduih dan sarung kayunya." },
        { img: "Makam Siti Manggopoh.jpg", cap: "Makam Siti Manggopoh, pemimpin Perang Manggopoh 1908." }
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Ruduih”", url: "https://id.wikipedia.org/wiki/Ruduih" },
        REF_BLOG, REF_SILEK
      ]
    }
  ];
})(window.SILEK);
