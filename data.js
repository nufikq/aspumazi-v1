/**
 * ============================================================================
 * BANK DATA BELAJAR DI ASPUMAZI — PORTAL LITERASI & NUMERASI
 * ============================================================================
 * Petunjuk untuk Guru / Pengelola:
 * File ini menyimpan seluruh data teks bacaan, bank soal numerasi, tantangan
 * harian, dan contoh data awal siswa dalam format array JSON yang rapi.
 *
 * Cara menambah bacaan baru di LITERASI_DATA:
 *   Salin salah satu objek { ... }, ubah "id" agar unik (misal: "lit-k1-3"),
 *   tentukan "kelas" (1 sampai 6), "kategori" ("Cerita Pendek" atau "Teks Informasi"),
 *   isi "paragraf" (array kalimat/paragraf), lalu isi tepat 3 objek di dalam "soal".
 *   "jawabanBenar" menggunakan indeks 0 = A, 1 = B, 2 = C, 3 = D.
 *
 * Cara menambah soal baru di NUMERASI_DATA:
 *   Salin salah satu objek { ... }, ubah "id" agar unik (misal: "num-k3-7"),
 *   tentukan "kelas" (1-6) dan "topik" ("Operasi Hitung", "Pecahan", atau
 *   "Soal Cerita Harian"), lalu isi pilihan dan "jawabanBenar" (0-3).
 * ============================================================================
 */

/* --------------------------------------------------------------------------
 * 1. DATA BACAAN BERJENJANG KELAS 1 - 6 (POJOK LITERASI)
 * -------------------------------------------------------------------------- */
const LITERASI_DATA = [
  // ======================== KELAS 1 ========================
  {
    "id": "lit-k1-1",
    "kelas": 1,
    "kategori": "Cerita Pendek",
    "judul": "Kucing Kecil di Halaman Sekolah",
    "ikon": "🐱",
    "warnaAksen": "#F59E0B",
    "estimasiMenit": 2,
    "ringkasan": "Bima menemukan seekor anak kucing oranye yang lapar di dekat taman sekolah.",
    "kosakata": [
      { "kata": "Mengeong", "arti": "Suara yang dikeluarkan oleh kucing." },
      { "kata": "Taman", "arti": "Kebun kecil yang ditanami bunga atau rumput." }
    ],
    "paragraf": [
      "Pagi itu cuaca cerah sekali. Bima berjalan menuju kelasnya di Aspumazi dengan penuh semangat.",
      "Di dekat taman bunga, Bima mendengar suara pelan. 'Meong... meong...' Ternyata ada seekor anak kucing berwarna oranye.",
      "Anak kucing itu tampak lapar dan kedinginan. Bima membuka kotak bekalnya dan membagi sedikit potongan ikan goreng.",
      "Anak kucing itu makan dengan lahap. Setelah kenyang, ia menggosokkan kepalanya ke sepatu Bima seolah berkata terima kasih."
    ],
    "soal": [
      {
        "pertanyaan": "Hewan apa yang ditemukan Bima di dekat taman sekolah?",
        "pilihan": ["Anak kelinci", "Anak kucing", "Anak ayam", "Anak bebek"],
        "jawabanBenar": 1,
        "pembahasan": "Bima mendengar suara 'meong' dan melihat seekor anak kucing berwarna oranye."
      },
      {
        "pertanyaan": "Apa warna bulu anak kucing tersebut?",
        "pilihan": ["Putih polos", "Hitam legam", "Oranye", "Abu-abu"],
        "jawabanBenar": 2,
        "pembahasan": "Pada paragraf kedua disebutkan anak kucing itu berwarna oranye."
      },
      {
        "pertanyaan": "Sikap baik apa yang dilakukan Bima kepada anak kucing?",
        "pilihan": [
          "Membiarkannya pergi",
          "Memberinya sedikit ikan goreng dari bekal",
          "Mengusirnya dari taman",
          "Menyiramnya dengan air"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Bima berbagi sedikit potongan ikan goreng dari kotak bekalnya karena kucing itu lapar."
      }
    ]
  },
  {
    "id": "lit-k1-2",
    "kelas": 1,
    "kategori": "Teks Informasi",
    "judul": "Ayo Cuci Tangan Sebelum Makan",
    "ikon": "🧼",
    "warnaAksen": "#0EA5E9",
    "estimasiMenit": 2,
    "ringkasan": "Langkah mudah mencuci tangan memakai sabun agar kuman hilang dan tubuh sehat.",
    "kosakata": [
      { "kata": "Kuman", "arti": "Makhluk sangat kecil yang bisa membuat kita sakit." },
      { "kata": "Bilas", "arti": "Membersihkan busa sabun dengan air mengalir." }
    ],
    "paragraf": [
      "Tangan kita dipakai untuk memegang pensil, mainan, dan buku. Kuman kecil bisa menempel di tangan tanpa terlihat mata.",
      "Sebelum makan, kita harus mencuci tangan dengan air mengalir dan sabun. Gosok telapak tangan, punggung tangan, dan sela-sela jari.",
      "Setelah berbusa selama dua puluh detik, bilas tangan sampai bersih. Lalu keringkan dengan lap bersih atau tisu.",
      "Tangan yang bersih membuat kita terhindar dari sakit perut. Badan pun tetap sehat dan semangat belajar!"
    ],
    "soal": [
      {
        "pertanyaan": "Mengapa kita perlu mencuci tangan sebelum makan?",
        "pilihan": [
          "Agar tangan menjadi basah",
          "Agar kuman hilang dan terhindar dari sakit perut",
          "Agar sabun cepat habis",
          "Agar bisa bermain air lama"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Mencuci tangan membersihkan kuman yang menempel agar kita tidak sakit perut."
      },
      {
        "pertanyaan": "Apa yang harus digunakan selain air mengalir saat mencuci tangan?",
        "pilihan": ["Pasir", "Minyak", "Sabun", "Bedak"],
        "jawabanBenar": 2,
        "pembahasan": "Mencuci tangan yang benar menggunakan air mengalir dan sabun."
      },
      {
        "pertanyaan": "Berapa lama kita dianjurkan menggosok tangan dengan sabun?",
        "pilihan": ["2 detik", "5 detik", "20 detik", "2 jam"],
        "jawabanBenar": 2,
        "pembahasan": "Dalam teks disebutkan gosok tangan hingga berbusa selama dua puluh detik."
      }
    ]
  },

  // ======================== KELAS 2 ========================
  {
    "id": "lit-k2-1",
    "kelas": 2,
    "kategori": "Cerita Pendek",
    "judul": "Piket Kelas yang Menyenangkan",
    "ikon": "🧹",
    "warnaAksen": "#10B981",
    "estimasiMenit": 3,
    "ringkasan": "Siti, Edo, dan Rani bekerja sama membersihkan kelas sebelum bel masuk berbunyi.",
    "kosakata": [
      { "kata": "Piket", "arti": "Tugas jaga atau membersihkan kelas secara bergiliran." },
      { "kata": "Kemoceng", "arti": "Alat pembersih debu dari bulu ayam atau tali rafia." }
    ],
    "paragraf": [
      "Hari Selasa adalah jadwal piket kelompok Siti. Siti, Edo, dan Rani datang lima belas menit lebih pagi ke sekolah.",
      "Mereka segera membagi tugas dengan adil. Siti menyapu lantai sampai bersih, Edo menghapus papan tulis, dan Rani membersihkan debu di jendela memakai kemoceng.",
      "Karena dikerjakan bersama-sama, kelas dua menjadi bersih dan wangi dalam waktu sepuluh menit saja. Meja dan kursi juga sudah tersusun rapi.",
      "Ketika Ibu Guru masuk, beliau tersenyum bangga. 'Wah, kelasnya rapi sekali! Belajar pasti terasa lebih nyaman,' puji Ibu Guru."
    ],
    "soal": [
      {
        "pertanyaan": "Hari apa kelompok Siti mendapat jadwal piket kelas?",
        "pilihan": ["Hari Senin", "Hari Selasa", "Hari Kamis", "Hari Sabtu"],
        "jawabanBenar": 1,
        "pembahasan": "Kalimat pertama menjelaskan bahwa hari Selasa adalah jadwal piket kelompok Siti."
      },
      {
        "pertanyaan": "Apa tugas yang dikerjakan Rani saat piket?",
        "pilihan": [
          "Menyapu lantai kelas",
          "Menghapus papan tulis",
          "Membersihkan debu di jendela dengan kemoceng",
          "Menyiram tanaman di halaman"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Rani bertugas membersihkan debu di jendela memakai kemoceng."
      },
      {
        "pertanyaan": "Mengapa pekerjaan piket bisa selesai hanya dalam sepuluh menit?",
        "pilihan": [
          "Karena kelasnya sangat kecil",
          "Karena mereka bekerja sama dan membagi tugas",
          "Karena hanya menyapu sedikit",
          "Karena dibantu semua kelas"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Pekerjaan berat terasa ringan dan cepat selesai karena mereka bekerja sama dengan adil."
      }
    ]
  },
  {
    "id": "lit-k2-2",
    "kelas": 2,
    "kategori": "Teks Informasi",
    "judul": "Pohon Kelapa, Pohon Seribu Manfaat",
    "ikon": "🥥",
    "warnaAksen": "#F59E0B",
    "estimasiMenit": 3,
    "ringkasan": "Mengenal manfaat setiap bagian pohon kelapa yang banyak tumbuh di daerah pesisir pantai.",
    "kosakata": [
      { "kata": "Pesisir", "arti": "Daerah daratan yang berada dekat dengan tepi laut." },
      { "kata": "Lidi", "arti": "Tulang daun kelapa yang bisa diikat menjadi sapu." }
    ],
    "paragraf": [
      "Di wilayah pesisir yang dekat dengan pantai, banyak tumbuh pohon kelapa yang tinggi dan rindang.",
      "Pohon kelapa disebut pohon seribu manfaat karena hampir semua bagiannya berguna. Air kelapa muda sangat segar untuk diminum saat cuaca panas.",
      "Daging buah kelapa yang tua bisa diparut menjadi santan untuk memasak sayur dan kue tradisional. Daunnya yang muda atau janur sering dipakai membuat ketupat.",
      "Tulang daunnya dapat diikat menjadi sapu lidi untuk menyapu halaman. Batang pohonnya yang kuat juga dapat dimanfaatkan sebagai bahan bangunan jembatan kecil."
    ],
    "soal": [
      {
        "pertanyaan": "Mengapa pohon kelapa dijuluki sebagai pohon seribu manfaat?",
        "pilihan": [
          "Karena tingginya mencapai seribu meter",
          "Karena hampir semua bagian pohonnya berguna bagi manusia",
          "Karena hanya tumbuh di pegunungan",
          "Karena daunnya berwarna kuning semua"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Mulai dari air, daging buah, daun, lidi, hingga batang pohon kelapa semuanya bermanfaat."
      },
      {
        "pertanyaan": "Bagian pohon kelapa apa yang biasa digunakan untuk membuat ketupat?",
        "pilihan": ["Batangnya", "Akarnya", "Daun muda atau janur", "Tempurungnya"],
        "jawabanBenar": 2,
        "pembahasan": "Pada paragraf ketiga disebutkan daun kelapa yang muda (janur) sering dipakai membuat ketupat."
      },
      {
        "pertanyaan": "Manfaat tulang daun kelapa yang disebutkan dalam bacaan adalah untuk membuat...",
        "pilihan": ["Sapu lidi", "Meja belajar", "Santan masakan", "Minuman segar"],
        "jawabanBenar": 0,
        "pembahasan": "Tulang daun kelapa dapat diikat menjadi sapu lidi untuk menyapu halaman."
      }
    ]
  },

  // ======================== KELAS 3 ========================
  {
    "id": "lit-k3-1",
    "kelas": 3,
    "kategori": "Cerita Pendek",
    "judul": "Celengan Bambu Milik Dafa",
    "ikon": "🎋",
    "warnaAksen": "#10B981",
    "estimasiMenit": 3,
    "ringkasan": "Dafa belajar menabung sedikit demi sedikit demi membeli tas sekolah baru sendiri.",
    "kosakata": [
      { "kata": "Menabung", "arti": "Menyisihkan sebagian uang untuk disimpan demi keperluan mendatang." },
      { "kata": "Uang saku", "arti": "Uang yang diberikan orang tua untuk jajan atau keperluan di sekolah." }
    ],
    "paragraf": [
      "Setiap pagi, Ibu memberi Dafa uang saku secukupnya. Dafa selalu membawa bekal nasi dan telur dari rumah agar tidak terlalu sering jajan.",
      "Setiap pulang sekolah, Dafa menyisihkan dua ribu rupiah ke dalam celengan bambu buatan Kakek. Di celengan itu, Dafa menempelkan kertas bertuliskan 'Tas Baru'.",
      "Kadang-kadang Dafa tergoda membeli mainan di depan gerbang. Namun, ia teringat cita-citanya ingin meringankan beban orang tua saat naik kelas nanti.",
      "Setelah enam bulan rajin menabung, celengan bambu itu terasa berat sekali. Saat dibuka bersama Ibu, uangnya cukup untuk membeli tas ransel biru impiannya dan masih bersisa untuk buku tulis."
    ],
    "soal": [
      {
        "pertanyaan": "Bagaimana cara Dafa agar bisa menyisihkan sebagian uang sakunya setiap hari?",
        "pilihan": [
          "Meminta uang tambahan kepada teman",
          "Membawa bekal dari rumah agar tidak terlalu sering jajan",
          "Tidak berangkat sekolah",
          "Menjual buku pelajarannya"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Dafa membawa bekal nasi dan telur dari rumah sehingga sebagian uang sakunya bisa ditabung."
      },
      {
        "pertanyaan": "Apa tujuan utama Dafa rajin menabung di celengan bambu?",
        "pilihan": [
          "Membeli banyak mainan",
          "Membeli tas sekolah baru dan meringankan beban orang tua",
          "Membeli sepeda motor",
          "Menyimpan uang selamanya tanpa dipakai"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Dafa menempelkan tulisan 'Tas Baru' dan ingin meringankan beban orang tuanya."
      },
      {
        "pertanyaan": "Pelajaran berharga apa yang dapat kita tiru dari sifat Dafa?",
        "pilihan": [
          "Sikap hemat, sabar, dan disiplin menabung",
          "Sikap boros saat melihat mainan",
          "Sikap suka meminjam uang",
          "Sikap terburu-buru ingin cepat kaya"
        ],
        "jawabanBenar": 0,
        "pembahasan": "Dafa menunjukkan ketekunan, kesabaran, dan kebiasaan hemat hingga cita-citanya tercapai."
      }
    ]
  },
  {
    "id": "lit-k3-2",
    "kelas": 3,
    "kategori": "Teks Informasi",
    "judul": "Mengenal Daur Hidup Kupu-Kupu",
    "ikon": "🦋",
    "warnaAksen": "#8B5CF6",
    "estimasiMenit": 3,
    "ringkasan": "Perjalanan menakjubkan dari telur mungil hingga menjadi kupu-kupu bersayap indah.",
    "kosakata": [
      { "kata": "Metamorfosis", "arti": "Perubahan bentuk tubuh hewan selama masa pertumbuhannya." },
      { "kata": "Kepompong", "arti": "Tahap istirahat ulat di dalam selubung sebelum menjadi kupu-kupu." }
    ],
    "paragraf": [
      "Pernahkah kamu melihat kupu-kupu hinggap di bunga taman sekolah? Sebelum bersayap indah, kupu-kupu mengalami empat tahap perubahan bentuk yang disebut metamorfosis sempurna.",
      "Tahap pertama dimulai dari telur kecil yang diletakkan induk kupu-kupu di balik daun. Beberapa hari kemudian, telur menetas menjadi ulat atau larva yang sangat suka makan daun segar.",
      "Setelah tubuhnya tumbuh besar, ulat berhenti makan dan membungkus dirinya menjadi kepompong atau pupa. Di dalam kepompong, tubuh ulat perlahan berubah membentuk sayap.",
      "Sekitar dua minggu kemudian, kepompong terbuka dan keluarlah kupu-kupu dewasa. Kupu-kupu membantu penyerbukan bunga saat mengisap nektar."
    ],
    "soal": [
      {
        "pertanyaan": "Urutan daur hidup kupu-kupu yang benar sesuai teks adalah...",
        "pilihan": [
          "Ulat → Telur → Kupu-kupu → Kepompong",
          "Telur → Ulat → Kepompong → Kupu-kupu",
          "Kepompong → Telur → Ulat → Kupu-kupu",
          "Telur → Kepompong → Ulat → Kupu-kupu"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Empat tahap metamorfosis kupu-kupu berurutan: telur, ulat (larva), kepompong (pupa), lalu kupu-kupu dewasa."
      },
      {
        "pertanyaan": "Apa yang dilakukan ulat sebelum berubah menjadi kupu-kupu dewasa?",
        "pilihan": [
          "Terbang mencari bunga",
          "Membungkus dirinya menjadi kepompong",
          "Berenang di sungai",
          "Bertelur di atas tanah"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Setelah tubuhnya cukup besar, ulat berhenti makan dan membungkus dirinya menjadi kepompong."
      },
      {
        "pertanyaan": "Apa peran penting kupu-kupu bagi tanaman berbunga?",
        "pilihan": [
          "Memakan seluruh batang pohon",
          "Membantu penyerbukan bunga saat mengisap nektar",
          "Menggali tanah di sekitar akar",
          "Menyiram daun di pagi hari"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Paragraf terakhir menjelaskan bahwa kupu-kupu membantu penyerbukan bunga saat mengisap nektar."
      }
    ]
  },

  // ======================== KELAS 4 ========================
  {
    "id": "lit-k4-1",
    "kelas": 4,
    "kategori": "Cerita Pendek",
    "judul": "Festival Layang-Layang di Pantai",
    "ikon": "🪁",
    "warnaAksen": "#0EA5E9",
    "estimasiMenit": 4,
    "ringkasan": "Nadia dan kakaknya merancang layang-layang ikan hias dari bambu dan kertas minyak bekas.",
    "kosakata": [
      { "kata": "Kerangka", "arti": "Susunan bilah bambu atau kayu pembentuk wujud suatu benda." },
      { "kata": "Seimbang", "arti": "Sama berat di sisi kanan dan kiri agar stabil saat terbang." }
    ],
    "paragraf": [
      "Akhir pekan ini, desa mengadakan festival layang-layang di lapangan dekat pesisir pantai. Nadia sangat bersemangat ingin ikut serta bersama Kak Ardi.",
      "Mereka tidak membeli layang-layang jadi, melainkan membuatnya sendiri. Kak Ardi menyerut bilah bambu tipis untuk kerangka, sementara Nadia memotong kertas minyak warna biru dan kuning membentuk ikan.",
      "Saat pertama kali dicoba di halaman, layang-layang itu berputar-putar lalu jatuh. Nadia sempat murung, tetapi Kak Ardi menjelaskan bahwa ekor layang-layang kurang panjang sehingga tidak seimbang.",
      "Mereka menambahkan pita ekor sepanjang satu meter. Ketika angin pantai berembus kencang di hari festival, layang-layang ikan milik Nadia meluncur tinggi dan stabil di langit biru. Semua penonton bertepuk tangan kagum."
    ],
    "soal": [
      {
        "pertanyaan": "Mengapa layang-layang buatan Nadia jatuh saat percobaan pertama?",
        "pilihan": [
          "Karena kertas minyaknya robek terkena air",
          "Karena tidak ada angin sama sekali",
          "Karena ekornya kurang panjang sehingga tidak seimbang",
          "Karena benangnya putus tersangkut pohon"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Kak Ardi menjelaskan bahwa ekor layang-layang kurang panjang sehingga posisinya tidak seimbang saat terbang."
      },
      {
        "pertanyaan": "Bagaimana cara Nadia dan Kak Ardi memperbaiki layang-layang mereka?",
        "pilihan": [
          "Membeli layang-layang baru di toko",
          "Menambahkan pita ekor sepanjang satu meter",
          "Mengganti bambu dengan besi berat",
          "Memotong bagian sayap layang-layang"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Mereka menambahkan pita ekor sepanjang satu meter hingga layang-layang bisa terbang stabil."
      },
      {
        "pertanyaan": "Sikap apa yang ditunjukkan Nadia dan Kak Ardi saat menghadapi kegagalan pertama?",
        "pilihan": [
          "Langsung menyerah dan pulang",
          "Saling menyalahkan satu sama lain",
          "Mencari penyebab masalah lalu memperbaikinya bersama",
          "Menyembunyikan layang-layang di gudang"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Mereka tidak menyerah, melainkan menganalisis kekurangan ekor layang-layang dan memperbaikinya."
      }
    ]
  },
  {
    "id": "lit-k4-2",
    "kelas": 4,
    "kategori": "Teks Informasi",
    "judul": "Hutan Mangrove Penjaga Garis Pantai",
    "ikon": "🌿",
    "warnaAksen": "#10B981",
    "estimasiMenit": 4,
    "ringkasan": "Peran vital hutan bakau dalam menahan abrasi ombak dan menjadi rumah biota laut.",
    "kosakata": [
      { "kata": "Abrasi", "arti": "Pengikisan daratan pantai akibat hantaman gelombang air laut." },
      { "kata": "Biota", "arti": "Keseluruhan makhluk hidup yang menghuni suatu wilayah alam." }
    ],
    "paragraf": [
      "Hutan mangrove atau hutan bakau adalah kelompok pepohonan yang mampu tumbuh di perairan payau dekat muara sungai dan pantai. Ciri khasnya adalah akar tunjang yang kuat dan mencuat di atas lumpur.",
      "Akar-akar mangrove yang rapat berfungsi seperti benteng alami. Saat ombak besar datang, akar tersebut meredam kekuatan gelombang sehingga mencegah terjadinya abrasi atau pengikisan daratan pantai.",
      "Selain melindungi pantai, kawasan mangrove juga menjadi tempat berlindung dan berkembang biak bagi kepiting bakau, udang kecil, ikan belanak, serta berbagai jenis burung pantai.",
      "Oleh sebab itu, menanam bibit mangrove dan tidak membuang sampah plastik ke muara sungai merupakan langkah nyata menjaga kelestarian alam pesisir kita."
    ],
    "soal": [
      {
        "pertanyaan": "Apa fungsi utama akar tunjang pohon mangrove terhadap gelombang laut?",
        "pilihan": [
          "Membuat air laut menjadi tawar",
          "Meredam kekuatan ombak dan mencegah abrasi pantai",
          "Mengeringkan lumpur di muara sungai",
          "Menghalangi perahu nelayan berlayar"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Akar mangrove yang rapat meredam kekuatan gelombang laut sehingga mencegah pengikisan (abrasi) pantai."
      },
      {
        "pertanyaan": "Di lingkungan seperti apa hutan mangrove biasanya tumbuh?",
        "pilihan": [
          "Di puncak gunung berbatu",
          "Di padang pasir yang kering",
          "Di perairan payau dekat muara sungai dan pantai",
          "Di tengah kebun teh dataran tinggi"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Paragraf pertama menyebutkan mangrove tumbuh di perairan payau dekat muara sungai dan pantai."
      },
      {
        "pertanyaan": "Tindakan sederhana apa yang dapat dilakukan pelajar untuk ikut menjaga hutan mangrove?",
        "pilihan": [
          "Menebang ranting mangrove untuk mainan",
          "Menangkap semua kepiting kecil di lumpur",
          "Tidak membuang sampah plastik ke sungai dan ikut menanam bibit",
          "Menimbun kawasan bakau dengan beton"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Menanam bibit mangrove dan tidak membuang sampah plastik menjaga ekosistem pesisir tetap lestari."
      }
    ]
  },

  // ======================== KELAS 5 ========================
  {
    "id": "lit-k5-1",
    "kelas": 5,
    "kategori": "Cerita Pendek",
    "judul": "Kebun Hidroponik Kelas Lima",
    "ikon": "🥬",
    "warnaAksen": "#10B981",
    "estimasiMenit": 4,
    "ringkasan": "Siswa kelas 5 memanfaatkan botol plastik bekas untuk menanam selada dan kangkung tanpa tanah.",
    "kosakata": [
      { "kata": "Hidroponik", "arti": "Cara bercocok tanam memanfaatkan air bernutrisi tanpa media tanah." },
      { "kata": "Nutrisi", "arti": "Zat makanan penting yang dibutuhkan tanaman agar tumbuh subur." }
    ],
    "paragraf": [
      "Halaman samping kelas lima sebelumnya hanya berupa selasar semen sempit yang kosong. Pak Hendra mengajak para siswa mengubahnya menjadi kebun hidroponik sederhana dari botol air mineral bekas.",
      "Setiap kelompok membawa tiga botol plastik, sumbu kain flanel, arang sekam, dan benih kangkung serta selada. Botol dipotong menjadi dua bagian: bagian bawah diisi air nutrisi, sedangkan bagian atas dibalik untuk menampung tanaman.",
      "Raka dan timnya mencatat pertumbuhan tinggi daun setiap tiga hari sekali di buku pengamatan. Pada minggu kedua, beberapa daun mulai menguning. Setelah berdiskusi, mereka sadar posisi rak kurang terkena sinar matahari pagi.",
      "Mereka memindahkan rak ke sisi timur selasar. Sebulan kemudian, kebun kelas lima panen raya! Sayuran segar itu diolah bersama di kegiatan makan sehat sekolah dan sebagian dibagikan kepada warga sekitar."
    ],
    "soal": [
      {
        "pertanyaan": "Mengapa tanaman hidroponik kelompok Raka sempat mengalami daun menguning pada minggu kedua?",
        "pilihan": [
          "Karena disiram air panas",
          "Karena posisi rak kurang mendapatkan sinar matahari pagi",
          "Karena botol plastiknya terlalu besar",
          "Karena tidak menggunakan tanah liat"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Setelah berdiskusi, mereka menemukan bahwa rak tanaman kurang terkena sinar matahari pagi lalu memindahkannya ke sisi timur."
      },
      {
        "pertanyaan": "Apa manfaat ganda dari proyek kebun hidroponik kelas lima?",
        "pilihan": [
          "Menghabiskan waktu pelajaran dan menambah sampah",
          "Mengurangi limbah botol plastik sekaligus menghasilkan sayuran sehat",
          "Menggantikan seluruh kebun petani di desa",
          "Menghilangkan kebutuhan air pada tanaman"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Mereka mendaur ulang botol plastik bekas menjadi wadah tanam dan menghasilkan sayuran segar untuk makan sehat."
      },
      {
        "pertanyaan": "Kebiasaan ilmiah apa yang diterapkan Raka dan timnya selama merawat tanaman?",
        "pilihan": [
          "Mencatat pertumbuhan daun secara berkala di buku pengamatan",
          "Membiarkan tanaman tumbuh tanpa pernah diperiksa",
          "Menebak hasil panen tanpa mengukur",
          "Memanen tanaman sebelum berdaun"
        ],
        "jawabanBenar": 0,
        "pembahasan": "Mereka rutin mencatat tinggi daun setiap tiga hari sekali dan mengevaluasi penyebab masalah daun menguning."
      }
    ]
  },
  {
    "id": "lit-k5-2",
    "kelas": 5,
    "kategori": "Teks Informasi",
    "judul": "Bagaimana Hujan Terbentuk? (Siklus Air)",
    "ikon": "🌧️",
    "warnaAksen": "#1E3A8A",
    "estimasiMenit": 4,
    "ringkasan": "Memahami proses penguapan, pengembunan, dan turunnya hujan yang menjaga ketersediaan air tawar.",
    "kosakata": [
      { "kata": "Evaporasi", "arti": "Proses penguapan air dari permukaan laut, sungai, atau danau karena panas matahari." },
      { "kata": "Kondensasi", "arti": "Perubahan uap air menjadi titik-titik air di udara yang membentuk awan." }
    ],
    "paragraf": [
      "Air di bumi tidak pernah habis meskipun digunakan setiap hari. Hal ini terjadi karena air mengalami perputaran terus-menerus yang disebut siklus air atau daur hidrologi.",
      "Proses ini dimulai dari evaporasi, yaitu penguapan air dari laut, sungai, dan danau akibat panas sinar matahari. Uap air yang ringan naik ke lapisan atmosfer yang lebih dingin.",
      "Di ketinggian, uap air mengalami kondensasi atau pendinginan sehingga berubah menjadi jutaan titik air kecil yang berkumpul membentuk awan. Semakin banyak titik air berkumpul, awan menjadi gelap dan berat.",
      "Ketika awan tidak lagi mampu menahan berat titik-titik air, terjadilah presipitasi atau turunnya hujan ke permukaan bumi. Air hujan kemudian meresap ke dalam tanah dan mengalir kembali ke sungai hingga laut."
    ],
    "soal": [
      {
        "pertanyaan": "Apa sumber energi utama yang menyebabkan terjadinya proses evaporasi (penguapan air)?",
        "pilihan": [
          "Tiupan angin malam",
          "Panas sinar matahari",
          "Cahaya bulan purnama",
          "Arus listrik di rumah"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Panas sinar matahari menguapkan air dari permukaan laut, sungai, dan danau."
      },
      {
        "pertanyaan": "Istilah ilmiah untuk proses berubahnya uap air menjadi titik-titik air pembentuk awan adalah...",
        "pilihan": ["Evaporasi", "Kondensasi", "Infiltrasi", "Erosi"],
        "jawabanBenar": 1,
        "pembahasan": "Kondensasi adalah proses pendinginan uap air menjadi titik-titik air kecil pembentuk awan."
      },
      {
        "pertanyaan": "Mengapa hutan dan tanah resapan sangat penting dalam tahap akhir siklus air?",
        "pilihan": [
          "Agar air hujan dapat meresap ke dalam tanah menjadi cadangan air bersih",
          "Agar matahari tidak bisa menyinari laut",
          "Agar awan tidak pernah turun menjadi hujan",
          "Agar sungai menjadi kering sepanjang tahun"
        ],
        "jawabanBenar": 0,
        "pembahasan": "Air hujan yang turun perlu meresap ke dalam tanah agar menjadi cadangan air tawar dan mencegah banjir."
      }
    ]
  },

  // ======================== KELAS 6 ========================
  {
    "id": "lit-k6-1",
    "kelas": 6,
    "kategori": "Cerita Pendek",
    "judul": "Misi Bank Sampah Sekolah",
    "ikon": "♻️",
    "warnaAksen": "#10B981",
    "estimasiMenit": 5,
    "ringkasan": "Alya dan pengurus kelas 6 menggerakkan program pilah sampah yang hasilnya membiayai pojok baca.",
    "kosakata": [
      { "kata": "Anorganik", "arti": "Jenis sampah seperti plastik, kertas, dan kaleng yang sulit terurai alami." },
      { "kata": "Kompos", "arti": "Pupuk alami yang berasal dari pelapukan sampah organik seperti daun kering." }
    ],
    "paragraf": [
      "Setiap Jumat siang, tempat sampah di belakang kantin sekolah sering meluap oleh gelas plastik dan kertas bekas. Alya, ketua kelas enam, mengusulkan ide 'Bank Sampah Ceria' saat rapat perwakilan siswa.",
      "Dengan bimbingan kepala sekolah, mereka menyiapkan tiga tempat sampah berkode warna di setiap kelas: hijau untuk daun dan sisa buah, kuning untuk plastik bersih, serta biru untuk kertas dan kardus.",
      "Sampah daun diolah menjadi pupuk kompos bagi taman sekolah. Sementara itu, plastik dan kardus yang telah dipilah ditimbang setiap akhir bulan dan disetorkan ke pengepul daur ulang desa.",
      "Dalam tiga bulan, tabungan Bank Sampah Ceria mencapai Rp450.000. Seluruh dana itu digunakan untuk membeli rak buku tambahan dan dua puluh judul cerita baru untuk Pojok Literasi sekolah. Lingkungan bersih, koleksi bacaan pun bertambah!"
    ],
    "soal": [
      {
        "pertanyaan": "Masalah apa yang mendorong Alya mengusulkan program Bank Sampah Ceria?",
        "pilihan": [
          "Kurangnya jumlah kantin di sekolah",
          "Tempat sampah belakang kantin yang sering meluap oleh plastik dan kertas",
          "Sekolah tidak memiliki lapangan olahraga",
          "Siswa tidak suka membaca komik"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Alya melihat tempat sampah di belakang kantin sering meluap setiap Jumat siang oleh gelas plastik dan kertas."
      },
      {
        "pertanyaan": "Pada tempat sampah warna apakah kertas dan kardus bekas harus dimasukkan?",
        "pilihan": ["Hijau", "Kuning", "Biru", "Merah"],
        "jawabanBenar": 2,
        "pembahasan": "Kode warna yang disepakati adalah hijau untuk organik, kuning untuk plastik bersih, dan biru untuk kertas serta kardus."
      },
      {
        "pertanyaan": "Bagaimana hasil dana tabungan Bank Sampah Ceria dimanfaatkan oleh siswa?",
        "pilihan": [
          "Dibagikan untuk jajan permen setiap hari",
          "Digunakan membeli rak buku dan 20 judul buku baru untuk Pojok Literasi",
          "Disimpan tanpa rencana penggunaan",
          "Dipakai membeli kantong plastik baru"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Dana Rp450.000 digunakan untuk menambah rak buku dan membeli dua puluh buku cerita baru untuk Pojok Literasi."
      }
    ]
  },
  {
    "id": "lit-k6-2",
    "kelas": 6,
    "kategori": "Teks Informasi",
    "judul": "Cerdas dan Aman Menjelajah Informasi Digital",
    "ikon": "💻",
    "warnaAksen": "#1E3A8A",
    "estimasiMenit": 5,
    "ringkasan": "Panduan literasi digital dasar bagi pelajar SD agar terhindar dari berita bohong (hoaks).",
    "kosakata": [
      { "kata": "Hoaks", "arti": "Informasi atau berita bohong yang dibuat seolah-olah benar." },
      { "kata": "Verifikasi", "arti": "Pemeriksaan kebenaran suatu informasi menggunakan sumber terpercaya." }
    ],
    "paragraf": [
      "Di era modern, internet memudahkan pelajar mencari referensi tugas sekolah, menonton video edukasi, dan membaca buku digital. Namun, tidak semua informasi yang beredar di media sosial dapat langsung dipercaya.",
      "Sering kali muncul berita dengan judul heboh yang ternyata hoaks. Sebelum membagikan pesan berantai, kita perlu menerapkan prinsip 'Saring Sebelum Sharing' dengan memeriksa siapa penulisnya dan kapan berita itu terbit.",
      "Bandingkan informasi tersebut dengan minimal dua sumber terpercaya, seperti situs resmi pemerintah, perpustakaan nasional, atau tanyakan langsung kepada guru dan orang tua.",
      "Selain itu, jaga selalu data pribadimu di dunia maya. Jangan pernah membagikan alamat rumah lengkap, kata sandi akun, atau nomor telepon keluarga kepada orang asing di internet."
    ],
    "soal": [
      {
        "pertanyaan": "Apa arti dari prinsip 'Saring Sebelum Sharing' dalam teks bacaan?",
        "pilihan": [
          "Membagikan berita secepat mungkin agar menjadi yang pertama",
          "Memeriksa kebenaran dan sumber informasi sebelum meneruskannya",
          "Menghapus semua aplikasi belajar di ponsel",
          "Hanya membaca judul tanpa membaca isi berita"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Prinsip tersebut mengajak kita mengecek penulis, waktu terbit, dan memverifikasi kebenaran berita sebelum menyebarkannya."
      },
      {
        "pertanyaan": "Langkah verifikasi yang tepat saat menemukan informasi meragukan di internet adalah...",
        "pilihan": [
          "Langsung meneruskan ke grup kelas",
          "Mempercayai karena judulnya sangat heboh",
          "Membandingkan dengan sumber terpercaya atau bertanya pada guru dan orang tua",
          "Menulis komentar marah pada unggahan tersebut"
        ],
        "jawabanBenar": 2,
        "pembahasan": "Kita perlu membandingkan dengan sumber resmi/terpercaya atau berkonsultasi dengan guru dan orang tua."
      },
      {
        "pertanyaan": "Manakah informasi yang TIDAK boleh dibagikan kepada orang asing di internet?",
        "pilihan": [
          "Judul buku cerita favorit",
          "Alamat rumah lengkap dan kata sandi akun",
          "Hobi menggambar pemandangan",
          "Nama mata pelajaran kesukaan"
        ],
        "jawabanBenar": 1,
        "pembahasan": "Alamat rumah lengkap, kata sandi akun, dan nomor telepon keluarga adalah data pribadi yang wajib dijaga kerahasiaannya."
      }
    ]
  }
];

/* --------------------------------------------------------------------------
 * 2. BANK SOAL INTERAKTIF BERJENJANG KELAS 1 - 6 (POJOK NUMERASI)
 *    Topik: "Operasi Hitung", "Pecahan", "Soal Cerita Harian"
 * -------------------------------------------------------------------------- */
const NUMERASI_DATA = [
  // ======================== KELAS 1 ========================
  {
    "id": "num-k1-1",
    "kelas": 1,
    "topik": "Operasi Hitung",
    "pertanyaan": "Berapakah hasil dari 7 + 5?",
    "visual": "🍎🍎🍎🍎🍎🍎🍎  +  🍎🍎🍎🍎🍎",
    "pilihan": ["10", "11", "12", "13"],
    "jawabanBenar": 2,
    "pembahasan": "Hitung maju 5 langkah setelah 7: 8, 9, 10, 11, 12. Jadi 7 + 5 = 12."
  },
  {
    "id": "num-k1-2",
    "kelas": 1,
    "topik": "Operasi Hitung",
    "pertanyaan": "Di meja ada 15 pensil warna. Sebanyak 6 pensil dipinjam teman. Berapa sisa pensil di meja?",
    "visual": "15 − 6 = ?",
    "pilihan": ["7", "8", "9", "10"],
    "jawabanBenar": 2,
    "pembahasan": "15 dikurangi 6 sama dengan 9 (karena 9 + 6 = 15)."
  },
  {
    "id": "num-k1-3",
    "kelas": 1,
    "topik": "Pecahan",
    "pertanyaan": "Sebuah donat dipotong menjadi 2 bagian yang sama besar. Setiap 1 bagian disebut...",
    "visual": "🍩 ➔ 🌓 + 🌗 (2 bagian sama besar)",
    "pilihan": ["Setengah (1/2)", "Sepertiga (1/3)", "Seperempat (1/4)", "Utuh (1)"],
    "jawabanBenar": 0,
    "pembahasan": "Satu benda utuh yang dibagi menjadi 2 bagian sama besar menghasilkan pecahan setengah (1/2)."
  },
  {
    "id": "num-k1-4",
    "kelas": 1,
    "topik": "Pecahan",
    "pertanyaan": "Ibu memotong 1 buah semangka menjadi 4 potong sama besar. Edo makan 1 potong. Bagian yang dimakan Edo adalah...",
    "visual": "🍉 dibagi 4 bagian sama besar, diambil 1",
    "pilihan": ["1/2", "1/3", "1/4", "4/1"],
    "jawabanBenar": 2,
    "pembahasan": "1 potong dari 4 potong yang sama besar ditulis sebagai pecahan 1/4 (seperempat)."
  },
  {
    "id": "num-k1-5",
    "kelas": 1,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Siti membawa 4 buku cerita dan 6 buku tulis di dalam tasnya. Berapa jumlah semua buku Siti?",
    "visual": "📕📕📕📕  +  📓📓📓📓📓📓",
    "pilihan": ["8 buku", "9 buku", "10 buku", "11 buku"],
    "jawabanBenar": 2,
    "pembahasan": "Jumlah semua buku = 4 + 6 = 10 buku."
  },
  {
    "id": "num-k1-6",
    "kelas": 1,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Di kolam ada 14 ekor ikan mas. Sebanyak 5 ekor berenang masuk ke balik batu. Berapa ekor ikan yang masih terlihat?",
    "visual": "🐠 14 ekor  −  5 ekor bersembunyi",
    "pilihan": ["8 ekor", "9 ekor", "10 ekor", "11 ekor"],
    "jawabanBenar": 1,
    "pembahasan": "14 − 5 = 9 ekor ikan yang masih terlihat berenang di kolam."
  },

  // ======================== KELAS 2 ========================
  {
    "id": "num-k2-1",
    "kelas": 2,
    "topik": "Operasi Hitung",
    "pertanyaan": "Berapakah hasil dari 34 + 28?",
    "visual": "34 + 28 = ?",
    "pilihan": ["52", "61", "62", "64"],
    "jawabanBenar": 2,
    "pembahasan": "Satuan: 4 + 8 = 12 (tulis 2, simpan 1 puluhan). Puluhan: 3 + 2 + 1 = 6. Hasilnya 62."
  },
  {
    "id": "num-k2-2",
    "kelas": 2,
    "topik": "Operasi Hitung",
    "pertanyaan": "Hasil dari perkalian 6 × 4 adalah...",
    "visual": "4 + 4 + 4 + 4 + 4 + 4 = ?",
    "pilihan": ["20", "22", "24", "28"],
    "jawabanBenar": 2,
    "pembahasan": "6 × 4 sama artinya dengan menjumlahkan angka 4 sebanyak 6 kali, hasilnya 24."
  },
  {
    "id": "num-k2-3",
    "kelas": 2,
    "topik": "Pecahan",
    "pertanyaan": "Sebuah kue bolu dipotong menjadi 3 bagian sama besar. Satu potong kue tersebut menyatakan pecahan...",
    "visual": "🍰 | 🍰 | 🍰  (diambil 1 potong)",
    "pilihan": ["1/2", "1/3", "1/4", "2/3"],
    "jawabanBenar": 1,
    "pembahasan": "1 bagian dari 3 bagian yang sama besar bernilai pecahan 1/3 (sepertiga)."
  },
  {
    "id": "num-k2-4",
    "kelas": 2,
    "topik": "Pecahan",
    "pertanyaan": "Ada 8 buah jeruk di piring. Setengah (1/2) dari jumlah jeruk itu diberikan kepada adik. Berapa buah jeruk yang diterima adik?",
    "visual": "🍊🍊🍊🍊 | 🍊🍊🍊🍊",
    "pilihan": ["2 buah", "3 buah", "4 buah", "6 buah"],
    "jawabanBenar": 2,
    "pembahasan": "Setengah dari 8 berarti 8 dibagi 2 sama dengan 4 buah jeruk."
  },
  {
    "id": "num-k2-5",
    "kelas": 2,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Budi membeli 3 bungkus penghapus. Setiap bungkus berisi 5 buah penghapus. Berapa jumlah seluruh penghapus Budi?",
    "visual": "📦(5) + 📦(5) + 📦(5)",
    "pilihan": ["8 buah", "12 buah", "15 buah", "18 buah"],
    "jawabanBenar": 2,
    "pembahasan": "3 bungkus × 5 penghapus = 15 buah penghapus."
  },
  {
    "id": "num-k2-6",
    "kelas": 2,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Panjang pita merah 45 cm dan pita kuning 30 cm. Berapa cm selisih panjang kedua pita tersebut?",
    "visual": "📏 45 cm  vs  30 cm",
    "pilihan": ["10 cm", "15 cm", "20 cm", "75 cm"],
    "jawabanBenar": 1,
    "pembahasan": "Selisih dihitung dengan pengurangan: 45 cm − 30 cm = 15 cm."
  },

  // ======================== KELAS 3 ========================
  {
    "id": "num-k3-1",
    "kelas": 3,
    "topik": "Operasi Hitung",
    "pertanyaan": "Berapakah hasil dari 245 + 178?",
    "visual": "245 + 178 = ?",
    "pilihan": ["413", "423", "433", "323"],
    "jawabanBenar": 1,
    "pembahasan": "5+8=13 (tulis 3 simpan 1); 4+7+1=12 (tulis 2 simpan 1); 2+1+1=4. Jadi hasilnya 423."
  },
  {
    "id": "num-k3-2",
    "kelas": 3,
    "topik": "Operasi Hitung",
    "pertanyaan": "Hasil dari pembagian 72 ÷ 8 adalah...",
    "visual": "72 ÷ 8 = ?",
    "pilihan": ["7", "8", "9", "10"],
    "jawabanBenar": 2,
    "pembahasan": "Karena 8 × 9 = 72, maka hasil dari 72 ÷ 8 adalah 9."
  },
  {
    "id": "num-k3-3",
    "kelas": 3,
    "topik": "Pecahan",
    "pertanyaan": "Manakah pecahan yang nilainya LEBIH BESAR antara 3/8 dan 5/8?",
    "visual": "🟦🟦🟦⬜⬜⬜⬜⬜ (3/8)  vs  🟦🟦🟦🟦🟦⬜⬜⬜ (5/8)",
    "pilihan": ["3/8 lebih besar", "5/8 lebih besar", "Keduanya sama besar", "Tidak dapat dibandingkan"],
    "jawabanBenar": 1,
    "pembahasan": "Karena penyebutnya sama (8), bandingkan pembilangnya: 5 > 3, jadi 5/8 lebih besar."
  },
  {
    "id": "num-k3-4",
    "kelas": 3,
    "topik": "Pecahan",
    "pertanyaan": "Berapakah hasil dari 2/7 + 3/7?",
    "visual": "2/7 + 3/7 = ?",
    "pilihan": ["5/14", "5/7", "6/7", "1/7"],
    "jawabanBenar": 1,
    "pembahasan": "Penyebut sudah sama (7), cukup jumlahkan pembilangnya: 2 + 3 = 5, sehingga hasilnya 5/7."
  },
  {
    "id": "num-k3-5",
    "kelas": 3,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Ibu Guru mempunyai 48 permen yang akan dibagikan sama rata kepada 6 kelompok belajar. Berapa permen yang diterima tiap kelompok?",
    "visual": "🍬 48 permen ÷ 6 kelompok",
    "pilihan": ["6 permen", "7 permen", "8 permen", "9 permen"],
    "jawabanBenar": 2,
    "pembahasan": "48 ÷ 6 = 8 permen untuk setiap kelompok belajar."
  },
  {
    "id": "num-k3-6",
    "kelas": 3,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Rani mulai membaca buku pukul 15.15 dan selesai pukul 15.50. Berapa menit lama Rani membaca?",
    "visual": "🕒 15.15  ➔  15.50",
    "pilihan": ["25 menit", "30 menit", "35 menit", "45 menit"],
    "jawabanBenar": 2,
    "pembahasan": "50 menit − 15 menit = 35 menit."
  },

  // ======================== KELAS 4 ========================
  {
    "id": "num-k4-1",
    "kelas": 4,
    "topik": "Operasi Hitung",
    "pertanyaan": "Berapakah hasil dari 120 + 15 × 4?",
    "visual": "120 + (15 × 4) = ?",
    "pilihan": ["540", "180", "160", "200"],
    "jawabanBenar": 1,
    "pembahasan": "Kerjakan perkalian terlebih dahulu: 15 × 4 = 60. Lalu 120 + 60 = 180."
  },
  {
    "id": "num-k4-2",
    "kelas": 4,
    "topik": "Operasi Hitung",
    "pertanyaan": "Faktor Persekutuan Terbesar (FPB) dari 12 dan 18 adalah...",
    "visual": "FPB(12, 18) = ?",
    "pilihan": ["3", "4", "6", "9"],
    "jawabanBenar": 2,
    "pembahasan": "Faktor 12 = {1,2,3,4,6,12} dan faktor 18 = {1,2,3,6,9,18}. Faktor persekutuan terbesarnya adalah 6."
  },
  {
    "id": "num-k4-3",
    "kelas": 4,
    "topik": "Pecahan",
    "pertanyaan": "Pecahan yang SENILAI dengan 2/3 adalah...",
    "visual": "2/3 = ?/?",
    "pilihan": ["4/9", "6/9", "5/6", "3/6"],
    "jawabanBenar": 1,
    "pembahasan": "Kalikan pembilang dan penyebut dengan angka yang sama (×3): (2×3)/(3×3) = 6/9."
  },
  {
    "id": "num-k4-4",
    "kelas": 4,
    "topik": "Pecahan",
    "pertanyaan": "Bentuk desimal dari pecahan 3/4 adalah...",
    "visual": "3/4 = ? (desimal)",
    "pilihan": ["0,25", "0,50", "0,75", "0,80"],
    "jawabanBenar": 2,
    "pembahasan": "Ubah penyebut menjadi 100: (3×25)/(4×25) = 75/100 = 0,75."
  },
  {
    "id": "num-k4-5",
    "kelas": 4,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Sebuah taman sekolah berbentuk persegi panjang dengan panjang 12 meter dan lebar 8 meter. Berapa meter keliling taman tersebut?",
    "visual": "📐 Panjang = 12 m, Lebar = 8 m",
    "pilihan": ["20 meter", "32 meter", "40 meter", "96 meter"],
    "jawabanBenar": 2,
    "pembahasan": "Keliling persegi panjang = 2 × (p + l) = 2 × (12 + 8) = 2 × 20 = 40 meter."
  },
  {
    "id": "num-k4-6",
    "kelas": 4,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Nadia membeli 4 buku tulis seharga Rp3.500 per buku. Ia membayar dengan selembar uang Rp20.000. Berapa uang kembaliannya?",
    "visual": "💵 Rp20.000 − (4 × Rp3.500)",
    "pilihan": ["Rp4.000", "Rp5.000", "Rp6.000", "Rp7.000"],
    "jawabanBenar": 2,
    "pembahasan": "Total belanja = 4 × Rp3.500 = Rp14.000. Kembalian = Rp20.000 − Rp14.000 = Rp6.000."
  },

  // ======================== KELAS 5 ========================
  {
    "id": "num-k5-1",
    "kelas": 5,
    "topik": "Operasi Hitung",
    "pertanyaan": "Berapakah hasil dari 325 × 12 − 900?",
    "visual": "(325 × 12) − 900 = ?",
    "pilihan": ["2.800", "3.000", "3.100", "3.900"],
    "jawabanBenar": 1,
    "pembahasan": "325 × 12 = 3.900. Lalu 3.900 − 900 = 3.000."
  },
  {
    "id": "num-k5-2",
    "kelas": 5,
    "topik": "Operasi Hitung",
    "pertanyaan": "Nilai dari 12² + √81 adalah...",
    "visual": "12² + √81 = ?",
    "pilihan": ["153", "145", "163", "135"],
    "jawabanBenar": 0,
    "pembahasan": "12² = 144 dan √81 = 9. Maka 144 + 9 = 153."
  },
  {
    "id": "num-k5-3",
    "kelas": 5,
    "topik": "Pecahan",
    "pertanyaan": "Hasil penjumlahan dari 1/3 + 1/4 adalah...",
    "visual": "1/3 + 1/4 = ?",
    "pilihan": ["2/7", "5/12", "7/12", "1/12"],
    "jawabanBenar": 2,
    "pembahasan": "Samakan penyebut ke 12: 4/12 + 3/12 = 7/12."
  },
  {
    "id": "num-k5-4",
    "kelas": 5,
    "topik": "Pecahan",
    "pertanyaan": "Ibu memiliki 2 1/2 kg gula pasir. Sebanyak 3/4 kg dipakai membuat kue. Berapa kg sisa gula pasir Ibu?",
    "visual": "2,5 kg − 0,75 kg = ?",
    "pilihan": ["1 1/4 kg", "1 1/2 kg", "1 3/4 kg", "2 1/4 kg"],
    "jawabanBenar": 2,
    "pembahasan": "2 1/2 = 5/2 = 10/4. Lalu 10/4 − 3/4 = 7/4 = 1 3/4 kg."
  },
  {
    "id": "num-k5-5",
    "kelas": 5,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Sebuah bak penampungan air berbentuk balok berukuran panjang 50 cm, lebar 40 cm, dan tinggi 30 cm. Berapa liter volumenya? (1 liter = 1.000 cm³)",
    "visual": "💧 V = 50 × 40 × 30 cm³",
    "pilihan": ["40 liter", "50 liter", "60 liter", "120 liter"],
    "jawabanBenar": 2,
    "pembahasan": "Volume = 50 × 40 × 30 = 60.000 cm³. Dibagi 1.000 menjadi 60 liter."
  },
  {
    "id": "num-k5-6",
    "kelas": 5,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Ayah bersepeda menuju kantor desa sejauh 12 km dalam waktu 30 menit (0,5 jam). Berapa kecepatan rata-rata sepeda Ayah?",
    "visual": "🚲 Jarak = 12 km, Waktu = 0,5 jam",
    "pilihan": ["18 km/jam", "20 km/jam", "24 km/jam", "30 km/jam"],
    "jawabanBenar": 2,
    "pembahasan": "Kecepatan = Jarak ÷ Waktu = 12 ÷ 0,5 = 24 km/jam."
  },

  // ======================== KELAS 6 ========================
  {
    "id": "num-k6-1",
    "kelas": 6,
    "topik": "Operasi Hitung",
    "pertanyaan": "Hasil dari (−18) + 32 − (−6) adalah...",
    "visual": "(−18) + 32 + 6 = ?",
    "pilihan": ["8", "14", "20", "26"],
    "jawabanBenar": 2,
    "pembahasan": "(−18) + 32 = 14. Dikurangi (−6) sama dengan ditambah 6: 14 + 6 = 20."
  },
  {
    "id": "num-k6-2",
    "kelas": 6,
    "topik": "Operasi Hitung",
    "pertanyaan": "Nilai ulangan IPA Alya adalah 80, 85, 90, 85, dan 95. Berapakah nilai rata-rata (mean) Alya?",
    "visual": "📊 Data: 80, 85, 90, 85, 95",
    "pilihan": ["85", "86", "87", "88"],
    "jawabanBenar": 2,
    "pembahasan": "Jumlah nilai = 80 + 85 + 90 + 85 + 95 = 435. Rata-rata = 435 ÷ 5 = 87."
  },
  {
    "id": "num-k6-3",
    "kelas": 6,
    "topik": "Pecahan",
    "pertanyaan": "Di perpustakaan terdapat 120 buku. Sebanyak 35% adalah buku cerita rakyat. Berapa eksemplar jumlah buku cerita rakyat?",
    "visual": "📚 35% dari 120 buku = ?",
    "pilihan": ["36 buku", "40 buku", "42 buku", "48 buku"],
    "jawabanBenar": 2,
    "pembahasan": "35/100 × 120 = (35 × 120) / 100 = 4.200 / 100 = 42 buku."
  },
  {
    "id": "num-k6-4",
    "kelas": 6,
    "topik": "Pecahan",
    "pertanyaan": "Berapakah hasil dari 3/5 × 1,5 ÷ 1/2?",
    "visual": "3/5 × 3/2 × 2/1 = ?",
    "pilihan": ["0,9", "1,2", "1,8", "2,4"],
    "jawabanBenar": 2,
    "pembahasan": "3/5 × 3/2 = 9/10. Dibagi 1/2 berarti dikali 2: 9/10 × 2 = 18/10 = 1,8."
  },
  {
    "id": "num-k6-5",
    "kelas": 6,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Harga sebuah tas sekolah Rp150.000. Koperasi sekolah memberikan diskon 20% saat tahun ajaran baru. Berapa harga yang harus dibayar?",
    "visual": "🎒 Rp150.000 — Diskon 20%",
    "pilihan": ["Rp110.000", "Rp120.000", "Rp125.000", "Rp130.000"],
    "jawabanBenar": 1,
    "pembahasan": "Besar diskon = 20% × Rp150.000 = Rp30.000. Harga bayar = Rp150.000 − Rp30.000 = Rp120.000."
  },
  {
    "id": "num-k6-6",
    "kelas": 6,
    "topik": "Soal Cerita Harian",
    "pertanyaan": "Lapangan upacara memiliki taman lingkaran berjari-jari 7 meter. Berapakah luas taman lingkaran tersebut? (π = 22/7)",
    "visual": "⭕ r = 7 m,  Luas = π × r × r",
    "pilihan": ["44 m²", "88 m²", "154 m²", "308 m²"],
    "jawabanBenar": 2,
    "pembahasan": "Luas lingkaran = 22/7 × 7 × 7 = 22 × 7 = 154 m²."
  }
];

/* --------------------------------------------------------------------------
 * 3. DAFTAR TANTANGAN HARIAN (BERANDA)
 * -------------------------------------------------------------------------- */
const TANTANGAN_HARIAN_DATA = [
  {
    "id": "th-1",
    "judul": "Pembaca Pagi Ceria",
    "deskripsi": "Selesaikan minimal 1 kartu bacaan di Pojok Literasi beserta 3 soal pemahamannya.",
    "targetMenu": "literasi",
    "poinBintang": 15,
    "ikon": "📖"
  },
  {
    "id": "th-2",
    "judul": "Jagoan Hitung Cepat",
    "deskripsi": "Selesaikan 1 sesi latihan di Pojok Numerasi dengan skor minimal 70.",
    "targetMenu": "numerasi",
    "poinBintang": 20,
    "ikon": "🧮"
  },
  {
    "id": "th-3",
    "judul": "Teka-Teki Kilat Hari Ini",
    "deskripsi": "Jawab 1 pertanyaan bonus harian untuk mengasah logika literasi & numerasimu!",
    "targetMenu": "bonus",
    "poinBintang": 10,
    "ikon": "⭐"
  }
];

/* --------------------------------------------------------------------------
 * 4. MINI KUIS BONUS HARIAN (BERGANTI OTOMATIS BERDASARKAN HARI)
 * -------------------------------------------------------------------------- */
const BONUS_HARIAN_DATA = [
  {
    "pertanyaan": "Jika dalam 1 minggu ada 7 hari, berapa hari dalam 3 minggu?",
    "pilihan": ["14 hari", "21 hari", "24 hari", "28 hari"],
    "jawabanBenar": 1,
    "pembahasan": "3 × 7 hari = 21 hari."
  },
  {
    "pertanyaan": "Manakah kalimat ajakan yang paling santun untuk menjaga kebersihan kelas?",
    "pilihan": [
      "Cepat buang sampah itu sekarang!",
      "Mari kita buang sampah pada tempatnya agar kelas selalu nyaman.",
      "Jangan duduk di sini, kotor!",
      "Buang saja sampah ke luar jendela."
    ],
    "jawabanBenar": 1,
    "pembahasan": "Kata 'Mari kita...' merupakan kalimat ajakan yang santun dan positif."
  },
  {
    "pertanyaan": "Sebuah persegi memiliki panjang sisi 9 cm. Berapakah kelilingnya?",
    "pilihan": ["18 cm", "27 cm", "36 cm", "81 cm"],
    "jawabanBenar": 2,
    "pembahasan": "Keliling persegi = 4 × sisi = 4 × 9 cm = 36 cm."
  },
  {
    "pertanyaan": "Sinonim (persamaan kata) dari kata 'gemar' adalah...",
    "pilihan": ["Malas", "Suka", "Takut", "Lupa"],
    "jawabanBenar": 1,
    "pembahasan": "Gemar artinya sangat suka atau hobi melakukan sesuatu."
  }
];

/* --------------------------------------------------------------------------
 * 5. CONTOH DATA AWAL SISWA (UNTUK DEMO DASBOR GURU SAAT PERTAMA DIBUKA)
 *    Data siswa yang login/bermain akan otomatis ditambahkan dan disimpan
 *    ke localStorage bersama data ini.
 * -------------------------------------------------------------------------- */
const CONTOH_SISWA_DATA = [
  {
    "id": "siswa-demo-1",
    "nama": "Bima Pratama",
    "kelas": 1,
    "bacaanSelesai": [
      { "id": "lit-k1-1", "judul": "Kucing Kecil di Halaman Sekolah", "skor": 100, "tanggal": "2026-12-23" }
    ],
    "riwayatNumerasi": [
      { "topik": "Operasi Hitung", "kelas": 1, "skor": 100, "benar": 2, "total": 2, "tanggal": "2026-12-23" }
    ],
    "bintang": 35,
    "terakhirAktif": "2026-12-23"
  },
  {
    "id": "siswa-demo-2",
    "nama": "Siti Rahmawati",
    "kelas": 2,
    "bacaanSelesai": [
      { "id": "lit-k2-1", "judul": "Piket Kelas yang Menyenangkan", "skor": 100, "tanggal": "2026-12-24" },
      { "id": "lit-k2-2", "judul": "Pohon Kelapa, Pohon Seribu Manfaat", "skor": 67, "tanggal": "2026-12-24" }
    ],
    "riwayatNumerasi": [
      { "topik": "Semua Topik", "kelas": 2, "skor": 83, "benar": 5, "total": 6, "tanggal": "2026-12-24" }
    ],
    "bintang": 60,
    "terakhirAktif": "2026-12-24"
  },
  {
    "id": "siswa-demo-3",
    "nama": "Dafa Nugraha",
    "kelas": 3,
    "bacaanSelesai": [
      { "id": "lit-k3-1", "judul": "Celengan Bambu Milik Dafa", "skor": 100, "tanggal": "2026-12-22" }
    ],
    "riwayatNumerasi": [
      { "topik": "Pecahan", "kelas": 3, "skor": 100, "benar": 2, "total": 2, "tanggal": "2026-12-22" },
      { "topik": "Soal Cerita Harian", "kelas": 3, "skor": 50, "benar": 1, "total": 2, "tanggal": "2026-12-23" }
    ],
    "bintang": 45,
    "terakhirAktif": "2026-12-23"
  },
  {
    "id": "siswa-demo-4",
    "nama": "Nadia Kusuma",
    "kelas": 4,
    "bacaanSelesai": [
      { "id": "lit-k4-1", "judul": "Festival Layang-Layang di Pantai", "skor": 100, "tanggal": "2026-12-24" },
      { "id": "lit-k4-2", "judul": "Hutan Mangrove Penjaga Garis Pantai", "skor": 100, "tanggal": "2026-12-25" }
    ],
    "riwayatNumerasi": [
      { "topik": "Semua Topik", "kelas": 4, "skor": 100, "benar": 6, "total": 6, "tanggal": "2026-12-25" }
    ],
    "bintang": 85,
    "terakhirAktif": "2026-12-25"
  },
  {
    "id": "siswa-demo-5",
    "nama": "Raka Wijaya",
    "kelas": 5,
    "bacaanSelesai": [
      { "id": "lit-k5-1", "judul": "Kebun Hidroponik Kelas Lima", "skor": 67, "tanggal": "2026-12-24" }
    ],
    "riwayatNumerasi": [
      { "topik": "Operasi Hitung", "kelas": 5, "skor": 100, "benar": 2, "total": 2, "tanggal": "2026-12-24" },
      { "topik": "Pecahan", "kelas": 5, "skor": 100, "benar": 2, "total": 2, "tanggal": "2026-12-24" }
    ],
    "bintang": 55,
    "terakhirAktif": "2026-12-24"
  },
  {
    "id": "siswa-demo-6",
    "nama": "Alya Putri Lestari",
    "kelas": 6,
    "bacaanSelesai": [
      { "id": "lit-k6-1", "judul": "Misi Bank Sampah Sekolah", "skor": 100, "tanggal": "2026-12-25" },
      { "id": "lit-k6-2", "judul": "Cerdas dan Aman Menjelajah Informasi Digital", "skor": 100, "tanggal": "2026-12-25" }
    ],
    "riwayatNumerasi": [
      { "topik": "Semua Topik", "kelas": 6, "skor": 83, "benar": 5, "total": 6, "tanggal": "2026-12-25" },
      { "topik": "Soal Cerita Harian", "kelas": 6, "skor": 100, "benar": 2, "total": 2, "tanggal": "2026-12-25" }
    ],
    "bintang": 95,
    "terakhirAktif": "2026-12-25"
  }
];
