/**
 * Data lima aliran silek Minangkabau.
 * Catatan metodologi: sejarah silek diwariskan secara lisan. Bila sumber berbeda atau belum pasti,
 * hal itu dinyatakan secara eksplisit. Rujukan utama tercantum pada tiap halaman.
 */
(function (S) {
  const I = S.img;
  const yt = (id, title, source, kind) => ({ id, title, source, kind: kind || "Video YouTube",
    url: "https://www.youtube.com/watch?v=" + id,
    thumb: "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" });

  const REF_SILEK = { label: "Wikipedia Indonesia, “Silek” (ringkasan aliran, istilah, dan tahapan belajar)", url: "https://id.wikipedia.org/wiki/Silek" };
  const REF_PAUKA = { label: "Pauka, Kirstin (1998). Theater & Martial Arts in West Sumatra: Randai & Silek of the Minangkabau. Ohio University Press.", url: "" };
  const REF_DJAMAL = { label: "Djamal, Mid (1986). Filsafat dan Silsilah Aliran-Aliran Silat Minangkabau. Bukittinggi: CV Tropic.", url: "" };
  const REF_CORDES = { label: "Cordes, Hiltrud (2000). Pencak Silat, die Kampfkunst der Minangkabau und ihr kulturelles Umfeld. Afra Verlag.", url: "" };
  const REF_DRAEGER = { label: "Draeger, Donn F. (1992). Weapons and Fighting Arts of Indonesia. Tuttle.", url: "" };

  S.aliran = [
    /* ========================================================= HARIMAU */
    {
      id: "harimau",
      name: "Silek Harimau",
      page: "silek-harimau.html",
      region: "Agam, Tanah Datar, dan banyak nagari lain",
      tagline: "Rendah, cepat, dan rapat, seperti harimau saat menerkam.",
      image: "Silek Harimau.jpg",
      imageCaption: "Dua pesilat bergulat di aliran sungai. Posisi rendah dan jarak yang rapat seperti ini khas silek harimau.",
      cardDesc: "Silek yang meniru kegesitan harimau. Kuda-kudanya sangat rendah, serangannya berupa cakaran dan kuncian dari jarak dekat, dan senjata andalannya kurambiak.",
      facts: [
        ["Asal nama", "Dari gerak dan watak harimau (inyiak balang)"],
        ["Daerah", "Agam (Balingka), Tanah Datar, serta wilayah lain di Sumatra Barat"],
        ["Ciri utama", "Kuda-kuda rendah, cakaran, kuncian, pertarungan jarak dekat"],
        ["Senjata", "Kurambiak (kerambit) dan pisau"]
      ],
      tokoh: {
        overline: "Pendiri dan Tokoh",
        name: "Sejarah Pendiri Silek Harimau",
        sub: "Tidak ada satu pencipta yang tercatat jelas. Yang ada adalah tokoh dalam tradisi dan jalur pewarisan.",
        rows: [
          ["Asal tradisi silek", "Datuak Suri Dirajo, Pariangan (perkiraan 1119)"],
          ["Tokoh yang dikaitkan", "Harimau Campo, diduga dari Champa (Mid Djamal, 1986)"],
          ["Jalur pewarisan di Agam", "Inyiak Angguik, Dina Sutan Mangkuto, lalu Edwel Yusri"],
          ["Pelestari masa kini", "Edwel Yusri Datuak Rajo Gampo Alam, pendiri Perguruan SHM (2006)"]
        ],
        text: [
          "Silek Harimau tidak punya satu pendiri yang bisa ditunjuk dengan pasti. Wikipedia Indonesia mengaitkan awal silek Minangkabau dengan Datuak Suri Dirajo di Pariangan sekitar tahun 1119. Mid Djamal (1986) menyebut pula <em>Harimau Campo</em>, yang diduga berasal dari Champa, sebagai salah satu tokoh pendiri silek. Dua keterangan ini bersumber dari tradisi dan belum merupakan bukti sejarah.",
          "Jalur yang paling jelas tercatat adalah jalur keluarga di Agam (Balingka, persukuan Sikumbang). Generasi tertuanya Inyiak Angguik, hidup sekitar 1800-an, mewariskannya kepada cucunya Dina Sutan Mangkuto, lalu kepada Edwel Yusri Datuak Rajo Gampo Alam, yang lahir di Bukittinggi. Datuak Edwel membuka pelajaran ini untuk umum dan mendirikan Perguruan Silek Harimau Minangkabau pada 2006. Karena itu ia lebih tepat disebut pelestari dan pendiri perguruan, bukan pencipta aliran."
        ]
      },
      history: [
        { h: "Mengenal Silek Harimau", p: [
          "Harimau sudah lama menempati tempat khusus di rimba Sumatra, disegani dan ditakuti. Dari hewan inilah Silek Harimau, salah satu aliran silek Minangkabau, mengambil inspirasi geraknya. Orang Minang biasa menyebut harimau <em>inyiak balang</em>. Kata <em>inyiak</em> dipakai untuk menyapa kakek atau orang yang dituakan, jadi sebutan itu saja sudah menunjukkan rasa segan masyarakat kepada sang raja hutan.",
          "Peneliti seperti Hiltrud Cordes (1990) dan Kirstin Pauka (1998) memasukkan aliran ini ke dalam kelompok aliran utama, sejajar dengan Silek Tuo, Lintau, Pauh, Kumango, dan beberapa lainnya. Kita bisa mengenalinya dengan mudah dari posisi badan pesilat yang amat rendah, hampir merayap, sebelum tiba-tiba menyergap dengan cepat."
        ]},
        { h: "Dari mana asalnya?", p: [
          "Menurut cerita yang diwariskan dari mulut ke mulut, silek Minangkabau lahir di Pariangan, Tanah Datar, pada zaman <strong>Datuak Suri Dirajo</strong>. Sebagian sumber yang merujuk buku Mid Djamal (1986) memperkirakan tokoh ini hidup sekitar tahun 1119. Angka tersebut sebaiknya dipahami sebagai perkiraan menurut tradisi, sebab catatan tertulis tentang masa awal silek sangat sedikit dan tahun itu belum bisa dipastikan secara sejarah.",
          "Wikipedia Indonesia, dalam artikel tentang Silat Harimau, menelusuri satu jalur pewarisan di <strong>Kabupaten Agam (Balingka, persukuan Sikumbang)</strong>. Di sana ilmunya turun lewat garis keluarga. Generasi tertua yang tercatat adalah Inyiak Angguik, hidup sekitar tahun 1800-an. Beliau mewariskannya kepada cucunya, Dina Sutan Mangkuto, yang kemudian menurunkannya lagi kepada Edwel Yusri Datuak Rajo Gampo Alam. Melihat banyak aliran silek hilang karena tidak ada penerus, Datuak Edwel membuka pelajarannya untuk masyarakat umum dan mendirikan Perguruan Silek Harimau Minangkabau pada 2006.",
          "Ada pula jejak lain. Mid Djamal menyebut <em>Harimau Campo</em> sebagai salah satu tokoh pendiri silek, yang diduga datang dari Champa. Dari situ sebagian ahli mengenal gaya yang disebut <em>harimau campo</em>. Perlu diingat juga bahwa Silek Harimau bukan milik satu perguruan saja. Banyak nagari punya versi dan silsilahnya masing-masing."
        ]},
        { h: "Tempat berlatih", p: [
          "Sama seperti silek lainnya, Silek Harimau tumbuh di <em>sasaran</em> (tempat latihan) dan di surau nagari. Latihan umumnya berlangsung pada malam hari selepas salat Isya. Sebagian guru memisahkan jadwalnya: silek biasa dipelajari malam hari, sedangkan langkah harimau dilatih siang hari. Ada juga sasaran yang menghindari latihan lewat tengah malam karena dianggap <q>waktu harimau</q>, dan demi alasan serupa silek malam digelar di tempat tertutup (Wikipedia Indonesia, <em>Silek</em>)."
        ]}
      ],
      filosofi: [
        { h: "Belajar dari alam", p: [
          "Orang Minang mengenal petuah <em>alam takambang jadi guru</em>, artinya alam yang terbentang luas bisa dijadikan guru. Petuah ini sangat terasa dalam silek. Dari harimau, pesilat belajar menakar jarak, bersembunyi, menunggu waktu yang pas, lalu bergerak tanpa ragu. Yang ditiru bukan kebuasannya. Pelajarannya ada pada sikap waspada, tenang, dan berani yang tetap terkendali."
        ]},
        { h: "Berani, tetapi beradat", p: [
          "Keberanian seorang pesilat harimau diikat oleh adat dan agama, sesuai pegangan <em>adat basandi syarak, syarak basandi Kitabullah</em>. Sebelum belajar, murid bersumpah akan patuh kepada guru dan tidak menyalahgunakan ilmunya. Makin besar kemampuan yang dimiliki, makin dituntut pula kerendahan hatinya. Pesilat tidak diharapkan memamerkan kekuatan, ia menggunakannya hanya saat memang perlu.",
          "Disiplin terbentuk dari jadwal latihan yang ketat dan kepatuhan kepada <em>tuo silek</em>, sang guru senior. Kesabaran diuji lewat latihan kuda-kuda rendah yang butuh kaki kuat dan waktu bertahun-tahun. Rasa hormat dipupuk lewat salam di awal dan akhir latihan."
        ]},
        { h: "Dalam kehidupan adat", p: [
          "Silek punya hubungan dekat dengan <em>randai</em>, teater rakyat Minangkabau yang memadukan <em>galombang</em> (rangkaian gerak silek dalam lingkaran), dendang, dan cerita. Pada masa lalu, pesilat yang benar-benar mahir dikukuhkan oleh ninik mamak sebagai <em>pandeka</em> atau pendekar. Gelar itu membawa tugas sosial: kemampuannya dipakai untuk ikut menjaga nagari."
        ]}
      ],
      gerakan: [
        { h: "Sikap badan dan pola gerak", p: [
          "Dalam silek dikenal tiga tingkat posisi, yaitu tinggi, rendah, dan sangat rendah. Silek Harimau banyak bermain di tingkat yang paling bawah. Dari kuda-kuda ini pesilat bisa melompat, merayap, atau menerkam tanpa diduga. Jari-jarinya terbuka membentuk cakar, sementara lengannya bergerak layaknya kaki depan harimau.",
          "Pertarungannya cenderung <strong>jarak dekat (<em>close combat</em>)</strong>. Alih-alih saling bertukar pukulan dari jauh, pesilat menerobos masuk ke jangkauan lawan, lalu mengunci, membanting, atau menjatuhkannya secepat mungkin. Sumber lisan menjelaskan alasannya: dahulu pasukan sering harus menghadapi lebih dari satu lawan, sehingga setiap lawan perlu segera dilumpuhkan."
        ]},
        { h: "Teknik yang khas", p: [
          "Hal yang paling sering disebut sebagai pembeda Silek Harimau adalah <strong>cakaran</strong> ke leher, wajah, dan bagian tubuh yang rentan. Di luar itu, dokumentasi yang ada mencatat sejumlah teknik berikut."
        ], list: [
          "<strong>Cekik</strong> menyerang leher, sedangkan <strong>tangkih</strong> menangkis agar serangan tidak mengenai badan.",
          "<strong>Tundo</strong> berupa dorongan. Pada <strong>sambutan</strong>, serangan lawan disambut sambil mematahkan anggota tubuhnya.",
          "<strong>Alu pontong</strong> adalah serangan siku, <strong>daga</strong> berarti pukulan, dan ada pula <strong>tamparan</strong> dengan kedua tangan.",
          "<strong>Patahan</strong> menyasar jari, tangan, atau kaki. <strong>Kuncian</strong> dan <strong>bantingan</strong> dipelajari bersama cara melepaskan diri darinya.",
          "Untuk kaki ada <strong>sipak</strong> (sepakan), hantaman lutut, sepakan ke belakang dengan tumit, <strong>sapuan</strong>, serta <strong>baliang</strong> atau tendangan memutar."
        ]},
        { h: "Pakaian pesilat", p: [
          "Pada silek tradisi, pesilat harimau mengenakan pakaian hitam longgar yang disebut <em>endong</em> atau <em>galembong</em>, dilengkapi sasampiang (kain samping) serta <a href=\"pakaian-deta.html\"><em>deta harimau</em></a>, ikat kepala yang ujungnya menyerupai telinga harimau. Versi olahraganya memakai baju hitam beraksen emas di lengan dan ujung celana. Potongan celana yang lapang membuat pesilat leluasa memasang kuda-kuda rendah dan melepaskan tendangan memutar."
        ]}
      ],
      teknik: [
        { h: "Urutan belajar", p: [
          "Pelajarannya mengikuti urutan yang umum dalam silek. Murid mulai dari <strong>langkah</strong>, dasar yang menjadi kunci, lanjut ke <strong>buah</strong> (teknik terapan), kemudian <strong>isi</strong> (sisi batin dan filosofi), dan terakhir menghadapi ujian serta <em>kaputusan silek</em> sebagai penutup. Khusus di Silek Harimau, tahap awal banyak dihabiskan untuk memantapkan kuda-kuda rendah dan menguatkan kaki, karena semua serangan bertumpu pada posisi tersebut."
        ]},
        { h: "Suasana latihan", p: [
          "Murid berlatih berpasangan dengan prinsip <em>kato bajawek, gayuang basambuik</em> (kata berjawab, gayung bersambut). Setiap serangan ada balasannya, sehingga dua pesilat bisa terus bergerak sambung-menyambung. Kelincahan dan kemampuan berganti arah dari posisi rendah diasah di berbagai medan, termasuk sawah berlumpur dan sungai seperti terlihat pada foto di galeri. Keseimbangan dan nyali ikut terlatih di sana."
        ]},
        { h: "Peran tuo silek", p: [
          "Guru atau <em>tuo silek</em> tidak berhenti pada mengajarkan gerak. Ia juga membaca watak muridnya. Calon murid datang diantar mamaknya sambil membawa syarat-syarat yang sarat lambang, antara lain kain putih dan pisau, lalu mengucapkan sumpah setia. Pelajaran lanjutan, misalnya <em>biliak dalam</em>, hanya diberikan secara tertutup kepada murid yang sudah dipercaya. Cara ini menjaga agar ilmu jatuh ke tangan orang yang amanah."
        ]},
        { h: "Kurambiak, senjata andalan", p: [
          "Kalau bicara senjata, Silek Harimau paling lekat dengan <strong>kurambiak</strong> atau kerambit. Bentuknya pisau genggam melengkung menyerupai cakar, dipegang dengan memasukkan jari telunjuk ke lubang di gagangnya. Menurut tradisi lisan, bentuk itu berawal dari kuku atau taring harimau. Cerita lengkapnya ada di <a href=\"senjata-kurambiak.html\">halaman Kurambiak</a>."
        ]}
      ],
      gallery: [
        { img: "Silek Harimau.jpg", cap: "Bergulat di aliran sungai dengan posisi rendah dan rapat, ciri yang melekat pada silek harimau." },
        { img: "Silek Harimau Minangkabau.jpg", cap: "Seorang pesilat merendah di rumpun bambu dengan tangan membentuk cakar." },
        { img: "Pakaian Silek Harimau Minangkabau untuk kegiatan Olahraga.jpg", cap: "Seragam silek harimau versi olahraga, hitam dengan aksen emas." },
        { img: "Foto tempat latihan agam 2.jpg", cap: "Latihan bersama di sebuah aula di Kabupaten Agam, salah satu daerah tempat Silek Harimau diajarkan." },
        { img: "DOK07383 - Copy.jpg", cap: "Pesilat beraksi di hamparan sawah Minangkabau (dokumentasi silek umum)." }
      ],
      videos: [
        yt("wOd46lN7N7Q", "Teknik Karambit Silat Harimau Minangkabau", "Kanal Silek Harimau Minangkabau [Official]"),
        yt("xybYNEwpaBk", "Belajar Silek Harimau Minangkabau, Part 4", "Kanal Zharifdk"),
        yt("neZ82YXby6g", "Belajar Silek Harimau Minangkabau, Part 2", "Kanal Zharifdk"),
        yt("ZUKlY4CDQSE", "Silat Harimau Minangkabau", "Kanal Big Kubang")
      ],
      kesimpulan: [
        "Silek Harimau mengambil watak harimau sebagai teladan: diam dan awas saat mengamati, cepat dan tegas saat bertindak, serta tetap tunduk pada adat. Secara teknik, aliran ini dikenali dari kuda-kuda yang sangat rendah, cakaran, kuncian, dan pertarungan jarak dekat. Kurambiak menjadi senjata yang melambangkannya.",
        "Dari sisi budaya, pesannya jelas. Keberanian perlu ditemani pengendalian diri, dan ilmu bela diri adalah titipan yang diwariskan, jauh dari urusan pamer. Beragamnya silsilah antarperguruan memperlihatkan betapa kaya tradisi ini. Riwayatnya pun masih terus diteliti."
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Silat Harimau” (jalur Agam/Balingka, teknik, pakaian, kerambit)", url: "https://id.wikipedia.org/wiki/Silat_Harimau" },
        REF_SILEK, REF_DJAMAL, REF_PAUKA, REF_CORDES
      ]
    },

    /* ========================================================= TUO */
    {
      id: "tuo",
      name: "Silek Tuo",
      page: "silek-tuo.html",
      region: "Pariangan dan Luhak Nan Tigo, Sumatra Barat",
      tagline: "Silek tua yang tenang, menjaga diri tanpa mencari musuh.",
      image: "SILEK TUO.jpg",
      imageCaption: "Dua pesilat berlaga di pematang dengan gerak mengalir yang lekat pada silek tua.",
      cardDesc: "Kerap disebut akar dari banyak aliran lain. Geraknya rendah, tenang, dan irit tenaga, dengan penekanan pada kewaspadaan, etika, dan kendali diri.",
      facts: [
        ["Arti nama", "<em>Tuo</em> berarti tua, merujuk pada silek yang dianggap paling lama"],
        ["Tempat asal menurut tradisi", "Pariangan, Tanah Datar (cerita lisan)"],
        ["Ciri utama", "Rendah, tenang, mengalir, memadukan elakan dan kuncian"],
        ["Nilai utama", "<em>Manjago diri</em>, etika, kedewasaan jiwa"]
      ],
      tokoh: {
        overline: "Pendiri dan Tokoh",
        name: "Datuak Suri Dirajo",
        sub: "Tokoh yang dikaitkan dengan awal silek Minangkabau menurut tradisi lisan.",
        rows: [
          ["Kedudukan", "Disebut perintis silek Minangkabau secara umum, bukan hanya Silek Tuo"],
          ["Tempat", "Pariangan, kaki Gunung Marapi, Tanah Datar"],
          ["Perkiraan masa", "Sekitar 1119 (Mid Djamal, 1986), sebuah perkiraan"],
          ["Peran lain", "Penasihat kerajaan (menurut Minangsatu.com)"],
          ["Empat pengawal", "Kambiang Utan, Harimau Campo, Kuciang Siam, Anjiang Mualim"]
        ],
        text: [
          "Menurut Mid Djamal (1986), yang dirangkum Wikipedia Indonesia, Datuak Suri Dirajo diperkirakan hidup sekitar tahun 1119 di Pariangan, dan pada masanyalah silek pertama kali diramu. Minangsatu.com menggambarkannya sebagai penasihat kerajaan yang menguasai banyak keahlian, termasuk bela diri, dan menyebutnya perintis yang merumuskan dasar teknik serta falsafah silek.",
          "Empat pengawalnya disebut berperan mengembangkan gerak: Kambiang Utan (diperkirakan dari Kamboja), Harimau Campo (Champa), Kuciang Siam (Siam atau Thailand), dan Anjiang Mualim (Persia). Wikipedia Indonesia mencatat keempatnya manusia yang hanya dinamai seperti hewan, dan bahwa asal dua nama terakhir masih perlu dikaji.",
          "Silek Tuo dianggap silek yang paling tua, sehingga namanya sering dihubungkan dengan tokoh ini. Namun sumber lain mengaitkan asal Silek Tuo dengan Tuanku Nan Tuo, tokoh yang dihubungkan dengan gerakan Paderi, dan perbedaan itu belum terselesaikan. Semua keterangan di atas berasal dari tradisi lisan."
        ]
      },
      history: [
        { h: "Satu kata, dua arti", p: [
          "Dalam bahasa Minang, <em>tuo</em> artinya tua. Di dunia silek kata ini muncul dalam dua pengertian yang sering tertukar. <strong>Silek Tuo</strong> adalah nama bagi silek lama yang dipandang paling awal, sedangkan <strong>tuo silek</strong> adalah sebutan untuk guru senior. Memang keduanya bersinggungan, karena silek lama diturunkan oleh para tuo silek. Meski begitu, pembaca perlu membedakannya supaya tidak salah menafsirkan sumber.",
          "Radio Republik Indonesia dalam sebuah artikelnya menyebut Silek Tuo sebagai <q>akar dari berbagai aliran silat yang berkembang di Sumatra Barat</q>. Artikel yang sama menggambarkannya sebagai laku hidup, lebih luas daripada sekadar cara membela diri."
        ]},
        { h: "Cerita tentang asal-usulnya", p: [
          "Tradisi lisan, juga buku Mid Djamal (1986), menghubungkan permulaan silek Minangkabau dengan <strong>Datuak Suri Dirajo</strong> di Pariangan, sebuah nagari di kaki Gunung Marapi, Tanah Datar, sekitar abad ke-12. Beberapa sumber menyebut silek tua pada mulanya bernama <em>gayuang</em> dan terbagi dua, <em>gayuang lahia</em> yang bersifat fisik serta <em>gayuang batin</em>. Tahun dan nama tokoh berbeda dari satu sumber ke sumber lain, dan sebagian besar masih berupa legenda. Bacalah sebagai warisan cerita, karena belum ada bukti yang bisa memastikannya.",
          "Wikipedia Indonesia (<em>Silek</em>) mencatat bahwa asal Silek Tuo masih diperdebatkan. Salah satu pendapat mengaitkannya dengan <em>Tuanku Nan Tuo</em>, tokoh yang dihubungkan dengan gerakan Harimau Nan Salapan dari kaum Paderi. Tidak sedikit tuo silek yang juga tak punya catatan silsilah guru-gurunya, sebab pengetahuan itu berpindah lewat tutur."
        ]},
        { h: "Lingkungan tempat tumbuhnya", p: [
          "Silek tua hidup di nagari-nagari <em>luhak nan tigo</em>, yakni Tanah Datar, Agam, dan Lima Puluh Kota, biasanya di sasaran kecil yang muridnya hanya segelintir. Pada mulanya silek dipakai untuk menjaga nagari dari ancaman, juga menjadi bekal anak muda yang hendak <em>marantau</em>. Dulu latihan digelar malam hari, sesudah para pemuda belajar agama dan adat di surau. Kedekatan dengan surau inilah yang membuat silek tua sulit dipisahkan dari nilai keagamaan."
        ]}
      ],
      filosofi: [
        { h: "Menjaga diri, bukan mencari lawan", p: [
          "Pegangan utama Silek Tuo adalah <em>manjago diri</em>, melindungi diri dari bahaya lahir maupun batin tanpa memancing keributan. Pesilat Minang sering mengutip pepatah <em>musuah indak dicari, basuo pantang dielakkan</em>: musuh tidak perlu dicari, tetapi kalau sudah bertemu pantang menghindar. Di dalamnya ada dua nasihat. Jangan sombong, dan jangan pula jadi pengecut.",
          "RRI menulis bahwa lawan terberat dalam silek ini adalah diri sendiri. Murid diminta menguasai amarah dan egonya dulu sebelum belajar melumpuhkan orang lain. Sisi perenungan ini diungkapkan dengan kalimat <em>duduk diam, melihat ke dalam</em>."
        ]},
        { h: "Selaras dengan adat dan agama", p: [
          "Tempat belajarnya sasaran dan surau, maka Silek Tuo berjalan dalam bingkai <em>adat basandi syarak, syarak basandi Kitabullah</em>. Silek dipahami sebagai sarana menjaga <em>marwah</em> atau kehormatan diri, keluarga, dan kampung, termasuk membela yang lemah. Kemahiran juga harus disertai <em>raso jo pareso</em>, yakni peka merasakan dan cermat menimbang sebelum bertindak.",
          "Disiplin, sabar, berani, dan hormat dilatih sepanjang proses belajar. Semuanya sudah dimulai sejak murid datang bersama mamaknya dan bersumpah patuh, lalu diuji lewat latihan rutin yang menuntut ketekunan bertahun-tahun."
        ]}
      ],
      gerakan: [
        { h: "Watak geraknya", p: [
          "Silek Tuo digambarkan <strong>rendah, tenang, dan hemat tenaga</strong>. Seperti air, pesilat mengikuti arah serangan lawan, lalu membelokkan atau menguncinya. Ada ungkapan <em>tagang bajelo, kandua badantiang</em> (tegang mengalun, kendur berdenting) untuk melukiskan perpaduan lembut dan kuat itu. Serangan lebih sering dialihkan ketimbang dibenturkan dengan tenaga yang sama besar.",
          "Beberapa sumber menyebut geraknya terinspirasi hewan seperti harimau, buaya, dan kucing, sejalan dengan petuah <em>alam takambang jadi guru</em>."
        ]},
        { h: "Langkah dan polanya", p: [
          "Seperti silek Minangkabau pada umumnya, segalanya berpijak pada <strong>langkah</strong>. Ada pola <em>langkah tigo</em> yang berbentuk segitiga, <em>langkah ampek</em> berbentuk segi empat, serta <em>langkah sambilan</em> yang dipakai dalam mancak atau silek pertunjukan. Gerak dasarnya antara lain <em>gelek</em> (memutar badan), <em>balabek</em>, <em>tagak itiak</em> (berdiri bertumpu pada satu kaki), serta <em>simpia</em> dan <em>guntiang</em> untuk menyapu dan menggunting kaki lawan.",
          "Orang Minang membedakan <strong>silek</strong>, ilmu tarung yang gerakannya pendek, cepat, dan tepat, dari <strong>mancak</strong>, tarian pertunjukan yang geraknya dibuat indah. Yang biasa terlihat di panggung adalah mancak. Teknik mematikan umumnya disimpan oleh para tuo silek dan tidak dipertontonkan."
        ]},
        { h: "Bedanya dengan aliran lain", p: [
          "Kalau Silek Harimau menonjol lewat cakaran dan kuda-kuda yang amat rendah, Silek Tuo lebih terasa pada halusnya elakan, tajamnya rasa, serta kuncian yang menumpang pada arah serangan lawan. Ini soal kecenderungan saja, batasnya tidak kaku. Setiap perguruan bisa memberi tekanan yang berbeda."
        ]}
      ],
      teknik: [
        { h: "Tahapan pelajaran", p: [
          "Pelajaran tradisionalnya bertingkat. Pertama <strong>langkah</strong> sebagai dasar. Berikutnya <strong>buah</strong> atau teknik terapan, misalnya <em>cucuak, kepoh/tepis, siku, piuah, patah, piciak</em>, sepakan, sapuan, bantingan, dan kuncian. Setelah itu <strong>isi</strong>, yaitu sisi batin dan filosofi yang diajarkan tertutup. Murid lalu diuji dalam keadaan yang sulit, entah ruang sempit, lantai licin, atau gelap, sebelum ditutup dengan <strong>kaputusan silek</strong>."
        ]},
        { h: "Cara berlatih", p: [
          "Latihan berpasangan berlangsung mengalir tanpa putus. Formasinya bisa melingkar, berdampingan yang disebut <em>arak kabau gadang</em>, atau berbaris lurus yang disebut <em>silek sabilah papan</em>. Umumnya digelar dua atau tiga malam dalam sepekan, di sasaran atau halaman surau. Silek tradisional tidak mengenal tingkatan sabuk. Guru menilai kemajuan murid secara langsung, dan murid yang sudah cakap sering diminta membantu mengajari pemula."
        ]},
        { h: "Sosok tuo silek", p: [
          "Seorang tuo silek mengajar, menjaga adab, dan memutuskan kapan muridnya layak naik ke tahap selanjutnya. Ilmu hanya diturunkan kepada orang yang dinilai sanggup memegang amanah. Pepatah <em>warih bajawek, pusako batolong</em> menyiratkan bahwa warisan ini wajib diteruskan supaya tidak putus."
        ]}
      ],
      gallery: [
        { img: "SILEK TUO.jpg", cap: "Saling mengunci di pematang sawah." },
        { img: "Basilek.jpg", cap: "Berlatih basilek (bersilek) berpasangan, berbusana hitam dengan sasampiang." },
        { img: "Basilek3.jpg", cap: "Ujung sebuah kuncian: lawan dibawa jatuh dalam satu rangkaian gerak." },
        { img: "Beladiri Tradisi Warisa Dunia.jpg", cap: "Berlaga di tepi kolam dengan masjid sebagai latar (dokumentasi silek tradisi umum)." },
        { img: "DSC 6955 - wikimedia2020 deni dahniel tradisi silek minagkabau.jpg", cap: "Atraksi di halaman Rumah Gadang (dokumentasi silek tradisi umum)." }
      ],
      videos: [
        yt("feuqPG5XoFE", "Silek Tuo Minangkabau (Silat Minang)", "Kanal Chukye Chanel"),
        yt("8_zM8ZD8HP4", "Silek Tuo Minang: Sasaran Ridho Ilahi", "Kanal Indonesia: Warrior Arts - Culture - Mysteries"),
        yt("UERg2YzrxhA", "Silat Minangkabau, Silek Tuo!!!", "Kanal Muhammad Arifal"),
        yt("xOineC18VWQ", "Silek Minang (Silek Nan Tuo)", "Kanal Gindo Kayo")
      ],
      kesimpulan: [
        "Silek ini dituakan karena usia tradisinya, kedalaman nilainya, dan karena para tuo silek yang terus merawatnya. Gerak yang rendah, tenang, dan mengalir mencerminkan sikap hidup pesilatnya: waspada, rendah hati, enggan mencari musuh, tetapi teguh kalau memang harus berhadapan.",
        "Pelajaran terbesar dari Silek Tuo mungkin ini: kekuatan utama seorang pesilat ada pada kemampuannya mengendalikan diri. Dokumentasi yang lebih rinci masih sangat dibutuhkan, sebab pengetahuannya banyak tersimpan dalam ingatan guru-guru yang jumlahnya makin berkurang."
      ],
      refs: [
        { label: "Minangsatu.com, “Pendiri Silek Minangkabau: Datuak Suri Dirajo dan Warisannya”", url: "https://minangsatu.com/pendiri-silek-minangkabau-datuak-suri-dirajo-dan-warisannya_34738" },
        { label: "RRI Bukittinggi, “Silek Tuo Minangkabau, Ketajaman Rasa Kedewasaan Jiwa”", url: "https://rri.co.id/bukittinggi/budaya/2480008/silek-tuo-minangkabau-ketajaman-rasa-kedewasaan-jiwa" },
        REF_SILEK, REF_DJAMAL, REF_PAUKA
      ]
    },

    /* ========================================================= PAUH */
    {
      id: "pauh",
      name: "Silek Pauh",
      page: "silek-pauh.html",
      region: "Pauh V dan Pauh IX, Kota Padang",
      tagline: "Pertemuan beberapa aliran yang ditempa di pinggiran Kota Padang.",
      image: "DevinaswitaSilekSingoBarantai.jpg",
      imageCaption: "Pesilat Sasaran Singo Barantai, salah satu perguruan ternama dari Pauh.",
      cardDesc: "Aliran termuda di antara aliran-aliran utama. Terbentuk dari percampuran Sitaralak, Kumango, Lintau, dan Silek Tuo di Pauh, Padang, dengan nama jurus yang diambil dari alam.",
      facts: [
        ["Daerah", "Pauh V dan Pauh IX, pinggiran Kota Padang"],
        ["Kedudukan", "Termuda dari sepuluh aliran utama"],
        ["Perguruan terkenal", "Kuciang Lia dan Singo Barantai"],
        ["Ciri utama", "Nama gerak dari alam: gelek kabau, lilik ula, tangkok harimau"]
      ],
      tokoh: {
        overline: "Pendiri dan Tokoh",
        name: "Sejarah Pendiri Silek Pauh",
        sub: "Pendiri tunggalnya belum tercatat. Tradisi menyebut dua versi pembentukan.",
        rows: [
          ["Pendiri tunggal", "Belum tercatat dalam sumber yang kami baca"],
          ["Versi pertama", "Dubalang dari Kubung, Solok, yang tidak mau tunduk kepada Belanda dan menetap di Pauh"],
          ["Versi kedua", "Pejuang dari berbagai daerah berkumpul di Pauh dan meramu aliran yang mereka kuasai"],
          ["Perguruan terkenal", "Kuciang Lia dan Singo Barantai"]
        ],
        text: [
          "Silek Pauh tidak dikaitkan dengan satu pendiri. Republika, mengutip tutur Dasrul, guru silek di Limau Manis, Pauh, mencatat dua versi asal-usulnya. Versi pertama: para dubalang (prajurit) dari Kubung, Solok, yang menolak tunduk kepada Belanda melarikan diri ke perbatasan Solok dan Padang, lalu di Pauh membentuk aliran sendiri bernama Silek Pauh.",
          "Versi kedua menyebut Pauh sebagai tempat pertahanan terakhir orang Minangkabau di wilayah barat, tempat berkumpulnya pejuang dari berbagai daerah. Mereka meramu aliran yang sudah dikuasai, yaitu Silek Sunur, Sitaralak, Tuo, dan Patai menurut Republika. Wikipedia Indonesia menyebut campurannya Sitaralak, Kumango, Lintau, dan Silek Tuo. Kedua sumber sepakat bahwa Silek Pauh terbentuk dari pertemuan beberapa aliran, dengan tujuan menghalau penjajah Belanda. Yang berbeda hanya daftar alirannya."
        ]
      },
      history: [
        { h: "Mengenal Silek Pauh", p: [
          "Silek Pauh, kadang ditulis <em>silek Pauah</em>, berasal dari kawasan Pauh di Kota Padang. Wikipedia Indonesia menempatkannya sebagai <strong>yang termuda di antara sepuluh aliran utama</strong> silat Minangkabau. Namanya diambil dari nama tempat, hal yang lazim dalam penamaan silek."
        ]},
        { h: "Bagaimana aliran ini terbentuk", p: [
          "Sebelum Indonesia merdeka, Pauh V dan Pauh IX di tepi Kota Padang menjadi tempat berkumpul para pejuang yang merongrong kedudukan Belanda. Daerah itu dianggap rawan sehingga tidak banyak diurus pemerintah kolonial. Di sana bertemulah pesilat dari berbagai aliran, di antaranya <strong>Sitaralak, Kumango, Lintau, dan Silek Tuo</strong>. Dari percampuran itulah muncul gaya baru yang kemudian dikenal sebagai Silek Pauh.",
          "Cerita asalnya punya beberapa versi. Seorang guru gadang dari Sasaran Ambacang Gadang menuturkan bahwa ilmu ini mula-mula datang dari <strong>Lintau</strong>, singgah di Kubuang Tigo Baleh (Solok), baru sampai ke Pauh. Sementara itu seorang tuo silek lain dari Pauah, dalam wawancara tahun 1998 yang dikutip Wikipedia, menyebut ilmunya berasal dari seorang kusir bendi asal Limau Kapeh, Pesisir Selatan. Perbedaan semacam ini biasa dalam tradisi lisan. Wikipedia sendiri menyebut sejarah Silek Pauh <q>belum banyak diungkap secara lengkap</q>."
        ]},
        { h: "Peninggalan dan perguruan", p: [
          "Pauh masih menyimpan <em>mariam kompong</em>, sebuah meriam yang ujungnya terpotong. Para orang tua di sana bercerita bahwa seorang pendekar memancungnya dengan pedang. Benar atau tidaknya sulit dibuktikan, tetapi kisah itu menggambarkan reputasi tangguh daerah ini. Dari Pauh lahir perguruan ternama seperti <strong>Kuciang Lia</strong> dan <strong>Singo Barantai</strong>. Pemerintah Kota Padang berupaya mempertahankan tradisinya, walaupun banyak tuo silek memilih tidak membuka ilmunya ke publik dan hanya menerima satu atau dua murid."
        ]}
      ],
      filosofi: [
        { h: "Belajar silek adalah urusan adat", p: [
          "Di Pauh, menerima murid baru merupakan rangkaian acara adat, lebih dari urusan mendaftar. Calon murid didampingi <em>mamak</em>, yaitu paman dari pihak ibu yang dalam masyarakat matrilineal Minangkabau memikul tanggung jawab atas kaumnya. Sang ayah menyerahkan anaknya kepada mamak, kemudian mamak yang mencarikan guru yang pantas. Dari alur ini terlihat bahwa silek menyangkut kaum dan nagari, tidak hanya diri si murid."
        ]},
        { h: "Warih bajawek, pusako batolong", p: [
          "Pepatah <em>warih bajawek, pusako batolong</em> bermakna warisan harus disambut dan pusaka harus dipelihara. Itulah dasar kewajiban meneruskan silek: guru perlu melahirkan guru baru agar ilmunya tidak lenyap. Murid ditempa disiplin, kesabaran, dan hormat kepada guru lewat tahapan belajar yang panjang. Perjalanan itu ditutup dengan <em>ulak balabek</em>, prosesi adat mengantar kembali murid yang tamat kepada mamaknya."
        ]},
        { h: "Pelajaran dari alam", p: [
          "Banyak nama gerak Pauh diambil dari kerbau, kera, ular, dan harimau, seperti lazimnya silek Minangkabau. Nama-nama itu berfungsi sebagai pengingat. Murid lebih mudah menyimpan pelajaran tentang kekuatan kerbau, kelincahan kera, lenturnya ular, dan ketegasan harimau."
        ]}
      ],
      gerakan: [
        { h: "Gerak yang menjadi ciri", p: [
          "Pada tahap <em>main berpasangan</em>, tempat teknik dipraktikkan, Wikipedia mencatat beberapa gerak khas bernama alam. Ada <strong>gelek kabau</strong> (berkelit memutar seperti kerbau), <strong>puta karambia baruak</strong> (putaran ala beruk memelintir kelapa), <strong>lilik ula</strong> (lilitan ular), <strong>tangkok harimau</strong> (tangkapan harimau), serta <strong>ulak lapeh jo ulak kunci</strong> untuk melepaskan dan mengunci.",
          "Karena tumbuh dari empat aliran, Silek Pauh memuat berbagai unsur: kehalusan elakan silek tua, kuncian dari Kumango, juga pengaruh Lintau dan Sitaralak. Rincian teknisnya sebagian besar dijaga oleh perguruan masing-masing sehingga jarang ditemukan dalam tulisan terbuka."
        ]},
        { h: "Sikap badan", p: [
          "Pelajaran awalnya meliputi cara melangkah, menyambut serangan, mengelak, dan memasang kuda-kuda. Kuda-kuda dilatih agar pesilat bisa cepat beralih dari bertahan ke menyerang, kemampuan yang cocok dengan latar Pauh sebagai silek para pejuang."
        ]}
      ],
      teknik: [
        { h: "Enam tahap belajar", p: [
          "Wikipedia Indonesia menguraikan urutannya. (1) <strong>Menghadap guru</strong> bersama mamak. (2) Menyerahkan <strong>syarat</strong>, yang menurut adat Pauah ada tujuh macam: ayam, kain putih, pisau, cermin, beras, jarum penjahit, dan sirih lengkap, ditambah uang sesuai kemampuan. (3) <strong>Dabiah ayam</strong> atau penyembelihan ayam. (4) <strong>Belajar silek</strong>, dari pelajaran dasar hingga main berpasangan. (5) <strong>Kaji duduak</strong>, tahap mengkaji. (6) <strong>Ulak balabek</strong>."
        ]},
        { h: "Waktu latihan", p: [
          "Dahulu murid baru mulai berlatih selepas tengah malam sampai subuh. Sekarang latihan biasanya dimulai sekitar pukul delapan malam, setelah salat Isya. Jadwalnya menyesuaikan kehidupan masa kini, sementara tahapan adatnya tetap dijalankan."
        ]},
        { h: "Hubungan guru dan murid", p: [
          "Guru di Pauh bertugas meneruskan warisan. Ia juga menimbang apakah seseorang bisa dipercaya. Karena banyak guru hanya mengambil satu atau dua murid, hubungan keduanya sangat dekat. Murid yang sudah tamat boleh membuka sasaran sendiri atas restu gurunya, dengan syarat tetap berada dalam silsilah yang sah."
        ]}
      ],
      gallery: [
        { img: "DevinaswitaSilekSingoBarantai.jpg", cap: "Latihan kuncian oleh dua pesilat Singo Barantai di halaman terbuka." },
        { img: "Silek Tradisi Minangkabau.jpg", cap: "Saling menyerang di pematang sawah (dokumentasi silek tradisi umum)." },
        { img: "Aksi Sang Pesilat Tradisi.jpg", cap: "Seorang pesilat melompat di depan pondok beratap gonjong (dokumentasi silek tradisi umum)." },
        { img: "Silek Minangkabau.jpg", cap: "Bantingan dalam sebuah atraksi di ruang terbuka (dokumentasi silek umum)." },
        { img: "Genersi Pecinta Tradisi.jpg", cap: "Atraksi di lapangan rumput yang dihiasi bendera Merah Putih (dokumentasi silek tradisi umum)." }
      ],
      videos: [
        yt("deIU0Ra2jzg", "Tradisi Silek Pauh Minangkabau: Jurus, Filosofi & Sejarah Sasaran Singo Barantai", "Kanal Singo Gurun"),
        yt("X4zQrdlgFu0", "Silek Pauh Padang di Silek Arts Festival Sumatra Barat 2018", "Kanal Orang_Minangkabau", "Dokumentasi festival"),
        yt("nNkFLXgie2U", "Penampilan Memukau Aliran Silek Pauah Padang", "Kanal Orang_Minangkabau", "Dokumentasi pertunjukan"),
        yt("PLQ3ME6vAZk", "Silat Minangkabau: Lompat Harimau Pauh", "Kanal Agustian Piliang")
      ],
      kesimpulan: [
        "Riwayat Silek Pauh menunjukkan bahwa silek terus hidup dan berubah. Ia terbentuk ketika beberapa aliran bertemu di pinggiran Padang yang menjadi tempat berkumpul para pejuang. Jati dirinya terbaca dari gerak bernama alam seperti gelek kabau dan lilik ula, juga dari perguruan semacam Kuciang Lia dan Singo Barantai.",
        "Nilai budayanya paling kentara dalam adat penerimaan murid, mulai dari pendampingan mamak, tujuh macam syarat, sampai ulak balabek. Semua itu menegaskan bahwa silek menjadi tanggungan kaum dan nagari, dan bahwa warisan hanya bertahan kalau guru-guru baru terus dilahirkan."
      ],
      refs: [
        { label: "Republika, “Mengenal Pauh, Aliran Termuda Silek Minangkabau”", url: "https://news.republika.co.id/berita/pgxa6t430/mengenal-pauh-aliran-termuda-silek-minangkabau" },
        { label: "Wikipedia Indonesia, “Silat Pauh” (sejarah, perguruan, tahapan belajar)", url: "https://id.wikipedia.org/wiki/Silat_Pauh" },
        REF_SILEK, REF_PAUKA, REF_CORDES
      ]
    },

    /* ========================================================= LINTAU */
    {
      id: "lintau",
      name: "Silek Lintau",
      page: "silek-lintau.html",
      region: "Lintau Buo dan Lintau Buo Utara, Tanah Datar",
      tagline: "Silek asal Lintau yang ilmunya merambat ke banyak daerah.",
      image: "SilekLintauAnggunKurniawan.jpg",
      imageCaption: "Peragaan Silek Lintau oleh dua pesilat di atas matras.",
      cardDesc: "Berasal dari wilayah Lintau di Luhak Tanah Datar. Sejumlah tuo silek menyebut ilmunya menyebar ke Sijunjung, Solok, sampai ke Pauh di Padang.",
      facts: [
        ["Daerah", "Lintau Buo & Lintau Buo Utara, Kab. Tanah Datar"],
        ["Kedudukan", "Salah satu aliran utama menurut Cordes dan Pauka"],
        ["Pengaruh", "Disebut sebagai sumber tradisi silek di Pauh & Sijunjung"],
        ["Perguruan", "Di antaranya Kuciang Bagaluik (Tanjung Bonai)"]
      ],
      tokoh: {
        overline: "Pendiri dan Tokoh",
        name: "Sejarah Pendiri Silek Lintau",
        sub: "Pendirinya belum dapat dipastikan. Yang tercatat adalah mata rantai para guru.",
        rows: [
          ["Pendiri", "Belum dapat dipastikan, menurut tuo silek setempat"],
          ["Tuo silek yang diwawancarai", "Azwar (84), generasi ke-6 di Tepi Selo, Lintau Buo Utara"],
          ["Penyebar ke Malaysia", "H. Sainuddin, pandeka yang merantau pada 1908"],
          ["Wilayah", "Lintau Buo dan Lintau Buo Utara, Tanah Datar"]
        ],
        text: [
          "Dalam wawancara surat kabar Haluan yang dimuat ulang di blog Kampung Silek (2014), tuo silek Azwar dari Tepi Selo, Lintau Buo Utara, mengakui bahwa asal-usul Silek Lintau menurut sejarah belum bisa dipastikan. Menurut warisan yang ia terima, silek itu sudah ada sejak dahulu dan berpindah dari generasi ke generasi. Ia sendiri generasi ke-6 sebagai guru di daerahnya.",
          "Yang disebut namanya adalah penyebarnya. Azwar bercerita tentang leluhurnya, H. Sainuddin, pandeka yang pada 1908 pergi ke Malaysia, bertanding, dan mengajar di sana. Ia berhati-hati menyatakan bahwa silek Lintau di Malaysia pasti berasal dari warisan itu. Nama pencipta yang kadang beredar di internet belum kami temukan di sumber yang dapat dipercaya, sehingga tidak dimuat."
        ]
      },
      history: [
        { h: "Mengenal Silek Lintau", p: [
          "Nama aliran ini datang dari <strong>Lintau</strong>, sebuah wilayah di Luhak Tanah Datar, Sumatra Barat. Banyak aliran silek memang dinamai menurut tempatnya. Sekarang, secara administratif, Lintau terbagi menjadi dua kecamatan di Kabupaten Tanah Datar, yaitu Lintau Buo dan Lintau Buo Utara."
        ]},
        { h: "Jejak sejarahnya", p: [
          "Hiltrud Cordes (1990) dan Kirstin Pauka (1998) mencatat Silek Lintau sebagai salah satu aliran utama silek Minangkabau. Sayangnya, tulisan tentang pendirinya amat terbatas. Wikipedia Indonesia bahkan menekankan bahwa banyak tuo silek tidak mengetahui silsilah gurunya. Halaman ini karena itu hanya memuat keterangan yang ada sumbernya, dan bagian yang masih kosong sengaja dibiarkan daripada diisi cerita yang tidak bisa diperiksa.",
          "Yang masih bisa dilacak adalah arah persebarannya. Seorang guru di <strong>Sijunjung</strong> menuturkan bahwa ilmunya berasal dari Lintau (Wikipedia Indonesia, <em>Silek</em>). Di Padang, seorang guru gadang dari Sasaran Ambacang Gadang juga bercerita bahwa silek di Pauh mulanya datang dari Lintau lewat Kubuang Tigo Baleh (Solok). Nama Lintau pun muncul sebagai salah satu aliran yang berbaur membentuk <a href=\"silek-pauh.html\">Silek Pauh</a>. Beberapa sumber sekunder malah menggolongkannya ke dalam rumpun silek tua."
        ]},
        { h: "Alam dan masyarakatnya", p: [
          "Lintau punya peran penting dalam sejarah Minangkabau. Lanskap budayanya terdiri atas nagari dengan Rumah Gadang, surau, dan sasaran silek. Beberapa dokumentasi terbaru memperlihatkan sasaran yang masih aktif, contohnya <em>Sasaran Silek Lintau Rajo Adat Buo</em> yang fotonya (2024) ada di galeri. Perguruan Silek Lintau <em>Kuciang Bagaluik</em> di Nagari Tanjung Bonai juga pernah menjadi bahan penelitian akademik."
        ]}
      ],
      filosofi: [
        { h: "Penjaga nagari, bekal perantau", p: [
          "Silek Lintau berakar pada dua kebutuhan yang juga melatari silek Minangkabau lain: menjaga nagari dan membekali anak muda yang akan merantau. Pemuda Minang diharapkan berangkat membawa ilmu agama, adat, dan silek supaya dihargai di negeri orang. Di kalangan pesilat berlaku pandangan bahwa kekuatan harus disangga oleh akhlak."
        ]},
        { h: "Adab dalam belajar", p: [
          "Mengikuti tradisi yang umum, pelajar silek di Lintau lebih dulu belajar bersikap baik terhadap guru dan sasaran. Latihan yang panjang mengajarkan sabar, sedangkan larangan menyalahgunakan ilmu menanamkan tanggung jawab. Sumpah murid untuk patuh kepada guru dan tidak memakai ilmunya sembarangan dikenal luas dalam silek Minangkabau."
        ]},
        { h: "Yang belum terdokumentasi", p: [
          "Rumusan filosofi yang khas Lintau belum banyak dipublikasikan. Sebagian besar tersimpan dalam ajaran tertutup (<em>isi</em>) yang hanya diberikan kepada murid tingkat lanjut. Jadi, uraian di atas menggambarkan nilai umum silek Minangkabau yang juga dipegang para pesilat Lintau."
        ]}
      ],
      gerakan: [
        { h: "Apa yang bisa dipastikan", p: [
          "Karena dokumentasi terbukanya minim, sulit menguraikan jurus Lintau satu per satu tanpa menebak-nebak. Dengan hati-hati dapat dikatakan bahwa aliran ini mengikuti kerangka silek Minangkabau. Tumpuannya <em>langkah</em>, dengan <em>tagak runciang</em> (sikap berdiri dasar yang melindungi bagian vital), elakan, kuncian, dan bantingan. Wikipedia Indonesia juga menyebut pola <em>langkah tigo</em> dan <em>langkah ampek</em> sebagai pola yang umum dipakai dalam silek.",
          "Foto di galeri merekam peragaan masa kini di atas matras. Dua pesilat berhadapan dalam posisi rendah, saling menyambut serangan, dan mencoba kuncian. Untuk melihat geraknya secara langsung, silakan buka video pada bagian referensi."
        ]},
        { h: "Apa yang membedakannya", p: [
          "Pembeda Lintau yang paling jelas sejauh ini terletak pada <strong>kedudukannya dalam sejarah</strong>, lebih daripada satu teknik tertentu. Ia disebut sebagai salah satu sumber yang memengaruhi aliran lain, termasuk Pauh. Karena sebagian sumber memasukkannya ke rumpun silek tua, pembaca mungkin akan menemukan prinsip yang mirip dengan Silek Tuo."
        ]}
      ],
      teknik: [
        { h: "Proses belajar", p: [
          "Urutannya mengikuti pola tradisional: langkah, buah, isi, ujian, lalu kaputusan. Latihan biasanya diadakan malam hari di sasaran, dengan jumlah murid yang berbeda-beda. Keberadaan perguruan seperti <em>Kuciang Bagaluik</em> di Tanjung Bonai menandakan bahwa aliran ini masih diajarkan dan menarik perhatian peneliti."
        ]},
        { h: "Peran guru", p: [
          "Tuo silek di Lintau memegang silsilah dan menjaga adab perguruan. Jejak murid yang datang dari luar daerah, seperti yang tersambung ke Sijunjung dan Pauh, memperlihatkan bahwa guru-guru Lintau ikut menjadi jalur penyebaran silek di Minangkabau."
        ]}
      ],
      gallery: [
        { img: "SilekLintauAnggunKurniawan.jpg", cap: "Dua pesilat memperagakan Silek Lintau di atas matras." },
        { img: "Sasaran Silek Lintau Rajo Adat Buo - 2024.jpg", cap: "Bangunan Sasaran Silek Lintau Rajo Adat Buo, difoto tahun 2024." },
        { img: "Rumah Gadang Dt Rajo Penghulu Lintau 01.jpg", cap: "Rumah Gadang Dt. Rajo Penghulu di Lintau, bagian dari lingkungan budaya tempat silek tumbuh." },
        { img: "Silek Jarami.jpg", cap: "Pertarungan di atas jerami sawah (dokumentasi silek tradisi umum)." },
        { img: "Beladiri Tradisi Rang Minangkabau.jpg", cap: "Di halaman Rumah Gadang, para pesilat unjuk gerak (dokumentasi silek tradisi umum)." }
      ],
      videos: [
        yt("YVj5vTK4S_Y", "Silek Lintau, Tak Banyak Bicara Tapi Mematikan", "Kanal Pulau Paco"),
        yt("p8qZ8C49pks", "Ini Dia Silat Lintau, Bela Diri dari Sumatera Barat", "Kanal RONREN", "Video pendek"),
        yt("Pnu58ae-uk8", "Silat Lintau IX Koto Indonesia", "Kanal Bang Adi Ndut"),
        yt("MIaEw8KZ_yY", "Silek Lintau di Minangkabau", "Kanal STK Dihatiku", "Video pembahasan")
      ],
      kesimpulan: [
        "Silek Lintau menempati titik penting dalam peta silek Minangkabau. Ia disebut sebagai sumber ilmu bagi Pauh dan Sijunjung, dan sampai sekarang masih dilatih di sasaran-sasaran Lintau. Identitasnya, sejauh yang terdokumentasi, bertumpu pada statusnya sebagai aliran utama dan jalur persebaran, belum pada satu teknik yang bisa ditunjuk.",
        "Ada pelajaran yang bisa dipetik: warisan lisan itu rapuh. Banyaknya ruang kosong dalam catatan tentang aliran seperti Lintau sebaiknya mendorong generasi muda untuk mencatat, berguru langsung kepada tuo silek, dan menghormati batas yang mereka tetapkan."
      ],
      refs: [
        { label: "Blog Kampung Silek, “Sejarah Silek Lintau” (wawancara Haluan dengan tuo silek Azwar, 19 Mei 2014)", url: "https://kampungsilek.blogspot.com/2014/05/sejarah-silek-lintau.html" },
        REF_SILEK, REF_PAUKA, REF_CORDES,
        { label: "Wikipedia Indonesia, “Silat Pauh” (jejak dari Lintau ke Solok lalu Pauh)", url: "https://id.wikipedia.org/wiki/Silat_Pauh" }
      ]
    },

    /* ========================================================= KUMANGO */
    {
      id: "kumango",
      name: "Silek Kumango",
      page: "silek-kumango.html",
      region: "Nagari Kumango, Sungai Tarab, Tanah Datar",
      tagline: "Silek dari surau, dengan langkah bernama huruf dan gerak lembut yang terkendali.",
      image: "RKM 2781.jpg",
      imageCaption: "Dua pesilat bergerak lentur di petak sawah (dokumentasi silek tradisi umum, belum ada foto khusus Silek Kumango berlisensi terbuka).",
      cardDesc: "Lahir di Nagari Kumango dari lingkungan tarekat. Geraknya tidak meniru hewan, langkah ampek (empat langkah) dinamai dengan huruf Arab, dan elakan lembutnya bisa mendadak berubah menjadi serangan balik.",
      facts: [
        ["Daerah", "Nagari Kumango, Kec. Sungai Tarab, Tanah Datar"],
        ["Pendiri", "Syekh Abdurrahman al-Khalidi (Syekh Kumango)"],
        ["Landasan", "Tarekat Naqsyabandiyah & Sammaniyah"],
        ["Ciri utama", "Langkah ampek bernama huruf, gerak lembut, kuncian Kumango"]
      ],
      tokoh: {
        photo: true,
        name: "Syekh Abdurrahman al-Khalidi",
        alias: "Syekh Kumango",
        rows: [
          ["Nama kecil", "Alam Basifat"],
          ["Perkiraan kelahiran", "Sekitar 1802 (satu sumber mencantumkan 1812)"],
          ["Dikenal sebagai", "Ulama tarekat dan pesilat, pendiri Silek Kumango"],
          ["Tarekat", "Naqsyabandiyah dan Sammaniyah"],
          ["Tempat mengajar", "Surau Subarang, Nagari Kumango"]
        ],
        text: [
          "Syekh Abdurrahman al-Khalidi lebih akrab disebut Syekh Kumango. Menurut Wikipedia Indonesia, ia lahir sekitar tahun 1802 dengan nama kecil Alam Basifat. Salah satu sumber yang dikutip artikel itu mencatat masa hidupnya 1812 sampai 1932, sehingga tahun-tahun ini lebih aman dibaca sebagai perkiraan.",
          "Ia berkelana ke berbagai tempat di Nusantara untuk menuntut ilmu agama dan silek, menguasai tarekat Naqsyabandiyah dan Sammaniyah, lalu mengajar di Surau Subarang di kampungnya. Dari surau itulah Silek Kumango tumbuh dan menyebar.",
          "Perlu dibedakan: ia dikenal sebagai pendiri aliran Kumango, bukan pencipta silek Minangkabau secara keseluruhan. Tradisi lisan mengaitkan awal silek dengan Datuak Suri Dirajo di Pariangan, jauh sebelum masa Syekh Kumango."
        ]
      },
      history: [
        { h: "Mengenal Silek Kumango", p: [
          "Silek Kumango termasuk aliran utama dan berasal dari <strong>Nagari Kumango, Kecamatan Sungai Tarab, Kabupaten Tanah Datar</strong>. Dari nagari kecil itu ia menyebar ke berbagai daerah di Indonesia, bahkan ke luar negeri. Tidak seperti banyak aliran lain, sosok pendirinya tercatat cukup jelas."
        ]},
        { h: "Syekh Kumango", p: [
          "Pendirinya, <strong>Syekh Abdurrahman al-Khalidi</strong> yang akrab disebut <em>Syekh Kumango</em>, adalah ulama tarekat yang juga pesilat kenamaan. Wikipedia Indonesia menulis bahwa ia lahir sekitar 1802 dengan nama kecil Alam Basifat. Namun, salah satu sumber yang dikutip artikel itu mencantumkan masa hidup yang berbeda, yaitu 1812 sampai 1932. Angka-angka tersebut lebih aman dianggap perkiraan.",
          "Syekh Kumango merantau ke banyak tempat di Nusantara untuk berguru ilmu agama dan silek, serta mendalami tarekat Naqsyabandiyah dan Sammaniyah. Sepulang ke kampung, ia mengajar di <strong>Surau Subarang</strong>. Surau itu menjadi pusat penyebaran silek maupun ilmu agama. Fotonya dapat dilihat di halaman ini."
        ]},
        { h: "Mengapa begitu dekat dengan surau", p: [
          "Kumango berada di Luhak Tanah Datar, salah satu pusat budaya Minangkabau dengan tradisi surau yang kuat. Latar itu menjelaskan mengapa silek di sini menyatu dengan ajaran tarekat. Ia tumbuh di surau, diajarkan seorang syekh, dan diarahkan untuk membentuk pribadi yang mampu menahan diri."
        ]}
      ],
      filosofi: [
        { h: "Pengaruh tarekat", p: [
          "Ajaran tarekat memberi warna kuat pada aliran ini. Murid diminta <strong>mengendalikan dirinya</strong> lebih dulu sebelum berusaha mengendalikan lawan. Menurut Wikipedia Indonesia, geraknya juga <strong>tidak meniru hewan atau alam</strong>, berbeda dari aliran-aliran lama di Sumatra Barat. Perbedaan ini tidak perlu dibaca sebagai penolakan terhadap <em>alam takambang jadi guru</em>. Yang ditekankan di sini adalah disiplin batin dan tuntunan agama.",
          "Ketenangan geraknya mencerminkan kesabaran dan rasa hormat. Keberanian ditunjukkan lewat keteguhan saat menghadapi serangan, tanpa perlu menjadi pihak yang memulai."
        ]},
        { h: "Adat dan agama yang menyatu", p: [
          "Pegangan <em>adat basandi syarak, syarak basandi Kitabullah</em> terlihat nyata pada Silek Kumango. Belajarnya di surau, gurunya seorang syekh, dan langkah-langkahnya dinamai dengan huruf Arab. Sebuah kajian akademik membahas aliran ini dari segi keberadaan, pewarisan, dan kearifan lokal Minangkabau yang dikandungnya."
        ]}
      ],
      gerakan: [
        { h: "Semua berawal dari langkah", p: [
          "Di Kumango, pelajaran langkah dianggap yang terpenting. Aliran ini memakai <em>langkah ampek</em> atau empat langkah, dan masing-masing diberi nama huruf Arab: <strong>alif-lam, lam-ha, mim-ha, mim-dal</strong>. Ada pula <em>langkah tuo</em>, langkah cepat yang menyerang sambil menangkis, dan <em>pijak baro</em>, pijakan ringan serta hati-hati yang melatih kelincahan."
        ]},
        { h: "Lembut, lalu membalas", p: [
          "Geraknya <strong>lembut dan lentur</strong>. Saat mengelak, pesilat sering tampak seperti mengalah, tetapi sekejap kemudian posisi itu dipakai untuk membalas. Ia berusaha merapatkan jarak agar bisa menjatuhkan atau memukul. Ada sepuluh gerak inti yang dicatat Wikipedia Indonesia, contohnya <em>ilak suok, rambah, cancang, ampang,</em> dan <em>ucak lapeh</em>.",
          "Pesilat yang sudah matang dilatih meloloskan diri dari hampir semua kuncian, pegangan, dan cekikan. Aliran ini juga punya kunciannya sendiri, dikenal sebagai <strong>Kuncian Kumango</strong>."
        ]},
        { h: "Tiga hal yang membedakan", p: [
          "Kumango mudah dikenali dari tiga hal: (1) landasan tarekat yang menekankan sisi batin, (2) nama langkah yang memakai huruf Arab, dan (3) gerak yang tidak meniru hewan. Secara konsep, ketiganya membuat aliran ini sangat khas."
        ]}
      ],
      teknik: [
        { h: "Latihan dasar", p: [
          "Murid memulai dengan membereskan langkahnya, karena benar tidaknya langkah menentukan semua teknik sesudahnya. Lewat latihan berpasangan, ia belajar mengelak tanpa putus, membalas serangan, dan melepaskan diri dari kuncian. Gaya yang lembut ini lebih mengandalkan kepekaan <em>raso</em> (rasa) daripada tenaga."
        ]},
        { h: "Guru di surau", p: [
          "Pelajaran bertumpu pada kedekatan guru dan murid di surau maupun sasaran. Sejak zaman Syekh Kumango, guru membimbing urusan agama dan silek secara bersamaan, jadi teknik tidak pernah diajarkan terpisah dari akhlak. Ilmu diturunkan bertahap dan amanahnya terus dijaga. Murid-murid yang merantau kemudian membawa Silek Kumango ke berbagai kota dan negara."
        ]}
      ],
      gallery: [
        { img: "Surau Subarang Syekh Abdurrahman Al-Khalidi.jpg", cap: "Surau Subarang di Kumango, tempat Syekh Kumango mengajarkan silek dan ilmu agama." },
        { img: "Surau Kumango Padang.jpg", cap: "Surau Kumango di Kota Padang dengan papan namanya." },
        { img: "RKM 2781.jpg", cap: "Gerak lentur dua pesilat di petak sawah (dokumentasi silek tradisi umum)." },
        { img: "RKM 7365.jpg", cap: "Bersiap menyambut serangan di sawah berlumpur (dokumentasi silek tradisi umum)." },
        { img: "DSC 5691 - wikimedia2020 deni dahniel silek warisan budaya indonesia.jpg", cap: "Atraksi di jalan nagari berlatar Rumah Gadang (dokumentasi silek tradisi umum)." }
      ],
      videos: [
        yt("xifK7P5exBY", "Silek Kumango: Aliran Utama Silat di Minangkabau", "Kanal VONI -MF"),
        yt("pceDFG6DV4A", "Kumango, Seni Bela Diri Minangkabau | Citraloka", "DAAI Magazine", "Liputan dokumenter"),
        yt("rqi0Zhs00GA", "Silek Kumango: Ikatan yang Tak Putus, Rasa yang Tak Hilang (Dokumenter)", "Mercu TV Official, Universitas Mercu Buana", "Film dokumenter"),
        yt("wDXSMAJV92g", "Silek Kumango Langkah Ampek", "Kanal Darizal Tanjung")
      ],
      kesimpulan: [
        "Surau dan tarekat membentuk Silek Kumango sejak awal. Tanda pengenalnya jelas: pendiri bernama Syekh Abdurrahman al-Khalidi, langkah ampek berhuruf Arab, gerak lembut yang berbalik menjadi serangan, serta Kuncian Kumango.",
        "Nilai budaya yang dibawanya adalah menyatunya raga dan batin. Menjatuhkan lawan hanya sebagian kecil pelajarannya, sebab silek di sini juga menjadi jalan untuk melatih pengendalian diri. Berawal dari sebuah nagari kecil di Tanah Datar, nilai itu kini sudah sampai ke banyak penjuru dunia."
      ],
      refs: [
        { label: "Wikipedia Indonesia, “Silek Kumango” (pendiri, langkah, teknik)", url: "https://id.wikipedia.org/wiki/Silek_Kumango" },
        { label: "Moraref (Kemenag), “Silek Kumango: Keberadaan, Pewarisan, dan Kearifan Lokal Minangkabau”", url: "https://moraref.kemenag.go.id/documents/article/99226966393094374" },
        REF_SILEK, REF_DRAEGER
      ]
    }
  ];
})(window.SILEK);
