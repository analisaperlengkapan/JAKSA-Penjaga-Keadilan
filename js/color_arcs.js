(function (D) {
  if (!D || !D.story) return;

  D.story.colorArcs = [
    {
      id: 'blue', title: 'Berkas Biru', color: 'Biru Muda', bidang: 'Pengawasan',
      kicker: 'Berkas Lanjutan V · Pengawasan Internal',
      intro: 'Sebuah laporan tanpa nama masuk ke meja pengawasan: seorang jaksa diduga membocorkan berkas perkara ke pihak yang sedang diperiksa. Tidak ada saksi yang mau tampil, dan berkas yang disebut hilang dari arsip. Kamu harus mengawasi pengawas—tanpa menjadi alat siapa pun.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['integritas', 'kepercayaan'],
      axisLabels: ['Integritas', 'Kepercayaan'],
      scenes: [
        {
          id: 'laporan', label: 'Adegan 01', title: 'Laporan Tanpa Nama', place: 'Ruang Pengawasan · Lantai Enam', time: 'Hari 300 · 08.05',
          text: 'Laporan itu dikirim lewat pos, tanpa tanda tangan. Isinya nama seorang jaksa, nomor berkas, dan satu kalimat: “Dia membocorkan surat perintah penyidikan.” Di amplop ada sidik jari yang belum teridentifikasi.',
          question: 'Apa langkah pertamamu?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi nomor berkas dan sidik jari sebelum memanggil siapa pun.', result: 'Nomor berkas cocok, tetapi sidik jari tidak ada di database. Penyelidikan diam-diam dimulai.', integritas: 2, kepercayaan: 1 },
            { id: 'lindungi', label: 'Cari pelapor dan tawarkan perlindungan lebih dulu.', result: 'Pelapor ditemukan, tetapi ia hanya mau bicara jika namanya tidak pernah dicatat.', integritas: 1, kepercayaan: 2 },
            { id: 'publik', label: 'Umumkan laporan itu agar pengawasan publik ikut menekan.', result: 'Publik bereaksi. Namun laporan yang belum diverifikasi membuat kantor panik.', integritas: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'arsip', label: 'Adegan 02', title: 'Ruang Arsip', place: 'Arsip Perkara · Basement', time: 'Hari 303 · 21.10',
          text: 'Berkas yang disebut dalam laporan tidak ada di rak. Catatan peminjaman menunjukkan berkas itu keluar malam hari, ditandatangani dengan kode pejabat yang sudah pensiun. Di sudut ruangan, seorang staf arsip menghindari tatapanmu.',
          question: 'Bagaimana kamu merekonstruksi hilangnya berkas?',
          options: [
            { id: 'audit', label: 'Audit catatan peminjaman dan rekaman kamera.', result: 'Rekaman menunjukkan seseorang memakai kode lama. Bukti menguat, tetapi staf arsip belum bicara.', integritas: 2, kepercayaan: 1 },
            { id: 'wawancara', label: 'Wawancara staf arsip dengan jaminan kerahasiaan.', result: 'Staf arsip mengaku ditekan. Ia bersedia membantu jika keluarganya dilindungi.', integritas: 1, kepercayaan: 2 },
            { id: 'rekonstruksi', label: 'Susun ulang berkas dari salinan digital dan surat lain.', result: 'Rekonstruksi memberi gambaran, tetapi tidak membuktikan siapa yang mengambil aslinya.', integritas: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'inspektur', label: 'Adegan 03', title: 'Meja Inspektur', place: 'Ruang Inspektur · Lantai Sembilan', time: 'Hari 306 · 15.40',
          text: 'Inspektur memanggilmu. Ia menunjukkan surat yang menyebut namamu sebagai “pihak yang memperkeruh suasana”. Ia menawarkan jalan damai: laporan ditutup sebagai “tidak cukup bukti”, dan kariermu aman. Di luar jendela, hujan mulai turun.',
          question: 'Apa yang kamu lakukan di ruangan itu?',
          options: [
            { id: 'laporkan', label: 'Tolak tawaran dan laporkan inspektur ke pengawasan lebih tinggi.', result: 'Laporan naik ke tingkat atas. Kamu mendapat musuh baru, tetapi berkas tetap hidup.', integritas: 2, kepercayaan: 1 },
            { id: 'rekam', label: 'Rekam percakapan dan cari dukungan kolega.', result: 'Rekaman menjadi jaring pengaman. Kolega mulai terbuka, tetapi kantor terbelah.', integritas: 1, kepercayaan: 2 },
            { id: 'tunda', label: 'Minta waktu dan periksa ulang semua bukti.', result: 'Tidak ada keputusan hari itu. Berkas tetap ada, tetapi tekanan terus bertambah.', integritas: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'biru', label: 'Adegan 04', title: 'Berkas Biru', place: 'Ruang Rapat Pengawasan', time: 'Hari 312 · 09.00',
          text: 'Rapat pengawasan digelar tertutup. Tiga rekomendasi disiapkan: sanksi berat bagi jaksa yang bocor, pembinaan internal tanpa nama, atau penyerahan ke inspektorat eksternal. Setiap pilihan akan menjadi preseden.',
          question: 'Rekomendasi mana yang kamu tanda tangani?',
          options: [
            { id: 'rekomendasi', label: 'Rekomendasi sanksi dan perbaikan sistem arsip.', result: 'Sanksi dijatuhkan, sistem diperbaiki. Sebagian kolega merasa pengawasan terlalu keras.', integritas: 2, kepercayaan: 1 },
            { id: 'pembinaan', label: 'Pembinaan tertutup dengan pemulihan saksi.', result: 'Nama pelapor aman dan jaksa mendapat pembinaan. Publik tidak tahu apa yang terjadi.', integritas: 1, kepercayaan: 2 },
            { id: 'serah', label: 'Serahkan ke inspektorat eksternal agar tidak ada konflik kepentingan.', result: 'Berkas keluar dari rumah sendiri. Institusi terlihat terbuka, tetapi kepercayaan internal retak.', integritas: 1, kepercayaan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'bersih', title: 'Pengawasan yang Bersih', text: 'Integritas dan kepercayaan berjalan bersama. Sanksi dijatuhkan, saksi dilindungi, dan sistem arsip diperbaiki tanpa mengorbankan nama orang.' },
        { id: 'seremonial', title: 'Audit Seremonial', text: 'Laporan lengkap, rekomendasi resmi, tetapi perubahan tidak menyentuh akar masalah. Pengawasan menang di atas kertas.' },
        { id: 'diam', title: 'Kebenaran yang Diredam', text: 'Kantor tetap terlihat rapi. Namun pelapor merasa suaranya dibungkam, dan pengawasan menjadi ritual tanpa gigi.' }
      ],
      disclaimer: 'Berkas Biru adalah cerita fiktif tentang fungsi pengawasan internal. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'green', title: 'Berkas Hijau', color: 'Hijau Muda', bidang: 'Intelijen',
      kicker: 'Berkas Lanjutan VI · Intelijen Penegakan Hukum',
      intro: 'Laporan lapangan dari sebuah pelabuhan kecil menyebut pungutan liar yang melibatkan oknum bea cukai, preman, dan seorang pejabat daerah. Informasinya belum matang, tetapi polanya berulang. Kamu harus memilih antara mengumpulkan informasi, melindungi sumber, atau bergerak sebelum bukti hilang.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['informasi', 'pencegahan'],
      axisLabels: ['Informasi', 'Pencegahan'],
      scenes: [
        {
          id: 'lapangan', label: 'Adegan 01', title: 'Laporan Lapangan', place: 'Pelabuhan Kecil · Pos Timur', time: 'Hari 320 · 05.45',
          text: 'Seorang nelayan menyerahkan catatan pungutan: nama kapal, jam, dan jumlah uang. Ia tidak mau bersaksi di pengadilan. Di dermaga, dua orang mengawasi percakapanmu dari kejauhan.',
          question: 'Bagaimana kamu menangani laporan pertama?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi pola pungutan dengan data kapal dan rekaman.', result: 'Pola cocok. Kamu mendapat gambaran awal, tetapi sumber belum aman.', informasi: 2, pencegahan: 1 },
            { id: 'warga', label: 'Dengarkan warga dan bangun jaringan informasi komunitas.', result: 'Warga mulai percaya. Informasi bertambah, tetapi belum cukup untuk operasi.', informasi: 1, pencegahan: 2 },
            { id: 'operasi', label: 'Minta operasi cepat sebelum pelaku berpindah.', result: 'Operasi dilakukan. Beberapa pelaku kecil ditangkap, tetapi otak jaringan lolos.', informasi: 1, pencegahan: 1 }
          ]
        },
        {
          id: 'peta', label: 'Adegan 02', title: 'Peta Jaringan', place: 'Ruang Intelijen · Dinding Peta', time: 'Hari 324 · 13.20',
          text: 'Di dinding, nama-nama tersusun seperti jaring: bea cukai, preman, koperasi, dan seorang pejabat daerah. Ada satu nama yang tidak punya garis penghubung. Kamu bisa mengisi garis itu dengan pengawasan, komunikasi warga, atau koordinasi resmi.',
          question: 'Bagaimana kamu memetakan jaringan?',
          options: [
            { id: 'analisis', label: 'Analisis arus uang dan jadwal kapal.', result: 'Peta makin tajam. Namun analisis membutuhkan waktu dan data tambahan.', informasi: 2, pencegahan: 1 },
            { id: 'komunitas', label: 'Libatkan warga untuk memetakan siapa yang memungut.', result: 'Warga memberi nama dan lokasi. Informasi manusiawi, tetapi risiko bocor lebih tinggi.', informasi: 1, pencegahan: 2 },
            { id: 'koordinasi', label: 'Koordinasikan dengan instansi lain sebelum bergerak.', result: 'Koordinasi membuka pintu, tetapi juga memberi pelaku waktu bersiap.', informasi: 1, pencegahan: 1 }
          ]
        },
        {
          id: 'senyap', label: 'Adegan 03', title: 'Operasi Senyap', place: 'Pelabuhan · Gudang Tua', time: 'Hari 328 · 02.30',
          text: 'Intelijen menemukan gudang tempat uang pungutan dikumpulkan. Ada dua pilihan: menyegel gudang malam ini, atau membiarkannya berjalan sementara untuk melihat siapa yang datang mengambil. Warga di sekitar gudang masih tidur.',
          question: 'Apa yang kamu pilih?',
          options: [
            { id: 'cegah', label: 'Segel gudang dan hentikan pungutan sekarang.', result: 'Pungutan berhenti, warga lega. Namun bukti aliran ke pejabat besar belum lengkap.', informasi: 1, pencegahan: 2 },
            { id: 'lindungi', label: 'Awasi gudang dan evakuasi warga yang berisiko.', result: 'Warga aman dan jaringan terpantau. Operasi memakan waktu lebih lama.', informasi: 1, pencegahan: 2 },
            { id: 'tindak', label: 'Gelar operasi bersama aparat penegak hukum.', result: 'Operasi berjalan. Beberapa pelaku ditangkap, tetapi pimpinan jaringan mendapat bocoran.', informasi: 1, pencegahan: 1 }
          ]
        },
        {
          id: 'hijau', label: 'Adegan 04', title: 'Berkas Hijau', place: 'Ruang Intelijen · Meja Akhir', time: 'Hari 332 · 08.00',
          text: 'Berkas Hijau sampai di meja keputusan. Kamu bisa menyerahkan rekomendasi operasi, membuka peringatan dini kepada publik, atau menahan berkas sampai informasi lebih lengkap. Tidak ada pilihan yang sepenuhnya aman.',
          question: 'Apa isi rekomendasi terakhirmu?',
          options: [
            { id: 'cerdas', label: 'Rekomendasi operasi cerdas dengan perlindungan sumber.', result: 'Operasi berjalan berdasarkan informasi yang kuat. Sumber tetap aman, dan jaringan terpetakan.', informasi: 2, pencegahan: 1 },
            { id: 'terbuka', label: 'Buka peringatan dini kepada warga dan instansi terkait.', result: 'Warga waspada. Pelaku utama sempat melarikan diri, tetapi pungutan berkurang.', informasi: 1, pencegahan: 2 },
            { id: 'serah', label: 'Serahkan berkas ke pimpinan tanpa rekomendasi.', result: 'Berkas berpindah meja. Tidak ada keputusan cepat, dan pelabuhan kembali seperti semula.', informasi: 1, pencegahan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'cerdas', title: 'Intelijen yang Cerdas', text: 'Informasi dan pencegahan berjalan seimbang. Operasi tepat sasaran, sumber terlindungi, dan warga merasakan perubahan.' },
        { id: 'buta', title: 'Operasi Tanpa Arah', text: 'Informasi menumpuk, tetapi tidak menjadi tindakan. Berkas Hijau menjadi arsip tebal yang tidak pernah mengubah pelabuhan.' },
        { id: 'terbuka', title: 'Peringatan Terlambat', text: 'Warga diperingatkan, tetapi pelaku utama sudah tahu. Pencegahan datang setelah kerugian terjadi.' }
      ],
      disclaimer: 'Berkas Hijau adalah cerita fiktif tentang fungsi intelijen penegakan hukum. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'asset', title: 'Berkas Kuning Tua', color: 'Kuning Tua', bidang: 'Pembinaan · Pemulihan Aset',
      kicker: 'Berkas Lanjutan VII · Pemulihan Aset',
      intro: 'Uang hasil korupsi tidak hanya berpindah rekening; ia berubah menjadi rumah, saham, dan tanah. Kamu mendapat mandat menelusuri aset yang disembunyikan di dalam dan luar negeri. Pertanyaannya bukan hanya berapa yang bisa dirampas, tetapi siapa yang berhak menerima pemulihannya.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['aset', 'pemulihan'],
      axisLabels: ['Aset', 'Pemulihan'],
      scenes: [
        {
          id: 'rekening', label: 'Adegan 01', title: 'Jejak Rekening', place: 'Ruang Pemulihan Aset · Lantai Tujuh', time: 'Hari 340 · 09.15',
          text: 'Rekening yayasan mengalir ke tiga perusahaan cangkang. Salah satunya membeli rumah untuk keluarga korban tanpa nama. Di berkas ada catatan: “pembayaran kompensasi sukarela.” Kamu harus memisahkan aset pidana dari aset yang sudah dipakai untuk pemulihan.',
          question: 'Apa fokus penelusuranmu?',
          options: [
            { id: 'forensik', label: 'Telusuri aliran uang dan buktikan asal aset.', result: 'Aliran dana terpetakan. Rumah korban masuk daftar aset yang harus diuji statusnya.', aset: 2, pemulihan: 1 },
            { id: 'korban', label: 'Temui keluarga korban sebelum menyita apa pun.', result: 'Keluarga korban takut kehilangan rumah. Kamu mendapat informasi, tetapi penelusuran melambat.', aset: 1, pemulihan: 2 },
            { id: 'koordinasi', label: 'Koordinasi dengan PPAT dan bank untuk membekukan rekening.', result: 'Rekening dibekukan. Beberapa transaksi terhenti, tetapi pelaku mendapat peringatan.', aset: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'luar', label: 'Adegan 02', title: 'Aset di Luar Negeri', place: 'Ruang Kerja · Video Conference', time: 'Hari 346 · 16.00',
          text: 'Sebuah rekening di luar negeri menampung dana yang berasal dari proyek fiktif. Negara mitra meminta bukti tambahan. Ada tiga jalan: perjanjian bantuan hukum timbal balik, negosiasi diplomatik, atau membuka informasi ke publik.',
          question: 'Bagaimana kamu mengejar aset lintas negara?',
          options: [
            { id: 'traktat', label: 'Gunakan jalur MLA dan kirim bukti lengkap.', result: 'Proses resmi berjalan. Negara mitra membuka data, tetapi waktu yang dibutuhkan panjang.', aset: 2, pemulihan: 1 },
            { id: 'negosiasi', label: 'Negosiasikan pembagian aset dengan negara mitra.', result: 'Negosiasi berjalan cepat. Sebagian aset bisa dipulihkan, tetapi jumlahnya berkurang.', aset: 1, pemulihan: 2 },
            { id: 'publik', label: 'Buka temuan ke publik untuk menekan pihak terkait.', result: 'Tekanan publik naik. Namun negara mitra merasa prosesnya tidak rahasia.', aset: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'rumah', label: 'Adegan 03', title: 'Rumah Korban', place: 'Desa Suka Maju · Rumah Rina', time: 'Hari 352 · 18.30',
          text: 'Rumah yang dibeli dari dana korupsi ternyata ditempati keluarga korban. Jika disita, mereka kehilangan tempat tinggal; jika dibiarkan, aset negara hilang. Rina menatapmu dari balik pintu.',
          question: 'Apa yang kamu lakukan dengan rumah itu?',
          options: [
            { id: 'kembali', label: 'Sita rumah dan ajukan ganti rugi bagi penghuni.', result: 'Aset negara kembali. Keluarga korban mendapat proses ganti rugi, tetapi harus pindah sementara.', aset: 2, pemulihan: 1 },
            { id: 'pulihkan', label: 'Ajukan rumah sebagai bagian pemulihan korban.', result: 'Keluarga tetap tinggal. Nilai aset negara berkurang, tetapi luka korban mulai dipulihkan.', aset: 1, pemulihan: 2 },
            { id: 'negara', label: 'Serahkan keputusan ke pengadilan.', result: 'Tidak ada keputusan cepat. Rumah tetap dihuni, dan ketidakpastian berlanjut.', aset: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'kuningtua', label: 'Adegan 04', title: 'Berkas Kuning Tua', place: 'Ruang Rapat Pemulihan Aset', time: 'Hari 360 · 10.00',
          text: 'Laporan akhir pemulihan aset disusun. Di dalamnya ada nilai aset, daftar korban, dan rekomendasi penggunaan. Kamu harus memilih apakah berkas ini menjadi alat pemulihan, alat negara, atau sekadar catatan.',
          question: 'Apa rekomendasi terakhirmu?',
          options: [
            { id: 'pulih', label: 'Pulihkan aset untuk korban dan negara secara seimbang.', result: 'Sebagian aset kembali ke negara, sebagian menjadi pemulihan korban. Semua pihak mendapat sesuatu.', aset: 2, pemulihan: 1 },
            { id: 'korban', label: 'Utamakan pemulihan korban lebih dulu.', result: 'Korban merasa didengar. Negara menerima lebih sedikit, tetapi kepercayaan publik tumbuh.', aset: 1, pemulihan: 2 },
            { id: 'serah', label: 'Serahkan seluruh aset ke kas negara.', result: 'Aset masuk kas negara. Prosedur selesai, tetapi korban merasa suaranya hilang.', aset: 1, pemulihan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'pulih', title: 'Aset Pulih, Korban Dipulihkan', text: 'Aset kembali kepada negara dan korban. Pemulihan tidak hanya menghitung uang, tetapi juga memulihkan martabat orang-orang yang terdampak.' },
        { id: 'negara', title: 'Aset Negara, Luka Warga', text: 'Neraca negara membaik. Namun keluarga korban masih menunggu keadilan yang tidak masuk dalam laporan aset.' },
        { id: 'hilang', title: 'Jejak yang Hilang', text: 'Sebagian aset tidak terlacak. Berkas Kuning Tua menjadi catatan tentang uang yang berpindah lebih cepat daripada hukum.' }
      ],
      disclaimer: 'Berkas Kuning Tua adalah cerita fiktif tentang pemulihan aset. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'redtua', title: 'Berkas Merah Tua', color: 'Merah Tua', bidang: 'Pidana Umum',
      kicker: 'Berkas Lanjutan VIII · Pidana Umum',
      intro: 'Sebuah perkelahian di kios desa membuat seorang pemuda kritis. Pelakunya anak sekretaris desa, dan videonya sudah menyebar sebelum polisi sampai. Kali ini kamu menangani pidana umum: bukan korupsi, bukan intelijen, tetapi luka yang terjadi di jalan dan tekanan yang datang dari tetangga sendiri.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['keadilan', 'ketertiban'],
      axisLabels: ['Keadilan', 'Ketertiban'],
      scenes: [
        {
          id: 'laporan', label: 'Adegan 01', title: 'Laporan Malam', place: 'Kios Desa · Suka Maju', time: 'Hari 370 · 23.10',
          text: 'Polisi menemukan korban dengan luka di kepala. Saksi melihat pelaku, tetapi tidak mau mencatat nama karena pelaku adalah anak sekretaris desa. Keluarga korban menuntut penahanan malam itu juga; keluarga pelaku menawarkan damai.',
          question: 'Apa langkah pertamamu?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi luka, saksi, dan rekaman sebelum menentukan status tersangka.', result: 'Bukti awal menguat. Keluarga pelaku menuduh proses terlalu cepat, keluarga korban menilai terlalu lambat.', keadilan: 2, ketertiban: 1 },
            { id: 'lindungi', label: 'Lindungi saksi dan korban lebih dulu, lalu periksa pelaku.', result: 'Saksi merasa aman. Namun penahanan pelaku tertunda dan warga mulai gelisah.', keadilan: 1, ketertiban: 2 },
            { id: 'mediasi', label: 'Tawarkan mediasi awal sambil proses hukum berjalan.', result: 'Ketegangan mereda. Namun kesepakatan damai bisa membuat korban kehilangan hak proses.', keadilan: 1, ketertiban: 1 }
          ]
        },
        {
          id: 'viral', label: 'Adegan 02', title: 'Video yang Viral', place: 'Ruang Kerja · Kejaksaan Negeri', time: 'Hari 372 · 10.15',
          text: 'Video perkelahian dilihat puluhan ribu orang. Ada yang menyebut korban memprovokasi; ada yang menyebut pelaku menyerang lebih dulu. Video itu diedit, dan potongan awal tidak terlihat.',
          question: 'Bagaimana kamu menangani video viral itu?',
          options: [
            { id: 'forensik', label: 'Uji forensik video dan cari rekaman asli.', result: 'Rekaman asli menunjukkan urutan peristiwa. Fakta menguat, tetapi publik harus menunggu.', keadilan: 2, ketertiban: 1 },
            { id: 'seimbang', label: 'Buka ruang klarifikasi bagi kedua keluarga.', result: 'Kedua pihak merasa didengar. Namun sebagian warganet menilai negara tidak tegas.', keadilan: 1, ketertiban: 2 },
            { id: 'publik', label: 'Umumkan temuan awal untuk meredam hoaks.', result: 'Hoaks mereda. Namun temuan awal belum lengkap dan bisa berubah.', keadilan: 1, ketertiban: 1 }
          ]
        },
        {
          id: 'keluarga', label: 'Adegan 03', title: 'Keluarga Korban', place: 'Rumah Sakit Daerah · Ruang Tunggu', time: 'Hari 375 · 16.45',
          text: 'Korban mulai sadar, tetapi belum bisa bicara panjang. Keluarga korban menolak damai jika pelaku tidak ditahan. Keluarga pelaku menawarkan biaya pengobatan dan pendidikan anak korban. Di luar, warga menunggu keputusan.',
          question: 'Apa yang kamu utamakan?',
          options: [
            { id: 'proses', label: 'Lanjutkan proses pidana dan tolak damai di luar pengadilan.', result: 'Keadilan formal berjalan. Keluarga pelaku menarik tawaran, dan ketegangan desa naik.', keadilan: 2, ketertiban: 1 },
            { id: 'damai', label: 'Fasilitasi keadilan restoratif dengan pengawasan ketat.', result: 'Korban mendapat pemulihan dan pelaku mengakui perbuatan. Sebagian warga menilai hukum terlalu lunak.', keadilan: 1, ketertiban: 2 },
            { id: 'tunda', label: 'Tunda keputusan sampai kondisi korban stabil.', result: 'Tidak ada keputusan tergesa-gesa. Namun kedua keluarga merasa tidak pasti.', keadilan: 1, ketertiban: 1 }
          ]
        },
        {
          id: 'merahtua', label: 'Adegan 04', title: 'Berkas Merah Tua', place: 'Ruang Sidang · Pengadilan Negeri', time: 'Hari 382 · 09.00',
          text: 'Berkas Merah Tua sampai di meja penuntutan. Kamu bisa menuntut pidana penjara, mendorong keadilan restoratif dengan pemulihan, atau menyerahkan berkas ke pengadilan tanpa rekomendasi. Warga desa duduk di dua sisi ruang.',
          question: 'Apa yang kamu bawa ke persidangan?',
          options: [
            { id: 'adil', label: 'Tuntutan pidana yang proporsional dan pemulihan korban.', result: 'Pelaku dihukum dan korban mendapat pemulihan. Kedua keluarga tidak sepenuhnya puas, tetapi proses berjalan.', keadilan: 2, ketertiban: 1 },
            { id: 'cepat', label: 'Dorong restorative justice dengan pengawasan ketat.', result: 'Perkara selesai cepat. Korban menerima ganti rugi, tetapi sebagian warga menilai pelaku terlalu mudah lolos.', keadilan: 1, ketertiban: 2 },
            { id: 'serah', label: 'Serahkan seluruhnya ke majelis tanpa rekomendasi.', result: 'Hakim memutus sendiri. Institusi terlihat netral, tetapi korban merasa tidak didampingi.', keadilan: 1, ketertiban: 1 }
          ]
        }
      ],
      endings: [
        { id: 'adil', title: 'Keadilan di Jalan', text: 'Keadilan dan ketertiban berjalan bersama. Pelaku dihukum, korban dipulihkan, dan desa belajar bahwa kedekatan dengan kekuasaan bukan alasan untuk diam.' },
        { id: 'cepat', title: 'Keadilan Kilat', text: 'Perkara selesai cepat dan desa kembali tenang. Namun sebagian luka korban tidak selesai hanya karena kesepakatan ditandatangani.' },
        { id: 'luka', title: 'Luka yang Ditinggalkan', text: 'Ketertiban dipulihkan, tetapi keadilan tertinggal. Keluarga korban pulang dengan pertanyaan yang tidak pernah dijawab di ruang sidang.' }
      ],
      disclaimer: 'Berkas Merah Tua adalah cerita fiktif tentang pidana umum. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'putih', title: 'Berkas Putih', color: 'Putih', bidang: 'Ruang Pimpinan',
      kicker: 'Berkas Penutup · Kebijakan Pimpinan',
      intro: 'Semua berkas sudah lewat. Sekarang kamu duduk di ruang pimpinan dengan satu pertanyaan: bagaimana membuat kejaksaan tidak hanya menang di pengadilan, tetapi juga dipercaya? Tiga map berisi reformasi digital, perlindungan saksi, dan pendidikan kader. Tidak ada satu anggaran untuk semuanya.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['institusi', 'publik'],
      axisLabels: ['Institusi', 'Publik'],
      scenes: [
        {
          id: 'rapat', label: 'Adegan 01', title: 'Rapat Pimpinan', place: 'Ruang Rapat Utama · Lantai Atas', time: 'Hari 390 · 08.00',
          text: 'Rapat membahas digitalisasi berkas. Sebagian ingin sistem baru segera; sebagian khawatir data lama tidak siap. Di sudut meja, perwakilan pengawasan mengingatkan bahwa kecepatan tanpa pengamanan bisa menjadi bencana.',
          question: 'Apa prioritas rapat hari ini?',
          options: [
            { id: 'digital', label: 'Digitalisasi menyeluruh dengan audit keamanan.', result: 'Sistem baru disiapkan. Prosesnya lambat, tetapi fondasinya lebih kuat.', institusi: 2, publik: 1 },
            { id: 'saksi', label: 'Perlindungan saksi lebih dulu, digitalisasi bertahap.', result: 'Saksi mendapat jaminan. Publik melihat keberanian, tetapi sistem masih tertinggal.', institusi: 1, publik: 2 },
            { id: 'tunda', label: 'Tunda keputusan sampai semua bidang siap.', result: 'Tidak ada perubahan besar. Rapat berakhir aman tanpa keputusan.', institusi: 1, publik: 1 }
          ]
        },
        {
          id: 'anggaran', label: 'Adegan 02', title: 'Anggaran', place: 'Ruang Anggaran · Lantai Tiga', time: 'Hari 394 · 13.30',
          text: 'Anggaran hanya cukup untuk satu program besar. Tim teknologi meminta server dan pelatihan; tim perlindungan saksi meminta rumah aman dan pendamping. Keduanya punya data kebutuhan yang meyakinkan.',
          question: 'Ke mana anggaran itu dialokasikan?',
          options: [
            { id: 'teknologi', label: 'Teknologi dan pelatihan digital.', result: 'Sistem diperkuat. Namun rumah aman yang sudah lama rusak belum diperbaiki.', institusi: 2, publik: 1 },
            { id: 'perlindungan', label: 'Rumah aman dan pendamping saksi.', result: 'Saksi mendapat tempat yang layak. Digitalisasi harus menunggu tahun berikutnya.', institusi: 1, publik: 2 },
            { id: 'bagi', label: 'Bagi anggaran secara proporsional.', result: 'Semua program berjalan kecil-kecilan. Tidak ada yang tertinggal, tetapi tidak ada yang selesai.', institusi: 1, publik: 1 }
          ]
        },
        {
          id: 'pers', label: 'Adegan 03', title: 'Kabar Pers', place: 'Ruang Konferensi Pers', time: 'Hari 398 · 10.00',
          text: 'Pers menanyakan mengapa banyak perkara besar berjalan lambat. Tim komunikasi menyiapkan tiga jawaban: transparan dengan data, empatik kepada korban, atau singkat tanpa detail. Kamu yang akan berdiri di podium.',
          question: 'Bagaimana kamu menjawab publik?',
          options: [
            { id: 'transparan', label: 'Buka data perkara dan capaian secara terbuka.', result: 'Publik mendapat angka. Sebagian media memuji, sebagian mempertanyakan detail.', institusi: 2, publik: 1 },
            { id: 'hati', label: 'Fokus pada korban dan langkah pemulihan.', result: 'Publik merasa didengar. Namun data kinerja tidak menjadi jelas.', institusi: 1, publik: 2 },
            { id: 'diam', label: 'Beri pernyataan singkat dan minta waktu.', result: 'Tidak ada kesalahan bicara. Namun ruang kosong itu diisi spekulasi.', institusi: 1, publik: 1 }
          ]
        },
        {
          id: 'kader', label: 'Adegan 04', title: 'Kader', place: 'Pusat Pendidikan · Kelas Malam', time: 'Hari 404 · 19.00',
          text: 'Program pendidikan kader dibuka. Ada tiga usulan: kurikulum baru tentang integritas dan teknologi, program mentor untuk jaksa baru, atau upacara seremonial tanpa perubahan kurikulum. Anggaran dan waktu terbatas.',
          question: 'Program mana yang kamu dukung?',
          options: [
            { id: 'kurikulum', label: 'Kurikulum integritas dan teknologi.', result: 'Kader mendapat bekal baru. Namun kurikulum butuh waktu untuk terasa di lapangan.', institusi: 2, publik: 1 },
            { id: 'mentor', label: 'Mentor untuk jaksa baru di daerah.', result: 'Para jaksa baru merasa didampingi. Program ini sulit diukur dalam angka.', institusi: 1, publik: 2 },
            { id: 'seremonial', label: 'Upacara dan sertifikat tanpa perubahan besar.', result: 'Semua hadir dan foto bersama. Tidak ada yang berubah setelah acara selesai.', institusi: 1, publik: 1 }
          ]
        },
        {
          id: 'putih', label: 'Adegan 05', title: 'Berkas Putih', place: 'Ruang Pimpinan · Meja Tanda Tangan', time: 'Hari 410 · 09.00',
          text: 'Berkas Putih tinggal satu tanda tangan. Di dalamnya ada reformasi, anggaran, dan janji publik. Kamu bisa menandatangani warisan yang hidup, kebijakan yang rapi di atas kertas, atau menyerahkan berkas ke pimpinan berikutnya.',
          question: 'Apa yang kamu tanda tangani?',
          options: [
            { id: 'warisan', label: 'Reformasi bertahap dengan evaluasi publik.', result: 'Perubahan berjalan dan dapat diukur. Tidak semua cepat, tetapi arahnya jelas.', institusi: 2, publik: 1 },
            { id: 'publik', label: 'Janji publik besar dengan perlindungan saksi.', result: 'Publik bersemangat. Namun janji besar menuntut anggaran yang belum tentu ada.', institusi: 1, publik: 2 },
            { id: 'serah', label: 'Serahkan ke pimpinan berikutnya tanpa komitmen.', result: 'Berkas berpindah tangan. Tidak ada risiko politik, tetapi juga tidak ada warisan.', institusi: 1, publik: 1 }
          ]
        }
      ],
      endings: [
        { id: 'warisan', title: 'Warisan yang Hidup', text: 'Institusi dan publik berjalan bersama. Reformasi tidak bergantung pada satu orang, dan janji publik memiliki anggaran serta evaluasi.' },
        { id: 'seremonial', title: 'Kebijakan di Atas Kertas', text: 'Berkas Putih ditandatangani dengan rapi. Foto dan siaran pers tersimpan, tetapi perubahan berhenti di ruang rapat.' },
        { id: 'rapuh', title: 'Institusi yang Rapuh', text: 'Publik percaya pada janji, tetapi institusi belum siap menepatinya. Kepercayaan tumbuh lebih cepat daripada kemampuan menjaga.' }
      ],
      disclaimer: 'Berkas Putih adalah cerita fiktif tentang kebijakan pimpinan. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'buronan', title: 'Berkas Merah Muda: Buronan', color: 'Merah Muda', bidang: 'Pidana Khusus · Ekstradisi',
      kicker: 'Berkas Lanjutan X · Lintas Batas',
      intro: 'Salah satu bankir yang membiayai Nusa Karya melarikan diri ke negara tetangga. Ia memegang kunci aliran dana dan nama-nama penerima. Tanpa dia, jaringan hanya kehilangan satu simpul. Kamu harus membawanya pulang tanpa melanggar kedaulatan negara lain.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['diplomasi', 'keadilan'],
      axisLabels: ['Diplomasi', 'Keadilan'],
      scenes: [
        {
          id: 'lintas', label: 'Adegan 01', title: 'Lintas Batas', place: 'Bandara Internasional · Terminal Timur', time: 'Hari 420 · 06.20',
          text: 'Kamera bandara menangkap bankir itu naik pesawat dengan paspor baru. Negara tujuan tidak punya perjanjian ekstradisi yang lengkap. Kamu bisa menerbitkan red notice, membuka jalur diplomatik, atau menekan lewat publik.',
          question: 'Apa langkah pertama yang kamu ambil?',
          options: [
            { id: 'rednotice', label: 'Terbitkan red notice dan koordinasikan interpol.', result: 'Red notice aktif. Negara tujuan menerima permintaan, tetapi prosesnya panjang.', diplomasi: 2, keadilan: 1 },
            { id: 'bantuan', label: 'Buka jalur diplomatik dan tawarkan bantuan hukum timbal balik.', result: 'Kedutaan membuka komunikasi. Hubungan baik, tetapi belum ada penangkapan.', diplomasi: 1, keadilan: 2 },
            { id: 'publik', label: 'Umumkan buronan ke publik dan minta bantuan warga.', result: 'Warga mengirim petunjuk. Namun negara tujuan merasa prosesnya dipolitisasi.', diplomasi: 1, keadilan: 1 }
          ]
        },
        {
          id: 'kedutaan', label: 'Adegan 02', title: 'Kedutaan', place: 'Kedutaan Besar · Ruang Diplomatik', time: 'Hari 424 · 11.00',
          text: 'Perwakilan negara tujuan menyatakan tidak bisa menangkap tanpa dasar hukum yang kuat. Mereka menawarkan tiga jalan: perjanjian ekstradisi baru, bantuan hukum timbal balik, atau tekanan publik dari parlemen.',
          question: 'Jalur mana yang kamu tempuh?',
          options: [
            { id: 'traktat', label: 'Dorong perjanjian ekstradisi dan kirim bukti lengkap.', result: 'Perjanjian dibahas. Prosesnya lambat, tetapi dasar hukumnya kuat.', diplomasi: 2, keadilan: 1 },
            { id: 'bantuan', label: 'Gunakan jalur bantuan hukum timbal balik untuk data dan aset.', result: 'Data rekening terbuka. Buronan belum tertangkap, tetapi jaringan mulai terlihat.', diplomasi: 1, keadilan: 2 },
            { id: 'tekanan', label: 'Minta parlemen dan media menekan negara tujuan.', result: 'Tekanan naik. Negara tujuan membuka ruang, tetapi negosiasi menjadi kaku.', diplomasi: 1, keadilan: 1 }
          ]
        },
        {
          id: 'ekstradisi', label: 'Adegan 03', title: 'Berkas Ekstradisi', place: 'Ruang Kerja · Tim Lintas Negara', time: 'Hari 430 · 15.30',
          text: 'Syarat ekstradisi harus dipenuhi: identitas, dakwaan, bukti, dan jaminan bahwa buronan tidak akan dihukum mati atau disiksa. Berkas lama tidak lengkap. Saksi kunci masih takut.',
          question: 'Bagaimana kamu melengkapi berkas?',
          options: [
            { id: 'dokumen', label: 'Lengkapi dokumen hukum dan jaminan peradilan.', result: 'Berkas memenuhi syarat. Waktu habis untuk mencari saksi tambahan.', diplomasi: 2, keadilan: 1 },
            { id: 'saksi', label: 'Lindungi saksi dan minta kesaksiannya direkam.', result: 'Kesaksian menguat. Namun negara tujuan meminta verifikasi tambahan.', diplomasi: 1, keadilan: 2 },
            { id: 'ringkas', label: 'Ajukan berkas ringkas dan lengkapi sambil berjalan.', result: 'Permintaan cepat masuk. Namun risiko ditolak karena dokumen kurang.', diplomasi: 1, keadilan: 1 }
          ]
        },
        {
          id: 'pengadilan', label: 'Adegan 04', title: 'Pengadilan di Negeri Orang', place: 'Pengadilan Negara Tujuan · Ruang Ekstradisi', time: 'Hari 438 · 09.00',
          text: 'Hakim negara tujuan mendengar argumen. Pengacara buronan menyebut perkara ini “motif politik” dan menyerang kredibilitas saksi. Kamu punya ahli hukum, kesaksian karakter, dan tekanan publik.',
          question: 'Apa yang kamu andalkan di ruang sidang?',
          options: [
            { id: 'ahli', label: 'Ajukan ahli hukum pidana dan bukti aliran dana.', result: 'Ahli menjelaskan motif ekonomi. Hakim meminta dokumen tambahan.', diplomasi: 2, keadilan: 1 },
            { id: 'karakter', label: 'Hadirkan saksi korban dan keluarga untuk menjelaskan dampak.', result: 'Kesaksian menyentuh hakim. Namun pengacara buronan menilai itu sentimen.', diplomasi: 1, keadilan: 2 },
            { id: 'publik', label: 'Buka proses ke publik agar transparan.', result: 'Publik mengawasi. Negara tujuan merasa kedaulatannya dipamerkan.', diplomasi: 1, keadilan: 1 }
          ]
        },
        {
          id: 'keluarga', label: 'Adegan 05', title: 'Keluarga Buronan', place: 'Hotel Transit · Lobi', time: 'Hari 442 · 19.40',
          text: 'Istri buronan menemui timmu. Ia menawarkan informasi rekening jika suaminya tidak diekstradisi. Anak mereka sedang sakit dan tidak punya tempat tinggal. Kamu bisa melindungi keluarga, menawar informasi, atau menolak bicara.',
          question: 'Bagaimana kamu merespons keluarga buronan?',
          options: [
            { id: 'lindungi', label: 'Lindungi keluarga dan pisahkan dari proses hukum.', result: 'Keluarga aman dan bersedia bicara. Namun informasi rekening belum lengkap.', diplomasi: 1, keadilan: 2 },
            { id: 'tawar', label: 'Tawar perlindungan dengan informasi dan kesaksian.', result: 'Informasi rekening terbuka. Pengacara buronan menuduh penyidik memeras keluarga.', diplomasi: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Tolak tawaran dan fokus pada proses ekstradisi.', result: 'Proses tetap bersih. Namun keluarga buronan menghilang dan satu sumber informasi hilang.', diplomasi: 1, keadilan: 1 }
          ]
        },
        {
          id: 'merahmuda', label: 'Adegan 06', title: 'Berkas Merah Muda', place: 'Bandara · Ruang Serah Terima', time: 'Hari 450 · 07.00',
          text: 'Hakim negara tujuan mengabulkan ekstradisi dengan syarat. Buronan akan diterbangkan malam ini. Di ruang serah terima, pengacara menyerahkan map terakhir: tawaran damai, permintaan perlindungan, dan berkas banding.',
          question: 'Apa yang kamu bawa pulang?',
          options: [
            { id: 'pulang', label: 'Bawa buronan pulang dan buka semua dakwaan.', result: 'Buronan tiba di tanah air. Jaringan kehilangan bankirnya, tetapi proses panjang baru dimulai.', diplomasi: 2, keadilan: 1 },
            { id: 'damai', label: 'Terima kesepakatan pengakuan dan pengembalian aset.', result: 'Aset kembali lebih cepat. Sebagian dakwaan tidak diajukan, dan korban menilai terlalu lunak.', diplomasi: 1, keadilan: 2 },
            { id: 'lepas', label: 'Tunda penyerahan karena berkas banding belum selesai.', result: 'Buronan tetap di negara tujuan. Waktu berjalan, dan jaringan mulai membangun kembali.', diplomasi: 1, keadilan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'pulang', title: 'Buronan Pulang', text: 'Diplomasi dan keadilan berjalan bersama. Buronan tiba, aset ditelusuri, dan negara menunjukkan bahwa batas wilayah bukan tempat aman bagi korupsi.' },
        { id: 'lambat', title: 'Keadilan Terlambat', text: 'Buronan akhirnya pulang setelah bertahun-tahun. Kemenangan itu nyata, tetapi saksi sudah menua dan aset sudah berpindah.' },
        { id: 'lepas', title: 'Jejak yang Lepas', text: 'Berkas ekstradisi tersangkut. Buronan tetap di luar negeri, dan jaringan belajar bahwa hukum bisa dihentikan oleh jarak.' }
      ],
      disclaimer: 'Berkas Merah Muda: Buronan adalah cerita fiktif tentang ekstradisi. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'tikus', title: 'Berkas Hijau: Tikus Kantor', color: 'Hijau Muda', bidang: 'Intelijen · Kontra-Intelijen',
      kicker: 'Berkas Lanjutan XI · Kontra-Intelijen',
      intro: 'Rencana penyerahan buronan bocor ke jaringan Nusa Karya. Hanya lima orang di ruangan yang tahu jam dan rute. Salah satunya membocorkan. Kamu harus mencari tikus di kantor sendiri tanpa membuat seluruh institusi saling curiga.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['informasi', 'kepercayaan'],
      axisLabels: ['Informasi', 'Kepercayaan'],
      scenes: [
        {
          id: 'bocoran', label: 'Adegan 01', title: 'Bocoran', place: 'Ruang Operasi · Lantai Tertutup', time: 'Hari 452 · 07.30',
          text: 'Rute penyerahan buronan berubah di menit terakhir. Di luar, sebuah mobil hitam sudah menunggu di jalur lama. Hanya lima orang tahu rute itu. Salah satunya mengirim pesan singkat ke nomor tak dikenal.',
          question: 'Apa langkah pertamamu?',
          options: [
            { id: 'audit', label: 'Audit log akses, pesan, dan kamera ruangan.', result: 'Log menunjukkan satu pesan keluar. Bukti kuat, tetapi belum cukup untuk menuduh.', informasi: 2, kepercayaan: 1 },
            { id: 'percaya', label: 'Panggil kelima orang dan minta mereka menjaga rahasia.', result: 'Tim tetap solid. Namun bocoran berikutnya bisa terjadi kapan saja.', informasi: 1, kepercayaan: 2 },
            { id: 'sapu', label: 'Sapu ruangan dan ganti semua perangkat.', result: 'Perangkat baru dipasang. Namun jejak digital lama ikut hilang.', informasi: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'nama', label: 'Adegan 02', title: 'Tiga Nama', place: 'Ruang Intelijen · Meja Kaca', time: 'Hari 455 · 14.10',
          text: 'Tiga nama muncul: staf protokol yang punya utang, analis muda yang sering lembur, dan sopir yang baru bekerja. Masing-masing punya alasan. Tidak ada yang mengaku.',
          question: 'Bagaimana kamu mempersempit tersangka?',
          options: [
            { id: 'forensik', label: 'Cocokkan metadata pesan dan lokasi ponsel.', result: 'Metadata mengarah ke satu nama. Namun analisis butuh izin dan waktu.', informasi: 2, kepercayaan: 1 },
            { id: 'wawancara', label: 'Wawancara empat mata dengan jaminan kerahasiaan.', result: 'Salah satu tersangka mulai terbuka. Namun ia meminta perlindungan untuk keluarganya.', informasi: 1, kepercayaan: 2 },
            { id: 'isolasi', label: 'Isolasi ketiganya dari operasi sampai jelas.', result: 'Operasi aman. Namun tim kehilangan tenaga dan semangat.', informasi: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'umpan', label: 'Adegan 03', title: 'Umpan', place: 'Ruang Rapat · Peta Rute Palsu', time: 'Hari 458 · 21.00',
          text: 'Kamu bisa memasang umpan: rute palsu dengan jam berbeda. Jika tikus menggigit, ia akan mengirim pesan. Tetapi umpan juga berisiko; jika gagal, buronan bisa benar-benar lolos.',
          question: 'Apakah kamu memasang umpan?',
          options: [
            { id: 'rencana', label: 'Pasang umpan rute palsu dan awasi semua saluran.', result: 'Umpan berhasil. Satu pesan keluar ke nomor yang sama.', informasi: 2, kepercayaan: 1 },
            { id: 'lindungi', label: 'Batalkan umpan dan lindungi operasi dengan tim kecil.', result: 'Operasi aman. Namun tikus tetap di dalam dan bisa menunggu.', informasi: 1, kepercayaan: 2 },
            { id: 'tunda', label: 'Tunda operasi sampai tikus ditemukan.', result: 'Tidak ada risiko bocor. Namun buronan mendapat waktu dan opini publik memburuk.', informasi: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'keluarga', label: 'Adegan 04', title: 'Keluarga Pegawai', place: 'Rumah Dinas · Teras Belakang', time: 'Hari 461 · 18.20',
          text: 'Istri salah satu tersangka menghubungimu. Ia mengatakan suaminya diancam oleh seseorang yang mengenal jam kerja kantor. Anak mereka baru masuk sekolah. Ia takut suaminya dijadikan kambing hitam.',
          question: 'Bagaimana kamu menanggapinya?',
          options: [
            { id: 'lindungi', label: 'Lindungi keluarga dan tawarkan jalur saksi pelapor.', result: 'Keluarga bersedia membantu. Namun tikus utama belum tentu orang yang sama.', informasi: 1, kepercayaan: 2 },
            { id: 'periksa', label: 'Periksa ancaman itu sebagai bagian dari penyelidikan.', result: 'Ancaman terbukti nyata. Kasus melebar ke pihak luar kantor.', informasi: 2, kepercayaan: 1 },
            { id: 'jaga', label: 'Minta keluarga bersabar dan tetap tenang.', result: 'Tidak ada janji yang berlebihan. Namun keluarga merasa tidak dilindungi.', informasi: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'rapat', label: 'Adegan 05', title: 'Rapat Tertutup', place: 'Ruang Rapat · Pintu Terkunci', time: 'Hari 464 · 08.00',
          text: 'Lima orang duduk di ruangan yang sama. Bukti sudah cukup untuk satu nama, tetapi belum cukup untuk pidana. Kamu bisa membuka bukti, menawarkan pengakuan, atau menyerahkan ke pengawasan.',
          question: 'Bagaimana kamu menutup rapat?',
          options: [
            { id: 'buka', label: 'Buka bukti dan minta penjelasan langsung.', result: 'Satu orang mengaku. Tim terkejut, tetapi proses berjalan transparan.', informasi: 2, kepercayaan: 1 },
            { id: 'pengakuan', label: 'Tawarkan jalur pengakuan dan perlindungan.', result: 'Pengakuan datang dengan syarat. Jaringan di luar kantor ikut terungkap.', informasi: 1, kepercayaan: 2 },
            { id: 'serah', label: 'Serahkan seluruh berkas ke pengawasan.', result: 'Tidak ada konfrontasi. Namun tikus tetap bekerja sampai pengawasan bergerak.', informasi: 1, kepercayaan: 1 }
          ]
        },
        {
          id: 'hijau', label: 'Adegan 06', title: 'Berkas Hijau', place: 'Ruang Intelijen · Meja Akhir', time: 'Hari 470 · 09.00',
          text: 'Berkas Tikus Kantor selesai. Kamu bisa menutupnya dengan reformasi prosedur, membuka seluruh temuan ke publik, atau menyimpannya sebagai berkas rahasia. Setiap pilihan punya harga.',
          question: 'Apa rekomendasi terakhirmu?',
          options: [
            { id: 'bersih', label: 'Tutup dengan sanksi, pemulihan tim, dan prosedur baru.', result: 'Tikus ditindak dan tim dipulihkan. Institusi belajar tanpa kehilangan kepercayaan.', informasi: 2, kepercayaan: 1 },
            { id: 'paranoia', label: 'Perketat pengawasan pada semua orang.', result: 'Bocoran berhenti. Namun setiap pegawai merasa diawasi dan saling mencurigai.', informasi: 1, kepercayaan: 2 },
            { id: 'bocor', label: 'Simpan berkas rahasia dan lanjutkan operasi.', result: 'Operasi berjalan. Namun tikus yang belum tertangkap bisa membocorkan lagi.', informasi: 1, kepercayaan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'bersih', title: 'Tikus Tertangkap', text: 'Informasi dan kepercayaan berjalan bersama. Tikus ditindak, tim dipulihkan, dan prosedur baru mencegah bocoran berikutnya.' },
        { id: 'paranoia', title: 'Kantor Tanpa Percaya', text: 'Bocoran berhenti, tetapi kantor berubah menjadi ruang saling curiga. Setiap rapat terasa seperti interogasi.' },
        { id: 'bocor', title: 'Operasi Bocor', text: 'Berkas disimpan rapat, tetapi tikus masih di dalam. Operasi berikutnya sudah diketahui sebelum dimulai.' }
      ],
      disclaimer: 'Berkas Hijau: Tikus Kantor adalah cerita fiktif tentang kontra-intelijen. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'audit', title: 'Berkas Biru: Audit Total', color: 'Biru Muda', bidang: 'Pengawasan',
      kicker: 'Berkas Lanjutan XII · Pengawasan Pasca-Bocor',
      intro: 'Tikus kantor sudah tertangkap, tetapi lukanya belum sembuh. Seluruh arsip harus diaudit, pegawai merasa diawasi, dan keluarga yang terdampak bocoran menuntut perlindungan. Kamu memimpin audit yang harus membuktikan bahwa pengawasan bukan balas dendam.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['akuntabilitas', 'pemulihan'],
      axisLabels: ['Akuntabilitas', 'Pemulihan'],
      scenes: [
        {
          id: 'total', label: 'Adegan 01', title: 'Audit Total', place: 'Arsip Pusat · Ruang Audit', time: 'Hari 475 · 08.00',
          text: 'Audit mencakup semua berkas yang pernah disentuh tim buronan. Ada ribuan dokumen, ratusan akses, dan tiga sistem berbeda. Waktu terbatas; anggaran pengawasan juga terbatas.',
          question: 'Apa fokus audit pertamamu?',
          options: [
            { id: 'audit', label: 'Audit menyeluruh dengan sampel acak dan log akses.', result: 'Banyak temuan kecil muncul. Prosesnya lambat, tetapi akuntabilitas terbangun.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'manusia', label: 'Wawancara pegawai dan petakan tekanan kerja.', result: 'Pegawai mulai bicara. Namun bukti dokumen belum lengkap.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'simbol', label: 'Audit simbolis pada beberapa berkas utama.', result: 'Hasil cepat dipublikasikan. Namun banyak berkas tidak diperiksa.', akuntabilitas: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'tunggu', label: 'Adegan 02', title: 'Ruang Tunggu', place: 'Koridor Pengawasan · Kursi Panjang', time: 'Hari 478 · 13.20',
          text: 'Pegawai menunggu giliran diperiksa. Ada yang membawa berkas, ada yang hanya membawa cemas. Satu staf muda bertanya apakah bekerja di kantor ini masih aman.',
          question: 'Bagaimana kamu menenangkan ruang tunggu?',
          options: [
            { id: 'dengar', label: 'Dengarkan keluhan dan jelaskan prosesnya.', result: 'Pegawai merasa dilihat. Namun pemeriksaan menjadi lebih panjang.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'prosedur', label: 'Jalankan prosedur pemeriksaan secara konsisten.', result: 'Semua diperlakukan sama. Namun suasana tetap dingin dan formal.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'diam', label: 'Minta mereka menunggu tanpa penjelasan.', result: 'Antrean berjalan. Namun rumor tumbuh lebih cepat daripada pemeriksaan.', akuntabilitas: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'etik', label: 'Adegan 03', title: 'Sidang Etik', place: 'Ruang Sidang Etik · Lantai Dua', time: 'Hari 482 · 09.30',
          text: 'Tikus kantor menghadapi sidang etik. Ia mengaku membocorkan rute karena diancam dan butuh uang. Keluarganya hadir. Sebagian pegawai menuntut pemecatan; sebagian meminta pembinaan.',
          question: 'Sanksi apa yang kamu rekomendasikan?',
          options: [
            { id: 'proporsional', label: 'Sanksi proporsional dan kewajiban memperbaiki kerugian.', result: 'Sanksi dijatuhkan dan kerugian ditagih. Keputusan terasa adil, tetapi tidak menyenangkan semua pihak.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'pulihkan', label: 'Pembinaan intensif dengan pengawasan ketat.', result: 'Pegawai mendapat kesempatan kedua. Sebagian korban bocoran menilai terlalu lunak.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'seremonial', label: 'Sanksi ringan agar kasus cepat selesai.', result: 'Kasus ditutup cepat. Namun pesan yang dikirim ke kantor adalah: bocoran bisa dimaafkan.', akuntabilitas: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 04', title: 'Korban Bocoran', place: 'Rumah Aman · Ruang Keluarga', time: 'Hari 486 · 17.00',
          text: 'Keluarga yang nyaris menjadi korban penyergapan masih tinggal di rumah aman. Anak mereka tidak bisa sekolah. Mereka bertanya apakah negara akan menjaga mereka setelah berita selesai.',
          question: 'Apa yang kamu janjikan?',
          options: [
            { id: 'lindungi', label: 'Perpanjang perlindungan dan pendidikan anak.', result: 'Keluarga merasa aman. Namun biaya perlindungan membebani anggaran pengawasan.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'kompensasi', label: 'Ajukan kompensasi dan pemulihan hak secara formal.', result: 'Hak mereka tercatat. Namun proses birokrasi tetap panjang.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'abaikan', label: 'Minta mereka menunggu keputusan pusat.', result: 'Tidak ada janji berlebihan. Namun keluarga merasa ditinggalkan setelah membantu negara.', akuntabilitas: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'rapat', label: 'Adegan 05', title: 'Rapat Tertutup', place: 'Ruang Pimpinan · Pintu Tertutup', time: 'Hari 490 · 20.15',
          text: 'Pimpinan menekan agar hasil audit tidak dibuka terlalu luas. Mereka khawatir kepercayaan publik jatuh. Di sisi lain, korban dan pegawai menuntut transparansi.',
          question: 'Apa yang kamu lakukan dengan hasil audit?',
          options: [
            { id: 'buka', label: 'Buka temuan utama dan rencana perbaikan ke publik.', result: 'Publik melihat proses. Namun sebagian pimpinan merasa institusi telanjang.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'tahan', label: 'Tahan detail sensitif, tetapi umumkan ringkasan.', result: 'Keseimbangan tercapai. Namun sebagian pihak menilai terlalu banyak yang disembunyikan.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'tunda', label: 'Tunda publikasi sampai semua proses selesai.', result: 'Tidak ada kegaduhan. Namun ruang kosong diisi spekulasi.', akuntabilitas: 1, pemulihan: 1 }
          ]
        },
        {
          id: 'biru', label: 'Adegan 06', title: 'Berkas Biru', place: 'Ruang Pengawasan · Meja Akhir', time: 'Hari 495 · 08.00',
          text: 'Berkas Audit Total siap ditutup. Kamu bisa menandatanganinya sebagai pengawasan yang menyembuhkan, pengawasan yang membekukan kantor, atau sanksi tanpa perubahan.',
          question: 'Apa kesimpulan akhirmu?',
          options: [
            { id: 'sehat', label: 'Sanksi jelas, pemulihan pegawai, dan prosedur baru.', result: 'Kantor belajar dari luka. Pengawasan menjadi penjaga, bukan algojo.', akuntabilitas: 2, pemulihan: 1 },
            { id: 'dingin', label: 'Perketat semua prosedur dan kurangi ruang gerak.', result: 'Bocoran dicegah. Namun kantor menjadi tempat kerja yang dingin dan penuh rasa takut.', akuntabilitas: 1, pemulihan: 2 },
            { id: 'lunak', label: 'Tutup audit dengan sanksi ringan dan imbauan.', result: 'Semua kembali seperti biasa. Tidak ada yang berubah, termasuk risiko bocoran berikutnya.', akuntabilitas: 1, pemulihan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'sehat', title: 'Pengawasan yang Menyembuhkan', text: 'Akuntabilitas dan pemulihan berjalan bersama. Sanksi dijatuhkan, pegawai dipulihkan, dan prosedur baru menjaga kantor tanpa membunuh kepercayaan.' },
        { id: 'dingin', title: 'Kantor yang Membeku', text: 'Semua prosedur diperketat. Bocoran berhenti, tetapi pegawai bekerja seperti tersangka di ruangannya sendiri.' },
        { id: 'lunak', title: 'Sanksi Tanpa Perubahan', text: 'Audit selesai dengan rapi. Namun akar masalah tetap ada, dan kantor menunggu bocoran berikutnya.' }
      ],
      disclaimer: 'Berkas Biru: Audit Total adalah cerita fiktif tentang pengawasan internal. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'jaringan', title: 'Berkas Merah Muda: Sidang Jaringan', color: 'Merah Muda', bidang: 'Pidana Khusus · Sidang Jaringan',
      kicker: 'Berkas Lanjutan XIII · Sidang Jaringan',
      intro: 'Audit total menghasilkan satu nama besar: seorang pengusaha yang selama ini menjadi sponsor kampanye. Ia tidak pernah hadir di ruang sidang. Kini ia duduk sebagai terdakwa, dan seluruh jaringan Nusa Karya bergantung pada satu putusan.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['pembuktian', 'keadilan'],
      axisLabels: ['Pembuktian', 'Keadilan'],
      scenes: [
        {
          id: 'dakwaan', label: 'Adegan 01', title: 'Dakwaan', place: 'Ruang Kerja Jaksa · Berkas Tebal', time: 'Hari 500 · 08.00',
          text: 'Dakwaan harus memuat semua nama, tetapi terlalu banyak nama bisa membuat sidang berlarut-larut. Pengacara terdakwa menunggu celah. Korban menunggu kejelasan.',
          question: 'Bagaimana kamu menyusun dakwaan?',
          options: [
            { id: 'ringkas', label: 'Dakwaan terfokus pada inti jaringan dan aliran dana.', result: 'Dakwaan tajam dan mudah dibuktikan. Namun beberapa peran kecil belum tersentuh.', pembuktian: 2, keadilan: 1 },
            { id: 'korban', label: 'Dakwaan yang memuat semua korban dan dampaknya.', result: 'Korban merasa terwakili. Namun dakwaan menjadi sangat luas dan rawan dipatahkan.', pembuktian: 1, keadilan: 2 },
            { id: 'tunda', label: 'Tunda dakwaan sampai semua nama lengkap.', result: 'Berkas makin lengkap. Namun waktu berjalan dan terdakwa tetap bebas.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 02', title: 'Saksi Kunci', place: 'Ruang Saksi · Pintu Berpengaman', time: 'Hari 504 · 10.30',
          text: 'Saksi kunci adalah mantan bendahara perusahaan. Ia tahu semua aliran dana, tetapi keluarganya masih tinggal di dekat rumah terdakwa. Ia hanya mau bicara jika dilindungi.',
          question: 'Apa yang kamu lakukan?',
          options: [
            { id: 'lindungi', label: 'Berikan perlindungan penuh dan rumah aman.', result: 'Saksi bersedia bicara. Namun biaya dan risiko pengamanan meningkat.', pembuktian: 1, keadilan: 2 },
            { id: 'periksa', label: 'Periksa kesaksian lebih dulu dengan pengamanan terbatas.', result: 'Kesaksian awal kuat. Namun saksi masih merasa terancam.', pembuktian: 2, keadilan: 1 },
            { id: 'tekan', label: 'Tekan saksi agar segera bersaksi di sidang.', result: 'Saksi hadir. Namun kesaksiannya dianggap tidak bebas dan mudah diserang.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 03', title: 'Ahli', place: 'Ruang Sidang · Kursi Ahli', time: 'Hari 508 · 09.00',
          text: 'Ahli akuntansi forensik menjelaskan aliran dana. Ia punya data rumit dan grafik yang sulit dipahami hakim. Pengacara terdakwa menyebut analisisnya spekulatif.',
          question: 'Bagaimana kamu menghadirkan ahli?',
          options: [
            { id: 'data', label: 'Tampilkan data mentah dan jejak transaksi lengkap.', result: 'Bukti kuat dan terperinci. Namun sidang menjadi teknis dan melelahkan.', pembuktian: 2, keadilan: 1 },
            { id: 'jelas', label: 'Minta ahli menjelaskan dampak bagi korban dan negara.', result: 'Hakim memahami kerugian. Namun sebagian detail teknis tidak masuk.', pembuktian: 1, keadilan: 2 },
            { id: 'formal', label: 'Cukup bacakan laporan ahli tanpa penjelasan.', result: 'Cepat dan formal. Namun hakim tidak mendapat gambaran utuh.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'terdakwa', label: 'Adegan 04', title: 'Terdakwa', place: 'Ruang Sidang · Kursi Terdakwa', time: 'Hari 512 · 13.00',
          text: 'Terdakwa akhirnya bicara. Ia menyebut dirinya hanya “donatur” dan tidak tahu dana berasal dari korupsi. Ia menatap korban di kursi penonton dan tersenyum tipis.',
          question: 'Bagaimana kamu menghadapinya?',
          options: [
            { id: 'konfrontasi', label: 'Konfrontasi dengan dokumen dan saksi.', result: 'Terdakwa terpojok. Namun suasana sidang memanas dan pengacara meminta jeda.', pembuktian: 2, keadilan: 1 },
            { id: 'dengar', label: 'Dengarkan penjelasannya, lalu bongkar satu per satu.', result: 'Terdakwa merasa didengar. Namun waktu sidang bertambah dan sebagian hakim bosan.', pembuktian: 1, keadilan: 2 },
            { id: 'diam', label: 'Biarkan pengacara bekerja dan fokus pada bukti.', result: 'Sidang tetap tenang. Namun terdakwa terlihat seperti korban di mata sebagian publik.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 05', title: 'Korban', place: 'Ruang Sidang · Kursi Saksi Korban', time: 'Hari 516 · 10.00',
          text: 'Rina dan warga Suka Maju diizinkan bicara. Mereka menceritakan sekolah yang nyaris hilang, tanah yang berpindah, dan tahun-tahun yang tidak kembali. Pengacara terdakwa menyebut kesaksian mereka “terlalu emosional”.',
          question: 'Bagaimana kamu menanggapi?',
          options: [
            { id: 'suara', label: 'Beri ruang bagi korban untuk bicara tanpa dipotong.', result: 'Korban merasa didengar. Namun sidang menjadi emosional dan lebih panjang.', pembuktian: 1, keadilan: 2 },
            { id: 'dokumen', label: 'Hubungkan kesaksian korban dengan dokumen kerugian.', result: 'Kesaksian menjadi bukti. Namun sebagian rasa sakit tidak bisa dijelaskan dengan angka.', pembuktian: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Batasi kesaksian agar sidang tetap fokus.', result: 'Sidang efisien. Namun korban merasa suaranya kembali dibungkam.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 06', title: 'Putusan', place: 'Ruang Sidang · Meja Hakim', time: 'Hari 520 · 15.00',
          text: 'Majelis hakim meminta pertimbangan akhir. Kamu bisa menuntut hukuman maksimal untuk seluruh jaringan, mendorong pemulihan korban sebagai bagian putusan, atau menerima vonis simbolik agar kasus cepat selesai.',
          question: 'Apa tuntutan akhirmu?',
          options: [
            { id: 'jaringan', label: 'Tuntut seluruh jaringan dengan bukti berlapis.', result: 'Tuntutan maksimal diajukan. Namun proses banding akan panjang.', pembuktian: 2, keadilan: 1 },
            { id: 'restoratif', label: 'Tuntut hukuman disertai pemulihan korban.', result: 'Korban mendapat tempat dalam putusan. Namun sebagian pihak menilai hukuman terlalu ringan.', pembuktian: 1, keadilan: 2 },
            { id: 'simbolik', label: 'Terima vonis simbolik agar kasus selesai.', result: 'Sidang berakhir cepat. Namun jaringan besar merasa hukum bisa ditawar.', pembuktian: 1, keadilan: 1 }
          ]
        },
        {
          id: 'merahmuda', label: 'Adegan 07', title: 'Berkas Merah Muda', place: 'Ruang Kerja · Berkas Ditutup', time: 'Hari 525 · 16.00',
          text: 'Putusan sudah dibacakan. Berkas Merah Muda harus ditutup dengan catatan akhir: apakah jaringan benar-benar terbongkar, apakah akar korupsi tersentuh, atau apakah ini hanya vonis simbolik.',
          question: 'Apa catatan penutupmu?',
          options: [
            { id: 'tuntas', label: 'Tutup berkas dengan peta jaringan dan pemulihan korban.', result: 'Jaringan terpetakan dan korban dipulihkan. Pekerjaan panjang masih menanti.', pembuktian: 2, keadilan: 1 },
            { id: 'banding', label: 'Siapkan banding untuk memperkuat putusan.', result: 'Putusan belum final. Keadilan bisa lebih kuat, tetapi waktu terus berjalan.', pembuktian: 1, keadilan: 2 },
            { id: 'lepas', label: 'Tutup berkas dan serahkan sisanya ke penyidik.', result: 'Berkas selesai. Namun beberapa nama besar tidak pernah masuk ruang sidang.', pembuktian: 1, keadilan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'terbongkar', title: 'Jaringan Terbongkar', text: 'Pembuktian dan keadilan berjalan bersama. Nama-nama besar masuk putusan, aset ditelusuri, dan korban mendapat tempat dalam pemulihan.' },
        { id: 'akar', title: 'Sidang Tanpa Akar', text: 'Bukti kuat, tetapi akar jaringan tidak tersentuh. Beberapa pelaku dihukum, sementara sponsor utama tetap bergerak di balik layar.' },
        { id: 'simbolik', title: 'Vonis Simbolik', text: 'Sidang selesai dengan putusan yang rapi. Namun korban pulang dengan tangan kosong dan jaringan belajar bahwa hukum bisa ditawar.' }
      ],
      disclaimer: 'Berkas Merah Muda: Sidang Jaringan adalah cerita fiktif tentang penuntutan korupsi. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'banding', title: 'Berkas Merah Muda: Banding', color: 'Merah Muda', bidang: 'Pidana Khusus · Banding',
      kicker: 'Berkas Lanjutan XIV · Banding',
      intro: 'Putusan tingkat pertama tidak final. Pengacara terdakwa mengajukan banding, dan sebagian saksi mulai menarik kesaksian. Kamu harus menjaga putusan tetap berdiri tanpa mengorbankan keadilan bagi korban.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketahanan', 'keadilan'],
      axisLabels: ['Ketahanan', 'Keadilan'],
      scenes: [
        {
          id: 'memori', label: 'Adegan 01', title: 'Memori Banding', place: 'Ruang Kerja · Berkas Banding', time: 'Hari 530 · 08.30',
          text: 'Memori banding terdakwa setebal tiga ratus halaman. Mereka menyerang rantai bukti, kesaksian ahli, dan proses penyitaan. Kamu harus memilih fokus jawaban.',
          question: 'Apa fokus jawaban bandingmu?',
          options: [
            { id: 'rantai', label: 'Perkuat rantai bukti dan otentikasi dokumen.', result: 'Rantai bukti menjadi kuat. Namun sebagian argumen keadilan korban belum terjawab.', ketahanan: 2, keadilan: 1 },
            { id: 'korban', label: 'Perkuat dampak korban dan pemulihan.', result: 'Korban mendapat ruang. Namun serangan teknis terhadap bukti belum sepenuhnya dipatahkan.', ketahanan: 1, keadilan: 2 },
            { id: 'ringkas', label: 'Ajukan jawaban ringkas dan tunggu sidang.', result: 'Waktu tersimpan. Namun pengacara terdakwa mengisi ruang kosong dengan narasi baru.', ketahanan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'bukti', label: 'Adegan 02', title: 'Bukti Baru', place: 'Ruang Barang Bukti · Meja Panjang', time: 'Hari 534 · 14.00',
          text: 'Terdakwa menyerahkan “bukti baru”: catatan internal yang katanya membuktikan dana itu sumbangan sah. Dokumen itu muncul setelah putusan, tanpa metadata asli.',
          question: 'Bagaimana kamu menanganinya?',
          options: [
            { id: 'verifikasi', label: 'Uji forensik dokumen sebelum diterima.', result: 'Dokumen terbukti dibuat belakangan. Namun proses verifikasi memakan waktu sidang.', ketahanan: 2, keadilan: 1 },
            { id: 'tolak', label: 'Tolak langsung karena diajukan terlambat.', result: 'Bukti baru ditolak. Namun publik menilai proses terlalu kaku.', ketahanan: 1, keadilan: 2 },
            { id: 'terima', label: 'Terima dulu dan bantah di persidangan.', result: 'Sidang berjalan. Namun dokumen palsu sempat masuk ke berkas.', ketahanan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 03', title: 'Saksi yang Berubah', place: 'Ruang Saksi · Kursi Tunggu', time: 'Hari 538 · 10.15',
          text: 'Mantan bendahara yang sebelumnya bersaksi kini menarik kesaksiannya. Ia mengaku ditekan oleh pihak lain. Rekaman kesaksian lama masih ada.',
          question: 'Apa yang kamu lakukan?',
          options: [
            { id: 'lindungi', label: 'Lindungi saksi dan periksa tekanan yang dialaminya.', result: 'Saksi merasa aman. Namun kesaksian barunya tetap melemahkan putusan.', ketahanan: 1, keadilan: 2 },
            { id: 'konfrontasi', label: 'Konfrontasi dengan rekaman kesaksian lama.', result: 'Rekaman membongkar perubahan cerita. Namun saksi terlihat tertekan di ruang sidang.', ketahanan: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Biarkan majelis menilai kesaksian yang berubah.', result: 'Tidak ada intervensi. Namun putusan menjadi lebih rapuh.', ketahanan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 04', title: 'Korban di Tingkat Banding', place: 'Ruang Tunggu Pengadilan Tinggi', time: 'Hari 542 · 09.00',
          text: 'Rina dan warga datang lagi ke pengadilan. Mereka tidak dijadwalkan bicara, tetapi ingin memastikan suara mereka tidak hilang di tingkat banding.',
          question: 'Bagaimana kamu melibatkan korban?',
          options: [
            { id: 'suara', label: 'Ajukan agar korban didengar kembali.', result: 'Korban bersaksi. Namun waktu sidang bertambah dan fokus teknis terpecah.', ketahanan: 1, keadilan: 2 },
            { id: 'dokumen', label: 'Masukkan dampak korban ke dalam dokumen banding.', result: 'Suara korban tercatat. Namun mereka tidak bisa berbicara langsung.', ketahanan: 2, keadilan: 1 },
            { id: 'jelaskan', label: 'Jelaskan prosesnya dan minta mereka menunggu.', result: 'Korban memahami proses. Namun mereka pulang dengan ketidakpastian.', ketahanan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'majelis', label: 'Adegan 05', title: 'Majelis Tinggi', place: 'Pengadilan Tinggi · Ruang Sidang', time: 'Hari 546 · 13.30',
          text: 'Majelis tinggi mendengar argumen kedua pihak. Salah satu hakim bertanya: “Apakah putusan ini memberi keadilan, atau hanya memenuhi prosedur?” Ruang sidang menjadi sunyi.',
          question: 'Bagaimana kamu menjawab?',
          options: [
            { id: 'prosedur', label: 'Tegaskan bahwa prosedur adalah dasar keadilan.', result: 'Jawaban kuat secara hukum. Namun sebagian korban merasa dingin.', ketahanan: 2, keadilan: 1 },
            { id: 'keadilan', label: 'Hubungkan prosedur dengan pemulihan korban.', result: 'Jawaban menyentuh hakim. Namun lawan mempertanyakan dasar teknisnya.', ketahanan: 1, keadilan: 2 },
            { id: 'diam', label: 'Biarkan berkas berbicara sendiri.', result: 'Tidak ada kesalahan retorika. Namun pertanyaan hakim menggantung.', ketahanan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'banding', label: 'Adegan 06', title: 'Berkas Banding', place: 'Ruang Kerja · Berkas Final', time: 'Hari 552 · 09.00',
          text: 'Putusan banding akan dibacakan. Kamu bisa meminta putusan yang tegas, menerima perbaikan teknis dengan pemulihan korban, atau menyiapkan kasasi jika putusan melemahkan jaringan.',
          question: 'Apa langkah terakhirmu?',
          options: [
            { id: 'kuat', label: 'Pertahankan putusan dan peta jaringan.', result: 'Putusan diperkuat. Namun sebagian perbaikan pemulihan korban harus menunggu.', ketahanan: 2, keadilan: 1 },
            { id: 'teknis', label: 'Terima perbaikan teknis dengan jaminan pemulihan.', result: 'Putusan lebih rapi dan korban dilindungi. Namun sebagian nama besar lolos dari hukuman berat.', ketahanan: 1, keadilan: 2 },
            { id: 'batal', label: 'Siapkan kasasi untuk semua pihak.', result: 'Perkara berlanjut. Namun ketidakpastian membuat korban lelah.', ketahanan: 1, keadilan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'kuat', title: 'Putusan yang Kuat', text: 'Ketahanan dan keadilan berjalan bersama. Putusan diperkuat, jaringan tetap terbongkar, dan pemulihan korban tidak dilupakan.' },
        { id: 'teknis', title: 'Kemenangan Teknis', text: 'Putusan bertahan secara hukum, tetapi beberapa pelaku besar lolos dari hukuman berat. Korban mendapat pemulihan, bukan kepastian.' },
        { id: 'batal', title: 'Putusan yang Batal', text: 'Banding membatalkan sebagian putusan. Jaringan kembali bergerak, dan korban harus menunggu babak hukum berikutnya.' }
      ],
      disclaimer: 'Berkas Merah Muda: Banding adalah cerita fiktif tentang proses banding. Tidak merujuk orang atau instansi nyata.'
    },
    {
      id: 'hukum', title: 'Berkas Merah Muda: Dakwaan 2026', color: 'Merah Muda', bidang: 'Pidana Khusus · Hukum Baru',
      kicker: 'Berkas Lanjutan XV · Hukum Baru',
      intro: 'Tahun berganti. Sejak 2 Januari 2026, KUHP baru dan KUHAP baru berlaku. Berkas Nusa Karya harus dibuka kembali dengan kacamata hukum baru: korporasi sebagai subjek pidana, keadilan restoratif yang tidak berlaku untuk korupsi, pengakuan bersalah yang terbatas, bukti elektronik, dan pemulihan aset.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['kepatuhan', 'keadilan'],
      axisLabels: ['Kepatuhan Hukum', 'Keadilan'],
      scenes: [
        {
          id: 'pasal', label: 'Adegan 01', title: 'Pasal Baru', place: 'Ruang Kerja Jaksa · Meja Dakwaan', time: 'Hari 560 · 08.00',
          text: 'Berkas lama menyebut Pasal 2 ayat (1) dan Pasal 3 UU Tipikor. Namun perbuatan itu terjadi setelah 2 Januari 2026. KUHP baru sudah berlaku, dan Pasal 622 KUHP mencabut inti pasal-pasal lama itu. Di meja ada tiga rumusan dakwaan.',
          question: 'Rumusan mana yang paling tepat?',
          options: [
            { id: 'pasal603', label: 'Pasal 603 KUHP jo. Pasal 45–49 KUHP untuk korporasi.', result: 'Dakwaan menyasar korporasi dan pengurus. Unsur memperkaya korporasi serta kerugian negara dapat dibuktikan.', kepatuhan: 2, keadilan: 1 },
            { id: 'pasal604', label: 'Pasal 604 KUHP untuk penyalahgunaan kewenangan pejabat.', result: 'Pasal 604 tepat untuk pejabat, tetapi belum menyentuh korporasi yang menikmati dana.', kepatuhan: 1, keadilan: 2 },
            { id: 'tipikor', label: 'Pasal 2 ayat (1) dan Pasal 3 UU Tipikor seperti berkas lama.', result: 'Dakwaan memakai pasal yang sudah dicabut. Pengacara terdakwa langsung menyerang dasar hukumnya.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'korporasi', label: 'Adegan 02', title: 'Korporasi', place: 'Ruang Audit · Peta Aliran Dana', time: 'Hari 563 · 13.00',
          text: 'PT Nusa Karya Energi menerima dana proyek, membayar bonus pengurus, dan tidak pernah menjalankan program yang dijanjikan. Direktur mengatakan itu “keputusan pribadi”, bukan kebijakan perusahaan.',
          question: 'Unsur Pasal 48 KUHP mana yang kamu buktikan?',
          options: [
            { id: 'kebijakan', label: 'Dana diterima sebagai kebijakan korporasi dan dinikmati perusahaan.', result: 'Rapat direksi, anggaran, dan rekening perusahaan menunjukkan kebijakan. Pertanggungjawaban korporasi menguat.', kepatuhan: 2, keadilan: 1 },
            { id: 'manfaat', label: 'Korporasi memperoleh keuntungan melawan hukum dan membiarkan tindak pidana.', result: 'Keuntungan korporasi terbukti. Namun peran pengurus dalam kebijakan belum sejelas dokumen pertama.', kepatuhan: 1, keadilan: 2 },
            { id: 'direktur', label: 'Cukup jerat direktur; korporasi tidak perlu dijadikan terdakwa.', result: 'Direktur bisa dijerat. Namun korporasi tetap hidup dan menikmati hasilnya.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'restoratif', label: 'Adegan 03', title: 'Restorative Justice', place: 'Ruang Mediasi · Meja Bundar', time: 'Hari 567 · 10.00',
          text: 'Seorang jaksa di timmu mengusulkan keadilan restoratif. Perusahaan bersedia mengembalikan dana dan meminta maaf. Korban menunggu. Di layar, Pasal 82 KUHAP 2025 terbuka.',
          question: 'Apa jawabanmu?',
          options: [
            { id: 'tolak', label: 'Tolak: Pasal 82 huruf c KUHAP mengecualikan tindak pidana korupsi.', result: 'Usulan ditolak dengan dasar hukum jelas. Korban tetap mendapat jalur restitusi, tetapi perkara tidak dihentikan.', kepatuhan: 2, keadilan: 1 },
            { id: 'korban', label: 'Dengar korban lebih dulu sebelum memutuskan.', result: 'Korban merasa didengar. Namun keadilan restoratif tetap tidak dapat dipakai untuk korupsi.', kepatuhan: 1, keadilan: 2 },
            { id: 'terima', label: 'Terima agar uang negara cepat kembali.', result: 'Uang kembali, tetapi perkara korupsi ditutup tanpa dasar. Preseden buruk bagi negara.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'pengakuan', label: 'Adegan 04', title: 'Pengakuan Bersalah', place: 'Ruang Tunggu Sidang · Pintu Samping', time: 'Hari 571 · 09.30',
          text: 'Pengacara terdakwa menawarkan jalur pengakuan bersalah. Ia menyebut Pasal 78 KUHAP 2025 dan menjanjikan sidang singkat. Ancaman pidana korupsi dalam dakwaan adalah 20 tahun.',
          question: 'Apakah kamu menerima?',
          options: [
            { id: 'tolak', label: 'Tolak: Pasal 78 membatasi pada ancaman paling lama 5 tahun.', result: 'Permohonan ditolak. Jalur biasa dipakai, dan hak terdakwa tetap dilindungi.', kepatuhan: 2, keadilan: 1 },
            { id: 'pisah', label: 'Periksa apakah ada perkara ringan lain yang memenuhi syarat.', result: 'Tidak ada perkara ringan yang bisa dipisah. Waktu terpakai, tetapi analisis hukumnya teliti.', kepatuhan: 1, keadilan: 2 },
            { id: 'terima', label: 'Terima agar sidang cepat selesai.', result: 'Sidang dipercepat dengan dasar yang salah. Putusan berisiko dibatalkan.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'elektronik', label: 'Adegan 05', title: 'Bukti Elektronik', place: 'Laboratorium Forensik Digital', time: 'Hari 575 · 14.00',
          text: 'Ada percakapan WhatsApp, surel, dan rekaman rapat digital. Sebagian hanya berupa tangkapan layar. KUHAP 2025 mengakui bukti elektronik, tetapi menuntut autentisitas dan perolehan yang sah.',
          question: 'Bagaimana kamu menguatkan bukti digital?',
          options: [
            { id: 'autentikasi', label: 'Forensik hash, metadata, dan berita acara pengambilan barang bukti.', result: 'Autentisitas terbukti. Namun prosesnya memakan waktu dan biaya.', kepatuhan: 2, keadilan: 1 },
            { id: 'saksi', label: 'Lengkapi dengan saksi yang mengelola sistem dan ahli digital.', result: 'Kesaksian menguatkan konteks. Namun sebagian metadata belum diperiksa.', kepatuhan: 1, keadilan: 2 },
            { id: 'screenshot', label: 'Gunakan tangkapan layar yang beredar di grup.', result: 'Tangkapan layar mudah diserang sebagai tidak autentik. Hakim dapat menolaknya.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'aset', label: 'Adegan 06', title: 'Pemulihan Aset', place: 'Ruang Pemulihan Aset · Peta Rekening', time: 'Hari 579 · 11.00',
          text: 'Aset perusahaan tersebar di tiga rekening dan satu properti. Pihak ketiga mengajukan praperadilan atas pemblokiran. Korban menuntut restitusi. Negara menuntut kerugian kembali.',
          question: 'Apa langkah pemulihan asetmu?',
          options: [
            { id: 'lacak', label: 'Lacak, blokir, dan sita dengan dasar Pasal 30A UU Kejaksaan serta Pasal 607 KUHP.', result: 'Aset diamankan dan praperadilan dijawab dengan bukti. Namun proses restitusi korban belum selesai.', kepatuhan: 2, keadilan: 1 },
            { id: 'korban', label: 'Prioritaskan restitusi korban dan pemulihan negara.', result: 'Korban mendapat kepastian. Namun sebagian aset belum tersita dan masih bisa berpindah.', kepatuhan: 1, keadilan: 2 },
            { id: 'tunda', label: 'Tunda pemulihan aset sampai putusan berkekuatan hukum tetap.', result: 'Tidak ada risiko prosedur. Namun aset bisa hilang dan korban menunggu lebih lama.', kepatuhan: 1, keadilan: 1 }
          ]
        },
        {
          id: 'hukum', label: 'Adegan 07', title: 'Dakwaan 2026', place: 'Ruang Sidang · Meja Dakwaan Baru', time: 'Hari 585 · 09.00',
          text: 'Dakwaan baru harus berdiri di atas KUHP 2023 dan KUHAP 2025, tanpa mengorbankan korban. Tiga versi terakhir ada di meja: preseden, formalitas, atau kekosongan hukum.',
          question: 'Versi mana yang kamu tanda tangani?',
          options: [
            { id: 'preseden', label: 'Dakwaan korporasi, bukti elektronik yang autentik, dan pemulihan korban.', result: 'Dakwaan kuat dan manusiawi. Hakim, korban, dan publik melihat hukum baru bekerja.', kepatuhan: 2, keadilan: 1 },
            { id: 'formal', label: 'Dakwaan yang paling aman secara formal, tanpa banyak menyentuh korban.', result: 'Dakwaan lolos uji formal. Namun korban merasa hanya menjadi lampiran berkas.', kepatuhan: 1, keadilan: 2 },
            { id: 'kosong', label: 'Dakwaan lama yang sudah dicabut, demi mengejar hukuman berat.', result: 'Semangatnya kuat, tetapi dasar hukumnya rapuh. Pengadilan dapat menyatakan dakwaan tidak sah.', kepatuhan: 1, keadilan: 1 }
          ]
        }
      ],
      endings: [
        { id: 'preseden', title: 'Preseden Baru', text: 'Kepatuhan hukum dan keadilan berjalan bersama. Dakwaan memakai Pasal 603 KUHP dan pertanggungjawaban korporasi, bukti elektronik diautentikasi, korupsi tidak dipaksa masuk keadilan restoratif, dan aset dikembalikan kepada negara serta korban.' },
        { id: 'formal', title: 'Formalitas Baru', text: 'Dakwaan lolos uji formal, tetapi korban hanya menjadi catatan di belakang berkas. Hukum baru dipakai dengan benar, tetapi keadilan baru sampai setengah jalan.' },
        { id: 'kosong', title: 'Kekosongan Hukum', text: 'Dakwaan dibangun di atas pasal lama yang sudah dicabut. Pengadilan menolak sebagian dakwaan, dan berkas Nusa Karya kembali menjadi pelajaran tentang pentingnya membaca perubahan hukum.' }
      ],
      disclaimer: 'Berkas Merah Muda: Dakwaan 2026 adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'dpa', title: 'Berkas Merah Muda: Labirin Korporasi', color: 'Merah Muda', bidang: 'Pidana Khusus · Korporasi',
      kicker: 'Berkas Lanjutan XVI · Labirin Korporasi',
      intro: 'PT Nusa Karya Energi mengajukan Perjanjian Penundaan Penuntutan. Di ruang yang sama, seorang mantan direktur menawarkan diri sebagai saksi mahkota. DPA bukan keadilan restoratif: ia hanya untuk korporasi, wajib disahkan pengadilan, dan harus memulihkan korban. Sembilan adegan menentukan apakah hukum baru menjadi jalan keluar atau labirin baru.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['kepatuhan', 'keadilan'],
      axisLabels: ['Kepatuhan Hukum', 'Keadilan'],
      scenes: [
        {
          id: 'tawaran', label: 'Adegan 01', title: 'Tawaran di Ruang Dingin', place: 'Ruang Rapat Pidsus · Lantai Dua', time: 'Hari 590 · 08.15',
          text: 'Pengacara PT Nusa Karya Energi meletakkan draft DPA di meja. Perusahaan mengaku salah, tetapi ingin menghindari sidang panjang. Jaksa di sebelahmu berbisik, “Korupsi kan tidak boleh restorative justice.” Kamu harus memisahkan dua mekanisme yang berbeda.',
          question: 'Bagaimana kamu merespons permohonan DPA?',
          options: [
            { id: 'dpa', label: 'Buka DPA terbatas untuk korporasi dengan syarat ketat Pasal 328 KUHAP.', result: 'DPA dibuka dengan syarat restitusi, kepatuhan, dan kerja sama. Pasal 82 memang melarang restorative justice untuk korupsi, tetapi DPA adalah mekanisme yang berbeda.', kepatuhan: 2, keadilan: 1 },
            { id: 'rj', label: 'Tolak karena korupsi tidak boleh diselesaikan dengan restorative justice.', result: 'Alasan penolakanmu keliru. Pasal 82 melarang restorative justice, bukan DPA. Permohonan DPA tidak terjawab secara hukum.', kepatuhan: 0, keadilan: 2 },
            { id: 'dakwa', label: 'Tolak DPA dan langsung dakwa korporasi.', result: 'Dakwaan adalah jalan yang sah. Namun peluang pemulihan korban dan perbaikan kepatuhan korporasi hilang.', kepatuhan: 2, keadilan: 0 }
          ]
        },
        {
          id: 'syarat', label: 'Adegan 02', title: 'Syarat yang Mahal', place: 'Ruang Negosiasi · Meja Panjang', time: 'Hari 592 · 13.20',
          text: 'Korporasi menawarkan denda kecil dan janji lisan. Korban menuntut restitusi. Penyidik ingin perusahaan membuka catatan keuangan. Pasal 328 ayat (12) memberi ruang untuk ganti rugi, program kepatuhan, pelaporan, dan tindakan korektif lain.',
          question: 'Syarat DPA mana yang kamu ajukan?',
          options: [
            { id: 'lengkap', label: 'Restitusi, program kepatuhan anti-korupsi, kerja sama, dan audit independen.', result: 'Syarat lengkap memberi korban pemulihan dan negara jaminan perubahan. Perusahaan keberatan, tetapi menandatangani.', kepatuhan: 2, keadilan: 1 },
            { id: 'murah', label: 'Denda kecil dan pernyataan maaf, tanpa monitor.', result: 'Kesepakatan cepat. Namun tidak ada jaminan korporasi berubah atau korban dipulihkan.', kepatuhan: 2, keadilan: 0 },
            { id: 'korban', label: 'Seluruh dana ke korban, tanpa kewajiban kepatuhan korporasi.', result: 'Korban mendapat perhatian. Namun korupsi sistemik tidak disentuh dan risiko pengulangan tetap.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'mahkota', label: 'Adegan 03', title: 'Saksi Mahkota', place: 'Ruang Pemeriksaan · Cermin Dua Arah', time: 'Hari 595 · 10.40',
          text: 'Mantan direktur keuangan bersedia membuka siapa yang memerintahkan suap. Ia ingin jaminan keringanan. Pasal 73–74 KUHAP mengatur saksi mahkota melalui kesepakatan tertulis dan penetapan pengadilan.',
          question: 'Bagaimana kamu mengikat kesaksiannya?',
          options: [
            { id: 'formal', label: 'Buat kesepakatan tertulis Pasal 74 dan ajukan penetapan pengadilan.', result: 'Kesaksian punya dasar dan batas. Keringanan tidak diberikan sebagai janji kosong.', kepatuhan: 2, keadilan: 1 },
            { id: 'janji', label: 'Berikan janji lisan agar ia segera bicara.', result: 'Ia berbicara. Namun janji tanpa dasar membuat kesaksian mudah diserang dan kredibilitas jaksa rusak.', kepatuhan: 2, keadilan: 0 },
            { id: 'tolak', label: 'Tolak kerja sama; fokus pada dakwaan korporasi saja.', result: 'Sikap tegas. Namun aktor intelektual bisa tetap di luar jangkauan.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'tercemar', label: 'Adegan 04', title: 'Keterangan yang Tercemar', place: 'Ruang Berkas · Rak Terkunci', time: 'Hari 597 · 16.10',
          text: 'Kesepakatan saksi mahkota gagal. Namun dalam catatan negosiasi ada pengakuan berharga. Pasal 74 ayat (5) melarang keterangan itu dipakai sebagai alat bukti bila kesepakatan tidak tercapai.',
          question: 'Apa yang kamu lakukan dengan catatan itu?',
          options: [
            { id: 'singkirkan', label: 'Singkirkan dari berkas dan cari bukti independen.', result: 'Berkas bersih. Pembuktian menjadi lebih lambat, tetapi tidak mudah dibatalkan.', kepatuhan: 2, keadilan: 1 },
            { id: 'pakai', label: 'Pakai saja karena isinya mengungkap kejahatan besar.', result: 'Pengakuan masuk ke berkas. Pengacara langsung memohon agar bukti itu dikesampingkan.', kepatuhan: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan ke media agar publik menekan korporasi.', result: 'Publik marah. Namun kebocoran merusak proses dan membuka celah pelanggaran kode etik.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'sidang', label: 'Adegan 05', title: 'Sidang Persetujuan', place: 'Pengadilan Negeri · Ruang Sidang 2', time: 'Hari 601 · 09.00',
          text: 'Hakim memeriksa kelayakan DPA. Ia bertanya tentang dampak korban, proporsionalitas sanksi, kemampuan korporasi, dan risiko pengulangan. Korporasi ingin sidang selesai dalam sepuluh menit.',
          question: 'Apa yang kamu sampaikan kepada hakim?',
          options: [
            { id: 'dampak', label: 'Sajikan dampak korban, proporsionalitas, dan rencana kepatuhan secara terbuka.', result: 'Hakim mendapat gambaran utuh. Sidang lebih lama, tetapi penetapan lebih kuat.', kepatuhan: 2, keadilan: 1 },
            { id: 'cepat', label: 'Minta hakim mengesahkan tanpa banyak pertanyaan.', result: 'Sidang singkat. Namun hakim mencatat bahwa dampak korban tidak diuji.', kepatuhan: 2, keadilan: 0 },
            { id: 'batal', label: 'Minta hakim menolak semua DPA dan memilih pidana penjara.', result: 'Hakim mendengar sikap tegasmu. Namun DPA yang sah justru kehilangan kesempatan memperbaiki korporasi.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'gagal', label: 'Adegan 06', title: 'Kegagalan Kepatuhan', place: 'Ruang Pemantauan · Layar Merah', time: 'Hari 640 · 14.30',
          text: 'Perusahaan tidak membayar restitusi kedua. Laporan kepatuhan juga kosong. Pasal 328 ayat (15) memberi penuntut umum kewenangan melanjutkan penuntutan tanpa persetujuan tambahan.',
          question: 'Apa langkahmu?',
          options: [
            { id: 'lanjut', label: 'Hentikan DPA dan lanjutkan penuntutan korporasi.', result: 'Konsekuensi hukum ditegakkan. Korporasi kehilangan perlindungan DPA, dan korban mendapat jalur baru.', kepatuhan: 2, keadilan: 1 },
            { id: 'perpanjang', label: 'Perpanjang tenggat diam-diam agar perusahaan sempat membayar.', result: 'Perusahaan mendapat waktu. Namun perpanjangan tanpa dasar dan pengadilan melemahkan DPA.', kepatuhan: 2, keadilan: 0 },
            { id: 'tutupi', label: 'Tutupi kegagalan agar korban tidak kecewa.', result: 'Korban sementara tenang. Namun kebohongan itu akan meledak di persidangan.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 07', title: 'Suara Korban', place: 'Balai Desa Suka Maju · Sore', time: 'Hari 645 · 16.00',
          text: 'Warga membawa daftar kerugian: biaya pengobatan, sekolah yang tidak jadi dibangun, dan utang koperasi. Negara juga menuntut kerugian keuangan. Keduanya tidak boleh saling menghapus.',
          question: 'Bagaimana kamu membagi pemulihan?',
          options: [
            { id: 'seimbang', label: 'Prioritaskan restitusi korban dan koordinasikan pemulihan aset negara.', result: 'Korban mendapat kepastian; negara tetap mengejar aset. Kedua kepentingan berjalan bersama.', kepatuhan: 2, keadilan: 1 },
            { id: 'negara', label: 'Negara dahulu; korban menunggu proses aset selesai.', result: 'Kas negara dipulihkan. Namun warga merasa keadilan hanya untuk negara.', kepatuhan: 2, keadilan: 0 },
            { id: 'korban', label: 'Serahkan semua ke korban; abaikan kerugian negara.', result: 'Warga lega. Namun negara kehilangan dasar pemulihan aset dan preseden menjadi lemah.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'aset', label: 'Adegan 08', title: 'Peta Aset', place: 'Ruang Pemulihan Aset · Dinding Peta', time: 'Hari 650 · 11.00',
          text: 'Tiga rekening, satu gedung, dan satu kapal kargo. Pihak ketiga mengajukan praperadilan. Ada dugaan pencucian uang. Pasal 30A UU Kejaksaan memberi kewenangan pemulihan aset; Pasal 607 KUHP menjadi dasar TPPU.',
          question: 'Apa strategi pemulihan asetmu?',
          options: [
            { id: 'lacak', label: 'Lacak, blokir, dan sita dengan dasar hukum, sambil menghormati praperadilan.', result: 'Aset diamankan dan hak pihak ketiga diuji. Prosesnya rumit, tetapi pertahanan hukumnya kuat.', kepatuhan: 2, keadilan: 1 },
            { id: 'sita', label: 'Sita semua aset agar tidak ada yang hilang.', result: 'Aset cepat diamankan. Namun penyitaan tanpa pilah berisiko dibatalkan dan merugikan pihak ketiga.', kepatuhan: 2, keadilan: 0 },
            { id: 'lepas', label: 'Lepas aset ke korban tanpa verifikasi kepemilikan.', result: 'Korban cepat menerima. Namun aset negara dan pihak ketiga menjadi sengketa baru.', kepatuhan: 0, keadilan: 2 }
          ]
        },
        {
          id: 'labirin', label: 'Adegan 09', title: 'Labirin Korporasi', place: 'Ruang Sidang · Meja Akhir', time: 'Hari 660 · 09.00',
          text: 'Semua jalur bertemu: DPA, saksi mahkota, restitusi, kepatuhan, dan pemulihan aset. Di meja ada tiga berkas akhir. Satu menyeimbangkan hukum dan korban; satu menang secara prosedur; satu benar secara moral tetapi rapuh secara hukum.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'integratif', label: 'DPA yang disahkan, saksi mahkota yang sah, aset dipulihkan, korban didengar.', result: 'Hukum baru bekerja sebagai sistem: korporasi berubah, korban dipulihkan, dan negara tidak kehilangan aset.', kepatuhan: 2, keadilan: 1 },
            { id: 'hukum', label: 'Menang di pengadilan; korban cukup menjadi catatan.', result: 'Kemenangan formal tercapai. Namun keadilan korban tertinggal di ruang sidang.', kepatuhan: 2, keadilan: 0 },
            { id: 'moral', label: 'Kejar keadilan moral dengan prosedur yang lemah.', result: 'Publik bersorak. Namun pengadilan dapat membatalkan langkahmu karena dasar hukumnya rapuh.', kepatuhan: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'integratif', title: 'Keadilan Integratif', text: 'DPA dipakai untuk korporasi, bukan untuk melarikan diri. Saksi mahkota diikat dengan kesepakatan dan penetapan pengadilan. Restitusi korban berjalan, program kepatuhan diaudit, dan aset negara dipulihkan. Hukum baru tidak hanya menghukum; ia memperbaiki.' },
        { id: 'formal', title: 'Kemenangan Prosedural', text: 'Semua dokumen rapi dan semua tenggat dipenuhi. Korporasi dihukum, aset dipulihkan, tetapi korban hanya menjadi lampiran. Kamu menang di atas kertas, bukan di ruang tunggu rumah sakit.' },
        { id: 'moral', title: 'Keadilan tanpa Pijakan', text: 'Niatmu berpihak pada korban. Namun DPA dilanggar, keterangan tercemar dipakai, atau aset diserahkan tanpa dasar. Pengadilan membatalkan sebagian langkah, dan keadilan yang dibangun di atas prosedur rapuh akhirnya runtuh.' }
      ],
      disclaimer: 'Berkas Merah Muda: Labirin Korporasi adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'saksi', title: 'Berkas Merah Muda: Saksi 07', color: 'Merah Muda', bidang: 'Pidana Khusus · Perlindungan Saksi',
      kicker: 'Berkas Lanjutan XVII · Perlindungan Saksi',
      intro: 'Seorang auditor internal mengirim berkas terenkripsi tengah malam. Ia menandatangani pesannya sebagai Saksi 07. Perusahaan yang sedang menjalani DPA punya jaringan pengawasan, dan keluarga Saksi 07 mulai diteror. Sepuluh adegan menguji apakah kebenaran bisa ditegakkan tanpa mengorbankan orang yang membawanya.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['perlindungan', 'kebenaran'],
      axisLabels: ['Perlindungan Saksi', 'Kebenaran'],
      scenes: [
        {
          id: 'pesan', label: 'Adegan 01', title: 'Pesan 03.12', place: 'Ruang Kerja Pidsus · Lampu Meja', time: 'Hari 701 · 03.12',
          text: 'Ponsel dinas bergetar. Sebuah tautan terenkripsi masuk dari nomor tak dikenal. Di dalamnya: catatan transfer, foto rapat, dan satu pesan, “Saya auditor yang menandatangani laporan palsu. Saya ingin bicara. Jangan kirim apa pun ke kantor.”',
          question: 'Apa yang kamu lakukan dengan berkas itu?',
          options: [
            { id: 'aman', label: 'Amankan di perangkat terpisah, catat hash, dan jangan sebarkan.', result: 'Berkas terjaga dan jejak digitalnya tercatat. Saksi 07 menerima balasan aman untuk bertemu.', perlindungan: 2, kebenaran: 1 },
            { id: 'grup', label: 'Teruskan ke grup internal agar tim cepat bergerak.', result: 'Tim bergerak cepat. Namun tautan itu kini tersebar ke orang yang belum tentu berhak tahu.', perlindungan: 2, kebenaran: 0 },
            { id: 'publik', label: 'Unggah ke media agar tidak bisa dibungkam.', result: 'Publik tahu. Namun Saksi 07 kehilangan kendali atas identitas dan keselamatannya.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'rumah', label: 'Adegan 02', title: 'Rumah Aman', place: 'Kantor LPSK · Ruang Rapat Kecil', time: 'Hari 703 · 10.00',
          text: 'Saksi 07 membawa anak dan ibunya. Ia takut pulang. Pasal 53 KUHAP memberi hak perlindungan pada setiap tahap, dan memungkinkan perlindungan khusus tanpa batas waktu. LPSK, penyidik, dan penuntut umum harus berkoordinasi.',
          question: 'Bagaimana kamu menyusun perlindungan?',
          options: [
            { id: 'lpsk', label: 'Koordinasi LPSK, kepolisian, dan kejaksaan dengan rencana perlindungan menyeluruh.', result: 'Rumah aman, pengawalan, dan dukungan psikologis berjalan. Saksi 07 merasa dilindungi, bukan diasingkan.', perlindungan: 2, kebenaran: 1 },
            { id: 'polisi', label: 'Minta polisi menjaga rumah saja.', result: 'Ada penjagaan fisik. Namun ancaman lewat pekerjaan, sekolah, dan media sosial belum terjawab.', perlindungan: 2, kebenaran: 0 },
            { id: 'sendiri', label: 'Minta saksi menyembunyikan diri sendiri agar tidak ada yang tahu.', result: 'Tidak ada catatan resmi. Saksi 07 hilang dari jangkauan, dan kesaksiannya ikut menghilang.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'bocor', label: 'Adegan 03', title: 'Dinding Tipis', place: 'Rumah Aman · Koridor Belakang', time: 'Hari 706 · 21.40',
          text: 'Seseorang mengirim foto rumah aman ke ponsel Saksi 07. Pesannya singkat: “Kami tahu kamu di mana.” Ada kebocoran di rantai informasi. Kamu harus bergerak tanpa menghancurkan bukti.',
          question: 'Apa langkahmu?',
          options: [
            { id: 'audit', label: 'Batasi akses, audit log, pindahkan saksi, dan buka penyelidikan internal.', result: 'Kebocoran terisolasi. Saksi 07 dipindahkan dengan aman dan jejak pelakunya mulai terlihat.', perlindungan: 2, kebenaran: 1 },
            { id: 'pecat', label: 'Pecat pegawai yang paling dicurigai tanpa pembuktian.', result: 'Publik melihat tindakan cepat. Namun pegawai lain takut, dan pelaku sebenarnya bisa lolos.', perlindungan: 2, kebenaran: 0 },
            { id: 'media', label: 'Umumkan kebocoran ke media agar ada tekanan publik.', result: 'Isu menjadi besar. Namun lokasi dan identitas saksi ikut tersorot.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'jarak', label: 'Adegan 04', title: 'Kesaksian Jarak Jauh', place: 'Ruang Sidang 3 · Layar Besar', time: 'Hari 718 · 09.30',
          text: 'Saksi 07 tidak dapat hadir langsung. Ancaman terhadap keluarganya masih berlangsung. Pasal 236 KUHAP memungkinkan keterangan saksi melalui alat komunikasi audio visual bila tidak dapat disampaikan langsung.',
          question: 'Bagaimana saksi memberi keterangan?',
          options: [
            { id: 'remote', label: 'Gunakan kesaksian jarak jauh dengan verifikasi teknis dan ruang terpisah.', result: 'Saksi bersaksi tanpa bertatap langsung dengan terdakwa. Suaranya terdengar, wajahnya tidak diekspos.', perlindungan: 2, kebenaran: 1 },
            { id: 'datang', label: 'Paksa saksi datang agar kredibilitasnya tidak diragukan.', result: 'Saksi hadir. Namun ketakutannya terlihat, dan ancaman justru meningkat setelah sidang.', perlindungan: 2, kebenaran: 0 },
            { id: 'rekaman', label: 'Putar rekaman wawancara lama tanpa menghadirkan saksi.', result: 'Rekaman diputar. Namun terdakwa tidak dapat menguji keterangan, dan hak pembelaan dipersoalkan.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'identitas', label: 'Adegan 05', title: 'Nama di Balik Layar', place: 'Ruang Sidang 3 · Meja Hakim', time: 'Hari 719 · 13.15',
          text: 'Penasihat hukum menuntut identitas lengkap Saksi 07. Ia berargumen terdakwa berhak mengetahui siapa yang menuduhnya. Di sisi lain, nyawa saksi dan keluarganya taruhannya.',
          question: 'Sejauh mana identitas saksi dibuka?',
          options: [
            { id: 'terbatas', label: 'Buka identitas kepada hakim dan penasihat hukum, tutup untuk publik, dan redaksi berkas.', result: 'Hak pembelaan tetap teruji, sementara identitas saksi tidak menjadi konsumsi publik.', perlindungan: 2, kebenaran: 1 },
            { id: 'buka', label: 'Buka identitas lengkap di sidang terbuka demi transparansi.', result: 'Publik puas. Namun Saksi 07 dan keluarganya langsung menjadi sasaran.', perlindungan: 2, kebenaran: 0 },
            { id: 'rahasia', label: 'Tolak semua akses terhadap identitas saksi.', result: 'Identitas aman. Namun hak terdakwa untuk menguji kesaksian dianggap dilanggar.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'mahkota', label: 'Adegan 06', title: 'Saksi atau Tersangka', place: 'Ruang Negosiasi · Kursi Kayu', time: 'Hari 722 · 11.00',
          text: 'Saksi 07 mengaku ikut menandatangani laporan keuangan palsu. Ia ingin kesaksiannya dipakai, tetapi juga takut dituntut. Pasal 73–74 KUHAP membuka jalur saksi mahkota melalui kesepakatan tertulis dan penetapan pengadilan.',
          question: 'Bagaimana kamu menentukan statusnya?',
          options: [
            { id: 'formal', label: 'Tawarkan kesepakatan saksi mahkota tertulis dan ajukan penetapan pengadilan.', result: 'Statusnya jelas: saksi yang bekerja sama, dengan keringanan yang terukur dan dapat diuji.', perlindungan: 2, kebenaran: 1 },
            { id: 'janji', label: 'Janjikan kekebalan secara lisan agar ia tenang.', result: 'Ia tenang. Namun janji tanpa dasar membuat kesaksian dan masa depannya rapuh.', perlindungan: 2, kebenaran: 0 },
            { id: 'tolak', label: 'Tolak semua keringanan; ia harus menghadapi semua tuntutan.', result: 'Sikap tegas. Namun saksi kunci bisa menarik keterangan dan aktor besar lolos.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'digital', label: 'Adegan 07', title: 'Berkas Terenkripsi', place: 'Laboratorium Forensik Digital', time: 'Hari 724 · 15.20',
          text: 'Berkas dari Saksi 07 berisi catatan transfer dan surel yang dihapus. Pengacara terdakwa menyebutnya “tangkapan layar tanpa asal-usul”. Pasal 235 dan 242 KUHAP mengakui bukti elektronik, tetapi autentisitasnya harus dibuktikan.',
          question: 'Bagaimana kamu menguatkan bukti digital?',
          options: [
            { id: 'forensik', label: 'Uji hash, metadata, rantai kustodi, dan hadirkan ahli forensik.', result: 'Berkas terhubung ke perangkat asli. Pengadilan menerima bukti sebagai dokumen elektronik yang sah.', perlindungan: 2, kebenaran: 1 },
            { id: 'cetak', label: 'Cetak isi berkas dan serahkan sebagai dokumen biasa.', result: 'Berkas terlihat rapi. Namun tanpa metadata, asal-usulnya mudah dibantah.', perlindungan: 2, kebenaran: 0 },
            { id: 'unggah', label: 'Unggah berkas mentah ke publik agar bisa diperiksa siapa saja.', result: 'Transparan. Namun data pribadi dan identitas saksi ikut terekspos.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'restitusi', label: 'Adegan 08', title: 'Angka yang Terlupakan', place: 'Ruang Rapat Korban · Papan Tulis', time: 'Hari 728 · 10.10',
          text: 'Korban membawa kwitansi pengobatan dan surat utang. Pasal 179–181 KUHAP mewajibkan penuntut umum memberi tahu hak restitusi, memfasilitasi penghitungan, dan memastikan pembayaran paling lama 30 hari setelah putusan.',
          question: 'Bagaimana kamu menangani restitusi?',
          options: [
            { id: 'hitung', label: 'Fasilitasi penghitungan, ajukan penyitaan jaminan, dan dampingi korban.', result: 'Angka kerugian menjadi terukur. Aset jaminan disiapkan, dan korban punya jalur pembayaran yang jelas.', perlindungan: 2, kebenaran: 1 },
            { id: 'tunda', label: 'Tunggu putusan dulu; restitusi bisa diurus belakangan.', result: 'Fokus sidang terjaga. Namun korban kehilangan waktu dan aset bisa berpindah tangan.', perlindungan: 2, kebenaran: 0 },
            { id: 'janji', label: 'Janjikan penggantian penuh tanpa penghitungan resmi.', result: 'Korban berharap. Namun janji tanpa dasar membuat kekecewaan baru di kemudian hari.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'aset', label: 'Adegan 09', title: 'Jejak di Tiga Rekening', place: 'Pusat Pemulihan Aset · Layar Peta', time: 'Hari 732 · 14.00',
          text: 'Uang mengalir ke tiga rekening, sebuah apartemen, dan perusahaan cangkang. Saksi 07 takut namanya muncul di berkas aset. Pasal 30A UU Kejaksaan memberi kewenangan pemulihan aset; Pasal 607 KUHP menjadi dasar TPPU.',
          question: 'Apa strategi pemulihan aset?',
          options: [
            { id: 'lacak', label: 'Lacak dan sita dengan dasar hukum, sambil menyamarkan identitas saksi.', result: 'Aset diamankan tanpa membuka sumber informasi. Pemulihan berjalan, perlindungan tetap terjaga.', perlindungan: 2, kebenaran: 1 },
            { id: 'sita', label: 'Sita semua rekening dan aset tanpa menyamarkan sumber.', result: 'Aset cepat dibekukan. Namun pola penyitaan membuka petunjuk tentang siapa yang membocorkan.', perlindungan: 2, kebenaran: 0 },
            { id: 'lepas', label: 'Biarkan aset bergerak agar saksi tidak dicurigai.', result: 'Saksi merasa aman. Namun uang hasil korupsi berpindah dan sulit dikejar lagi.', perlindungan: 0, kebenaran: 2 }
          ]
        },
        {
          id: 'saksi07', label: 'Adegan 10', title: 'Saksi 07', place: 'Ruang Sidang 3 · Putusan', time: 'Hari 740 · 09.00',
          text: 'Hakim membacakan putusan. Di luar, wartawan menunggu. Saksi 07 duduk di ruang terpisah, ditemani seorang pendamping. Tiga berkas akhir ada di tanganmu: satu melindungi kebenaran, satu menyelamatkan saksi dengan kebenaran yang tidak utuh, satu membuka semuanya dan membiarkan saksi menanggung risikonya.',
          question: 'Berkas mana yang kamu ajukan?',
          options: [
            { id: 'terlindungi', label: 'Kesaksian terlindungi, bukti digital kuat, restitusi berjalan, dan aset dipulihkan.', result: 'Kebenaran tegak tanpa mengorbankan saksi. Putusan mengikat, korban dipulihkan, dan Saksi 07 mendapat perlindungan lanjutan.', perlindungan: 2, kebenaran: 1 },
            { id: 'sunyi', label: 'Utamakan keselamatan saksi; cukupkan bukti yang ada.', result: 'Saksi 07 aman. Namun sebagian aktor besar tidak tersentuh karena keterangan penting tidak dipakai.', perlindungan: 2, kebenaran: 0 },
            { id: 'terbuka', label: 'Buka semua identitas dan bukti agar publik tahu seluruh kebenaran.', result: 'Kebenaran menjadi milik publik. Namun Saksi 07 kehilangan perlindungan dan keluarganya menanggung akibatnya.', perlindungan: 0, kebenaran: 2 }
          ]
        }
      ],
      endings: [
        { id: 'terlindungi', title: 'Kebenaran yang Terlindungi', text: 'Saksi 07 bersaksi dari ruang aman. Bukti digital terautentikasi, restitusi dihitung, dan aset korupsi dipulihkan. Perlindungan bukan penghalang kebenaran; ia justru membuat kebenaran bertahan di pengadilan.' },
        { id: 'sunyi', title: 'Kebenaran yang Sunyi', text: 'Saksi 07 dan keluarganya selamat. Namun banyak keterangan tidak masuk berkas, dan aktor besar lolos. Kamu menyelamatkan manusia, tetapi kebenaran berhenti di tengah jalan.' },
        { id: 'terbuka', title: 'Proses yang Terbuka', text: 'Publik mendapatkan seluruh cerita. Namun Saksi 07 kehilangan rumah aman, pekerjaan, dan ketenangan. Kebenaran yang terbuka tanpa perlindungan meninggalkan luka baru.' }
      ],
      disclaimer: 'Berkas Merah Muda: Saksi 07 adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'tertunda', title: 'Berkas Merah Tua: Kebenaran yang Tertunda', color: 'Merah Tua', bidang: 'Pidana Umum · Peninjauan Kembali',
      kicker: 'Berkas Lanjutan XVIII · Peninjauan Kembali',
      intro: 'Raka Mahendra telah sebelas tahun dipenjara atas pembunuhan yang mungkin tidak dilakukannya. Sebuah surat dari balik jeruji membuka kembali berkas 2014, laporan laboratorium yang hilang, dan saksi yang dulu diam. Dua belas adegan menguji apakah kejaksaan berani mengoreksi dirinya sendiri tanpa mengkhianati korban.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['koreksi', 'keadilan'],
      axisLabels: ['Keberanian Koreksi', 'Keadilan'],
      scenes: [
        {
          id: 'surat', label: 'Adegan 01', title: 'Surat 11 Tahun', place: 'Ruang Kerja Pidsus · Pagi', time: 'Hari 802 · 07.45',
          text: 'Surat itu ditulis dengan tangan dan dikirim dari lapas. “Saya Raka Mahendra. Saya sudah sebelas tahun di sini. Ada laporan laboratorium yang tidak pernah dipakai. Tolong baca berkas 2014.” Di sudut surat ada nama korban: Nadia Puspita.',
          question: 'Apa yang kamu lakukan dengan surat itu?',
          options: [
            { id: 'baca', label: 'Baca berkas lama dan buka kajian peninjauan kembali secara internal.', result: 'Berkas 2014 dibuka. Ada beberapa dokumen yang tidak lengkap, dan satu nama saksi laboratorium muncul berulang.', koreksi: 2, keadilan: 1 },
            { id: 'arsip', label: 'Arsipkan surat itu; putusan sudah berkekuatan hukum tetap.', result: 'Surat masuk ke arsip. Namun keraguan tidak hilang dan keluarga Raka terus menulis.', koreksi: 2, keadilan: 0 },
            { id: 'tolak', label: 'Tolak secara terbuka agar kepastian hukum terjaga.', result: 'Publik melihat ketegasan. Namun satu kemungkinan salahnya orang belum benar-benar diuji.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 02', title: 'Berkas 2014', place: 'Ruang Arsip · Rak Besi', time: 'Hari 803 · 14.10',
          text: 'Berkas lama mencatat Raka ditangkap karena jaket dan kesaksian seorang penjaga malam. Namun laporan DNA yang disebut dalam berita acara tidak ada di berkas. Hanya fotokopi sebagian dan catatan “menyusul”.',
          question: 'Bagaimana kamu merekonstruksi berkas?',
          options: [
            { id: 'lengkap', label: 'Rekonstruksi seluruh berkas, telusuri rantai kustodi, dan cari salinan asli.', result: 'Berkas menjadi utuh. Hilangnya laporan DNA terlihat bukan kebetulan.', koreksi: 2, keadilan: 1 },
            { id: 'ringkas', label: 'Pakai ringkasan berkas yang ada; jangan buka terlalu banyak.', result: 'Kajian cepat. Namun ringkasan justru mengulang kesimpulan lama tanpa menguji dasarnya.', koreksi: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan ke media bahwa berkas lama tidak lengkap.', result: 'Publik heboh. Namun berkas menjadi sulit direkonstruksi secara tenang.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 03', title: 'Saksi dari Laboratorium', place: 'Rumah Kontrakan · Sore', time: 'Hari 806 · 16.30',
          text: 'Pak Giyanto, mantan analis laboratorium, mengaku diminta mengganti kesimpulan DNA pada 2014. Ia takut berbicara. Pasal 53 KUHAP memberi hak perlindungan kepada saksi pada setiap tahap.',
          question: 'Bagaimana kamu mengamankan kesaksiannya?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan saksi dan ambil keterangan resmi.', result: 'Giyanto mendapat perlindungan dan memberikan keterangan tertulis. Kesaksiannya punya dasar.', koreksi: 2, keadilan: 1 },
            { id: 'tekan', label: 'Tekan ia menandatangani pernyataan malam itu juga.', result: 'Pernyataan didapat. Namun tekanan membuat kesaksian mudah diserang sebagai tidak bebas.', koreksi: 2, keadilan: 0 },
            { id: 'publik', label: 'Umumkan namanya ke media agar publik mendesak penyelidikan.', result: 'Publik mendesak. Namun Giyanto dan keluarganya menjadi sasaran ancaman.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'novum', label: 'Adegan 04', title: 'Novum', place: 'Laboratorium Independen · Meja Uji', time: 'Hari 810 · 11.00',
          text: 'Jaket lama masih disimpan sebagai barang bukti. Tes ulang menemukan DNA yang tidak cocok dengan Raka. Pasal 318 ayat (5) huruf a KUHAP menyebut bukti baru yang dapat menghasilkan putusan bebas atau pidana lebih ringan.',
          question: 'Bagaimana kamu menguji novum itu?',
          options: [
            { id: 'uji', label: 'Uji independen, cocokkan rantai kustodi, dan siapkan ahli untuk sidang.', result: 'Hasil DNA terverifikasi. Novum punya dasar ilmiah dan prosedural.', koreksi: 2, keadilan: 1 },
            { id: 'pakai', label: 'Pakai hasil laboratorium baru tanpa uji pembanding.', result: 'Hasil cepat didapat. Namun tanpa pembanding, pengadilan bisa meragukan validitasnya.', koreksi: 2, keadilan: 0 },
            { id: 'tunda', label: 'Tunggu tekanan publik lebih besar sebelum bergerak.', result: 'Waktu berjalan. Bukti tetap ada, tetapi Raka terus menunggu di balik jeruji.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 05', title: 'Ibu Korban', place: 'Rumah Bu Sartika · Teras', time: 'Hari 812 · 15.20',
          text: 'Bu Sartika, ibu Nadia, menolak membuka pintu. “Jangan main-main dengan kematian anak saya.” Ia takut kebenaran baru berarti putusan lama salah, dan nama anaknya dipakai politik.',
          question: 'Bagaimana kamu menemui keluarga korban?',
          options: [
            { id: 'dengar', label: 'Dengarkan, jelaskan prosesnya, dan tawarkan pendampingan korban.', result: 'Bu Sartika tidak langsung setuju. Namun ia merasa suaranya didengar dan prosesnya tidak disembunyikan.', koreksi: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Lanjutkan kajian tanpa menemui keluarga korban.', result: 'Kajian berjalan. Namun keluarga korban merasa kejaksaan hanya peduli pada terpidana.', koreksi: 2, keadilan: 0 },
            { id: 'janji', label: 'Janjikan bahwa Raka pasti bebas agar ia tenang.', result: 'Bu Sartika sedikit tenang. Namun janji itu bukan kewenanganmu dan bisa menjadi luka baru.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'etika', label: 'Adegan 06', title: 'Etika di Meja Kerja', place: 'Ruang Kerja · Malam', time: 'Hari 814 · 20.10',
          text: 'Catatan internal menunjukkan laporan DNA pernah diterima, lalu tidak dimasukkan ke berkas. Seorang senior berpesan, “Jangan buka luka lama. Ini bisa menghancurkan institusi.”',
          question: 'Apa yang kamu lakukan dengan temuan itu?',
          options: [
            { id: 'ungkap', label: 'Serahkan ke pengadilan dan mekanisme etika secara terbuka.', result: 'Temuan masuk ke proses. Institusi terluka, tetapi kebenaran tidak lagi disembunyikan.', koreksi: 2, keadilan: 1 },
            { id: 'tutup', label: 'Selesaikan secara internal tanpa membuka catatan itu.', result: 'Institusi tampak tenang. Namun Raka kehilangan bukti penting dan keadilan tertahan.', koreksi: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan catatan itu agar publik memaksa perubahan.', result: 'Tekanan publik naik. Namun proses etika dan perlindungan saksi menjadi kacau.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'kewenangan', label: 'Adegan 07', title: 'Batas Kewenangan', place: 'Ruang Rapat Hukum · Papan Tulis', time: 'Hari 816 · 09.00',
          text: 'Seorang jaksa di timmu berkata, “Kita ajukan PK saja.” Kamu harus menjelaskan bahwa Pasal 318 ayat (2) KUHAP membatasi permintaan PK kepada terpidana atau ahli warisnya, sementara Pasal 30C huruf h UU Kejaksaan juga menyebut kewenangan Kejaksaan mengajukan PK. Jalur paling aman adalah mendukung permohonan terpidana dan hadir sebagai perwakilan Jaksa Agung.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'benar', label: 'Dukung advokat terpidana mengajukan PK dan siapkan kehadiran Jaksa Agung.', result: 'Proses berjalan sesuai kewenangan. Kejaksaan tetap berperan tanpa melanggar batas.', koreksi: 2, keadilan: 1 },
            { id: 'ajukan', label: 'Ajukan PK atas nama kejaksaan karena yakin Raka tidak bersalah.', result: 'Niatnya baik. Namun jalur ini berisiko dipersoalkan karena KUHAP 2025 membatasi permintaan kepada terpidana atau ahli warisnya.', koreksi: 2, keadilan: 0 },
            { id: 'diam', label: 'Tidak ikut campur; biarkan terpidana mengurus sendiri.', result: 'Kejaksaan aman. Namun bukti yang dimiliki tidak pernah sampai ke pengadilan.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'sidang', label: 'Adegan 08', title: 'Dengar Pendapat', place: 'Pengadilan Negeri · Ruang Sidang 1', time: 'Hari 830 · 10.00',
          text: 'Sidang pemeriksaan PK digelar. Advokat Raka menyampaikan novum. Jaksa Agung diwakili timmu. Hakim bertanya apakah kejaksaan mendukung atau menolak permohonan.',
          question: 'Apa pendapat yang kamu sampaikan?',
          options: [
            { id: 'sajikan', label: 'Sampaikan bukti baru dan akui kekeliruan proses lama secara terbuka.', result: 'Hakim mendapat gambaran utuh. Kejaksaan tidak membela kesalahan, tetapi membela proses yang benar.', koreksi: 2, keadilan: 1 },
            { id: 'bantah', label: 'Pertahankan putusan lama agar wibawa pengadilan tidak jatuh.', result: 'Wibawa jangka pendek terjaga. Namun bukti baru yang sah tidak diuji sepenuhnya.', koreksi: 2, keadilan: 0 },
            { id: 'lepas', label: 'Tidak memberikan pendapat; biarkan hakim memutus sendiri.', result: 'Netral secara formal. Namun kejaksaan kehilangan kesempatan menjelaskan kebenaran.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 09', title: 'Putusan', place: 'Pengadilan Negeri · Ruang Sidang 1', time: 'Hari 846 · 09.00',
          text: 'Mahkamah Agung mengabulkan peninjauan kembali. Raka diputus bebas. Di luar ruang sidang, kamera menunggu. Sebagian publik menyebut kejaksaan telah gagal; sebagian lain menyebut kejaksaan akhirnya jujur.',
          question: 'Bagaimana kamu merespons putusan itu?',
          options: [
            { id: 'terima', label: 'Terima putusan, jelaskan alasan koreksi, dan minta maaf kepada Raka.', result: 'Kejaksaan mengambil tanggung jawab. Publik melihat koreksi bukan sebagai kekalahan, melainkan integritas.', koreksi: 2, keadilan: 1 },
            { id: 'banding', label: 'Ajukan upaya hukum untuk menjaga citra institusi.', result: 'Citra dijaga sementara. Namun perjuangan hukum yang panjang menambah beban Raka dan keluarganya.', koreksi: 2, keadilan: 0 },
            { id: 'diam', label: 'Tidak berkomentar dan biarkan putusan berbicara.', result: 'Tidak ada salah kata. Namun ketidakjelasan membuat keluarga korban dan Raka sama-sama bingung.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rehab', label: 'Adegan 10', title: 'Rehabilitasi', place: 'Ruang Layanan Korban · Pagi', time: 'Hari 850 · 08.30',
          text: 'Raka berhak atas rehabilitasi dan ganti rugi. Pasal 173–175 KUHAP mengatur ganti rugi, sedangkan Pasal 176 mengatur rehabilitasi sosial, medis, pemberdayaan, dan reintegrasi. Pembayaran ganti rugi paling lama 14 hari kerja.',
          question: 'Bagaimana kamu memproses pemulihannya?',
          options: [
            { id: 'hitung', label: 'Fasilitasi permohonan, hitung kerugian, dan koordinasikan rehabilitasi.', result: 'Raka mendapat jalur pemulihan yang jelas. Prosesnya tidak menghapus 11 tahun, tetapi tidak membiarkannya sendirian.', koreksi: 2, keadilan: 1 },
            { id: 'tunda', label: 'Minta Raka menunggu proses administrasi selesai.', result: 'Prosedur berjalan. Namun Raka sudah menunggu terlalu lama untuk sebuah kepastian.', koreksi: 2, keadilan: 0 },
            { id: 'janji', label: 'Janjikan ganti rugi besar tanpa menghitung dasar hukumnya.', result: 'Raka berharap. Namun janji tanpa perhitungan menciptakan kekecewaan baru.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'kembali', label: 'Adegan 11', title: 'Kembali ke Masyarakat', place: 'Balai Desa · Sore', time: 'Hari 860 · 16.00',
          text: 'Raka kembali ke kampung. Tetangga membisik, ada yang menolak, ada yang menangis. Ia tidak punya pekerjaan, dan namanya masih tercatat di banyak sistem.',
          question: 'Apa yang kamu lakukan setelah pembebasan?',
          options: [
            { id: 'pulihkan', label: 'Koordinasikan reintegrasi, pelatihan kerja, dan pendampingan psikologis.', result: 'Raka mulai membangun hidup. Masyarakat tidak langsung menerima, tetapi ada jalan untuk pulih.', koreksi: 2, keadilan: 1 },
            { id: 'uang', label: 'Cukup berikan ganti rugi dan selesaikan perkara.', result: 'Kewajiban hukum selesai. Namun bekas pidana tetap membayangi pekerjaan dan hubungan sosialnya.', koreksi: 2, keadilan: 0 },
            { id: 'jauh', label: 'Minta Raka pindah agar tidak mengganggu ketenangan kampung.', result: 'Kampung tenang. Namun korban salah pidana kembali kehilangan tempatnya.', koreksi: 0, keadilan: 2 }
          ]
        },
        {
          id: 'akhir', label: 'Adegan 12', title: 'Kebenaran yang Tertunda', place: 'Ruang Kerja · Senja', time: 'Hari 870 · 17.45',
          text: 'Di meja ada tiga berkas akhir. Satu mengoreksi kesalahan dan memulihkan Raka; satu mengoreksi secara hukum tetapi membiarkan luka; satu membuka kebenaran tetapi tidak mengubah institusi. Kau harus memilih.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'pulih', label: 'Koreksi putusan, rehabilitasi Raka, dan pendampingan keluarga korban.', result: 'Kebenaran tidak menghapus duka, tetapi kejaksaan berhenti menjadi mesin yang tidak bisa salah.', koreksi: 2, keadilan: 1 },
            { id: 'setengah', label: 'Koreksi putusan secukupnya; jangan buka terlalu banyak kesalahan lama.', result: 'Raka bebas. Namun institusi tidak belajar, dan keluarga korban tidak mendapat penjelasan.', koreksi: 2, keadilan: 0 },
            { id: 'terlambat', label: 'Buka semua kesalahan ke publik, tetapi biarkan proses pemulihan berjalan sendiri.', result: 'Publik tahu. Namun Raka dan keluarga korban kembali menjadi bahan cerita tanpa pendampingan.', koreksi: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'pulih', title: 'Keadilan yang Dipulihkan', text: 'Putusan dikoreksi, Raka direhabilitasi, dan keluarga Nadia didampingi. Kejaksaan tidak menang di atas kertas, tetapi berhenti menjadi bagian dari kesalahan. Kebenaran datang terlambat, namun tidak sia-sia.' },
        { id: 'setengah', title: 'Koreksi Setengah Hati', text: 'Raka keluar dari penjara, tetapi institusi menutup pintu pada kesalahannya sendiri. Tak ada penjelasan bagi keluarga korban, dan tak ada jaminan kasus serupa tidak terulang.' },
        { id: 'terlambat', title: 'Kebenaran yang Terlambat', text: 'Publik mengetahui semuanya. Namun Raka dan keluarga Nadia ditinggalkan tanpa pemulihan. Kebenaran yang dibuka tanpa tanggung jawab hanya memindahkan luka dari ruang sidang ke kehidupan sehari-hari.' }
      ],
      disclaimer: 'Berkas Merah Tua: Kebenaran yang Tertunda adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'lingkungan', title: 'Berkas Hijau: Sungai yang Mati', color: 'Hijau', bidang: 'Pidana Khusus · Lingkungan Hidup',
      kicker: 'Berkas Lanjutan XIX · Ekosida',
      intro: 'Ribuan ikan mati di Sungai Cikarang. Di hulu berdiri pabrik pengolahan limbah milik anak perusahaan PT Nusa Karya Energi. Izinnya lengkap, laporannya rapi, tetapi sungai berbicara lain. Tiga belas adegan menguji apakah kejaksaan mampu menghukum korporasi dan memulihkan lingkungan pada saat yang sama.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['penegakan', 'pemulihan'],
      axisLabels: ['Penegakan Hukum', 'Pemulihan Lingkungan'],
      scenes: [
        {
          id: 'laporan', label: 'Adegan 01', title: 'Ikan di Sungai Cikarang', place: 'Bantaran Sungai · Pagi', time: 'Hari 901 · 06.20',
          text: 'Warga menemukan ribuan ikan mati. Air berbau, dan anak-anak mulai gatal setelah mandi. Laporan pertama menyebut “limbah pabrik”, tetapi belum ada bukti. Kamu harus memutuskan apakah ini perkara pidana, administrasi, atau keduanya.',
          question: 'Apa langkah pertama?',
          options: [
            { id: 'selidik', label: 'Turun ke lapangan, kumpulkan sampel, dan buka penyelidikan lingkungan.', result: 'Tim menemukan pipa pembuangan tersembunyi. Perkara mulai punya arah.', penegakan: 2, pemulihan: 1 },
            { id: 'administrasi', label: 'Serahkan ke dinas lingkungan untuk sanksi administrasi.', result: 'Dinas bergerak. Namun bukti pidana bisa hilang sebelum penyelidikan dimulai.', penegakan: 2, pemulihan: 0 },
            { id: 'tunggu', label: 'Tunggu hasil laboratorium resmi sebelum bergerak.', result: 'Prosedur aman. Namun warga terus terpapar dan saluran pembuangan bisa dibersihkan.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'izin', label: 'Adegan 02', title: 'Izin di Atas Kertas', place: 'Ruang Arsip Lingkungan · Siang', time: 'Hari 903 · 13.00',
          text: 'Pabrik memiliki izin pembuangan, laporan pemantauan, dan sertifikat laboratorium. Semuanya tampak sah. Namun nama anak perusahaan berubah tiga kali dalam lima tahun, dan laporan selalu keluar tepat sebelum inspeksi.',
          question: 'Bagaimana kamu menguji izin dan laporan itu?',
          options: [
            { id: 'audit', label: 'Audit izin, telusuri perubahan badan usaha, dan bandingkan laporan dengan data satelit.', result: 'Pola manipulasi mulai terlihat. Laporan bersih ternyata disusun dari data yang dipilih.', penegakan: 2, pemulihan: 1 },
            { id: 'percaya', label: 'Percaya pada dokumen resmi; fokus pada pipa pembuangan.', result: 'Pipa menjadi bukti. Namun jaringan korporasi di baliknya tidak terungkap.', penegakan: 2, pemulihan: 0 },
            { id: 'cabut', label: 'Minta izin dicabut segera tanpa menunggu audit.', result: 'Pabrik dihentikan sementara. Namun keputusan itu bisa dibatalkan jika dasarnya lemah.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'sampel', label: 'Adegan 03', title: 'Sampel', place: 'Laboratorium Lingkungan · Sore', time: 'Hari 905 · 16.40',
          text: 'Sampel air dan sedimen harus menjaga rantai kustodi. Ada juga foto, video warga, dan catatan sensor otomatis. Pengacara perusahaan akan menyerang setiap celah.',
          question: 'Bagaimana kamu mengamankan bukti?',
          options: [
            { id: 'kustodi', label: 'Catat rantai kustodi, uji laboratorium independen, dan autentikasi bukti digital.', result: 'Bukti kuat dan dapat diuji. Perusahaan tidak bisa membantah asal sampel.', penegakan: 2, pemulihan: 1 },
            { id: 'cepat', label: 'Kirim sampel ke lab terdekat dan pakai hasilnya secepat mungkin.', result: 'Hasil cepat. Namun tanpa rantai kustodi, nilai pembuktiannya rapuh.', penegakan: 2, pemulihan: 0 },
            { id: 'video', label: 'Andalkan video warga; sampel laboratorium dianggap cukup.', result: 'Video menyentuh publik. Namun tanpa data ilmiah, kausalitas sulit dibuktikan.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'warga', label: 'Adegan 04', title: 'Warga', place: 'Balai Desa · Malam', time: 'Hari 907 · 19.30',
          text: 'Ibu-ibu membawa catatan penyakit kulit, sumur yang berbau, dan hasil panen yang gagal. Beberapa warga takut bersaksi karena bekerja di pabrik. Pasal 53 KUHAP memberi hak perlindungan kepada saksi dan korban.',
          question: 'Bagaimana kamu melindungi warga?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan saksi, data korban, dan pendampingan kesehatan.', result: 'Warga berani bicara. Kesaksian mereka menjadi bagian dari bukti dampak.', penegakan: 2, pemulihan: 1 },
            { id: 'data', label: 'Kumpulkan data korban tanpa program perlindungan.', result: 'Data terkumpul. Namun warga yang bekerja di pabrik takut kehilangan penghasilan.', penegakan: 2, pemulihan: 0 },
            { id: 'pindah', label: 'Minta warga pindah sementara agar aman.', result: 'Warga menjauh dari paparan. Namun mereka kehilangan rumah, pekerjaan, dan sekolah.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'korporasi', label: 'Adegan 05', title: 'Korporasi', place: 'Ruang Rapat Pidsus · Papan Jaringan', time: 'Hari 910 · 10.00',
          text: 'Pabrik adalah anak perusahaan, tetapi keputusan investasi dan instruksi produksi datang dari induk. Pasal 116 UU PPLH memungkinkan tuntutan kepada badan usaha dan/atau pemberi perintah atau pemimpin kegiatan.',
          question: 'Siapa yang kamu jadikan tersangka?',
          options: [
            { id: 'jaringan', label: 'Korporasi, pemberi perintah, dan pemimpin kegiatan sesuai peran masing-masing.', result: 'Jaringan pertanggungjawaban terpetakan. Tidak hanya operator kecil yang menanggung akibat.', penegakan: 2, pemulihan: 1 },
            { id: 'operator', label: 'Cukup jerat operator lapangan yang membuka pipa.', result: 'Kasus cepat. Namun pemberi perintah dan korporasi induk tetap aman.', penegakan: 2, pemulihan: 0 },
            { id: 'induk', label: 'Jerat induk saja; anak perusahaan dianggap alat.', result: 'Induk masuk radar. Namun pembuktian peran anak perusahaan dan pengurus menjadi kabur.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'administratif', label: 'Adegan 06', title: 'Sanksi Administratif', place: 'Dinas Lingkungan Hidup · Siang', time: 'Hari 912 · 13.30',
          text: 'Dinas menawarkan sanksi administrasi: denda, paksaan pemerintah, dan pencabutan izin. Jalur pidana bisa berjalan bersamaan. Pasal 119 UU PPLH memberi pidana tambahan bagi badan usaha, termasuk penutupan dan perbaikan akibat tindak pidana.',
          question: 'Bagaimana kamu mengoordinasikan sanksi?',
          options: [
            { id: 'paralel', label: 'Jalankan sanksi administrasi dan pidana secara paralel dengan pembagian peran.', result: 'Pabrik dihentikan sementara, sementara penyidikan pidana tetap berjalan.', penegakan: 2, pemulihan: 1 },
            { id: 'pidana', label: 'Fokus pidana; sanksi administrasi ditunda sampai putusan.', result: 'Berkas pidana kuat. Namun pencemaran berlanjut selama proses.', penegakan: 2, pemulihan: 0 },
            { id: 'administratif', label: 'Cukup sanksi administrasi; pidana tidak perlu.', result: 'Pabrik memperbaiki dokumen. Namun pertanggungjawaban korporasi tidak diuji.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'perdata', label: 'Adegan 07', title: 'Gugatan Perdata', place: 'Ruang Datun · Meja Hijau', time: 'Hari 914 · 09.30',
          text: 'Warga dan negara sama-sama menuntut ganti rugi. Pasal 87 UU PPLH mewajibkan penanggung jawab usaha membayar ganti rugi dan/atau melakukan tindakan tertentu. Pasal 88 mengenal tanggung jawab mutlak untuk kegiatan B3 atau ancaman serius.',
          question: 'Jalur pemulihan mana yang kamu tempuh?',
          options: [
            { id: 'gabung', label: 'Gabungkan gugatan ganti rugi, tindakan tertentu, dan pemulihan ekosistem.', result: 'Warga mendapat kompensasi, dan sungai mendapat rencana pemulihan yang terukur.', penegakan: 2, pemulihan: 1 },
            { id: 'uang', label: 'Fokus ganti rugi uang kepada warga.', result: 'Warga menerima uang. Namun ekosistem tetap rusak dan pencemaran bisa berulang.', penegakan: 2, pemulihan: 0 },
            { id: 'bersih', label: 'Fokus pembersihan sungai tanpa gugatan ganti rugi.', result: 'Sungai dibersihkan. Namun korban tidak mendapat pemulihan dan pelaku tidak menanggung biaya.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 08', title: 'Ahli', place: 'Ruang Sidang · Kursi Ahli', time: 'Hari 930 · 10.00',
          text: 'Ahli lingkungan menjelaskan bahwa kadar logam berat melewati baku mutu. Pengacara korporasi menyebut pencemaran berasal dari sumber lain. Kausalitas harus dibuktikan dengan data, bukan asumsi.',
          question: 'Bagaimana kamu menguatkan kausalitas?',
          options: [
            { id: 'model', label: 'Gunakan model dispersi, data sensor, dan uji laboratorium independen.', result: 'Hubungan pabrik dan pencemaran terlihat jelas. Ahli lawan kesulitan membantah.', penegakan: 2, pemulihan: 1 },
            { id: 'saksi', label: 'Cukupkan kesaksian warga dan foto ikan mati.', result: 'Cerita warga kuat. Namun tanpa data ilmiah, pengadilan bisa meragukan penyebabnya.', penegakan: 2, pemulihan: 0 },
            { id: 'media', label: 'Gunakan tekanan media agar perusahaan mengakui.', result: 'Perusahaan terpojok. Namun pengakuan di media bukan alat bukti yang sah.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'pemulihan', label: 'Adegan 09', title: 'Pemulihan', place: 'Bantaran Sungai · Sore', time: 'Hari 934 · 16.20',
          text: 'Rencana pemulihan harus konkret: siapa membersihkan sedimen, siapa memantau kualitas air, dan bagaimana warga dilibatkan. Perusahaan ingin membayar denda lalu pergi.',
          question: 'Apa isi rencana pemulihan yang kamu tuntut?',
          options: [
            { id: 'rencana', label: 'Pembersihan bertahap, pemantauan independen, dan libatkan warga.', result: 'Pemulihan punya jadwal dan pengawas. Warga menjadi bagian dari solusi.', penegakan: 2, pemulihan: 1 },
            { id: 'denda', label: 'Terima denda besar dan biarkan perusahaan menyusun rencananya sendiri.', result: 'Negara mendapat uang. Namun tanpa pengawasan, pemulihan berhenti di dokumen.', penegakan: 2, pemulihan: 0 },
            { id: 'tutup', label: 'Tutup pabrik permanen tanpa rencana pemulihan.', result: 'Sumber pencemaran berhenti. Namun sungai tetap tercemar dan warga kehilangan pekerjaan.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'dakwaan', label: 'Adegan 10', title: 'Dakwaan', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 940 · 20.15',
          text: 'Dakwaan harus memilih pasal yang tepat. Pasal 98 UU PPLH menuntut unsur kesengajaan; Pasal 99 mengatur kelalaian. Pasal 116 memungkinkan tuntutan kepada badan usaha dan pemberi perintah. Salah memilih pasal bisa membuat seluruh berkas runtuh.',
          question: 'Bagaimana kamu menyusun dakwaan?',
          options: [
            { id: 'kombinasi', label: 'Dakwaan utama Pasal 98 jo. Pasal 116, subsidiair Pasal 99 jo. Pasal 116.', result: 'Dakwaan mencakup kesengajaan dan kelalaian. Pengadilan punya ruang menilai fakta.', penegakan: 2, pemulihan: 1 },
            { id: 'sengaja', label: 'Hanya Pasal 98 agar hukuman lebih berat.', result: 'Dakwaan tegas. Namun jika unsur kesengajaan tidak terbukti, korporasi bisa lolos.', penegakan: 2, pemulihan: 0 },
            { id: 'lalai', label: 'Hanya Pasal 99 agar lebih mudah dibuktikan.', result: 'Pembuktian lebih ringan. Namun perbuatan sengaja dan pemberi perintah tidak tersentuh.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 11', title: 'Putusan', place: 'Pengadilan Negeri · Ruang Sidang 1', time: 'Hari 980 · 09.00',
          text: 'Majelis hakim membacakan putusan. Korporasi terbukti mencemari sungai. Hukuman tidak berhenti pada denda; Pasal 119 membuka perampasan keuntungan, penutupan, perbaikan akibat, dan pengampuan.',
          question: 'Sanksi apa yang kamu minta?',
          options: [
            { id: 'lengkap', label: 'Denda, perampasan keuntungan, perbaikan ekosistem, dan pemantauan.', result: 'Putusan menyentuh uang, perilaku, dan lingkungan. Perusahaan tidak bisa membayar lalu melupakan.', penegakan: 2, pemulihan: 1 },
            { id: 'denda', label: 'Denda maksimal saja agar cepat dieksekusi.', result: 'Negara mendapat uang. Namun kerusakan lingkungan tidak dipulihkan dan keuntungan korporasi tetap.', penegakan: 2, pemulihan: 0 },
            { id: 'tutup', label: 'Tutup pabrik tanpa kewajiban perbaikan.', result: 'Pabrik berhenti. Namun ekosistem tetap rusak dan pemulihan bergantung pada anggaran negara.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'eksekusi', label: 'Adegan 12', title: 'Eksekusi', place: 'Pusat Pemulihan Aset · Pagi', time: 'Hari 1000 · 08.00',
          text: 'Putusan harus dieksekusi. Ada keuntungan korporasi yang disembunyikan, biaya pemulihan yang membengkak, dan warga yang menunggu. Pasal 30A UU Kejaksaan memberi kewenangan penelusuran, perampasan, dan pengembalian aset.',
          question: 'Bagaimana kamu mengeksekusi putusan?',
          options: [
            { id: 'terpadu', label: 'Telusuri aset, sita keuntungan, dan kawal anggaran pemulihan bersama warga.', result: 'Uang dan pemulihan berjalan bersama. Warga bisa mengawasi pekerjaan di sungai.', penegakan: 2, pemulihan: 1 },
            { id: 'sita', label: 'Sita semua aset korporasi secepat mungkin.', result: 'Aset diamankan. Namun pemulihan lingkungan belum tentu berjalan dan pekerja bisa terdampak.', penegakan: 2, pemulihan: 0 },
            { id: 'serah', label: 'Serahkan eksekusi ke pemerintah daerah.', result: 'Tugas berpindah. Namun koordinasi dan anggaran pemulihan menjadi tidak pasti.', penegakan: 0, pemulihan: 2 }
          ]
        },
        {
          id: 'sungai', label: 'Adegan 13', title: 'Sungai', place: 'Bantaran Sungai Cikarang · Senja', time: 'Hari 1060 · 17.30',
          text: 'Setahun kemudian, sungai belum sepenuhnya pulih. Namun ada ikan kecil, air yang lebih jernih, dan warga yang kembali memantau. Di meja ada tiga berkas akhir: satu menyeimbangkan hukum dan pemulihan; satu menang di pengadilan; satu memilih sungai tanpa menuntut pelaku.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'pulih', label: 'Hukum ditegakkan, korporasi dihukum, dan pemulihan berjalan bersama warga.', result: 'Sungai tidak kembali seperti semula dalam setahun. Tetapi ada hukum yang bekerja dan masa depan yang bisa diperbaiki.', penegakan: 2, pemulihan: 1 },
            { id: 'hukum', label: 'Kemenangan hukum sudah cukup; pemulihan biar berjalan sendiri.', result: 'Putusan menjadi preseden. Namun sungai dan warga menunggu tanpa jaminan.', penegakan: 2, pemulihan: 0 },
            { id: 'diam', label: 'Fokus memulihkan sungai; tuntutan hukum dilunakkan.', result: 'Warga melihat air membaik. Namun korporasi tidak menanggung akibat dan bisa mengulanginya.', penegakan: 0, pemulihan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'pulih', title: 'Sungai yang Pulih', text: 'Korporasi dihukum, keuntungannya dirampas, dan biaya pemulihan dikawal bersama warga. Sungai belum pulih sepenuhnya, tetapi hukum dan ekologi berjalan ke arah yang sama.' },
        { id: 'hukum', title: 'Kemenangan di Pengadilan', text: 'Putusan menyatakan korporasi bersalah. Namun sungai tetap tercemar dan warga menunggu. Kemenangan di ruang sidang belum menjadi keadilan di bantaran sungai.' },
        { id: 'diam', title: 'Sungai yang Diam', text: 'Air perlahan membaik karena usaha warga dan pemerintah. Namun pelaku tidak menanggung akibatnya, dan tak ada preseden yang mencegah pencemaran berikutnya.' }
      ],
      disclaimer: 'Berkas Hijau: Sungai yang Mati adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'protokol', title: 'Berkas Merah Muda: Protokol Nol', color: 'Merah Muda', bidang: 'Pidana Khusus · Bukti Elektronik',
      kicker: 'Berkas Lanjutan XX · Forensik Digital',
      intro: 'Pukul 02.17, sistem manajemen barang bukti Kejaksaan Negeri Nusa Karya terkunci ransomware. Pagi harinya, audio 47 detik yang tampak suara Kajari menyebar. Di dalamnya ia seolah menerima suap. Dua berkas bertabrakan: perkara korupsi pusat data dan serangan digital yang mungkin dirancang untuk menghentikannya. Empat belas adegan menguji apakah kebenaran digital bisa dibuktikan tanpa merusaknya.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketelitian', 'keadilan'],
      axisLabels: ['Ketelitian Forensik', 'Keadilan'],
      scenes: [
        {
          id: 'insiden', label: 'Adegan 01', title: 'Pukul 02.17', place: 'Ruang Server Kejaksaan · Malam', time: 'Hari 1101 · 02.17',
          text: 'Layar server menampilkan hitungan mundur. Seluruh arsip barang bukti terenkripsi. Belum jelas apakah ini serangan luar, malware internal, atau sabotasasi dari orang dalam. Kamu hanya punya satu kesempatan sebelum sistem menimpa log.',
          question: 'Apa tindakan pertama?',
          options: [
            { id: 'isolasi', label: 'Isolasi jaringan, matikan akses, dan buat image forensik sebelum pemulihan.', result: 'Log dan memori terselamatkan. Tim bisa merekonstruksi serangan tanpa merusak bukti.', ketelitian: 2, keadilan: 1 },
            { id: 'restore', label: 'Pulihkan backup secepat mungkin agar layanan berjalan.', result: 'Layanan kembali. Namun bukti di disk asli dan log aktif terhapus oleh proses pemulihan.', ketelitian: 2, keadilan: 0 },
            { id: 'bayar', label: 'Hubungi penyerang dan bayar tebusan agar data kembali.', result: 'Data mungkin kembali. Namun pembayaran membiayai kejahatan dan tidak menjamin integritas bukti.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'audio', label: 'Adegan 02', title: 'Audio 47 Detik', place: 'Ruang Monitoring Media · Pagi', time: 'Hari 1101 · 08.40',
          text: 'Audio itu terdengar persis seperti Kajari. Media menyebutnya “bukti suap”. Namun tidak ada metadata asal, tidak ada perangkat sumber, dan suaranya terlalu bersih untuk rekaman ruangan. Pasal 235 ayat (3) KUHAP mewajibkan autentikasi sebelum alat bukti dipakai.',
          question: 'Bagaimana kamu merespons audio itu?',
          options: [
            { id: 'karantina', label: 'Karantina berkas, minta analisis forensik independen, dan jangan sebarkan.', result: 'Audio tidak menyebar lebih jauh. Tim mulai menguji artefak, metadata, dan sumber pertama.', ketelitian: 2, keadilan: 1 },
            { id: 'bantah', label: 'Bantah publik dengan pernyataan resmi tanpa analisis.', result: 'Publik tenang sementara. Namun tanpa uji forensik, keraguan justru tumbuh.', ketelitian: 2, keadilan: 0 },
            { id: 'percaya', label: 'Anggap audio itu asli dan buka penyelidikan terhadap Kajari.', result: 'Publik melihat ketegasan. Namun alat bukti yang belum terautentikasi bisa menghancurkan karier orang.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ruang', label: 'Adegan 03', title: 'Ruang Bukti', place: 'Laboratorium Forensik Digital · Siang', time: 'Hari 1102 · 13.10',
          text: 'Tim menemukan laptop, ponsel, dan dua hard disk. Ada juga image server yang harus dibuat ulang. Setiap perangkat punya kondisi berbeda: ada yang menyala, ada yang terenkripsi, ada yang sudah tersambung ke internet.',
          question: 'Bagaimana kamu mengamankan perangkat?',
          options: [
            { id: 'writeblock', label: 'Gunakan write blocker, catat hash, buat dua salinan, dan simpan barang bukti asli.', result: 'Image terverifikasi. Setiap perubahan bisa dilacak, dan barang bukti asli tetap utuh.', ketelitian: 2, keadilan: 1 },
            { id: 'copy', label: 'Salin file lewat sistem operasi agar cepat diperiksa.', result: 'File cepat didapat. Namun proses copy mengubah timestamp dan mencemari metadata.', ketelitian: 2, keadilan: 0 },
            { id: 'langsung', label: 'Buka hard disk asli di komputer pemeriksa agar hemat waktu.', result: 'Data terlihat. Namun disk asli berubah, dan autentikasi di sidang hampir pasti dipersoalkan.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'jam', label: 'Adegan 04', title: 'Jam yang Berbeda', place: 'Laboratorium Forensik · Sore', time: 'Hari 1102 · 16.50',
          text: 'Log server menunjukkan akses pukul 02.17, tetapi rekaman CCTV menunjukkan 01.40. Selisih 37 menit. Ada indikasi jam server bergeser karena sinkronisasi waktu gagal. Tanpa koreksi, kronologi bisa menyesatkan.',
          question: 'Bagaimana kamu menangani selisih waktu?',
          options: [
            { id: 'normalisasi', label: 'Gunakan sumber waktu independen, dokumentasikan drift, dan minta ahli menjelaskan.', result: 'Kronologi kembali konsisten. Selisih waktu justru menjadi bukti adanya manipulasi.', ketelitian: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Abaikan selisih; anggap log server paling akurat.', result: 'Pemeriksaan cepat. Namun kronologi yang salah bisa membebaskan pelaku atau menjerat orang lain.', ketelitian: 2, keadilan: 0 },
            { id: 'ubah', label: 'Sesuaikan timestamp secara manual agar cocok dengan CCTV.', result: 'Dua sumber tampak cocok. Namun perubahan manual merusak integritas bukti.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'awan', label: 'Adegan 05', title: 'Awan', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 1104 · 20.30',
          text: 'Sebagian log disimpan di penyedia layanan awan di luar negeri. Data itu bisa hilang dalam hitungan hari. Ada jalur resmi permintaan bantuan hukum timbal balik, tetapi prosesnya lambat. Ada juga tawaran “jalan pintas” dari seorang konsultan.',
          question: 'Bagaimana kamu mengambil data awan?',
          options: [
            { id: 'mla', label: 'Kirim permintaan resmi, minta preservasi data, dan dokumentasikan seluruh komunikasi.', result: 'Data diawetkan secara sah. Jalur lambat, tetapi hasilnya bisa dipakai di pengadilan.', ketelitian: 2, keadilan: 1 },
            { id: 'vendor', label: 'Minta vendor mengirim data lewat jalur informal agar cepat.', result: 'Data cepat diterima. Namun asal-usul dan keasliannya sulit dibuktikan.', ketelitian: 2, keadilan: 0 },
            { id: 'pintas', label: 'Gunakan akses konsultan untuk masuk ke akun tanpa izin.', result: 'Data didapat. Namun perolehan melawan hukum membuat bukti tidak dapat dipakai (Pasal 235 ayat (5)).', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'insider', label: 'Adegan 06', title: 'Akun Hantu', place: 'Ruang Log Akses · Malam', time: 'Hari 1106 · 21.10',
          text: 'Ada akun `admin.backup` yang aktif pukul 02.03 dari alamat IP luar. Akun itu milik seorang teknisi yang sedang cuti. Ia mengaku password-nya dipakai bersama. Teknisi lain mulai saling curiga.',
          question: 'Bagaimana kamu menangani orang dalam?',
          options: [
            { id: 'audit', label: 'Audit akses, lindungi saksi, dan pisahkan pemeriksaan dari tim yang terlibat.', result: 'Jejak akses terpetakan. Teknisi yang kooperatif mendapat perlindungan dan kesaksiannya terjaga.', ketelitian: 2, keadilan: 1 },
            { id: 'pecat', label: 'Nonaktifkan semua admin dan pecat yang paling dicurigai.', result: 'Akses ditutup. Namun pelaku sebenarnya bisa menghilang, dan karyawan lain takut bersaksi.', ketelitian: 2, keadilan: 0 },
            { id: 'nama', label: 'Umumkan nama teknisi ke media agar publik menekan.', result: 'Publik mendapat nama. Namun orang yang belum terbukti bersalah sudah dihukum oleh rumor.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'deepfake', label: 'Adegan 07', title: 'Artefak', place: 'Laboratorium Audio · Siang', time: 'Hari 1108 · 14.20',
          text: 'Analisis awal menemukan artefak frekuensi yang khas hasil sintesis. Namun satu alat tidak cukup. Model deepfake terus berkembang, dan kesimpulan “palsu” harus bisa diuji ulang oleh pihak lain.',
          question: 'Bagaimana kamu menguji keaslian audio?',
          options: [
            { id: 'multi', label: 'Gunakan beberapa metode, ahli independen, dan dokumentasikan keterbatasan.', result: 'Kesimpulan lebih kuat karena bisa direproduksi. Keterbatasan juga diakui secara terbuka.', ketelitian: 2, keadilan: 1 },
            { id: 'satu', label: 'Cukup satu alat deteksi yang hasilnya paling meyakinkan.', result: 'Kesimpulan cepat. Namun tanpa pembanding, ahli lawan mudah meragukannya.', ketelitian: 2, keadilan: 0 },
            { id: 'viral', label: 'Sebarkan hasil deteksi ke media agar publik percaya.', result: 'Publik percaya. Namun proses autentikasi menjadi tontonan, bukan pembuktian.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'enkripsi', label: 'Adegan 08', title: 'Kunci', place: 'Ruang Pemeriksaan · Sore', time: 'Hari 1109 · 16.00',
          text: 'Laptop tersangka terenkripsi. Ia menolak memberikan kunci. Penyidik mengusulkan menekan atau memaksa. Kamu tahu bukti yang diperoleh dengan cara melawan hukum tidak dapat dipakai, dan tekanan bisa merusak perkara.',
          question: 'Bagaimana kamu membuka enkripsi?',
          options: [
            { id: 'sah', label: 'Gunakan dasar penyitaan yang sah, ahli forensik, dan hormati hak tersangka.', result: 'Proses berjalan lambat tetapi bersih. Bukti yang didapat tidak mudah dibatalkan.', ketelitian: 2, keadilan: 1 },
            { id: 'tekan', label: 'Tekan tersangka sampai memberikan kata sandi.', result: 'Laptop terbuka. Namun perolehan bukti bisa dinilai melawan hukum dan tidak memiliki kekuatan pembuktian.', ketelitian: 2, keadilan: 0 },
            { id: 'backdoor', label: 'Minta konsultan memasang backdoor tanpa izin.', result: 'Data didapat. Namun tindakan itu melanggar hukum dan membuat seluruh berkas rapuh.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rantai', label: 'Adegan 09', title: 'Mata Rantai', place: 'Ruang Barang Bukti · Malam', time: 'Hari 1110 · 20.40',
          text: 'Formulir rantai kustodi tidak lengkap. Seorang teknisi membuka image tanpa write blocker untuk “melihat sebentar”. Hash berubah. Tidak ada bukti data sengaja diubah, tetapi integritasnya tidak lagi sempurna.',
          question: 'Apa yang kamu lakukan dengan temuan itu?',
          options: [
            { id: 'ungkap', label: 'Ungkap celah, buat image baru, dan minta ahli menilai dampaknya.', result: 'Celah diakui dan diperbaiki. Pengadilan bisa menilai bobot bukti secara jujur.', ketelitian: 2, keadilan: 1 },
            { id: 'tutup', label: 'Tutup celah itu; hash lama masih bisa dipakai.', result: 'Berkas tampak rapi. Namun jika ditemukan di sidang, seluruh autentikasi bisa runtuh.', ketelitian: 2, keadilan: 0 },
            { id: 'buang', label: 'Buang seluruh bukti digital dan andalkan kesaksian saja.', result: 'Berkas bersih dari bukti bermasalah. Namun pelaku utama bisa lolos karena bukti kunci hilang.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'autentikasi', label: 'Adegan 10', title: 'Sidang Autentikasi', place: 'Pengadilan Negeri · Ruang Sidang 2', time: 'Hari 1120 · 09.30',
          text: 'Hakim menggelar pemeriksaan autentikasi. Pasal 235 ayat (3)–(5) KUHAP memberi hakim menilai keaslian dan cara perolehan alat bukti. Jika tidak autentik atau diperoleh melawan hukum, bukti tidak memiliki kekuatan pembuktian.',
          question: 'Bagaimana kamu menyajikan autentikasi?',
          options: [
            { id: 'jujur', label: 'Sajikan rantai kustodi lengkap, hash, dan akui setiap keterbatasan.', result: 'Hakim melihat proses yang transparan. Bukti yang lemah tidak dipaksakan, yang kuat tetap diuji.', ketelitian: 2, keadilan: 1 },
            { id: 'yakin', label: 'Nyatakan semua bukti sempurna dan tidak perlu dipertanyakan.', result: 'Keyakinan kuat di ruang sidang. Namun satu celah kecil bisa menghancurkan kredibilitas seluruh tim.', ketelitian: 2, keadilan: 0 },
            { id: 'tarik', label: 'Tarik semua bukti digital agar tidak ada yang bisa diserang.', result: 'Tidak ada bukti yang diserang. Namun perkara kehilangan tulang punggungnya.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 11', title: 'Ahli', place: 'Ruang Sidang 2 · Kursi Ahli', time: 'Hari 1128 · 10.15',
          text: 'Ahli forensik digital memberi keterangan di bawah sumpah. Ia menjelaskan metode, tingkat kesalahan, dan batas kesimpulan. Pengacara terdakwa bertanya apakah alat yang dipakai bisa salah.',
          question: 'Bagaimana kamu menguji keterangan ahli?',
          options: [
            { id: 'reproduksi', label: 'Minta metode yang bisa direproduksi, dokumentasi versi alat, dan uji silang.', result: 'Keterangan ahli teruji. Kesimpulan yang lemah tidak dipaksakan, yang kuat tetap berdiri.', ketelitian: 2, keadilan: 1 },
            { id: 'kredensial', label: 'Andalkan gelar dan pengalaman ahli tanpa menguji metode.', result: 'Ahli tampak meyakinkan. Namun metode yang tidak diuji mudah dibantah.', ketelitian: 2, keadilan: 0 },
            { id: 'emosi', label: 'Tekankan dampak korupsi agar hakim percaya pada ahli.', result: 'Ruang sidang tersentuh. Namun keyakinan bukan pengganti autentikasi.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 12', title: 'Pembelaan', place: 'Ruang Sidang 2 · Meja Pembela', time: 'Hari 1130 · 13.40',
          text: 'Pembela mengajukan keberatan: audio tidak autentik, cloud diperoleh tanpa jalur resmi, dan image sempat dibuka tanpa write blocker. Mereka meminta seluruh bukti digital dikecualikan.',
          question: 'Bagaimana kamu menghadapi keberatan itu?',
          options: [
            { id: 'jawab', label: 'Jawab satu per satu, pisahkan bukti yang lemah, dan ajukan bukti korektif.', result: 'Keberatan diuji secara terbuka. Bukti yang kuat tetap berdiri, yang lemah tidak dipaksakan.', ketelitian: 2, keadilan: 1 },
            { id: 'serang', label: 'Serang kredibilitas pembela agar keberatan mereka diabaikan.', result: 'Pembela tertekan. Namun hakim melihat kelemahan argumen, bukan kekuatan bukti.', ketelitian: 2, keadilan: 0 },
            { id: 'menyerah', label: 'Terima seluruh keberatan dan hentikan perkara.', result: 'Tidak ada bukti yang dipersoalkan. Namun pelaku korupsi dan serangan digital bisa lolos.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 13', title: 'Putusan', place: 'Ruang Sidang 2 · Palu Hakim', time: 'Hari 1140 · 09.00',
          text: 'Hakim menilai mana bukti yang autentik dan diperoleh secara sah. Pasal 237 KUHAP menegaskan keterangan satu orang saksi tidak cukup; bukti elektronik harus saling menguatkan. Kamu harus memilih dasar keyakinan.',
          question: 'Dasar apa yang kamu ajukan?',
          options: [
            { id: 'kuat', label: 'Gunakan bukti yang terautentikasi, saling menguatkan, dan akui yang tidak terbukti.', result: 'Putusan berdiri di atas bukti yang bisa diuji, bukan di atas keyakinan belaka.', ketelitian: 2, keadilan: 1 },
            { id: 'audio', label: 'Andalkan audio deepfake sebagai bukti utama.', result: 'Keyakinan kuat. Namun bukti yang tidak autentik tidak memiliki kekuatan pembuktian.', ketelitian: 2, keadilan: 0 },
            { id: 'bebas', label: 'Bebaskan semua terdakwa karena bukti digital terlalu rumit.', result: 'Tidak ada risiko salah pidanakan. Namun kejahatan nyata dibiarkan tanpa jawaban.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'protokol', label: 'Adegan 14', title: 'Protokol Nol', place: 'Ruang Kerja · Dini Hari', time: 'Hari 1150 · 02.17',
          text: 'Setahun kemudian, sistem baru berjalan dengan protokol autentikasi. Di meja ada tiga berkas: satu menyeimbangkan ketelitian dan keadilan; satu memilih keraguan total; satu memilih keyakinan tanpa autentikasi. Serangan berikutnya mungkin hanya menunggu kesalahan kecil.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'autentik', label: 'Protokol autentikasi ketat, bukti yang teruji, dan penuntutan yang jujur pada batasnya.', result: 'Kebenaran tidak selalu lengkap, tetapi setiap kesimpulan punya dasar. Keadilan dibangun di atas bukti yang bisa diperiksa.', ketelitian: 2, keadilan: 1 },
            { id: 'ragu', label: 'Tolak semua bukti digital yang tidak sempurna; lebih baik tidak menuntut.', result: 'Tidak ada risiko salah pidanakan. Namun kejahatan yang nyata berjalan tanpa pertanggungjawaban.', ketelitian: 2, keadilan: 0 },
            { id: 'bayangan', label: 'Percayai keyakinan dan tuntut meski autentikasi belum sempurna.', result: 'Publik melihat keberanian. Namun satu deepfake bisa menghancurkan hidup orang dan institusi.', ketelitian: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'autentik', title: 'Kebenaran yang Terautentikasi', text: 'Tidak semua bukti selamat, tetapi yang dipakai bisa diuji. Deepfake ditolak, pelaku nyata dijerat dengan bukti yang saling menguatkan, dan protokol baru mencegah kesalahan yang sama. Keadilan tidak sempurna, tetapi bisa dipertanggungjawabkan.' },
        { id: 'ragu', title: 'Keraguan yang Sehat', text: 'Semua bukti yang cacat dikecualikan. Tidak ada salah pidanakan, tetapi perkara melemah dan pelaku utama lolos. Ketelitian tinggi tanpa keberanian menyusun bukti korektif berubah menjadi pintu bagi impunitas.' },
        { id: 'bayangan', title: 'Bayangan yang Dipercaya', text: 'Keyakinan menang atas autentikasi. Audio deepfake dipakai, dan seseorang dihukum berdasarkan bayangan. Ketika kebenaran teknisi datang terlambat, kepercayaan publik pada kejaksaan ikut runtuh.' }
      ],
      disclaimer: 'Berkas Merah Muda: Protokol Nol adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'rantai', title: 'Berkas Merah Muda: Rantai Emas', color: 'Merah Muda', bidang: 'Pidana Khusus · Korupsi & TPPU',
      kicker: 'Berkas Lanjutan XXI · Korupsi & TPPU',
      intro: 'Proyek Pusat Data Nusa Karya bernilai Rp2,4 triliun. Pemenangnya PT Arka Digital, perusahaan yang baru berdiri dua tahun. Dokumennya rapi, panitianya bersih di atas kertas, tetapi uang mengalir ke rekening, emas, dan dompet kripto. Lima belas adegan menguji apakah korupsi bisa dibuktikan ketika setiap alat bukti hanya menunjukkan sepotong kebenaran.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['pembuktian', 'keadilan'],
      axisLabels: ['Ketelitian Pembuktian', 'Keadilan'],
      scenes: [
        {
          id: 'anggaran', label: 'Adegan 01', title: 'Anggaran 2,4 Triliun', place: 'Ruang Rapat Pidsus · Pagi', time: 'Hari 1201 · 08.10',
          text: 'Proyek pusat data pemerintah daerah bernilai Rp2,4 triliun. Pemenangnya PT Arka Digital, perusahaan berusia dua tahun dengan modal kecil. Ada laporan bahwa spesifikasi tender ditulis untuk satu merek. Pasal 2 dan 3 UU Tipikor membuka jalan, tetapi laporan saja tidak cukup.',
          question: 'Apa langkah pertama?',
          options: [
            { id: 'audit', label: 'Audit dokumen tender, harga satuan, dan hubungan peserta lelang.', result: 'Pola persaingan semu mulai terlihat. Harga beberapa item jauh di atas pasar.', pembuktian: 2, keadilan: 1 },
            { id: 'tunggu', label: 'Tunggu laporan resmi dari inspektorat sebelum bergerak.', result: 'Prosedur aman. Namun dokumen dan server lelang bisa berubah sebelum diaudit.', pembuktian: 2, keadilan: 0 },
            { id: 'umumkan', label: 'Umumkan dugaan korupsi agar publik menekan panitia.', result: 'Publik mendesak. Namun dokumen menjadi sulit diamankan dan saksi mulai menghilang.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'dokumen', label: 'Adegan 02', title: 'Dokumen Terlalu Rapi', place: 'Ruang Arsip Pengadaan · Siang', time: 'Hari 1203 · 13.30',
          text: 'Semua dokumen bertanda tangan lengkap. Namun ada invoice dengan nomor urut yang melompat, tanda tangan yang terlalu identik, dan metadata file yang menunjukkan pembuatan ulang setelah tender ditutup.',
          question: 'Bagaimana kamu menguji dokumen?',
          options: [
            { id: 'forensik', label: 'Uji metadata, bandingkan arsip asli, dan minta keterangan pembuat dokumen.', result: 'Dokumen palsu terpisah dari dokumen asli. Waktu pembuatan ulang menjadi petunjuk penting.', pembuktian: 2, keadilan: 1 },
            { id: 'fotokopi', label: 'Gunakan fotokopi yang ada; dokumen asli dianggap sama.', result: 'Berkas cepat lengkap. Namun tanpa arsip asli, keaslian dokumen mudah dibantah.', pembuktian: 2, keadilan: 0 },
            { id: 'sita', label: 'Sita semua dokumen tanpa mencatat asal-usulnya.', result: 'Dokumen berpindah tangan. Namun rantai kustodi dan autentikasinya menjadi kabur.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 03', title: 'Saksi Pertama', place: 'Ruang Aman · Sore', time: 'Hari 1205 · 16.20',
          text: 'Sari, staf pengadaan, membawa salinan dokumen dan rekaman percakapan. Ia takut dipecat dan diancam. Pasal 53 KUHAP memberi hak perlindungan kepada saksi pada setiap tahap.',
          question: 'Bagaimana kamu mengamankan Sari?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan, catat keterangan resmi, dan jaga identitasnya.', result: 'Sari berani bicara. Keterangannya menjadi pintu masuk ke dokumen dan aliran uang.', pembuktian: 2, keadilan: 1 },
            { id: 'tekan', label: 'Minta ia menyerahkan semua bukti malam itu juga.', result: 'Bukti cepat terkumpul. Namun tekanan membuat keterangannya mudah diserang di sidang.', pembuktian: 2, keadilan: 0 },
            { id: 'nama', label: 'Umumkan namanya agar publik melindunginya.', result: 'Publik simpati. Namun identitas Sari terbuka dan ancaman terhadap keluarganya meningkat.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'tunai', label: 'Adegan 04', title: 'Uang Tunai', place: 'Gudang PT Arka Digital · Malam', time: 'Hari 1207 · 21.40',
          text: 'Penyitaan menemukan uang tunai, emas batangan, dan buku catatan penerimaan. Tidak ada nama di buku itu, hanya kode dan tanggal. Uang tunai tidak bisa berbicara sendiri; ia harus dihubungkan dengan proyek, penerima, dan keputusan.',
          question: 'Bagaimana kamu menghubungkan uang tunai?',
          options: [
            { id: 'hubung', label: 'Cocokkan serial uang, tanggal penarikan, dan kode dalam buku catatan.', result: 'Sebagian uang terhubung ke penarikan rekening perusahaan dan tanggal pembayaran proyek.', pembuktian: 2, keadilan: 1 },
            { id: 'foto', label: 'Dokumentasikan uang dan emas, lalu simpan sebagai barang bukti.', result: 'Barang bukti aman. Namun tanpa hubungan ke proyek, nilainya hanya potret kekayaan.', pembuktian: 2, keadilan: 0 },
            { id: 'konferensi', label: 'Umumkan temuan uang tunai ke media.', result: 'Publik heboh. Namun tersangka bisa menyiapkan alasan dan memindahkan aset lain.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rekening', label: 'Adegan 05', title: 'Jejak Rekening', place: 'Ruang Analisis Keuangan · Siang', time: 'Hari 1210 · 11.00',
          text: 'Rekening PT Arka Digital menerima dana proyek, lalu mentransfer ke tiga perusahaan lain dalam waktu singkat. Sebagian kembali ke rekening pribadi. Pola itu menyerupai penyamaran aset, bukan transaksi bisnis biasa.',
          question: 'Bagaimana kamu menelusuri aliran uang?',
          options: [
            { id: 'alir', label: 'Buat peta aliran dana, cocokkan invoice, dan identifikasi penerima manfaat.', result: 'Rantai transaksi mulai terbentuk. Setiap transfer punya pasangan dokumen atau tidak.', pembuktian: 2, keadilan: 1 },
            { id: 'saldo', label: 'Cukup lihat saldo besar di rekening tersangka.', result: 'Angka mengejutkan. Namun saldo besar bukan bukti bahwa uang berasal dari korupsi.', pembuktian: 2, keadilan: 0 },
            { id: 'beku', label: 'Bekukan semua rekening tanpa analisis aliran dana.', result: 'Uang berhenti bergerak. Namun tanpa peta transaksi, kaitan ke proyek sulit dibuktikan.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'cangkang', label: 'Adegan 06', title: 'Perusahaan Cangkang', place: 'Ruang Analisis Korporasi · Sore', time: 'Hari 1212 · 15.40',
          text: 'Tiga perusahaan penerima transfer tidak punya kantor, karyawan, atau kegiatan nyata. Direkturnya adalah kerabat dan mantan sopir. Pemilik manfaat sebenarnya mengarah ke satu orang yang juga mengendalikan PT Arka Digital.',
          question: 'Bagaimana kamu membuktikan pemilik manfaat?',
          options: [
            { id: 'manfaat', label: 'Telusuri akta, rekening, kendali, dan hubungan keluarga secara berlapis.', result: 'Pemilik manfaat teridentifikasi. Perusahaan cangkang tidak lagi menjadi tabir.', pembuktian: 2, keadilan: 1 },
            { id: 'formal', label: 'Cukup pakai nama direktur yang tercantum di akta.', result: 'Nama didapat. Namun direktur formal bisa menjadi tameng bagi pengendali sebenarnya.', pembuktian: 2, keadilan: 0 },
            { id: 'tuding', label: 'Tuding pengendali berdasarkan kedekatan tanpa dokumen.', result: 'Publik percaya. Namun tanpa bukti kendali, tuduhan itu rapuh di pengadilan.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'chat', label: 'Adegan 07', title: 'Grup Rantai Emas', place: 'Laboratorium Forensik Digital · Malam', time: 'Hari 1214 · 20.10',
          text: 'Dari ponsel yang disita, penyidik menemukan grup chat “Rantai Emas”. Isinya instruksi transfer, kode proyek, dan janji pembayaran. Chat terenkripsi, akun tanpa nama, dan sebagian pesan sudah dihapus.',
          question: 'Bagaimana kamu mengautentikasi chat itu?',
          options: [
            { id: 'autentikasi', label: 'Ambil image perangkat, cocokkan akun, metadata, dan saksi percakapan.', result: 'Pesan terhubung ke perangkat dan akun nyata. Isi chat bisa dipakai sebagai bukti elektronik.', pembuktian: 2, keadilan: 1 },
            { id: 'tangkapan', label: 'Gunakan tangkapan layar yang beredar di grup internal.', result: 'Pesan terlihat jelas. Namun tangkapan layar tanpa perangkat asal mudah dipalsukan.', pembuktian: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan isi chat ke media agar publik tahu.', result: 'Publik tahu. Namun autentikasi dan perlindungan saksi menjadi rusak.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'awan', label: 'Adegan 08', title: 'Cadangan Awan', place: 'Ruang Server · Pagi', time: 'Hari 1216 · 09.20',
          text: 'Cadangan chat dan surel tersimpan di layanan awan. Ada dua salinan dengan hash berbeda. Satu berasal dari backup otomatis, satu dari ekspor manual yang dilakukan setelah penyitaan.',
          question: 'Salinan mana yang kamu pakai?',
          options: [
            { id: 'hash', label: 'Bandingkan hash, waktu ekspor, dan rantai kustodi kedua salinan.', result: 'Sumber perbedaan terjelaskan. Salinan yang sah bisa dipisahkan dari yang tercemar.', pembuktian: 2, keadilan: 1 },
            { id: 'baru', label: 'Pakai salinan ekspor manual karena isinya paling lengkap.', result: 'Data lengkap. Namun ekspor setelah penyitaan menimbulkan keraguan integritas.', pembuktian: 2, keadilan: 0 },
            { id: 'abaikan', label: 'Abaikan cloud; cukup pakai chat di ponsel.', result: 'Berkas lebih sederhana. Namun sebagian percakapan dan konteks hilang.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'kripto', label: 'Adegan 09', title: 'Dompet Kripto', place: 'Ruang Analisis Aset · Siang', time: 'Hari 1218 · 13.50',
          text: 'Sebagian uang berpindah ke dompet kripto, lalu dipecah ke banyak alamat. Ada indikasi pembelian emas digital dan penukaran ke mata uang lain. Dompet tidak punya nama, hanya jejak transaksi.',
          question: 'Bagaimana kamu menelusuri aset kripto?',
          options: [
            { id: 'blockchain', label: 'Analisis blockchain, cocokkan waktu transaksi, dan minta data bursa lewat jalur resmi.', result: 'Aliran aset terpetakan. Beberapa alamat terhubung ke identitas pemilik akun bursa.', pembuktian: 2, keadilan: 1 },
            { id: 'alamat', label: 'Cukup tunjukkan satu alamat dompet yang menerima dana.', result: 'Jejak terlihat. Namun tanpa identitas pemilik, alamat itu tidak membuktikan siapa pelakunya.', pembuktian: 2, keadilan: 0 },
            { id: 'sita', label: 'Sita semua aset kripto tanpa menunggu analisis.', result: 'Aset dibekukan. Namun kepemilikan dan kaitan dengan korupsi belum terbukti.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 10', title: 'Dua Ahli', place: 'Ruang Sidang · Kursi Ahli', time: 'Hari 1230 · 10.00',
          text: 'Ahli akuntansi forensik menyimpulkan kerugian negara Rp680 miliar. Ahli IT menyatakan sebagian chat tidak dapat dipastikan aslinya. Kedua keterangan tidak saling membatalkan, tetapi harus dijelaskan dengan hati-hati.',
          question: 'Bagaimana kamu mendamaikan dua ahli?',
          options: [
            { id: 'sinergi', label: 'Pisahkan ranah kerugian dan autentikasi, lalu minta ahli menjelaskan batasnya.', result: 'Pengadilan memahami mana angka yang kuat dan mana bukti yang perlu dikoreksi.', pembuktian: 2, keadilan: 1 },
            { id: 'pilih', label: 'Pilih ahli yang paling menguntungkan dan abaikan yang lain.', result: 'Cerita terlihat mulus. Namun ahli lawan akan membongkar pilihan yang tidak jujur.', pembuktian: 2, keadilan: 0 },
            { id: 'abaikan', label: 'Abaikan kedua ahli dan andalkan keyakinan tim.', result: 'Tim merasa yakin. Namun angka kerugian dan autentikasi tidak punya dasar di sidang.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'berbalik', label: 'Adegan 11', title: 'Saksi Berbalik', place: 'Ruang Sidang · Siang', time: 'Hari 1240 · 13.20',
          text: 'Sari menarik keterangannya. Ia mengaku diancam dan disuruh diam. Di sidang, ia hanya menjawab “tidak ingat”. Pasal 237 KUHAP menegaskan satu saksi tidak cukup; keterangan lama harus diuji dengan alat bukti lain.',
          question: 'Bagaimana kamu menghadapi saksi yang berbalik?',
          options: [
            { id: 'korroborasi', label: 'Bandingkan keterangan lama dengan chat, dokumen, dan aliran dana.', result: 'Keterangan yang berubah tidak menjadi satu-satunya dasar. Bukti lain tetap berbicara.', pembuktian: 2, keadilan: 1 },
            { id: 'tekan', label: 'Tekan Sari di sidang agar mengakui tekanan.', result: 'Ia menangis. Namun tekanan di ruang sidang bisa membuat keterangannya makin tidak dipercaya.', pembuktian: 2, keadilan: 0 },
            { id: 'buang', label: 'Buang seluruh keterangan Sari dan hentikan perkara.', result: 'Tidak ada saksi yang rapuh. Namun bukti dokumen dan elektronik yang kuat ikut diabaikan.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 12', title: 'Pembelaan', place: 'Ruang Sidang · Meja Pembela', time: 'Hari 1242 · 09.40',
          text: 'Pembela menyerang tiga hal: chat dianggap tidak autentik, rekening dianggap rahasia bank, dan ahli dianggap tidak independen. Mereka meminta bukti elektronik dan keuangan dikecualikan.',
          question: 'Bagaimana kamu menjawab?',
          options: [
            { id: 'jawab', label: 'Jawab dengan rantai kustodi, izin resmi, dan kredibilitas ahli.', result: 'Keberatan diuji satu per satu. Bukti yang sah tetap berdiri, yang lemah tidak dipaksakan.', pembuktian: 2, keadilan: 1 },
            { id: 'serang', label: 'Serang pembela sebagai penghalang pemberantasan korupsi.', result: 'Ruang sidang memanas. Namun hakim menilai argumen, bukan retorika.', pembuktian: 2, keadilan: 0 },
            { id: 'mundur', label: 'Tarik semua bukti yang dipersoalkan agar perkara cepat selesai.', result: 'Konflik mereda. Namun perkara kehilangan bukti utama dan pelaku bisa lolos.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rekonstruksi', label: 'Adegan 13', title: 'Rekonstruksi', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 1245 · 22.10',
          text: 'Kamu menyusun ulang seluruh rantai pembuktian. Tidak ada satu alat bukti yang cukup sendirian. Dokumen menjelaskan keputusan, chat menjelaskan niat, rekening menjelaskan aliran, ahli menjelaskan kerugian, dan saksi menjelaskan siapa yang memberi perintah.',
          question: 'Bagaimana kamu menyusun rantai akhir?',
          options: [
            { id: 'rantai', label: 'Susun matriks: setiap unsur pasal dihubungkan ke minimal dua alat bukti.', result: 'Rantai pembuktian tertutup. Setiap unsur punya dukungan yang saling menguatkan.', pembuktian: 2, keadilan: 1 },
            { id: 'satu', label: 'Andalkan chat sebagai bukti utama karena paling dramatis.', result: 'Cerita kuat. Namun satu alat bukti tidak cukup, dan chat bisa diserang autentikasinya.', pembuktian: 2, keadilan: 0 },
            { id: 'keyakinan', label: 'Andalkan keyakinan bahwa tersangka pasti bersalah.', result: 'Tim yakin. Namun keyakinan tanpa rantai bukti bukan pembuktian.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 14', title: 'Putusan', place: 'Pengadilan Tipikor · Ruang Sidang', time: 'Hari 1280 · 09.00',
          text: 'Majelis hakim membacakan putusan. Beberapa terdakwa terbukti, beberapa tidak. Aset perlu dirampas dan uang pengganti perlu dihitung. Pasal 18 UU Tipikor membuka pidana tambahan, tetapi eksekusinya harus terukur.',
          question: 'Apa yang kamu minta dalam putusan?',
          options: [
            { id: 'lengkap', label: 'Pidana pokok, uang pengganti, perampasan aset, dan pemulihan kerugian negara.', result: 'Putusan menyentuh hukuman dan pemulihan. Aset negara punya jalur kembali.', pembuktian: 2, keadilan: 1 },
            { id: 'berat', label: 'Pidana maksimal saja; aset biar diurus belakangan.', result: 'Hukuman terlihat tegas. Namun kerugian negara belum tentu pulih.', pembuktian: 2, keadilan: 0 },
            { id: 'bebas', label: 'Terima putusan ringan agar perkara cepat selesai.', result: 'Proses berakhir. Namun keadilan bagi keuangan negara tidak tercapai.', pembuktian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'jejak', label: 'Adegan 15', title: 'Jejak yang Tertinggal', place: 'Ruang Kerja · Senja', time: 'Hari 1300 · 17.30',
          text: 'Di meja ada tiga berkas akhir. Satu membuktikan korupsi dengan rantai bukti yang utuh dan memulihkan aset; satu menang di pengadilan tetapi pemulihan pincang; satu menuntut dengan keyakinan tanpa rantai yang cukup. Kau harus memilih.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'terbukti', label: 'Rantai bukti utuh, pertanggungjawaban berlapis, dan pemulihan aset.', result: 'Tidak semua pelaku tertangkap, tetapi setiap dakwaan punya dasar. Keadilan tidak sempurna, namun bisa diuji.', pembuktian: 2, keadilan: 1 },
            { id: 'kertas', label: 'Pembuktian kuat, tetapi pemulihan aset dan korban diabaikan.', result: 'Putusan terdengar tegas. Namun uang negara dan masyarakat belum pulih.', pembuktian: 2, keadilan: 0 },
            { id: 'yakin', label: 'Tuntut semua tersangka dengan keyakinan, meski rantai bukti belum lengkap.', result: 'Publik melihat keberanian. Namun satu celah bisa meruntuhkan seluruh berkas.', pembuktian: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'terbukti', title: 'Terbukti Tanpa Keraguan', text: 'Dokumen, chat, rekening, ahli, dan saksi saling menguatkan. Beberapa aktor besar lolos, tetapi setiap dakwaan yang dibawa ke pengadilan punya dasar. Aset negara dipulihkan, dan cara menuntut berubah.' },
        { id: 'kertas', title: 'Kemenangan di Atas Kertas', text: 'Putusan menyatakan korupsi terbukti. Namun aset berpindah, kerugian negara belum pulih, dan korban pembangunan menunggu. Kemenangan di ruang sidang belum menjadi keadilan di luar ruang sidang.' },
        { id: 'yakin', title: 'Keyakinan Tanpa Rantai', text: 'Tim menuntut dengan keyakinan besar. Namun rantai bukti tidak cukup, dan pengadilan menemukan keraguan. Keyakinan tanpa pembuktian tidak hanya melemahkan perkara, tetapi juga kepercayaan publik.' }
      ],
      disclaimer: 'Berkas Merah Muda: Rantai Emas adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'gelap', title: 'Berkas Merah Muda: Ruang Gelap', color: 'Merah Muda', bidang: 'Pidana Khusus · Integritas Peradilan',
      kicker: 'Berkas Lanjutan XXII · Mafia Peradilan',
      intro: 'Sebuah flash drive tanpa nama diletakkan di meja seorang jaksa. Isinya daftar pembayaran untuk “paket putusan” di Pengadilan Negeri Nusa Karya. Nama-nama di dalamnya bukan hanya pihak berperkara, tetapi juga orang di dalam ruang sidang. Enam belas adegan menguji apakah integritas bisa ditegakkan ketika pengawas, saksi, dan kawan sendiri ikut diuji.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['integritas', 'keadilan'],
      axisLabels: ['Integritas', 'Keadilan'],
      scenes: [
        {
          id: 'amplop', label: 'Adegan 01', title: 'Amplop di Meja', place: 'Ruang Kerja Pidsus · Pagi', time: 'Hari 1401 · 07.50',
          text: 'Tidak ada pengirim. Hanya flash drive, satu lembar kertas, dan tulisan: “Kalau Anda ingin sidang ini bersih, buka sebelum Jumat.” Di dalamnya ada spreadsheet pembayaran dan beberapa nama. Kamu belum tahu siapa yang mengirim atau apakah isinya asli.',
          question: 'Apa yang kamu lakukan dengan flash drive itu?',
          options: [
            { id: 'verifikasi', label: 'Amankan, buat image, catat hash, dan verifikasi isi sebelum bertindak.', result: 'Berkas terjaga. Tim bisa menguji keaslian tanpa merusak barang bukti.', integritas: 2, keadilan: 1 },
            { id: 'buka', label: 'Buka langsung di komputer kerja agar cepat tahu isinya.', result: 'Isi terbaca. Namun perangkat kerja dan metadata flash drive bisa berubah.', integritas: 2, keadilan: 0 },
            { id: 'sebar', label: 'Sebarkan ke grup internal agar tim segera bergerak.', result: 'Tim bergerak. Namun kebocoran membuat saksi dan penyelidikan internal terancam.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ledger', label: 'Adegan 02', title: 'Ledger', place: 'Laboratorium Forensik Digital · Siang', time: 'Hari 1401 · 13.20',
          text: 'Spreadsheet berisi tanggal, kode perkara, nominal, dan inisial. Ada formula tersembunyi dan metadata yang menunjukkan file dibuat di komputer kantor pengadilan. Sebagian baris sudah dihapus, tetapi jejak pemulihan masih ada.',
          question: 'Bagaimana kamu menguji ledger?',
          options: [
            { id: 'forensik', label: 'Uji metadata, pulihkan baris terhapus, dan cocokkan dengan arsip perkara.', result: 'Ledger terhubung ke perkara nyata. Baris yang dihapus justru memperkuat pola.', integritas: 2, keadilan: 1 },
            { id: 'cetak', label: 'Cetak spreadsheet dan pakai sebagai daftar biasa.', result: 'Daftar terlihat rapi. Namun tanpa metadata, asal-usulnya mudah dibantah.', integritas: 2, keadilan: 0 },
            { id: 'nama', label: 'Umumkan nama-nama di ledger ke media.', result: 'Publik heboh. Namun orang yang belum terbukti bersalah sudah dihukum rumor.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'nama', label: 'Adegan 03', title: 'Nama di Dalam', place: 'Ruang Analisis · Sore', time: 'Hari 1402 · 16.30',
          text: 'Nama pertama adalah Hendra, panitera pengganti. Nama kedua Vina, advokat yang sering menang di perkara korupsi. Nama ketiga PT Sinar Abadi, pihak berperkara yang ingin putusan ringan. Tidak ada nama hakim. Pasal 5, 6, dan 12B UU Tipikor memberi dasar, tetapi nama di ledger belum membuktikan peran.',
          question: 'Bagaimana kamu memetakan peran mereka?',
          options: [
            { id: 'peran', label: 'Petakan peran, pertemuan, dan aliran uang tanpa langsung menuduh.', result: 'Hubungan mulai terlihat. Hendra menghubungkan pihak berperkara dengan Vina.', integritas: 2, keadilan: 1 },
            { id: 'tuding', label: 'Tuding Hendra sebagai otak berdasarkan inisial di ledger.', result: 'Publik puas. Namun inisial bukan bukti, dan penyelidikan bisa buntu.', integritas: 2, keadilan: 0 },
            { id: 'hentikan', label: 'Hentikan penyelidikan karena menyangkut internal pengadilan.', result: 'Institusi tenang. Namun praktik itu berlanjut dan perkara lain tetap bisa diperdagangkan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'sidang', label: 'Adegan 04', title: 'Ruang Sidang 4', place: 'Pengadilan Negeri · Koridor', time: 'Hari 1404 · 11.10',
          text: 'Hendra dan Vina bertemu di koridor. Ada amplop yang berpindah tangan. Kamu bisa melakukan pengamatan, tetapi tidak boleh menciptakan kejahatan yang belum ada. Uang harus tetap mengalir secara wajar agar peran masing-masing terlihat.',
          question: 'Bagaimana kamu mengamati pertemuan?',
          options: [
            { id: 'amati', label: 'Amati, dokumentasikan, dan biarkan transaksi berjalan tanpa memancing.', result: 'Pertemuan tercatat. Peran Hendra dan Vina terlihat tanpa rekayasa.', integritas: 2, keadilan: 1 },
            { id: 'pancing', label: 'Minta agen menawarkan uang agar Hendra segera tertangkap.', result: 'Hendra menerima. Namun peran agen bisa dianggap memancing kejahatan.', integritas: 2, keadilan: 0 },
            { id: 'hentikan', label: 'Hentikan pertemuan dan geledah keduanya saat itu juga.', result: 'Amplop disita. Namun kaitan dengan perkara dan aktor lain belum terbukti.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 05', title: 'Saksi 11', place: 'Ruang Aman · Malam', time: 'Hari 1406 · 20.15',
          text: 'Seorang staf administrasi pengadilan bersedia bicara. Ia melihat Hendra menerima amplop dan mencatat kode perkara. Ia takut kehilangan pekerjaan dan diancam. Pasal 53 KUHAP memberi hak perlindungan pada setiap tahap.',
          question: 'Bagaimana kamu melindungi Saksi 11?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan, jaga identitas, dan ambil keterangan resmi.', result: 'Saksi 11 berani bicara. Keterangannya menghubungkan amplop dengan kode perkara.', integritas: 2, keadilan: 1 },
            { id: 'tekan', label: 'Minta ia menandatangani pernyataan malam itu juga.', result: 'Pernyataan didapat. Namun tekanan membuat kesaksian mudah diserang.', integritas: 2, keadilan: 0 },
            { id: 'nama', label: 'Buka identitasnya agar publik melindunginya.', result: 'Publik simpati. Namun Saksi 11 dan keluarganya menjadi sasaran.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'sadap', label: 'Adegan 06', title: 'Penyadapan', place: 'Ruang Pengawasan · Siang', time: 'Hari 1408 · 13.00',
          text: 'Percakapan Hendra dan Vina perlu didengar, tetapi penyadapan tidak boleh dilakukan sembarangan. Pasal 30C huruf i UU Kejaksaan memberi kewenangan penyadapan berdasarkan undang-undang khusus. Harus ada izin, tujuan yang jelas, dan pembatasan waktu.',
          question: 'Bagaimana kamu mengajukan penyadapan?',
          options: [
            { id: 'izin', label: 'Ajukan izin resmi, batasi target dan waktu, serta catat semua penggunaan.', result: 'Penyadapan berjalan sah. Informasi yang didapat bisa diuji di pengadilan.', integritas: 2, keadilan: 1 },
            { id: 'langsung', label: 'Lakukan penyadapan tanpa menunggu izin agar cepat.', result: 'Percakapan tertangkap. Namun perolehan melawan hukum membuat bukti rapuh.', integritas: 2, keadilan: 0 },
            { id: 'abaikan', label: 'Batalkan penyadapan dan andalkan pengamatan saja.', result: 'Tidak ada risiko prosedural. Namun peran dan niat pelaku sulit dibuktikan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'tunai', label: 'Adegan 07', title: 'Uang Tunai', place: 'Parkir Pengadilan · Sore', time: 'Hari 1410 · 16.45',
          text: 'Amplop berpindah dari Vina ke Hendra. Di dalamnya uang tunai dengan pecahan baru. Kamu bisa menyita setelah transaksi, tetapi harus menjaga rantai kustodi dan menghubungkan uang ke perkara.',
          question: 'Bagaimana kamu mengamankan transaksi?',
          options: [
            { id: 'sita', label: 'Sita setelah transaksi, catat serial uang, dan hubungkan ke kode perkara.', result: 'Uang dan kode perkara terhubung. Transaksi menjadi bagian dari rantai bukti.', integritas: 2, keadilan: 1 },
            { id: 'foto', label: 'Foto amplop dan uang, lalu biarkan Hendra pergi.', result: 'Gambar didapat. Namun uang bisa berpindah dan kaitan ke perkara melemah.', integritas: 2, keadilan: 0 },
            { id: 'tunggu', label: 'Tunggu sampai semua aktor berkumpul sebelum bergerak.', result: 'Harapan mendapat aktor besar. Namun transaksi dan uang bisa hilang lebih dulu.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'chat', label: 'Adegan 08', title: 'Chat', place: 'Laboratorium Forensik Digital · Malam', time: 'Hari 1412 · 20.30',
          text: 'Dari ponsel Vina, tim menemukan chat dengan kode perkara dan janji “pengaturan”. Ada pesan yang dihapus dan akun tanpa nama. Autentikasi harus dilakukan sebelum chat dipakai.',
          question: 'Bagaimana kamu mengautentikasi chat?',
          options: [
            { id: 'autentikasi', label: 'Buat image, cocokkan akun, metadata, dan kesaksian pemilik ponsel.', result: 'Chat terhubung ke perangkat dan akun nyata. Isinya bisa dipakai sebagai bukti.', integritas: 2, keadilan: 1 },
            { id: 'tangkapan', label: 'Gunakan tangkapan layar yang dikirim Saksi 11.', result: 'Pesan terlihat. Namun tanpa perangkat asal, tangkapan layar mudah dipalsukan.', integritas: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan chat ke media agar publik menekan pengadilan.', result: 'Publik menekan. Namun autentikasi dan perlindungan saksi rusak.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rekening', label: 'Adegan 09', title: 'Rekening', place: 'Ruang Analisis Keuangan · Pagi', time: 'Hari 1414 · 09.40',
          text: 'Uang mengalir dari PT Sinar Abadi ke rekening advokat, lalu ke rekening keluarga Hendra. Sebagian dibelanjakan untuk properti. Pola itu menyerupai penyamaran aset dan dapat dijerat Pasal 3 dan 4 UU TPPU.',
          question: 'Bagaimana kamu menelusuri aliran uang?',
          options: [
            { id: 'alir', label: 'Petakan aliran, cocokkan waktu pembayaran, dan identifikasi penerima manfaat.', result: 'Aliran uang terhubung ke putusan yang dijanjikan. Peran masing-masing menguat.', integritas: 2, keadilan: 1 },
            { id: 'saldo', label: 'Cukup tunjukkan saldo besar di rekening keluarga Hendra.', result: 'Angka mengejutkan. Namun saldo besar bukan bukti suap.', integritas: 2, keadilan: 0 },
            { id: 'beku', label: 'Bekukan semua rekening tanpa analisis transaksi.', result: 'Uang berhenti. Namun tanpa peta aliran, kaitan ke perkara sulit dibuktikan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'konflik', label: 'Adegan 10', title: 'Konflik Kepentingan', place: 'Ruang Kerja · Siang', time: 'Hari 1415 · 11.20',
          text: 'Salah satu anggota timmu ternyata sepupu Vina. Ia belum melakukan kesalahan, tetapi keberadaannya dapat merusak kredibilitas penyelidikan. Kamu harus memutuskan sebelum informasi bocor.',
          question: 'Bagaimana kamu menangani konflik kepentingan?',
          options: [
            { id: 'mutasi', label: 'Ungkap hubungan, keluarkan anggota itu dari tim, dan catat alasannya.', result: 'Tim kehilangan satu orang, tetapi kredibilitas penyelidikan terjaga.', integritas: 2, keadilan: 1 },
            { id: 'diam', label: 'Biarkan ia tetap di tim; hubungan keluarga bukan masalah.', result: 'Tim utuh. Namun keputusan apa pun bisa dicurigai dan dijadikan serangan pembela.', integritas: 2, keadilan: 0 },
            { id: 'manfaat', label: 'Gunakan hubungan itu untuk mendapatkan informasi dari Vina.', result: 'Informasi mengalir. Namun penyelidikan menjadi kotor dan tidak bisa dipertanggungjawabkan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'bocor', label: 'Adegan 11', title: 'Kebocoran', place: 'Ruang Pengawasan Internal · Malam', time: 'Hari 1418 · 21.00',
          text: 'Informasi penyelidikan bocor. Hendra tahu ia sedang diawasi. Saksi 11 menerima pesan ancaman. Ada pegawai yang membocorkan jadwal pemeriksaan, tetapi belum jelas siapa.',
          question: 'Bagaimana kamu menangani kebocoran?',
          options: [
            { id: 'audit', label: 'Batasi akses, audit log, pindahkan saksi, dan buka pemeriksaan internal.', result: 'Kebocoran terisolasi. Saksi 11 aman, dan jejak pembocor mulai terlihat.', integritas: 2, keadilan: 1 },
            { id: 'pecat', label: 'Pecat pegawai yang paling dicurigai tanpa pembuktian.', result: 'Publik melihat tindakan cepat. Namun pembocor sebenarnya bisa lolos.', integritas: 2, keadilan: 0 },
            { id: 'media', label: 'Umumkan kebocoran ke media agar ada tekanan publik.', result: 'Isu menjadi besar. Namun saksi dan penyelidikan ikut tersorot.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'berbalik', label: 'Adegan 12', title: 'Saksi Berbalik', place: 'Ruang Sidang · Siang', time: 'Hari 1430 · 13.10',
          text: 'Saksi 11 menarik keterangannya. Ia mengaku diancam dan disuruh diam. Di sidang, ia hanya menjawab “tidak ingat”. Keterangan lama tidak otomatis hilang, tetapi harus diuji dengan alat bukti lain.',
          question: 'Bagaimana kamu menghadapi saksi yang berbalik?',
          options: [
            { id: 'korroborasi', label: 'Bandingkan keterangan lama dengan ledger, chat, dan aliran uang.', result: 'Keterangan yang berubah tidak menjadi satu-satunya dasar. Bukti lain tetap berbicara.', integritas: 2, keadilan: 1 },
            { id: 'tekan', label: 'Tekan saksi di sidang agar mengakui tekanan.', result: 'Ia menangis. Namun tekanan membuat keterangannya makin tidak dipercaya.', integritas: 2, keadilan: 0 },
            { id: 'buang', label: 'Buang seluruh keterangan saksi dan hentikan perkara.', result: 'Tidak ada saksi yang rapuh. Namun bukti dokumen dan elektronik yang kuat ikut diabaikan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 13', title: 'Pembelaan', place: 'Ruang Sidang · Meja Pembela', time: 'Hari 1432 · 09.30',
          text: 'Pembela menyerang ledger, chat, dan penyadapan. Mereka menyebut flash drive tidak jelas asalnya, chat tidak autentik, dan penyadapan melewati batas. Pasal 235 ayat (5) KUHAP dapat membuat bukti yang tidak autentik atau diperoleh melawan hukum tidak memiliki kekuatan pembuktian.',
          question: 'Bagaimana kamu menjawab keberatan?',
          options: [
            { id: 'jawab', label: 'Jawab dengan hash, rantai kustodi, izin penyadapan, dan saksi pendukung.', result: 'Keberatan diuji satu per satu. Bukti yang sah tetap berdiri.', integritas: 2, keadilan: 1 },
            { id: 'serang', label: 'Serang pembela sebagai bagian dari mafia peradilan.', result: 'Ruang sidang memanas. Namun tuduhan tanpa bukti melemahkan posisi jaksa.', integritas: 2, keadilan: 0 },
            { id: 'mundur', label: 'Tarik semua bukti yang dipersoalkan agar perkara cepat selesai.', result: 'Konflik mereda. Namun perkara kehilangan bukti utama.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 14', title: 'Putusan', place: 'Pengadilan Tipikor · Ruang Sidang', time: 'Hari 1460 · 09.00',
          text: 'Majelis hakim membacakan putusan. Hendra dan Vina terbukti, tetapi aktor lain masih buron. Aset perlu dirampas dan uang pengganti perlu dihitung. Pasal 18 UU Tipikor dan Pasal 30A UU Kejaksaan membuka jalur pemulihan.',
          question: 'Apa yang kamu minta?',
          options: [
            { id: 'lengkap', label: 'Pidana pokok, uang pengganti, perampasan aset, dan penguatan pengawasan.', result: 'Putusan menyentuh hukuman dan pemulihan. Praktik mafia peradilan kehilangan ruang.', integritas: 2, keadilan: 1 },
            { id: 'berat', label: 'Pidana maksimal saja; aset dan pengawasan diurus belakangan.', result: 'Hukuman terlihat tegas. Namun uang hasil suap dan celah pengawasan tetap ada.', integritas: 2, keadilan: 0 },
            { id: 'ringan', label: 'Terima putusan ringan agar institusi tidak malu.', result: 'Citra jangka pendek terjaga. Namun keadilan dan kepercayaan publik dikorbankan.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'etika', label: 'Adegan 15', title: 'Etika', place: 'Ruang Dewan Etika · Sore', time: 'Hari 1470 · 15.30',
          text: 'Dewan etika memeriksa peran setiap jaksa dalam penyelidikan. Ada yang melanggar prosedur, ada yang berani melapor. Kamu harus memilih apakah keadilan cukup bagi pelaku, atau institusi juga harus berubah.',
          question: 'Apa yang kamu dorong?',
          options: [
            { id: 'reformasi', label: 'Transparansi pengawasan, rotasi perkara, dan perlindungan pelapor internal.', result: 'Institusi belajar. Pelanggaran tidak hanya dihukum, tetapi dicegah.', integritas: 2, keadilan: 1 },
            { id: 'hukum', label: 'Hukum pelaku, tetapi tidak perlu mengubah sistem.', result: 'Pelaku dihukum. Namun celah yang sama bisa dipakai lagi.', integritas: 2, keadilan: 0 },
            { id: 'tutup', label: 'Tutup pemeriksaan etika agar citra kejaksaan pulih.', result: 'Citra pulih sementara. Namun publik kehilangan kepercayaan pada proses.', integritas: 0, keadilan: 2 }
          ]
        },
        {
          id: 'gelap', label: 'Adegan 16', title: 'Ruang Gelap', place: 'Ruang Kerja · Malam', time: 'Hari 1480 · 23.10',
          text: 'Di meja ada tiga berkas akhir. Satu membersihkan ruang sidang dan mengubah sistem; satu menghukum pelaku tetapi membiarkan celah; satu berkompromi agar institusi selamat. Lampu ruang sidang masih menyala di kejauhan.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'bersih', label: 'Hukum pelaku, pulihkan aset, dan tutup celah pengawasan.', result: 'Ruang sidang tidak langsung sempurna, tetapi kebenaran dan integritas berjalan bersama.', integritas: 2, keadilan: 1 },
            { id: 'kertas', label: 'Hukum pelaku sekuat mungkin, tanpa reformasi pengawasan.', result: 'Putusan terdengar tegas. Namun praktik lama bisa tumbuh kembali.', integritas: 2, keadilan: 0 },
            { id: 'kompromi', label: 'Batasi perkara pada pelaku kecil agar institusi tidak terguncang.', result: 'Institusi selamat. Namun aktor besar dan jaringan tetap aman.', integritas: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'bersih', title: 'Ruang Sidang yang Bersih', text: 'Hendra dan Vina dihukum, aset dirampas, dan pengawasan diubah. Tidak semua aktor tertangkap, tetapi ruang sidang tidak lagi menjadi pasar. Integritas bukan hanya slogan; ia menjadi prosedur yang bisa diperiksa.' },
        { id: 'kertas', title: 'Bersih di Atas Kertas', text: 'Pelaku dihukum, tetapi sistem tidak berubah. Laporan bertambah, pengawasan tetap rapuh, dan celah yang sama menunggu orang berikutnya. Keadilan menang di satu perkara, bukan di ruang sidang.' },
        { id: 'kompromi', title: 'Kompromi yang Rapi', text: 'Institusi tampak selamat, tetapi aktor besar dan jaringan tetap aman. Publik melihat penyelesaian, bukan keadilan. Ruang gelap tidak hilang; ia hanya berpindah ke belakang layar.' }
      ],
      disclaimer: 'Berkas Merah Muda: Ruang Gelap adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'laut', title: 'Berkas Biru: Laut yang Dibeli', color: 'Biru', bidang: 'Pidana Khusus · Perikanan',
      kicker: 'Berkas Lanjutan XXIII · IUU Fishing',
      intro: 'Di perairan Natuna, sebuah kapal berbendera asing mematikan AIS dan memindahkan hasil tangkapan ke kapal pengangkut. Di palka ada ikan bernilai miliaran, di dokumen ada SIPI yang tampak sah, dan di bawah dek ada awak yang takut pulang. Tujuh belas adegan menguji apakah laut bisa dibela dengan bukti yang bergerak, menghilang, dan saling bertentangan.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketelitian', 'keberanian'],
      axisLabels: ['Ketelitian', 'Keberanian'],
      scenes: [
        {
          id: 'tangkap', label: 'Adegan 01', title: 'Kapal di Cakrawala', place: 'Kapal Pengawas Perikanan · Pagi', time: 'Hari 1501 · 05.40',
          text: 'KM Samudra Jaya 88 terdeteksi di ZEEI dengan AIS mati. Kapal pengawas mendekat. Ada asap dari palka, jaring basah, dan dokumen yang tampak baru dicetak. Kapten mengaku sedang “menunggu cuaca”.',
          question: 'Apa tindakan pertama saat kapal dihentikan?',
          options: [
            { id: 'amankan', label: 'Amankan kapal, catat posisi, foto kondisi, dan pisahkan awak dari dokumen.', result: 'Kapal dan dokumen terjaga. Posisi serta kondisi awal tercatat sebelum ada yang berubah.', ketelitian: 2, keberanian: 1 },
            { id: 'kejar', label: 'Kejar kapal pengangkut yang terlihat di horizon sebelum memeriksa kapal ini.', result: 'Kapal pengangkut dikejar. Namun bukti di kapal penangkap bisa hilang atau dirusak.', ketelitian: 2, keberanian: 0 },
            { id: 'lepas', label: 'Lepaskan kapal karena dokumennya tampak lengkap.', result: 'Konflik dihindari. Namun kapal dan bukti hilang ke laut lepas.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'izin', label: 'Adegan 02', title: 'SIPI Palsu', place: 'Kantor PSDKP · Siang', time: 'Hari 1502 · 11.20',
          text: 'SIPI kapal terlihat resmi, tetapi nomor izin tidak cocok dengan registrasi kapal. Ada perbedaan tonase, nama pemilik, dan daerah penangkapan. Pasal 94A UU Perikanan mengatur pemalsuan dan penggunaan SIPI palsu.',
          question: 'Bagaimana kamu menguji izin itu?',
          options: [
            { id: 'dokumen', label: 'Bandingkan dengan arsip resmi, uji tanda tangan, dan minta keterangan penerbit.', result: 'SIPI terbukti tidak cocok. Perbedaan tonase dan pemilik menjadi pintu masuk berikutnya.', ketelitian: 2, keberanian: 1 },
            { id: 'fotokopi', label: 'Gunakan fotokopi SIPI yang dibawa kapten sebagai bukti.', result: 'Dokumen cepat dilihat. Namun fotokopi tanpa arsip resmi mudah dibantah.', ketelitian: 2, keberanian: 0 },
            { id: 'tahan', label: 'Tahan kapal tanpa memeriksa keaslian dokumen.', result: 'Kapal berhenti. Namun penahanan tanpa dasar dokumen yang jelas bisa dipersoalkan.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'awak', label: 'Adegan 03', title: 'Awak di Bawah Dek', place: 'Dek Bawah Kapal · Sore', time: 'Hari 1502 · 16.10',
          text: 'Di bawah dek, sepuluh awak asing bekerja tanpa dokumen lengkap. Mereka takut dipulangkan tanpa upah. Pasal 83A UU Perikanan mengatur pemulangan awak yang bukan tersangka; Pasal 53 KUHAP memberi perlindungan saksi.',
          question: 'Bagaimana kamu menangani awak?',
          options: [
            { id: 'lindungi', label: 'Pisahkan saksi, koordinasikan perlindungan, dan hormati hak awak.', result: 'Awak berani bicara. Mereka menjelaskan transshipment dan siapa yang memberi perintah.', ketelitian: 2, keberanian: 1 },
            { id: 'tahan', label: 'Tahan semua awak sebagai tersangka agar cepat selesai.', result: 'Penyelidikan tampak tegas. Namun korban dan saksi kunci berubah menjadi tersangka.', ketelitian: 2, keberanian: 0 },
            { id: 'pulang', label: 'Pulangkan semua awak tanpa mengambil keterangan.', result: 'Mereka aman. Namun bukti tentang transshipment dan upah hilang bersama mereka.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'jaring', label: 'Adegan 04', title: 'Jaring Terlarang', place: 'Palka Kapal · Malam', time: 'Hari 1503 · 19.30',
          text: 'Jaring yang ditemukan memiliki ukuran mata yang sangat kecil. Ada juga alat bantu yang merusak dasar laut. Pasal 85 UU Perikanan melarang alat tangkap yang mengganggu keberlanjutan sumber daya ikan.',
          question: 'Bagaimana kamu mengamankan alat tangkap?',
          options: [
            { id: 'ukur', label: 'Ukur mata jaring, foto dengan skala, dan minta ahli perikanan menilai.', result: 'Ukuran dan jenis alat terverifikasi. Kaitan dengan kerusakan ekosistem menjadi jelas.', ketelitian: 2, keberanian: 1 },
            { id: 'foto', label: 'Foto jaring dan simpan sebagai barang bukti.', result: 'Gambar didapat. Namun tanpa pengukuran dan ahli, fungsinya sulit dibuktikan.', ketelitian: 2, keberanian: 0 },
            { id: 'buang', label: 'Buang jaring agar kapal bisa bergerak lebih cepat.', result: 'Kapal bergerak. Namun alat bukti utama hilang ke laut.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'muatan', label: 'Adegan 05', title: 'Muatan di Palka', place: 'Palka Pendingin · Pagi', time: 'Hari 1504 · 08.20',
          text: 'Palka berisi ikan tuna dan beberapa spesies lain. Berat muatan jauh melebihi catatan tangkapan. Ada ikan yang belum tercatat di logbook, dan sebagian sudah dipindahkan ke kotak tanpa label.',
          question: 'Bagaimana kamu mengamankan muatan?',
          options: [
            { id: 'timbang', label: 'Timbang, identifikasi spesies, foto, dan cocokkan dengan logbook.', result: 'Selisih muatan terlihat. Spesies yang tidak tercatat memperkuat dugaan penangkapan ilegal.', ketelitian: 2, keberanian: 1 },
            { id: 'sita', label: 'Sita semua ikan tanpa menimbang atau mengidentifikasi.', result: 'Muatan aman. Namun tanpa data, kaitan dengan transshipment sulit dibuktikan.', ketelitian: 2, keberanian: 0 },
            { id: 'jual', label: 'Jual ikan cepat agar tidak busuk.', result: 'Kerugian berkurang. Namun barang bukti berubah dan nilai kerugian negara sulit dihitung.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'transship', label: 'Adegan 06', title: 'Titik Tengah Laut', place: 'ZEEI · Siang', time: 'Hari 1505 · 12.00',
          text: 'Citra radar menunjukkan KM Samudra Jaya 88 berhenti di samping MV Blue Star, kapal pengangkut tanpa SIKPI. Ada tali dan keran yang terhubung. Namun kapal pengangkut sudah meninggalkan lokasi.',
          question: 'Bagaimana kamu membuktikan transshipment?',
          options: [
            { id: 'koordinasi', label: 'Kirim data posisi, minta kapal pengangkut dicegat, dan dokumentasikan pertemuan.', result: 'MV Blue Star dicegat. Muatan dan dokumennya bisa dibandingkan dengan kapal penangkap.', ketelitian: 2, keberanian: 1 },
            { id: 'catat', label: 'Catat pertemuan dari jauh dan biarkan kapal pengangkut pergi.', result: 'Pertemuan tercatat. Namun muatan dan dokumen kapal pengangkut hilang.', ketelitian: 2, keberanian: 0 },
            { id: 'tembak', label: 'Kejar dan hentikan kapal pengangkut dengan cara paksa.', result: 'Kapal berhenti. Namun tindakan tanpa prosedur bisa merusak perkara dan keselamatan awak.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'vms', label: 'Adegan 07', title: 'Jejak VMS', place: 'Pusat Data Pengawasan · Malam', time: 'Hari 1507 · 20.10',
          text: 'Data VMS menunjukkan kapal berhenti mengirim posisi selama enam jam. Saat sinyal kembali, kapal berada 80 mil laut dari posisi terakhir. Ada juga perubahan kecepatan yang tidak wajar. Data ini harus diautentikasi sebelum dipakai.',
          question: 'Bagaimana kamu menguji data VMS?',
          options: [
            { id: 'hash', label: 'Amankan data mentah, catat hash, dan minta ahli menjelaskan kesenjangan.', result: 'Kesenjangan VMS terverifikasi. Waktu dan posisi cocok dengan pertemuan kapal pengangkut.', ketelitian: 2, keberanian: 1 },
            { id: 'tangkap', label: 'Gunakan tangkapan layar VMS dari ruang kontrol.', result: 'Data terlihat. Namun tanpa data mentah, kesenjangan mudah dibantah.', ketelitian: 2, keberanian: 0 },
            { id: 'anggap', label: 'Anggap sinyal hilang karena cuaca dan abaikan data.', result: 'Penyelidikan sederhana. Namun peluang membuktikan AIS dimatikan hilang.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'satelit', label: 'Adegan 08', title: 'Mata di Langit', place: 'Ruang Analisis Citra · Siang', time: 'Hari 1509 · 13.30',
          text: 'Citra satelit menunjukkan dua kapal berdampingan di titik yang sama dengan kesenjangan VMS. Satu kapal panjang dan satu lebih kecil. Bayangan menunjukkan tali dan aktivitas pemindahan muatan.',
          question: 'Bagaimana kamu memakai citra satelit?',
          options: [
            { id: 'ahli', label: 'Minta ahli membaca citra, mencocokkan waktu, dan menjelaskan keterbatasan.', result: 'Citra terhubung ke waktu dan posisi. Pembacaan ahli memperkuat dugaan transshipment.', ketelitian: 2, keberanian: 1 },
            { id: 'cetak', label: 'Cetak citra dan tunjukkan ke media sebagai bukti.', result: 'Publik melihat gambar. Namun tanpa analisis, citra bisa disalahartikan.', ketelitian: 2, keberanian: 0 },
            { id: 'abaikan', label: 'Abaikan citra karena awannya tebal.', result: 'Tidak ada spekulasi. Namun bukti independen yang kuat ikut dibuang.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'log', label: 'Adegan 09', title: 'Logbook', place: 'Ruang Dokumen · Sore', time: 'Hari 1511 · 16.00',
          text: 'Logbook kapal mencatat tangkapan jauh lebih kecil dari muatan. Ada halaman yang ditulis ulang dengan tinta berbeda. File digital logbook juga menunjukkan waktu edit setelah kapal ditangkap.',
          question: 'Bagaimana kamu menguji logbook?',
          options: [
            { id: 'metadata', label: 'Uji tinta, metadata file, dan bandingkan dengan catatan pelabuhan.', result: 'Logbook palsu terlihat. Waktu edit dan perbedaan tinta menjadi bukti kuat.', ketelitian: 2, keberanian: 1 },
            { id: 'salin', label: 'Salin logbook dan gunakan sebagai catatan resmi.', result: 'Data cepat didapat. Namun tanpa uji asli, manipulasi tidak terbukti.', ketelitian: 2, keberanian: 0 },
            { id: 'percaya', label: 'Percaya pada logbook karena ditandatangani kapten.', result: 'Dokumen tampak sah. Namun tanda tangan tidak menjamin isinya benar.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'chat', label: 'Adegan 10', title: 'Chat Kapten', place: 'Laboratorium Forensik Digital · Malam', time: 'Hari 1513 · 21.20',
          text: 'Dari ponsel kapten, tim menemukan chat dengan pemilik kapal. Isinya instruksi mematikan AIS, menjadwalkan transshipment, dan mengatur pembayaran. Sebagian pesan dihapus, sebagian memakai kode.',
          question: 'Bagaimana kamu mengautentikasi chat?',
          options: [
            { id: 'autentikasi', label: 'Buat image, cocokkan akun, metadata, dan kesaksian pemilik ponsel.', result: 'Chat terhubung ke perangkat dan akun nyata. Instruksi transshipment bisa dibaca utuh.', ketelitian: 2, keberanian: 1 },
            { id: 'tangkapan', label: 'Gunakan tangkapan layar dari ponsel kapten.', result: 'Pesan terlihat. Namun tanpa image, keaslian dan konteksnya mudah diserang.', ketelitian: 2, keberanian: 0 },
            { id: 'bocor', label: 'Bocorkan chat ke media agar publik menekan pemilik kapal.', result: 'Publik menekan. Namun autentikasi dan perlindungan saksi rusak.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'uang', label: 'Adegan 11', title: 'Uang di Pelabuhan', place: 'Pelabuhan Nusa Karya · Siang', time: 'Hari 1515 · 11.40',
          text: 'Seorang pejabat pelabuhan menerima amplop dari agen kapal. Isinya uang tunai dan catatan jumlah tangkapan yang harus “dilaporkan lebih kecil”. Pasal 5, 6, dan 12B UU Tipikor memberi dasar untuk menyelidiki pemberian itu.',
          question: 'Bagaimana kamu menangani suap pelabuhan?',
          options: [
            { id: 'sita', label: 'Sita setelah transaksi, catat serial uang, dan hubungkan ke dokumen tangkapan.', result: 'Uang dan dokumen terhubung. Pejabat pelabuhan menjadi pintu masuk ke jaringan.', ketelitian: 2, keberanian: 1 },
            { id: 'foto', label: 'Foto amplop dan biarkan pejabat itu pergi.', result: 'Gambar didapat. Namun uang dan kaitan dengan dokumen bisa hilang.', ketelitian: 2, keberanian: 0 },
            { id: 'tunggu', label: 'Tunggu semua pejabat berkumpul sebelum bergerak.', result: 'Harapan mendapat aktor besar. Namun transaksi dan bukti bisa hilang lebih dulu.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'perusahaan', label: 'Adegan 12', title: 'Perusahaan di Balik Layar', place: 'Ruang Analisis Korporasi · Sore', time: 'Hari 1517 · 15.10',
          text: 'Kapal dimiliki oleh perusahaan cangkang di Singapura, tetapi pemilik manfaatnya adalah pengusaha Indonesia. Keuntungan mengalir ke rekening pribadi dan properti. Pasal 101 UU Perikanan mengatur pertanggungjawaban korporasi.',
          question: 'Bagaimana kamu membuktikan peran korporasi?',
          options: [
            { id: 'manfaat', label: 'Telusuri akta, rekening, kendali, dan keputusan pemilik manfaat.', result: 'Rantai komando terlihat. Perusahaan tidak bisa berlindung di balik kapten.', ketelitian: 2, keberanian: 1 },
            { id: 'kapten', label: 'Cukup jerat kapten dan awak kapal.', result: 'Perkara cepat. Namun pemilik dan korporasi yang menikmati keuntungan tetap aman.', ketelitian: 2, keberanian: 0 },
            { id: 'asing', label: 'Sita kapal dan serahkan seluruh perkara ke negara bendera.', result: 'Hubungan diplomatik aman. Namun keadilan bagi laut dan awak tidak tercapai.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 13', title: 'Tiga Ahli', place: 'Ruang Sidang · Kursi Ahli', time: 'Hari 1530 · 10.00',
          text: 'Ahli perikanan menilai alat tangkap merusak. Ahli satelit memastikan dua kapal bertemu. Ahli akuntansi menghitung kerugian negara dan keuntungan korporasi. Ketiganya kuat, tetapi harus dijelaskan tanpa saling menutupi.',
          question: 'Bagaimana kamu menyusun keterangan ahli?',
          options: [
            { id: 'sinergi', label: 'Pisahkan ranah tiap ahli, tunjukkan titik temu, dan akui batas kesimpulan.', result: 'Pengadilan melihat rantai yang utuh: alat, pertemuan, muatan, dan keuntungan.', ketelitian: 2, keberanian: 1 },
            { id: 'pilih', label: 'Pilih ahli yang paling menguntungkan dan abaikan yang lain.', result: 'Cerita mulus. Namun ahli lawan akan membongkar pilihan yang tidak jujur.', ketelitian: 2, keberanian: 0 },
            { id: 'abaikan', label: 'Abaikan para ahli dan andalkan keyakinan tim.', result: 'Tim yakin. Namun kerusakan, transshipment, dan kerugian tidak punya dasar.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 14', title: 'Pembelaan', place: 'Ruang Sidang · Meja Pembela', time: 'Hari 1532 · 09.20',
          text: 'Pembela menyerang yurisdiksi, keaslian data VMS, dan rantai kustodi muatan. Mereka menyebut kapal berbendera asing dan bukti elektronik tidak dapat dipakai. Pasal 235 ayat (5) KUHAP memberi hakim menilai autentikasi dan perolehan bukti.',
          question: 'Bagaimana kamu menjawab?',
          options: [
            { id: 'jawab', label: 'Jawab dengan yurisdiksi ZEEI, hash, rantai kustodi, dan saksi ahli.', result: 'Keberatan diuji satu per satu. Bukti yang sah tetap berdiri.', ketelitian: 2, keberanian: 1 },
            { id: 'serang', label: 'Serang pembela sebagai pembela pencuri ikan.', result: 'Ruang sidang memanas. Namun retorika tidak menggantikan pembuktian.', ketelitian: 2, keberanian: 0 },
            { id: 'mundur', label: 'Tarik semua bukti elektronik agar perkara cepat selesai.', result: 'Konflik mereda. Namun perkara kehilangan bukti utama.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 15', title: 'Putusan', place: 'Pengadilan Perikanan · Ruang Sidang', time: 'Hari 1560 · 09.00',
          text: 'Majelis hakim membacakan putusan. Kapten dan korporasi dinyatakan terbukti. Kapal, muatan, dan keuntungan menjadi objek perampasan. Pasal 101 UU Perikanan dan Pasal 30A UU Kejaksaan membuka jalur pemulihan aset.',
          question: 'Apa yang kamu minta?',
          options: [
            { id: 'lengkap', label: 'Pidana pokok, denda korporasi, perampasan kapal, dan pemulihan laut.', result: 'Putusan menyentuh hukuman dan pemulihan. Keuntungan ilegal tidak lagi aman.', ketelitian: 2, keberanian: 1 },
            { id: 'berat', label: 'Pidana maksimal untuk kapten; korporasi diurus belakangan.', result: 'Kapten dihukum. Namun pemilik dan perusahaan tetap menikmati keuntungan.', ketelitian: 2, keberanian: 0 },
            { id: 'ringan', label: 'Terima denda ringan agar kapal cepat dilepas.', result: 'Proses cepat. Namun laut dan negara kembali dirugikan.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'kembali', label: 'Adegan 16', title: 'Laut yang Kembali', place: 'Perairan Natuna · Pagi', time: 'Hari 1600 · 06.10',
          text: 'Setahun kemudian, kapal pengawas kembali berpatroli. Ada pemantauan VMS yang lebih ketat, awak yang dipulangkan dengan upah, dan nelayan lokal yang bisa melaut lagi. Namun kapal lain masih mencoba peruntungan.',
          question: 'Apa yang kamu dorong?',
          options: [
            { id: 'pulih', label: 'Pengawasan berbasis data, perlindungan awak, dan transparansi izin.', result: 'Laut tidak langsung pulih, tetapi praktik ilegal kehilangan ruang.', ketelitian: 2, keberanian: 1 },
            { id: 'serem', label: 'Tambahkan sanksi tanpa memperbaiki pengawasan dan data.', result: 'Sanksi terlihat tegas. Namun celah izin dan pemantauan tetap ada.', ketelitian: 2, keberanian: 0 },
            { id: 'biarkan', label: 'Biarkan pasar menentukan agar nelayan tetap bekerja.', result: 'Ekonomi bergerak. Namun kapal ilegal kembali mengambil hasil laut.', ketelitian: 0, keberanian: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 17', title: 'Berkas Biru', place: 'Dermaga · Senja', time: 'Hari 1601 · 17.40',
          text: 'Di dermaga, tiga berkas menunggu tanda tangan. Satu memulihkan laut dan keadilan; satu menang di pengadilan tetapi meninggalkan kerusakan; satu membiarkan laut dibeli lagi. Ombak terus bergerak, seperti bukti yang tidak pernah diam.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'kembali', label: 'Hukum pelaku, pulihkan laut, dan lindungi awak serta nelayan.', result: 'Laut tidak kembali utuh, tetapi keadilan punya arah dan pengawasan punya gigi.', ketelitian: 2, keberanian: 1 },
            { id: 'pelabuhan', label: 'Menangkan perkara sekuat mungkin, tanpa program pemulihan.', result: 'Putusan terdengar tegas. Namun laut dan awak belum pulih.', ketelitian: 2, keberanian: 0 },
            { id: 'hilang', label: 'Beri ruang bagi investasi agar kapal dan lapangan kerja tetap jalan.', result: 'Ekonomi jangka pendek terjaga. Namun laut dibeli kembali dengan cara lain.', ketelitian: 0, keberanian: 2 }
          ]
        }
      ],
      endings: [
        { id: 'kembali', title: 'Laut yang Kembali', text: 'Kapten dan korporasi dihukum, kapal dirampas, awak dipulangkan, dan pengawasan berbasis data diperkuat. Tidak semua kapal ilegal hilang, tetapi laut tidak lagi tanpa penjaga. Keadilan bergerak pelan, seperti pasang.' },
        { id: 'pelabuhan', title: 'Kemenangan di Pelabuhan', text: 'Pengadilan menyatakan pelaku bersalah dan kapal dirampas. Namun tanpa pemulihan, izin transparan, dan perlindungan awak, praktik lama menemukan jalan baru. Kemenangan di pelabuhan belum menjadi laut yang kembali.' },
        { id: 'hilang', title: 'Laut yang Hilang', text: 'Investasi dan lapangan kerja dipertahankan, tetapi kapal ilegal kembali berlayar. Laut yang dibeli tidak pernah benar-benar menjadi milik publik. Kerugian negara dan ekosistem berlanjut tanpa penjaga.' }
      ],
      disclaimer: 'Berkas Biru: Laut yang Dibeli adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'kristal', title: 'Berkas Merah Muda: Labirin Kristal', color: 'Merah Muda', bidang: 'Pidana Khusus · Narkotika',
      kicker: 'Berkas Lanjutan XXIV · Narkotika & Prekursor',
      intro: 'Pukul 03.10, sebuah gudang di Kawasan Industri Nusa Karya terbakar. Di dalamnya ada drum pelarut, alat pemanas, dan kristal putih yang belum sempat dikemas. Satu pekerja terluka. Di luar pagar, truk prekursor menunggu. Delapan belas adegan menguji apakah jaringan narkotika bisa dibongkar tanpa merusak bukti, korban, dan keadilan itu sendiri.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketelitian', 'keadilan'],
      axisLabels: ['Ketelitian', 'Keadilan'],
      scenes: [
        {
          id: 'pabrik', label: 'Adegan 01', title: 'Pabrik di Balik Pagar', place: 'Kawasan Industri · Dini Hari', time: 'Hari 1701 · 03.40',
          text: 'Gudang berlabel “PT Nusa Aroma” terbakar. Di dalamnya ada reaktor sederhana, jeriken pelarut, dan nampan kristal. Bau kimia menyengat. Satu pekerja terjebak di belakang. Pemadam dan penyidik harus masuk tanpa merusak barang bukti.',
          question: 'Apa tindakan pertama?',
          options: [
            { id: 'selamatkan', label: 'Selamatkan korban, isolasi area, dan dokumentasikan sebelum membersihkan.', result: 'Korban tertolong. Lokasi dan barang bukti terjaga untuk pemeriksaan.', ketelitian: 2, keadilan: 1 },
            { id: 'padam', label: 'Padamkan api dan bersihkan gudang secepat mungkin.', result: 'Api padam. Namun banyak barang bukti dan jejak bahan kimia hilang bersama air.', ketelitian: 2, keadilan: 0 },
            { id: 'kejar', label: 'Kejar truk yang melintas di luar pagar sebelum masuk gudang.', result: 'Truk dikejar. Namun korban di dalam gudang dan bukti lab terbengkalai.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'prekursor', label: 'Adegan 02', title: 'Prekursor', place: 'Gudang Belakang · Pagi', time: 'Hari 1701 · 08.20',
          text: 'Di gudang belakang ada puluhan drum berlabel “bahan pewarna”. Segelnya baru, tetapi dokumen pengiriman menyebut nama bahan yang berbeda. Pasal 129 UU Narkotika mengatur penguasaan dan pengangkutan prekursor untuk pembuatan narkotika.',
          question: 'Bagaimana kamu mengamankan drum itu?',
          options: [
            { id: 'sampel', label: 'Ambil sampel tiap drum, catat segel, dan minta uji laboratorium.', result: 'Isi drum teridentifikasi. Perbedaan label dan dokumen menjadi bukti awal.', ketelitian: 2, keadilan: 1 },
            { id: 'segel', label: 'Segel ulang drum dan simpan tanpa mengambil sampel.', result: 'Drum aman. Namun tanpa uji, isinya belum bisa dipastikan.', ketelitian: 2, keadilan: 0 },
            { id: 'bakar', label: 'Musnahkan drum agar tidak membahayakan warga.', result: 'Bahaya berkurang. Namun barang bukti dan asal-usul prekursor hilang.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'kimia', label: 'Adegan 03', title: 'Bau Kimia', place: 'Laboratorium Forensik · Siang', time: 'Hari 1702 · 13.10',
          text: 'Ahli kimia menemukan residu pelarut dan kristal dengan pola yang konsisten dengan pembuatan narkotika sintetis. Ada juga alat yang biasa dipakai untuk kristalisasi. Namun satu sampel terkontaminasi tanah.',
          question: 'Bagaimana kamu menilai temuan lab?',
          options: [
            { id: 'uji', label: 'Uji ulang sampel, pisahkan yang terkontaminasi, dan catat metode.', result: 'Hasil lebih kuat. Sampel yang bersih memberi gambaran sintesis yang jelas.', ketelitian: 2, keadilan: 1 },
            { id: 'satu', label: 'Pakai satu hasil uji yang paling meyakinkan.', result: 'Kesimpulan cepat. Namun tanpa pembanding, hasil mudah diserang.', ketelitian: 2, keadilan: 0 },
            { id: 'umum', label: 'Umumkan bahwa gudang itu pabrik narkotika sebelum uji lengkap.', result: 'Publik percaya. Namun klaim tanpa hasil lab final melemahkan perkara.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'korban', label: 'Adegan 04', title: 'Korban di Lantai', place: 'Rumah Sakit · Sore', time: 'Hari 1702 · 16.40',
          text: 'Rudi, pekerja gudang, mengalami luka bakar dan gangguan pernapasan. Ia takut berbicara karena keluarganya diancam. Pasal 53 KUHAP memberi hak perlindungan saksi dan korban.',
          question: 'Bagaimana kamu menangani Rudi?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan, jaga identitas, dan ambil keterangan resmi.', result: 'Rudi berani bicara. Ia menyebut nama mandor dan jadwal pengiriman drum.', ketelitian: 2, keadilan: 1 },
            { id: 'tekan', label: 'Minta keterangan lengkap malam itu juga.', result: 'Keterangan didapat. Namun kondisi korban dan tekanan membuat kesaksian rapuh.', ketelitian: 2, keadilan: 0 },
            { id: 'nama', label: 'Umumkan identitas Rudi agar publik melindunginya.', result: 'Publik simpati. Namun Rudi dan keluarganya menjadi sasaran.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'jaringan', label: 'Adegan 05', title: 'Jaringan Pasokan', place: 'Ruang Analisis · Malam', time: 'Hari 1704 · 20.30',
          text: 'Drum prekursor berasal dari CV Sumber Kimia, distributor yang punya izin terbatas. Sebagian pengiriman dialihkan ke PT Nusa Aroma. Pemilik manfaat kedua perusahaan saling terkait.',
          question: 'Bagaimana kamu memetakan pasokan?',
          options: [
            { id: 'petakan', label: 'Petakan izin, pembelian, pengiriman, dan pemilik manfaat.', result: 'Jalur prekursor terlihat. Perusahaan legal menjadi pintu masuk bahan terlarang.', ketelitian: 2, keadilan: 1 },
            { id: 'formal', label: 'Cukup lihat nama perusahaan di dokumen pengiriman.', result: 'Nama didapat. Namun tanpa pemilik manfaat, jaringan bisa lolos.', ketelitian: 2, keadilan: 0 },
            { id: 'tuding', label: 'Tuding CV Sumber Kimia tanpa menelusuri alurnya.', result: 'Publik puas. Namun tuduhan tanpa alur pasokan mudah dibantah.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'kurir', label: 'Adegan 06', title: 'Kurir', place: 'Pelabuhan · Siang', time: 'Hari 1706 · 12.20',
          text: 'Truk pengangkut prekursor akan meninggalkan pelabuhan. Kamu bisa menyita sekarang, atau membiarkannya berjalan untuk melihat siapa penerimanya. Controlled delivery harus diawasi ketat dan dicatat.',
          question: 'Bagaimana kamu mengikuti truk?',
          options: [
            { id: 'kendali', label: 'Lakukan controlled delivery, catat rute, dan siapkan penyitaan di tujuan.', result: 'Jaringan penerima terlihat. Truk dan muatan tetap dalam pengawasan.', ketelitian: 2, keadilan: 1 },
            { id: 'sita', label: 'Sita truk sekarang juga sebelum meninggalkan pelabuhan.', result: 'Muatan aman. Namun penerima dan otak jaringan tidak terungkap.', ketelitian: 2, keadilan: 0 },
            { id: 'lepas', label: 'Biarkan truk pergi tanpa pengawasan agar tidak menimbulkan kecurigaan.', result: 'Truk tidak curiga. Namun muatan bisa hilang dan tidak ada bukti yang tercatat.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'uang', label: 'Adegan 07', title: 'Uang Panas', place: 'Ruang Analisis Aset · Sore', time: 'Hari 1708 · 15.30',
          text: 'Pembayaran prekursor dilakukan lewat transfer kecil ke beberapa rekening, lalu dibelanjakan untuk rumah dan kendaraan. Sebagian dibayar dengan aset kripto. Pasal 137 UU Narkotika mengatur harta hasil tindak pidana narkotika.',
          question: 'Bagaimana kamu menelusuri uang?',
          options: [
            { id: 'alir', label: 'Petakan transfer, cocokkan waktu pembelian, dan identifikasi penerima manfaat.', result: 'Aliran uang terhubung ke pembelian prekursor dan gaya hidup pelaku.', ketelitian: 2, keadilan: 1 },
            { id: 'saldo', label: 'Cukup tunjukkan saldo besar di rekening tersangka.', result: 'Angka mengejutkan. Namun saldo besar bukan bukti berasal dari narkotika.', ketelitian: 2, keadilan: 0 },
            { id: 'beku', label: 'Bekukan semua rekening tanpa analisis transaksi.', result: 'Uang berhenti. Namun kaitan dengan jaringan belum terbukti.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'chat', label: 'Adegan 08', title: 'Chat Laboratorium', place: 'Laboratorium Forensik Digital · Malam', time: 'Hari 1710 · 21.10',
          text: 'Dari ponsel mandor, tim menemukan grup “Labirin”. Isinya resep, jadwal produksi, dan pesanan kristal. Sebagian pesan dihapus. Autentikasi harus dilakukan sebelum chat dipakai.',
          question: 'Bagaimana kamu mengautentikasi chat?',
          options: [
            { id: 'autentikasi', label: 'Buat image, cocokkan akun, metadata, dan kesaksian pemilik ponsel.', result: 'Chat terhubung ke perangkat dan akun nyata. Resep dan pesanan bisa dibaca utuh.', ketelitian: 2, keadilan: 1 },
            { id: 'tangkapan', label: 'Gunakan tangkapan layar yang dikirim Rudi.', result: 'Pesan terlihat. Namun tanpa image, keasliannya mudah diserang.', ketelitian: 2, keadilan: 0 },
            { id: 'bocor', label: 'Bocorkan chat ke media agar publik menekan jaringan.', result: 'Publik menekan. Namun autentikasi dan perlindungan saksi rusak.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'sampel', label: 'Adegan 09', title: 'Sampel', place: 'Laboratorium Narkotika · Pagi', time: 'Hari 1712 · 09.40',
          text: 'Sampel kristal harus ditimbang, disegel, dan diuji. Ada risiko kontaminasi silang. Petugas laboratorium juga punya akses yang bisa menyalahgunakan hasil. Pasal 142 UU Narkotika mengatur pemalsuan hasil pengujian.',
          question: 'Bagaimana kamu menjaga sampel?',
          options: [
            { id: 'rantai', label: 'Catat berat, segel, hash, dan serahkan ke lab independen dengan rantai kustodi.', result: 'Sampel terlacak. Hasil uji bisa dipertanggungjawabkan di sidang.', ketelitian: 2, keadilan: 1 },
            { id: 'cepat', label: 'Kirim sampel ke lab tanpa menimbang atau menyegel.', result: 'Uji cepat. Namun berat dan keaslian sampel sulit dibuktikan.', ketelitian: 2, keadilan: 0 },
            { id: 'buang', label: 'Buang sampel yang terkontaminasi dan gunakan sisanya.', result: 'Sampel bersih. Namun penghilangan sampel justru menimbulkan keraguan.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ahli', label: 'Adegan 10', title: 'Ahli Sintesis', place: 'Ruang Sidang · Kursi Ahli', time: 'Hari 1720 · 10.00',
          text: 'Ahli kimia menjelaskan jalur sintesis dan tingkat kemurnian. Ia menegaskan bahwa hasil lab tidak bisa menentukan siapa pemilik pabrik. Keterangan ahli harus dibatasi pada keahliannya.',
          question: 'Bagaimana kamu menguji keterangan ahli?',
          options: [
            { id: 'batas', label: 'Minta ahli menjelaskan metode, tingkat kesalahan, dan batas kesimpulan.', result: 'Keterangan teruji. Pengadilan tahu mana yang ilmiah dan mana yang di luar keahlian.', ketelitian: 2, keadilan: 1 },
            { id: 'gelar', label: 'Andalkan gelar ahli tanpa menguji metode.', result: 'Ahli tampak meyakinkan. Namun metode yang tidak diuji mudah dibantah.', ketelitian: 2, keadilan: 0 },
            { id: 'emosi', label: 'Tekankan bahaya narkotika agar hakim percaya pada ahli.', result: 'Ruang sidang tersentuh. Namun keyakinan bukan pengganti pembuktian.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'pengguna', label: 'Adegan 11', title: 'Pengguna', place: 'Ruang Konseling · Sore', time: 'Hari 1722 · 16.20',
          text: 'Maya, seorang penyalah guna, bersedia menjadi saksi. Ia mengenal kurir dan tempat transaksi. Namun ia juga berhak atas rehabilitasi. Pasal 127, 54, 55, dan 103 UU Narkotika membedakan penyalah guna dari pengedar.',
          question: 'Bagaimana kamu menangani Maya?',
          options: [
            { id: 'rehab', label: 'Bedakan perannya, tawarkan rehabilitasi, dan lindungi sebagai saksi.', result: 'Maya mendapat pemulihan dan berani bersaksi. Keterangannya menguatkan jaringan.', ketelitian: 2, keadilan: 1 },
            { id: 'tahan', label: 'Tahan Maya sebagai tersangka agar ia cepat bicara.', result: 'Keterangan didapat. Namun hak rehabilitasi dan kredibilitas kesaksian rusak.', ketelitian: 2, keadilan: 0 },
            { id: 'lepas', label: 'Lepaskan Maya tanpa perlindungan atau rehabilitasi.', result: 'Maya bebas. Namun ia bisa diancam dan kembali ke jaringan.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 12', title: 'Pembelaan', place: 'Ruang Sidang · Meja Pembela', time: 'Hari 1725 · 09.30',
          text: 'Pembela menyerang sampel, chat, dan keterangan ahli. Mereka menyebut sampel terkontaminasi, chat tidak autentik, dan ahli tidak netral. Pasal 235 ayat (5) KUHAP memberi hakim menilai autentikasi dan perolehan bukti.',
          question: 'Bagaimana kamu menjawab?',
          options: [
            { id: 'jawab', label: 'Jawab dengan rantai kustodi, hash, dan uji ulang independen.', result: 'Keberatan diuji satu per satu. Bukti yang sah tetap berdiri.', ketelitian: 2, keadilan: 1 },
            { id: 'serang', label: 'Serang pembela sebagai bagian dari jaringan narkotika.', result: 'Ruang sidang memanas. Namun tuduhan tanpa bukti melemahkan posisi jaksa.', ketelitian: 2, keadilan: 0 },
            { id: 'mundur', label: 'Tarik semua bukti lab agar perkara cepat selesai.', result: 'Konflik mereda. Namun perkara kehilangan bukti utama.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'korporasi', label: 'Adegan 13', title: 'Korporasi', place: 'Ruang Analisis Korporasi · Siang', time: 'Hari 1728 · 11.40',
          text: 'PT Nusa Aroma memiliki izin usaha dan NPWP. Gudangnya disewa atas nama perusahaan. Pemilik manfaatnya menerima keuntungan dari penjualan kristal. Pasal 130 UU Narkotika mengatur pidana korporasi dengan denda tiga kali lipat.',
          question: 'Bagaimana kamu membuktikan peran korporasi?',
          options: [
            { id: 'korporasi', label: 'Hubungkan izin, sewa, rekening, dan keputusan pemilik manfaat.', result: 'Korporasi tidak bisa berlindung di balik mandor. Pertanggungjawaban menjadi berlapis.', ketelitian: 2, keadilan: 1 },
            { id: 'mandor', label: 'Cukup jerat mandor dan pekerja lapangan.', result: 'Perkara cepat. Namun pemilik dan perusahaan tetap aman.', ketelitian: 2, keadilan: 0 },
            { id: 'cabut', label: 'Cabut izin perusahaan tanpa proses pidana.', result: 'Perusahaan berhenti. Namun pelaku dan keuntungannya tidak dipertanggungjawabkan.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'ledakan', label: 'Adegan 14', title: 'Ledakan', place: 'Rekonstruksi Gudang · Sore', time: 'Hari 1730 · 15.10',
          text: 'Rekonstruksi menunjukkan ledakan berasal dari pelarut yang disimpan dekat pemanas. Ada juga bukti bahwa mandor menyuruh pekerja memindahkan drum sebelum petugas datang. Pasal 138 UU Narkotika melarang menghalang-halangi penyidikan.',
          question: 'Bagaimana kamu menangani perusakan bukti?',
          options: [
            { id: 'rekonstruksi', label: 'Dokumentasikan rekonstruksi, cocokkan saksi, dan jerat perintangan secara terpisah.', result: 'Ledakan dan perintangan terbukti. Masing-masing perbuatan punya dasar.', ketelitian: 2, keadilan: 1 },
            { id: 'abaikan', label: 'Fokus pada narkotika dan abaikan perintangan.', result: 'Perkara utama jalan. Namun perusakan bukti dan keselamatan pekerja luput.', ketelitian: 2, keadilan: 0 },
            { id: 'tuding', label: 'Tuding mandor sebagai satu-satunya penyebab tanpa rekonstruksi.', result: 'Publik puas. Namun tanpa rekonstruksi, penyebab dan peran aktor lain kabur.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 15', title: 'Putusan', place: 'Pengadilan Negeri · Ruang Sidang', time: 'Hari 1760 · 09.00',
          text: 'Majelis hakim membacakan putusan. Mandor, pemilik, dan korporasi dinyatakan terbukti. Kristal, prekursor, dan harta hasil kejahatan menjadi objek perampasan. Pasal 137 dan Pasal 130 UU Narkotika memperberat pertanggungjawaban.',
          question: 'Apa yang kamu minta?',
          options: [
            { id: 'lengkap', label: 'Pidana pokok, denda korporasi, perampasan aset, dan rehabilitasi korban.', result: 'Putusan menyentuh hukuman, pemulihan aset, dan pemulihan manusia.', ketelitian: 2, keadilan: 1 },
            { id: 'berat', label: 'Pidana maksimal saja; aset dan rehabilitasi diurus belakangan.', result: 'Hukuman terlihat tegas. Namun keuntungan jaringan dan korban terlantar.', ketelitian: 2, keadilan: 0 },
            { id: 'ringan', label: 'Terima hukuman ringan agar kasus cepat selesai.', result: 'Proses cepat. Namun jaringan dan keuntungannya tetap hidup.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'rehabilitasi', label: 'Adegan 16', title: 'Rehabilitasi', place: 'Balai Rehabilitasi · Pagi', time: 'Hari 1770 · 08.30',
          text: 'Maya menjalani rehabilitasi. Ia bukan pengedar, tetapi tetap penyalah guna. Di sisi lain, korban ledakan masih berjuang dengan biaya pengobatan. Keadilan harus membedakan keduanya tanpa melupakan korban.',
          question: 'Apa yang kamu dorong?',
          options: [
            { id: 'pulih', label: 'Rehabilitasi untuk penyalah guna, perlindungan korban, dan pemulihan biaya.', result: 'Keadilan tidak hanya menghukum, tetapi juga memulihkan orang.', ketelitian: 2, keadilan: 1 },
            { id: 'hukum', label: 'Fokus pada hukuman pelaku; rehabilitasi dianggap urusan sosial.', result: 'Hukuman jelas. Namun penyalah guna dan korban tidak mendapat pemulihan.', ketelitian: 2, keadilan: 0 },
            { id: 'bebas', label: 'Bebaskan semua penyalah guna tanpa program rehabilitasi.', result: 'Tidak ada penahanan. Namun tanpa pemulihan, mereka rentan kembali.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'jaringan_lanjut', label: 'Adegan 17', title: 'Jaringan', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 1780 · 21.20',
          text: 'Dari chat dan aliran uang, terlihat pemasok prekursor di luar negeri. Ada percobaan pengiriman berikutnya. Pasal 132 UU Narkotika menjangkau permufakatan jahat, dan Pasal 145 menjangkau tindak pidana di luar wilayah Indonesia.',
          question: 'Bagaimana kamu menindaklanjuti jaringan?',
          options: [
            { id: 'lanjut', label: 'Kirim permintaan bantuan hukum, awasi pengiriman, dan bangun perkara baru.', result: 'Jaringan lintas negara terpetakan. Perkara tidak berhenti pada satu gudang.', ketelitian: 2, keadilan: 1 },
            { id: 'tutup', label: 'Tutup perkara setelah putusan lokal.', result: 'Sumber daya hemat. Namun pemasok dan jaringan berikutnya tetap beroperasi.', ketelitian: 2, keadilan: 0 },
            { id: 'serang', label: 'Umumkan nama pemasok asing tanpa bukti yang cukup.', result: 'Publik melihat keberanian. Namun klaim tanpa bukti merusak kerja sama internasional.', ketelitian: 0, keadilan: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 18', title: 'Berkas Kristal', place: 'Ruang Kerja · Dini Hari', time: 'Hari 1800 · 02.10',
          text: 'Di meja ada tiga berkas akhir. Satu membongkar labirin dan memulihkan korban; satu menang di laboratorium tetapi meninggalkan jaringan; satu menuntut dengan keyakinan tanpa rantai bukti. Bau kimia masih tertinggal di ingatan.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'terang', label: 'Hukum jaringan, pulihkan aset, dan lindungi korban serta penyalah guna.', result: 'Labirin tidak sepenuhnya hilang, tetapi setiap langkah punya dasar dan arah pemulihan.', ketelitian: 2, keadilan: 1 },
            { id: 'kertas', label: 'Menangkan perkara sekuat mungkin, tanpa rehabilitasi dan pencegahan.', result: 'Putusan terdengar tegas. Namun korban dan penyalah guna tetap rapuh.', ketelitian: 2, keadilan: 0 },
            { id: 'pecah', label: 'Tuntut semua orang dengan keyakinan, meski bukti belum lengkap.', result: 'Publik melihat keberanian. Namun satu celah bisa meruntuhkan seluruh berkas.', ketelitian: 0, keadilan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'terang', title: 'Labirin yang Terbongkar', text: 'Mandor, pemilik, dan korporasi dihukum. Prekursor dan kristal disita, aset dirampas, korban dirawat, dan penyalah guna direhabilitasi. Jaringan berikutnya masih ada, tetapi labirin kehilangan satu dinding.' },
        { id: 'kertas', title: 'Kemenangan di Laboratorium', text: 'Hasil uji dan putusan terdengar meyakinkan. Namun tanpa rehabilitasi, perlindungan korban, dan pengejaran jaringan, keadilan berhenti di ruang sidang. Labirin kembali dibangun di tempat lain.' },
        { id: 'pecah', title: 'Labirin yang Pecah', text: 'Tim menuntut dengan keyakinan besar, tetapi rantai bukti tidak cukup. Pengadilan menemukan keraguan, korban tidak pulih, dan jaringan memanfaatkan celah. Keyakinan tanpa pembuktian memecah perkara.' }
      ],
      disclaimer: 'Berkas Merah Muda: Labirin Kristal adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'jendela', title: 'Berkas Merah Muda: Kota Tanpa Jendela', color: 'Merah Muda', bidang: 'Pidana Khusus · TPPO',
      kicker: 'Berkas Lanjutan XXV · Perdagangan Orang',
      intro: 'Seorang ibu datang ke kejaksaan dengan ponsel di tangan. Anaknya, Nadia, mengirim pesan terakhir dari sebuah kota di negara seberang: “Aku tidak boleh keluar. Ada penjaga.” Di belakang pesan itu ada agen tenaga kerja, tiket pesawat, utang, dan gedung tanpa jendela. Sembilan belas adegan menguji apakah keadilan bisa menembus batas negara tanpa kehilangan korban di dalamnya.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketelitian', 'kemanusiaan'],
      axisLabels: ['Ketelitian', 'Kemanusiaan'],
      scenes: [
        {
          id: 'laporan', label: 'Adegan 01', title: 'Laporan dari Balik Pagar', place: 'Kejaksaan Negeri · Pagi', time: 'Hari 1901 · 08.10',
          text: 'Ibu Nadia membawa tangkapan layar chat, tiket pesawat, dan kontrak kerja. Nadia direkrut sebagai “customer service” dengan gaji besar. Sejak tiba di Kota Harapan, ia hanya boleh menghubungi keluarga lewat pesan singkat. Pasal 2–4 UU TPPO menjangkau perekrutan untuk eksploitasi, termasuk lintas negara.',
          question: 'Apa langkah pertama?',
          options: [
            { id: 'dengar', label: 'Dengarkan ibu, catat kronologi, dan buka laporan resmi.', result: 'Kronologi tersusun. Tangkapan layar dan kontrak menjadi petunjuk awal.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'berkas', label: 'Minta semua dokumen dan tutup laporan sampai berkas lengkap.', result: 'Berkas rapi. Namun keluarga menunggu tanpa perlindungan dan arah.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'umbar', label: 'Umumkan kasus ke media agar cepat ditangani.', result: 'Perhatian publik besar. Namun identitas korban dan keluarga menjadi rentan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'iklan', label: 'Adegan 02', title: 'Iklan Kerja', place: 'Ruang Siber · Siang', time: 'Hari 1901 · 13.20',
          text: 'Iklan PT Cahaya Karier menawarkan gaji Rp18 juta, tiket gratis, dan akomodasi. Syaratnya hanya “mau bekerja keras”. Iklan yang sama muncul di banyak grup media sosial dengan nomor agen berbeda.',
          question: 'Bagaimana kamu menelusuri iklan itu?',
          options: [
            { id: 'arsip', label: 'Arsipkan iklan, nomor, akun, dan waktu unggah.', result: 'Pola rekrutmen terlihat. Beberapa korban lain mulai teridentifikasi.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'hapus', label: 'Minta platform menghapus iklan sebelum disimpan.', result: 'Iklan hilang. Namun bukti dan jejak perekrutan ikut hilang.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'balas', label: 'Hubungi agen dan berpura-pura menjadi pencari kerja.', result: 'Agen merespons. Namun tanpa pengawasan, identitas tim bisa terbuka.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'agen', label: 'Adegan 03', title: 'Agen', place: 'Kantor PT Cahaya Karier · Sore', time: 'Hari 1902 · 15.40',
          text: 'PT Cahaya Karier punya izin agen, tetapi kontrak Nadia tidak mencantumkan majikan, negara tujuan, atau upah bersih. Agen memungut biaya Rp25 juta yang dipotong dari gaji. Pasal 15 UU TPPO mengatur pertanggungjawaban korporasi.',
          question: 'Bagaimana kamu memeriksa agen?',
          options: [
            { id: 'kontrak', label: 'Bandingkan kontrak, izin, biaya, dan arus pembayaran agen.', result: 'Biaya dan tujuan tersembunyi terlihat. Korporasi mulai masuk ke perkara.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'izin', label: 'Cukup periksa izin agen dan anggap administrasinya sah.', result: 'Izin ada. Namun isi kontrak dan biaya tersembunyi tidak terbongkar.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'tutup', label: 'Tutup kantor agen agar tidak ada korban baru.', result: 'Korban baru terhenti. Namun dokumen dan pelaku utama bisa hilang.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'terbang', label: 'Adegan 04', title: 'Keberangkatan', place: 'Bandara · Malam', time: 'Hari 1903 · 22.10',
          text: 'Data manifes menunjukkan Nadia terbang bersama tiga perempuan lain. Paspor mereka dipegang seorang pendamping. Tidak ada tiket pulang. Tujuan akhir bukan alamat perusahaan yang tercantum.',
          question: 'Bagaimana kamu melacak keberangkatan?',
          options: [
            { id: 'manifes', label: 'Cocokkan manifes, paspor, tiket, dan pendamping.', result: 'Rute dan pola keberangkatan terpetakan. Korban lain bisa diidentifikasi.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'tiket', label: 'Fokus pada tiket Nadia saja.', result: 'Rute Nadia diketahui. Namun jaringan keberangkatan korban lain tidak terlihat.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'cegat', label: 'Cegat pendamping di bandara tanpa koordinasi.', result: 'Pendamping tertahan. Namun korban yang sudah berangkat kehilangan jejak.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'kamp', label: 'Adegan 05', title: 'Kota Tanpa Jendela', place: 'Menara Cahaya · Siang', time: 'Hari 1910 · 12.30',
          text: 'Nadia dan korban lain dikurung di lantai atas sebuah gedung. Jendela ditutup, pintu dijaga, dan ponsel dibatasi. Mereka dipaksa menjalankan skrip penipuan daring kepada orang-orang di Indonesia. Pasal 2–4 UU TPPO melarang perekrutan dan penampungan untuk eksploitasi.',
          question: 'Bagaimana kamu membuktikan kondisi itu?',
          options: [
            { id: 'bukti', label: 'Kumpulkan foto, chat, jadwal shift, dan kesaksian korban.', result: 'Kondisi kerja paksa terlihat. Skrip dan jadwal menghubungkan korban dengan operasi penipuan.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'satu', label: 'Andalkan satu foto yang dikirim Nadia.', result: 'Gambar ada. Namun tanpa konteks, kondisi dan pelaku sulit dibuktikan.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'serbu', label: 'Serbu gedung tanpa koordinasi dengan otoritas setempat.', result: 'Gedung disorot. Namun korban dan bukti bisa hilang dalam kekacauan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'nadia', label: 'Adegan 06', title: 'Nadia', place: 'Ruang Aman · Sore', time: 'Hari 1912 · 16.50',
          text: 'Nadia akhirnya bisa berbicara. Ia menangis, menyebut nama agen, dan takut keluarganya diancam. Ia juga malu karena pernah mengirim pesan penipuan. Pasal 53 KUHAP memberi perlindungan; Pasal 48 UU TPPO memberi hak restitusi.',
          question: 'Bagaimana kamu mendampingi Nadia?',
          options: [
            { id: 'dampingi', label: 'Jaga identitas, dampingi psikolog, dan jelaskan hak restitusi.', result: 'Nadia merasa aman. Keterangannya menjadi dasar yang kuat dan manusiawi.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'periksa', label: 'Periksa semua detail di depan tim besar agar cepat.', result: 'Data lengkap. Namun trauma dan rasa aman korban terabaikan.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'maaf', label: 'Minta Nadia memaafkan pelaku agar kasus cepat selesai.', result: 'Korban merasa didengar. Namun keadilan dan restitusi tidak berjalan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'utang', label: 'Adegan 07', title: 'Utang', place: 'Ruang Analisis · Malam', time: 'Hari 1914 · 20.20',
          text: 'Gaji Nadia dipotong untuk “biaya agen”, “tiket”, “kamar”, dan “makan”. Ia tidak pernah menerima upah bersih. Setiap kali ingin pulang, utangnya bertambah. Inilah penjeratan utang yang membuat korban terus bekerja.',
          question: 'Bagaimana kamu membuktikan penjeratan utang?',
          options: [
            { id: 'hitung', label: 'Susun rincian potongan, upah yang dijanjikan, dan utang yang dibebankan.', result: 'Penjeratan utang terlihat. Korban tidak pernah punya jalan keluar yang nyata.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'akui', label: 'Cukup minta pengakuan agen bahwa ada utang.', result: 'Pengakuan didapat. Namun tanpa rincian, besaran dan pola sulit dibuktikan.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'bayar', label: 'Bayar utang korban agar mereka bisa pulang.', result: 'Korban terbantu. Namun jaringan tetap berjalan dan pelaku tidak dipertanggungjawabkan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'uang', label: 'Adegan 08', title: 'Uang', place: 'Ruang Analisis Aset · Sore', time: 'Hari 1916 · 15.30',
          text: 'Biaya agen dibayar lewat transfer kecil ke beberapa rekening. Keuntungan penipuan daring dikonversi ke aset kripto, lalu dibelanjakan untuk properti dan kendaraan. UU TPPU Pasal 3–4 menjangkau harta hasil perdagangan orang.',
          question: 'Bagaimana kamu menelusuri uang?',
          options: [
            { id: 'alir', label: 'Petakan transfer, dompet kripto, dan pembelian aset.', result: 'Aliran uang terhubung ke agen dan operasi penipuan.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'saldo', label: 'Cukup tunjukkan saldo besar di rekening agen.', result: 'Angka mengejutkan. Namun asal dan tujuan uang belum terbukti.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'beku', label: 'Bekukan semua rekening tanpa analisis.', result: 'Uang berhenti. Namun kaitan dengan korban dan jaringan belum jelas.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'dokumen', label: 'Adegan 09', title: 'Dokumen', place: 'Ruang Dokumen · Malam', time: 'Hari 1918 · 20.10',
          text: 'Kontrak Nadia memakai kop perusahaan yang tidak terdaftar. Visa kunjungan dipakai untuk bekerja. Paspor ditahan pendamping. Ada juga tanda tangan yang tidak cocok dengan dokumen lain.',
          question: 'Bagaimana kamu menguji dokumen?',
          options: [
            { id: 'forensik', label: 'Uji kop, tanda tangan, metadata, dan cocokkan dengan arsip resmi.', result: 'Dokumen palsu dan penyalahgunaan visa terlihat. Kaitan dengan agen menguat.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'foto', label: 'Simpan fotokopi dokumen tanpa uji keaslian.', result: 'Dokumen tersedia. Namun keaslian dan manipulasi belum terbukti.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'kembali', label: 'Kembalikan paspor ke pendamping agar korban bisa pulang.', result: 'Korban mungkin pulang. Namun dokumen bukti dan pelaku lepas.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'digital', label: 'Adegan 10', title: 'Jejak Digital', place: 'Laboratorium Forensik Digital · Pagi', time: 'Hari 1920 · 09.20',
          text: 'Dari ponsel Nadia, tim menemukan skrip penipuan, jadwal shift, dan chat dengan mandor. Sebagian pesan dihapus. Ada juga foto gedung dan lokasi yang disembunyikan.',
          question: 'Bagaimana kamu mengautentikasi bukti digital?',
          options: [
            { id: 'image', label: 'Buat image, cocokkan akun, metadata, dan kesaksian Nadia.', result: 'Chat dan skrip terhubung ke perangkat serta lokasi nyata.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'layar', label: 'Gunakan tangkapan layar yang dikirim keluarga.', result: 'Pesan terlihat. Namun tanpa image, keasliannya mudah diserang.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'sebar', label: 'Sebarkan chat ke media agar publik menekan agen.', result: 'Publik menekan. Namun autentikasi dan perlindungan korban rusak.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 11', title: 'Saksi', place: 'Ruang Perlindungan · Sore', time: 'Hari 1922 · 16.30',
          text: 'Nadia dan dua korban lain bersedia bersaksi. Namun mereka takut keluarga di Indonesia diancam. Saksi lintas negara membutuhkan perlindungan, pendampingan, dan kepastian tempat tinggal.',
          question: 'Bagaimana kamu mengamankan saksi?',
          options: [
            { id: 'lindungi', label: 'Koordinasikan perlindungan, pendampingan, dan komunikasi dengan keluarga.', result: 'Saksi merasa aman. Keterangan mereka menjadi konsisten dan terpercaya.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'tekan', label: 'Minta kesaksian lengkap sebelum perlindungan diberikan.', result: 'Keterangan cepat. Namun rasa takut membuat kesaksian rapuh.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'pulang', label: 'Pulangkan saksi tanpa perlindungan agar mereka tenang.', result: 'Saksi pulang. Namun mereka rentan diancam dan perkara kehilangan suara.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'bantuan', label: 'Adegan 12', title: 'Bantuan', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 1924 · 21.00',
          text: 'Gedung berada di negara seberang. Kamu butuh bantuan hukum lintas negara, koordinasi kedutaan, dan pemulangan korban. Bukti harus cukup untuk permintaan bantuan, tetapi nyawa korban tidak bisa menunggu selamanya.',
          question: 'Bagaimana kamu menyusun bantuan lintas negara?',
          options: [
            { id: 'mla', label: 'Susun permintaan bantuan hukum, koordinasi diplomatik, dan rencana pemulangan.', result: 'Jalur resmi terbuka. Korban dan bukti bisa diamankan bersama.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'tunggu', label: 'Tunggu semua bukti lengkap sebelum meminta bantuan.', result: 'Berkas kuat. Namun korban terus ditahan dan diancam.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'mandiri', label: 'Kirim tim sendiri tanpa koordinasi negara setempat.', result: 'Tim bergerak cepat. Namun keselamatan korban dan legalitas tindakan terancam.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'pembelaan', label: 'Adegan 13', title: 'Pembelaan', place: 'Ruang Sidang · Pagi', time: 'Hari 1930 · 09.10',
          text: 'Pembela menyebut korban “bekerja sukarela”, utang adalah “kesepakatan”, dan Indonesia tidak berwenang atas gedung di negara lain. Pasal 235 ayat (5) KUHAP memberi hakim menilai autentikasi dan perolehan bukti.',
          question: 'Bagaimana kamu menjawab?',
          options: [
            { id: 'jawab', label: 'Jawab dengan unsur TPPO, penjeratan utang, dan yurisdiksi berdasarkan korban Indonesia.', result: 'Keberatan diuji satu per satu. Unsur perekrutan, penipuan, dan eksploitasi terlihat.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'serang', label: 'Sebut pembela sebagai kaki tangan jaringan.', result: 'Ruang sidang memanas. Namun tuduhan tanpa bukti melemahkan posisi jaksa.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'mundur', label: 'Tarik dakwaan lintas negara agar perkara cepat selesai.', result: 'Konflik mereda. Namun jaringan dan korban kehilangan keadilan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'korporasi', label: 'Adegan 14', title: 'Korporasi', place: 'Ruang Analisis Korporasi · Siang', time: 'Hari 1932 · 11.30',
          text: 'PT Cahaya Karier memiliki izin, rekening, dan kantor. Pemilik manfaatnya menerima biaya rekrutmen. Karyawan yang menandatangani kontrak hanya pelaksana. Pasal 15 UU TPPO mengatur denda tiga kali lipat dan pencabutan izin usaha.',
          question: 'Bagaimana kamu membuktikan peran korporasi?',
          options: [
            { id: 'korporasi', label: 'Hubungkan izin, rekening, kontrak, dan keputusan pemilik manfaat.', result: 'Korporasi tidak bisa bersembunyi di balik agen lapangan.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'agen', label: 'Cukup jerat agen yang bertemu korban.', result: 'Perkara cepat. Namun perusahaan dan pemilik manfaat tetap aman.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'cabut', label: 'Cabut izin perusahaan tanpa proses pidana.', result: 'Perusahaan berhenti. Namun pelaku dan keuntungannya tidak dipertanggungjawabkan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'restitusi', label: 'Adegan 15', title: 'Restitusi', place: 'Ruang Pendampingan · Sore', time: 'Hari 1934 · 16.20',
          text: 'Nadia kehilangan upah, biaya pengobatan, dan waktu. Keluarganya berutang untuk mengirim uang. Pasal 48 UU TPPO memberi hak restitusi atas kehilangan penghasilan, penderitaan, biaya medis, dan kerugian lain.',
          question: 'Bagaimana kamu menyusun restitusi?',
          options: [
            { id: 'hitung', label: 'Hitung kerugian bersama korban, psikolog, dan ahli akuntansi.', result: 'Restitusi punya dasar. Korban merasa kerugiannya diakui.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'taksir', label: 'Taksir restitusi dengan angka bulat agar cepat.', result: 'Angka cepat. Namun tanpa dasar, restitusi mudah dipotong atau ditolak.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'maaf', label: 'Ganti restitusi dengan permintaan maaf pelaku.', result: 'Korban didengar. Namun kerugian nyata tidak dipulihkan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'putusan', label: 'Adegan 16', title: 'Putusan', place: 'Pengadilan Negeri · Ruang Sidang', time: 'Hari 1960 · 09.00',
          text: 'Majelis hakim membacakan putusan. Agen, pendamping, dan korporasi dinyatakan terbukti. Aset dan keuntungan dirampas. Restitusi bagi korban dicantumkan dalam putusan.',
          question: 'Apa yang kamu minta?',
          options: [
            { id: 'lengkap', label: 'Pidana pokok, denda korporasi, perampasan aset, dan restitusi.', result: 'Putusan menyentuh hukuman, keuntungan, dan pemulihan korban.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'berat', label: 'Pidana maksimal saja; restitusi diurus belakangan.', result: 'Hukuman tegas. Namun korban tidak mendapat pemulihan yang dijanjikan hukum.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'ringan', label: 'Terima hukuman ringan agar korban cepat pulang.', result: 'Proses cepat. Namun jaringan dan keuntungannya tetap hidup.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'pemulihan', label: 'Adegan 17', title: 'Pemulihan', place: 'Rumah Aman · Pagi', time: 'Hari 1970 · 08.40',
          text: 'Nadia menjalani pemulihan. Ia masih mimpi buruk, tetapi mulai membantu korban lain. Keluarganya menerima pendampingan. Pemulihan tidak selesai dengan putusan.',
          question: 'Apa yang kamu dorong?',
          options: [
            { id: 'pulih', label: 'Pendampingan psikologis, pelatihan kerja, dan komunikasi dengan keluarga.', result: 'Korban punya jalan kembali. Pemulihan menjadi bagian dari keadilan.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'selesai', label: 'Anggap perkara selesai setelah putusan dan restitusi.', result: 'Berkas ditutup. Namun trauma dan kebutuhan korban berlanjut.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'pulang', label: 'Pulangkan korban tanpa pendampingan agar cepat mandiri.', result: 'Korban pulang. Namun tanpa dukungan, mereka rentan kembali ke jaringan.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'jaringan', label: 'Adegan 18', title: 'Jaringan', place: 'Ruang Kerja Pidsus · Malam', time: 'Hari 1980 · 21.10',
          text: 'Dari chat dan uang, terlihat agen lain di beberapa kota dan pemasok tenaga kerja di luar negeri. Iklan baru sudah muncul dengan nama perusahaan berbeda.',
          question: 'Bagaimana kamu menindaklanjuti jaringan?',
          options: [
            { id: 'lanjut', label: 'Petakan agen lain, awasi iklan baru, dan bangun perkara berikutnya.', result: 'Jaringan terpetakan. Rekrutmen berikutnya bisa dicegah.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'tutup', label: 'Tutup perkara setelah putusan lokal.', result: 'Sumber daya hemat. Namun agen lain dan korban baru tetap berjalan.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'serang', label: 'Umumkan semua nama agen tanpa bukti yang cukup.', result: 'Publik melihat keberanian. Namun tuduhan tanpa bukti merusak perkara.', ketelitian: 0, kemanusiaan: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 19', title: 'Berkas', place: 'Kejaksaan · Senja', time: 'Hari 2000 · 17.30',
          text: 'Di meja ada tiga berkas akhir. Satu membuka kota dan memulihkan korban; satu menang di pengadilan tetapi meninggalkan trauma; satu mengutamakan empati tanpa pembuktian yang cukup. Di luar, iklan kerja baru masih bertebaran.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'bebas', label: 'Hukum jaringan, pulihkan korban, dan cegah rekrutmen baru.', result: 'Kota tidak sepenuhnya terbuka, tetapi korban punya suara dan jalan pulang.', ketelitian: 2, kemanusiaan: 1 },
            { id: 'kertas', label: 'Menangkan perkara sekuat mungkin, tanpa pendampingan korban.', result: 'Putusan terdengar tegas. Namun korban tetap menanggung luka sendirian.', ketelitian: 2, kemanusiaan: 0 },
            { id: 'hilang', label: 'Utamakan pemulangan korban meski bukti belum lengkap.', result: 'Korban pulang. Namun pelaku utama dan jaringan tetap beroperasi.', ketelitian: 0, kemanusiaan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'bebas', title: 'Kota yang Terbuka', text: 'Agen, pendamping, dan korporasi dihukum. Aset dirampas, restitusi dibayar, dan korban mendapat pendampingan. Iklan baru masih muncul, tetapi kota tidak lagi tanpa suara.' },
        { id: 'kertas', title: 'Kemenangan di Pengadilan', text: 'Putusan menyatakan jaringan bersalah dan keuntungannya dirampas. Namun tanpa pendampingan, restitusi yang utuh, dan pencegahan, korban tetap menanggung luka di balik kemenangan di atas kertas.' },
        { id: 'hilang', title: 'Kota Tanpa Suara', text: 'Korban dipulangkan dengan empati, tetapi bukti tidak cukup untuk menjerat otak jaringan. Agen lain membuka kota baru. Keadilan yang terburu-buru meninggalkan pelaku tetap berjalan.' }
      ],
      disclaimer: 'Berkas Merah Muda: Kota Tanpa Jendela adalah cerita fiktif untuk edukasi hukum. Tidak merujuk orang, perusahaan, atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'keputusan', title: 'Berkas Emas: Ruang Keputusan', color: 'Emas', bidang: 'Kepemimpinan · Manajemen Strategis',
      kicker: 'Berkas Lanjutan XXVI · Eselon I & POAC',
      intro: 'Kamu kini memimpin Kejaksaan. Di meja ada Proyek Strategis Nusantara: pelabuhan senilai Rp4,2 triliun, mark-up dredging, konsultan fiktif, dan tekanan politik yang datang lewat banyak pintu. Tidak ada keputusan yang bersih dari risiko. Dua puluh adegan mengikuti POAC — Planning, Organizing, Actuating, Controlling — untuk menguji apakah pemimpin bisa tegas tanpa kehilangan integritas.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'integritas'],
      axisLabels: ['Strategi', 'Integritas'],
      scenes: [
        {
          id: 'mandat', label: 'Adegan 01', title: 'Mandat', place: 'Ruang Jaksa Agung · Planning', time: 'Hari 2101 · 07.30',
          text: 'Laporan audit menyebut kerugian negara Rp4,2 triliun pada Proyek Strategis Nusantara. Tiga menteri menelepon. Dua pengusaha menawarkan “jalan damai”. Media sudah menunggu di lobi. Kamu harus menentukan apakah ini perkara pidana, administrasi, atau krisis kepercayaan publik.',
          question: 'Apa yang kamu tetapkan lebih dulu?',
          options: [
            { id: 'mandat', label: 'Tetapkan mandat, tujuan, dan batas kewenangan sebelum memutuskan apa pun.', result: 'Arah jelas. Tim tahu apa yang harus dibuktikan dan apa yang bukan urusan mereka.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup rapat kasus ini dan bentuk tim kecil tanpa mandat tertulis.', result: 'Gerak cepat. Namun tanpa mandat, keputusan mudah dipersoalkan dan bocor.', strategi: 2, integritas: 0 },
            { id: 'janji', label: 'Janjikan penuntutan besar di depan media sebelum membaca berkas.', result: 'Publik bersemangat. Namun janji mendahului bukti dan mengunci diskresi.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'peta', label: 'Adegan 02', title: 'Peta Risiko', place: 'Ruang Krisis · Planning', time: 'Hari 2101 · 10.10',
          text: 'Ada risiko hukum, risiko politik, risiko kebocoran, risiko keselamatan saksi, dan risiko ekonomi jika proyek berhenti. Kamu tidak bisa menghapus semua risiko. Kamu hanya bisa memilih risiko mana yang layak diambil.',
          question: 'Bagaimana kamu memetakan risiko?',
          options: [
            { id: 'matriks', label: 'Susun matriks dampak, kemungkinan, pemilik risiko, dan mitigasi.', result: 'Risiko terlihat. Tim bisa memprioritaskan yang paling berbahaya tanpa panik.', strategi: 2, integritas: 1 },
            { id: 'daftar', label: 'Buat daftar risiko panjang tanpa menilai dampaknya.', result: 'Daftar lengkap. Namun tanpa prioritas, semua terlihat sama penting.', strategi: 2, integritas: 0 },
            { id: 'abaikan', label: 'Abaikan risiko politik dan fokus pada bukti pidana saja.', result: 'Fokus bersih. Namun tekanan politik bisa meruntuhkan perkara dari luar.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'prioritas', label: 'Adegan 03', title: 'Prioritas', place: 'Ruang Rapat Pimpinan · Planning', time: 'Hari 2102 · 09.00',
          text: 'Sumber daya terbatas. Kamu bisa mengejar kerugian negara, aktor politik, aset di luar negeri, atau reformasi pengadaan. Tidak semua bisa dikejar sekaligus tanpa membuat tim pecah.',
          question: 'Apa prioritas pertama?',
          options: [
            { id: 'seimbang', label: 'Prioritaskan kerugian negara dan aset, sambil menyiapkan aktor utama.', result: 'Ada hasil cepat dan arah jangka panjang. Tim punya fokus yang bisa diukur.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Kejar aktor politik paling besar lebih dulu, apa pun biayanya.', result: 'Publik melihat keberanian. Namun bukti dan waktu bisa habis sebelum aktor utama tersentuh.', strategi: 2, integritas: 0 },
            { id: 'rakyat', label: 'Fokus pada simpati publik dan kecepatan, bukan pada pembuktian.', result: 'Dukungan publik naik. Namun perkara bisa rapuh di pengadilan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'teori', label: 'Adegan 04', title: 'Teori Kasus', place: 'Ruang Analisis · Planning', time: 'Hari 2102 · 14.20',
          text: 'Audit menemukan mark-up, pekerjaan fiktif, dan aliran uang ke perusahaan konsultan. Namun rantai keputusan korporasi belum jelas. Apakah ini korupsi pengadaan, penipuan, atau pelanggaran administrasi?',
          question: 'Bagaimana kamu menyusun teori kasus?',
          options: [
            { id: 'teori', label: 'Susun teori kasus, unsur pidana, bukti kunci, dan celah yang harus ditutup.', result: 'Teori kasus teruji. Tim tahu bukti mana yang menentukan dan mana yang hanya pelengkap.', strategi: 2, integritas: 1 },
            { id: 'audit', label: 'Gunakan laporan audit sebagai dakwaan tanpa menguji unsur pidana.', result: 'Berkas cepat. Namun audit bukan otomatis bukti pidana.', strategi: 2, integritas: 0 },
            { id: 'narasi', label: 'Bangun narasi publik lebih dulu, lalu cari bukti yang cocok.', result: 'Cerita kuat. Namun bukti yang dipaksakan akan patah di persidangan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'rencana', label: 'Adegan 05', title: 'Rencana', place: 'Ruang Operasi · Planning', time: 'Hari 2103 · 08.40',
          text: 'Rencana harus mencakup anggaran, tenggat, indikator keberhasilan, dan rencana darurat. Kamu juga harus menentukan kapan perkara ini naik ke penyidikan, kapan ke penuntutan, dan kapan publik diberi informasi.',
          question: 'Bagaimana kamu menyusun rencana?',
          options: [
            { id: 'rencana', label: 'Tetapkan milestone, anggaran, KPI, dan titik keputusan yang jelas.', result: 'Rencana bisa dieksekusi dan dievaluasi. Tim tahu kapan harus melapor.', strategi: 2, integritas: 1 },
            { id: 'lentur', label: 'Buat rencana longgar agar bisa berubah mengikuti tekanan.', result: 'Fleksibel. Namun tanpa milestone, akuntabilitas dan pengendalian hilang.', strategi: 2, integritas: 0 },
            { id: 'cepat', label: 'Mulai bergerak tanpa rencana agar tidak kehilangan momen.', result: 'Gerak cepat. Namun koordinasi dan bukti mudah kacau.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'struktur', label: 'Adegan 06', title: 'Struktur', place: 'Ruang Organisasi · Organizing', time: 'Hari 2104 · 08.00',
          text: 'Kamu membentuk satuan tugas lintas bidang. Ada yang ingin semua keputusan lewat kamu; ada yang ingin otonomi penuh. Rentang kendali terlalu lebar bisa membuat kontrol hilang, terlalu sempit bisa membuat tim menunggu.',
          question: 'Bagaimana kamu menyusun struktur?',
          options: [
            { id: 'struktur', label: 'Tetapkan peran, wewenang, jalur laporan, dan pemisahan fungsi.', result: 'Tim tahu batas. Keputusan bisa cepat tanpa kehilangan kontrol.', strategi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di meja kamu agar tidak ada penyimpangan.', result: 'Kontrol ketat. Namun kamu menjadi hambatan dan tim kehilangan inisiatif.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Serahkan semuanya ke tim tanpa struktur dan pengawasan.', result: 'Tim bergerak. Namun tanpa pemisahan fungsi, konflik dan kebocoran muncul.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'delegasi', label: 'Adegan 07', title: 'Delegasi', place: 'Ruang Kerja · Organizing', time: 'Hari 2104 · 13.30',
          text: 'Seorang direktur meminta kewenangan penuh untuk bernegosiasi dengan pengacara korporasi. Kamu tahu ia kompeten, tetapi juga dekat dengan salah satu pihak. Delegasi harus jelas, terukur, dan dapat ditarik kembali.',
          question: 'Bagaimana kamu mendelegasikan?',
          options: [
            { id: 'delegasi', label: 'Beri mandat tertulis, batas negosiasi, dan kewajiban laporan harian.', result: 'Direktur bergerak dengan jelas. Akuntabilitas tetap terjaga.', strategi: 2, integritas: 1 },
            { id: 'mikro', label: 'Awasi setiap langkahnya dan batalkan keputusan yang tidak kamu setujui.', result: 'Kontrol penuh. Namun direktur kehilangan kepercayaan dan waktu terbuang.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Beri kewenangan tanpa batas agar ia leluasa.', result: 'Direktur cepat. Namun risiko konflik kepentingan dan penyalahgunaan meningkat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'koordinasi', label: 'Adegan 08', title: 'Koordinasi', place: 'Ruang Koordinasi · Organizing', time: 'Hari 2105 · 10.20',
          text: 'Audit punya data, kepolisian punya penyidik, pemerintah daerah punya dokumen proyek, dan mitra internasional punya rekening. Semua punya kepentingan dan versi sendiri. Kamu harus menyatukan mereka tanpa kehilangan kendali.',
          question: 'Bagaimana kamu mengoordinasikan?',
          options: [
            { id: 'protokol', label: 'Buat protokol bersama, pembagian tugas, dan satu pintu komunikasi.', result: 'Koordinasi jelas. Data dan kewenangan tidak tumpang tindih.', strategi: 2, integritas: 1 },
            { id: 'dominan', label: 'Ambil alih semua urusan agar cepat dan seragam.', result: 'Gerak cepat. Namun institusi lain merasa dilewati dan kerja sama melemah.', strategi: 2, integritas: 0 },
            { id: 'pasif', label: 'Biarkan setiap institusi bekerja sendiri agar tidak ada konflik.', result: 'Tidak ada gesekan. Namun data terpecah dan celah hukum terbuka.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kebocoran', label: 'Adegan 09', title: 'Kebocoran', place: 'Ruang Aman · Organizing', time: 'Hari 2106 · 16.40',
          text: 'Draf strategi muncul di media. Hanya lima orang yang tahu isinya. Salah satunya mungkin membocorkan, atau ada sistem yang tidak aman. Kamu harus melindungi perkara tanpa menuduh tanpa bukti.',
          question: 'Bagaimana kamu menangani kebocoran?',
          options: [
            { id: 'audit', label: 'Batasi akses, audit jejak dokumen, dan lakukan pemeriksaan internal.', result: 'Sumber kebocoran terlihat. Tim tetap bekerja tanpa saling curiga.', strategi: 2, integritas: 1 },
            { id: 'bersih', label: 'Ganti seluruh tim agar kebocoran berhenti.', result: 'Kebocoran mungkin berhenti. Namun perkara kehilangan pengetahuan dan waktu.', strategi: 2, integritas: 0 },
            { id: 'tuding', label: 'Tuding anggota yang paling kritis sebagai pembocor.', result: 'Publik puas. Namun tanpa bukti, tim hancur dan kebocoran tetap berjalan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'whistle', label: 'Adegan 10', title: 'Whistleblower', place: 'Ruang Perlindungan · Organizing', time: 'Hari 2107 · 09.50',
          text: 'Arif, mantan pejabat keuangan proyek, membawa salinan transfer dan jadwal pertemuan. Ia takut kehilangan pekerjaan dan nyawa keluarganya. Tanpa dia, rantai mark-up sulit dibuktikan.',
          question: 'Bagaimana kamu mengelola whistleblower?',
          options: [
            { id: 'lindungi', label: 'Berikan perlindungan, jaga identitas, dan uji informasinya.', result: 'Arif merasa aman. Informasinya bisa diuji tanpa membahayakan dirinya.', strategi: 2, integritas: 1 },
            { id: 'manfaat', label: 'Gunakan informasinya, tetapi tunda perlindungan sampai perkara naik.', result: 'Informasi didapat. Namun Arif dan keluarganya rentan diancam.', strategi: 2, integritas: 0 },
            { id: 'buka', label: 'Umumkan peran Arif agar publik melindunginya.', result: 'Publik simpati. Namun identitasnya terbuka dan nyawanya terancam.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 11', title: 'Tekanan', place: 'Ruang Jaksa Agung · Actuating', time: 'Hari 2110 · 19.20',
          text: 'Seorang menteri menelepon: proyek strategis tidak boleh terganggu. Seorang pengurus partai menawarkan “kesepahaman” agar anggaran kejaksaan aman. Tidak ada tawaran yang tertulis. Kamu harus memutuskan bagaimana menghadapi tekanan.',
          question: 'Bagaimana kamu merespons tekanan?',
          options: [
            { id: 'batas', label: 'Catat kontak, tolak intervensi, dan buka jalur resmi untuk keberatan.', result: 'Batas jelas. Tekanan tidak mengubah arah perkara dan jejaknya tercatat.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi diam-diam agar anggaran dan proyek tetap aman.', result: 'Anggaran aman. Namun kompromi bawah meja melemahkan independensi.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang menteri di media agar publik melihat keberanian.', result: 'Publik mendukung. Namun konflik terbuka bisa mengorbankan perkara dan institusi.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'media', label: 'Adegan 12', title: 'Media', place: 'Ruang Pers · Actuating', time: 'Hari 2111 · 11.00',
          text: 'Puluhan wartawan menunggu. Publik ingin nama, angka, dan janji. Tersangka belum diadili, saksi belum aman, dan berkas belum lengkap. Kamu harus berbicara tanpa merusak proses.',
          question: 'Bagaimana kamu mengelola komunikasi publik?',
          options: [
            { id: 'fakta', label: 'Sampaikan fakta yang terverifikasi, batas penyelidikan, dan asas praduga tak bersalah.', result: 'Publik mendapat kejelasan. Proses hukum dan saksi tetap terlindungi.', strategi: 2, integritas: 1 },
            { id: 'dramatis', label: 'Umumkan nama besar dan janji hukuman maksimal.', result: 'Media senang. Namun janji dan nama yang belum terbukti merusak perkara.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tolak semua pertanyaan sampai perkara selesai.', result: 'Tidak ada salah bicara. Namun publik mengisi kekosongan dengan rumor.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'konflik', label: 'Adegan 13', title: 'Konflik', place: 'Ruang Rapat · Actuating', time: 'Hari 2113 · 15.30',
          text: 'Dua direktur berdebat keras. Satu ingin menahan pengusaha sekarang; satu ingin menunggu agar rantai korporasi terbuka. Keduanya punya alasan. Tim menunggu keputusanmu.',
          question: 'Bagaimana kamu memimpin keputusan?',
          options: [
            { id: 'dengar', label: 'Dengar kedua argumen, uji risiko, lalu putuskan dengan alasan tertulis.', result: 'Keputusan diterima karena prosesnya terbuka dan alasannya jelas.', strategi: 2, integritas: 1 },
            { id: 'paksa', label: 'Potong perdebatan dan pilih opsi yang paling cepat.', result: 'Rapat selesai. Namun tim merasa tidak didengar dan resistensi muncul.', strategi: 2, integritas: 0 },
            { id: 'biarkan', label: 'Biarkan keduanya berjalan sendiri agar tidak memihak.', result: 'Tidak ada konfrontasi. Namun perkara berjalan tanpa arah dan saling bertabrakan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'diskresi', label: 'Adegan 14', title: 'Diskresi', place: 'Ruang Keputusan · Actuating', time: 'Hari 2115 · 09.10',
          text: 'Ada pelanggaran administrasi kecil yang bisa diselesaikan tanpa pidana, dan ada korupsi besar yang harus dituntut. Pasal 35 ayat (1) huruf c memberi ruang mengesampingkan perkara demi kepentingan umum, tetapi bukan kebebasan tanpa batas.',
          question: 'Bagaimana kamu menggunakan diskresi?',
          options: [
            { id: 'batas', label: 'Gunakan diskresi hanya untuk perkara kecil, dengan alasan tertulis dan pengawasan.', result: 'Sumber daya fokus ke korupsi besar. Keputusan bisa dipertanggungjawabkan.', strategi: 2, integritas: 1 },
            { id: 'damai', label: 'Tawarkan penyelesaian damai kepada korporasi agar aset cepat kembali.', result: 'Aset cepat. Namun korupsi bukan objek denda damai sembarangan; risiko hukum besar.', strategi: 2, integritas: 0 },
            { id: 'semua', label: 'Tolak semua diskresi dan tuntut setiap pelanggaran sekecil apa pun.', result: 'Terlihat tegas. Namun sumber daya habis dan perkara besar kehilangan fokus.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'krisis', label: 'Adegan 15', title: 'Krisis', place: 'Ruang Krisis · Actuating', time: 'Hari 2117 · 22.40',
          text: 'Arif menarik keterangannya. Ia mengaku diancam. Media menyebut perkara runtuh. Dua saksi lain mulai ragu. Kamu harus memimpin dalam ketidakpastian, bukan menunggu kepastian yang tidak datang.',
          question: 'Apa keputusan krisismu?',
          options: [
            { id: 'lindungi', label: 'Amankan Arif, uji ulang keterangan, dan cari corroborasi lain.', result: 'Keterangan diperbaiki dengan bukti pendukung. Krisis tidak menghapus perkara.', strategi: 2, integritas: 1 },
            { id: 'tahan', label: 'Tahan Arif karena keterangannya berubah.', result: 'Ada tindakan tegas. Namun saksi lain makin takut dan perkara kehilangan kepercayaan.', strategi: 2, integritas: 0 },
            { id: 'bocor', label: 'Sebarkan rekaman tekanan agar publik marah dan mendukungmu.', result: 'Dukungan publik naik. Namun prosedur dan keselamatan saksi dikorbankan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'monitor', label: 'Adegan 16', title: 'Monitoring', place: 'Ruang Monitoring · Controlling', time: 'Hari 2125 · 08.20',
          text: 'Perkara berjalan, tetapi indikatornya belum jelas. Apakah keberhasilan diukur dari tersangka, aset yang kembali, atau kepercayaan publik? Kamu harus memilih ukuran yang tidak mendorong tim mengejar angka semata.',
          question: 'Bagaimana kamu mengendalikan kinerja?',
          options: [
            { id: 'dashboard', label: 'Pasang dashboard kasus, aset, tenggat, dan risiko; tinjau mingguan.', result: 'Masalah terlihat lebih awal. Keputusan korektif bisa diambil sebelum krisis.', strategi: 2, integritas: 1 },
            { id: 'tangkap', label: 'Ukur keberhasilan hanya dari jumlah tersangka yang ditahan.', result: 'Angka cepat naik. Namun kualitas bukti dan pemulihan aset terabaikan.', strategi: 2, integritas: 0 },
            { id: 'bebas', label: 'Biarkan tim bekerja tanpa indikator agar tidak tertekan.', result: 'Tim merasa bebas. Namun kamu tidak tahu apakah perkara maju atau mandek.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'audit', label: 'Adegan 17', title: 'Audit Internal', place: 'Ruang Audit Internal · Controlling', time: 'Hari 2127 · 14.10',
          text: 'Audit internal menemukan kebocoran dokumen dan penggunaan anggaran yang tidak efisien. Salah satu anggota tim adalah anak buah lama direktur. Kamu harus menindak tanpa membuat audit menjadi alat balas dendam.',
          question: 'Bagaimana kamu menindak hasil audit?',
          options: [
            { id: 'audit', label: 'Tindak lanjuti temuan secara independen, transparan, dan sesuai prosedur.', result: 'Akuntabilitas berjalan. Tim melihat aturan berlaku untuk semua.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup temuan agar perkara tidak terganggu.', result: 'Perkara aman sementara. Namun kebocoran dan budaya impunitas berlanjut.', strategi: 2, integritas: 0 },
            { id: 'buka', label: 'Umumkan nama pelanggar ke publik sebelum proses internal selesai.', result: 'Publik puas. Namun prosedur dan hak individu dilanggar.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'evaluasi', label: 'Adegan 18', title: 'Evaluasi', place: 'Ruang Evaluasi · Controlling', time: 'Hari 2140 · 10.00',
          text: 'Perkara memasuki tahap akhir. Ada kemenangan, tetapi juga biaya: tim kelelahan, satu saksi trauma, dan proyek sempat berhenti. Evaluasi harus melihat hasil, proses, dan dampak yang tidak direncanakan.',
          question: 'Bagaimana kamu mengevaluasi?',
          options: [
            { id: 'evaluasi', label: 'Ukur hasil, proses, dampak, dan kesejahteraan tim; catat pelajaran.', result: 'Keberhasilan dan biaya terlihat. Keputusan berikutnya lebih baik.', strategi: 2, integritas: 1 },
            { id: 'menang', label: 'Fokus pada putusan menang dan abaikan biaya proses.', result: 'Laporan bagus. Namun kelelahan dan dampak buruk menumpuk.', strategi: 2, integritas: 0 },
            { id: 'salahkan', label: 'Cari satu orang untuk disalahkan atas semua kekurangan.', result: 'Ada kambing hitam. Namun pembelajaran institusi hilang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'reformasi', label: 'Adegan 19', title: 'Reformasi', place: 'Ruang Reformasi · Controlling', time: 'Hari 2150 · 09.30',
          text: 'Kasus ini membuka celah lama: pengadaan tanpa uji publik, whistleblower tanpa perlindungan, dan karier yang tidak berbasis kinerja. Kamu bisa membuat perubahan nyata atau sekadar konferensi pers.',
          question: 'Apa yang kamu reformasi?',
          options: [
            { id: 'reformasi', label: 'Perbaiki SOP, perlindungan whistleblower, audit, dan pipeline kepemimpinan.', result: 'Perubahan menyentuh sistem, bukan hanya satu perkara.', strategi: 2, integritas: 1 },
            { id: 'citra', label: 'Fokus pada kampanye citra dan slogan baru.', result: 'Publik melihat gerakan. Namun praktik lama tetap berjalan.', strategi: 2, integritas: 0 },
            { id: 'seremonial', label: 'Buat acara besar tanpa mengubah prosedur.', result: 'Sorotan media tinggi. Namun celah yang sama akan terulang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 20', title: 'Berkas Emas', place: 'Ruang Jaksa Agung · Controlling', time: 'Hari 2200 · 17.00',
          text: 'Di meja ada tiga berkas akhir. Satu memulihkan negara dan kepercayaan; satu menang secara teknis tetapi meninggalkan luka; satu menjaga integritas tanpa strategi yang cukup. Di luar, publik menunggu apakah kepemimpinan berarti sesuatu.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'negarawan', label: 'Pulihkan aset, tegakkan hukum, lindungi tim, dan reformasi sistem.', result: 'Keputusan tidak sempurna, tetapi negara, korban, dan institusi bergerak bersama.', strategi: 2, integritas: 1 },
            { id: 'teknokrat', label: 'Menangkan perkara sekuat mungkin, meski biaya manusia dan kepercayaan tinggi.', result: 'Hasil terlihat. Namun kepemimpinan kehilangan dimensi manusia.', strategi: 2, integritas: 0 },
            { id: 'populis', label: 'Utamakan dukungan publik, meski bukti dan sistem belum siap.', result: 'Publik bersorak. Namun keputusan rapuh dan institusi menanggung akibatnya.', strategi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'negarawan', title: 'Keputusan Negarawan', text: 'Aset kembali, pelaku dihukum, saksi dilindungi, dan sistem diperbaiki. Tidak semua tekanan hilang, tetapi keputusanmu bisa dipertanggungjawabkan kepada hukum dan publik. Kepemimpinan bukan soal selalu benar, tetapi berani memikul akibat.' },
        { id: 'teknokrat', title: 'Kemenangan Teknokratik', text: 'Perkara selesai dengan angka dan putusan yang mengesankan. Namun tim kelelahan, saksi merasa dipakai, dan kepercayaan publik tidak pulih. Kamu menang di atas kertas, tetapi kehilangan makna kepemimpinan.' },
        { id: 'populis', title: 'Keputusan Populis', text: 'Publik mendukung karena kamu berdiri di depan. Namun bukti, sistem, dan institusi tidak cukup kuat menopang keputusan itu. Ombak dukungan surut, dan celah lama kembali terbuka.' }
      ],
      disclaimer: 'Berkas Emas: Ruang Keputusan adalah cerita fiktif untuk edukasi hukum dan manajemen. Tidak merujuk orang, perusahaan, atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'rantai_keputusan', title: 'Berkas Simulasi: Rantai Keputusan', color: 'Emas', bidang: 'Kepemimpinan · Manajemen Berjenjang',
      kicker: 'Berkas Lanjutan XXVII · Eselon IV–I & POAC',
      intro: 'Satu laporan kecil tentang pengadaan alat kesehatan Rp7,8 miliar naik dari meja Kasi Pidsus ke Kajari, Kajati, Jaksa Agung Muda, sampai Jaksa Agung. Di setiap eselon, POAC berubah bentuk: rencana menjadi kebijakan, delegasi menjadi mandat, kendali menjadi akuntabilitas publik. Dua puluh satu adegan menguji apakah rantai keputusan bisa utuh dari bawah sampai puncak.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'integritas'],
      axisLabels: ['Strategi', 'Integritas'],
      scenes: [
        {
          id: 'kasi_plan', label: 'Adegan 01', title: 'Laporan Kecil', place: 'Kejaksaan Negeri · Eselon IV · Planning', time: 'Hari 2301 · 08.10',
          text: 'Kamu Kasi Pidsus di Kejaksaan Negeri Nusa Karya. Laporan masyarakat menyebut mark-up alat kesehatan Rp7,8 miliar di RSUD. Bukti masih tipis: salinan kontrak, faktur, dan satu nama vendor. Pasal 8 ayat (2) UU Kejaksaan menempatkan tugasmu dalam saluran hierarki.',
          question: 'Apa rencana pertamamu?',
          options: [
            { id: 'rencana', label: 'Verifikasi dokumen, tetapkan ruang lingkup, dan susun rencana penyelidikan.', result: 'Ruang lingkup jelas. Tim tahu bukti apa yang harus dicari dan kapan harus naik.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup laporan karena nilainya kecil dan buktinya belum lengkap.', result: 'Beban berkurang. Namun pola mark-up yang lebih besar tidak pernah terlihat.', strategi: 2, integritas: 0 },
            { id: 'besar', label: 'Umumkan kasus besar ke media sebelum ada verifikasi.', result: 'Perhatian publik naik. Namun klaim awal tanpa bukti merusak kredibilitas.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kasi_org', label: 'Adegan 02', title: 'Tiga Orang', place: 'Ruang Kasi · Eselon IV · Organizing', time: 'Hari 2301 · 13.20',
          text: 'Timmu hanya tiga orang. Salah satunya punya kerabat di RSUD. Kamu harus membagi peran, memeriksa konflik kepentingan, dan memastikan tidak ada tugas yang menumpuk pada satu orang.',
          question: 'Bagaimana kamu menyusun tim kecil?',
          options: [
            { id: 'peran', label: 'Tetapkan peran, periksa konflik kepentingan, dan buat jalur laporan.', result: 'Tiga orang bekerja jelas. Konflik kepentingan tidak menjadi celah.', strategi: 2, integritas: 1 },
            { id: 'sendiri', label: 'Kerjakan semua sendiri agar tidak ada kebocoran.', result: 'Kontrol penuh. Namun kamu menjadi bottleneck dan kelelahan menurunkan kualitas.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Bagi tugas tanpa memeriksa konflik kepentingan.', result: 'Pekerjaan cepat. Namun risiko kebocoran dan konflik kepentingan meningkat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kasi_act', label: 'Adegan 03', title: 'Langkah Pertama', place: 'RSUD Nusa Karya · Eselon IV · Actuating', time: 'Hari 2302 · 09.40',
          text: 'Di RSUD, dokumen pengadaan disimpan di tiga ruangan. Seorang staf bersedia bicara jika identitasnya dilindungi. Inspektorat daerah menawarkan data, tetapi meminta kasus tidak “dibesar-besarkan”.',
          question: 'Apa tindakan pertamamu?',
          options: [
            { id: 'amankan', label: 'Amankan dokumen, lindungi saksi, dan koordinasikan data dengan inspektorat.', result: 'Bukti dan saksi terjaga. Data inspektorat memperkuat awal penyelidikan.', strategi: 2, integritas: 1 },
            { id: 'sita', label: 'Sita semua dokumen tanpa mencatat asal dan rantai kustodi.', result: 'Dokumen berpindah. Namun keaslian dan urutannya sulit dibuktikan.', strategi: 2, integritas: 0 },
            { id: 'bocor', label: 'Bocorkan temuan ke media agar inspektorat bergerak.', result: 'Publik menekan. Namun saksi dan bukti menjadi terbuka.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kasi_ctrl', label: 'Adegan 04', title: 'Catatan Harian', place: 'Ruang Berkas · Eselon IV · Controlling', time: 'Hari 2303 · 16.30',
          text: 'Berkas mulai menebal. Ada tenggat, barang bukti, dan temuan yang mengarah ke vendor lain. Kamu harus mengendalikan mutu berkas sebelum menaikkannya ke Kajari.',
          question: 'Bagaimana kamu mengendalikan berkas?',
          options: [
            { id: 'catat', label: 'Buat catatan kasus, tinjau kelengkapan, dan naikkan saat ambang bukti terpenuhi.', result: 'Berkas terkendali. Eskalasi punya dasar dan tidak terburu-buru.', strategi: 2, integritas: 1 },
            { id: 'tumpuk', label: 'Tumpuk berkas sampai menumpuk, baru disusun saat diminta.', result: 'Pekerjaan terasa ringan. Namun tenggat dan mutu bukti kacau.', strategi: 2, integritas: 0 },
            { id: 'abaikan', label: 'Abaikan catatan karena yang penting sudah ada satu saksi.', result: 'Ada saksi. Namun tanpa kendali berkas, celah bukti tidak terlihat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajari_plan', label: 'Adegan 05', title: 'Naik Level', place: 'Kejaksaan Negeri · Eselon III · Planning', time: 'Hari 2310 · 08.00',
          text: 'Kamu kini Kajari. Berkas dari Kasi menunjukkan vendor yang sama dipakai di tiga puskesmas dan satu dinas. Nilainya naik menjadi Rp120 miliar. Kamu harus memutuskan apakah kasus tetap lokal atau naik ke tingkat provinsi.',
          question: 'Bagaimana kamu merencanakan eskalasi?',
          options: [
            { id: 'eskalasi', label: 'Verifikasi lintas lokasi, susun rencana, dan siapkan eskalasi ke Kajati.', result: 'Pola lintas lokasi terlihat. Eskalasi punya dasar dan sumber daya.', strategi: 2, integritas: 1 },
            { id: 'lokal', label: 'Tahan kasus di tingkat lokal agar tidak menarik perhatian.', result: 'Kontrol lokal kuat. Namun jaringan yang lebih besar tetap aman.', strategi: 2, integritas: 0 },
            { id: 'besar', label: 'Naikkan ke provinsi tanpa verifikasi agar cepat ditangani.', result: 'Kasus terlihat besar. Namun berkas yang belum matang bisa dikembalikan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajari_org', label: 'Adegan 06', title: 'Satuan Tugas', place: 'Ruang Kajari · Eselon III · Organizing', time: 'Hari 2310 · 13.10',
          text: 'Kamu membentuk satuan tugas dengan Kasi Pidsus, Kasi Intel, dan staf audit. Ada yang ingin langsung menahan tersangka; ada yang ingin menunggu. Kamu harus membagi kewenangan dan menjaga rentang kendali.',
          question: 'Bagaimana kamu menyusun satuan tugas?',
          options: [
            { id: 'struktur', label: 'Tetapkan struktur, wakil, jalur laporan, dan batas kewenangan.', result: 'Tim bergerak dengan arah jelas. Kamu tetap memegang kendali strategis.', strategi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di kamu agar seragam.', result: 'Kontrol ketat. Namun tim menunggu dan kehilangan inisiatif.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Biarkan setiap kasi bekerja sendiri tanpa koordinasi.', result: 'Tidak ada gesekan. Namun tugas tumpang tindih dan bukti terpecah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajari_act', label: 'Adegan 07', title: 'Tekanan Lokal', place: 'Ruang Kajari · Eselon III · Actuating', time: 'Hari 2312 · 18.20',
          text: 'Seorang pejabat daerah meminta kasus diselesaikan “secara kekeluargaan”. Media lokal mulai memberitakan. Dua saksi mempertanyakan keselamatan mereka. Kamu harus memimpin di tengah tekanan.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat permintaan, tolak intervensi, dan pastikan perlindungan saksi.', result: 'Batas jelas. Tekanan tidak mengubah arah dan saksi merasa aman.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi agar kasus tidak melebar ke pejabat lain.', result: 'Konflik lokal mereda. Namun jaringan dan keadilan korban dikorbankan.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang pejabat itu di media agar publik mendukung.', result: 'Dukungan publik naik. Namun proses hukum dan saksi menjadi rentan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajari_ctrl', label: 'Adegan 08', title: 'Berkas Naik', place: 'Ruang Berkas · Eselon III · Controlling', time: 'Hari 2315 · 10.00',
          text: 'Berkas akan dikirim ke Kajati. Kamu harus memastikan bukti, surat, dan analisis hukum lengkap. Ada tekanan agar berkas cepat dikirim, tetapi satu dokumen kunci belum dilegalisasi.',
          question: 'Bagaimana kamu mengendalikan mutu berkas?',
          options: [
            { id: 'uji', label: 'Uji kelengkapan, legal review, dan kirim setelah dokumen kunci lengkap.', result: 'Berkas matang. Kajati menerima dasar yang bisa diuji.', strategi: 2, integritas: 1 },
            { id: 'kirim', label: 'Kirim sekarang agar cepat, lengkapi dokumen belakangan.', result: 'Cepat. Namun berkas bisa dikembalikan dan waktu terbuang.', strategi: 2, integritas: 0 },
            { id: 'tahan', label: 'Tahan berkas agar kasus tidak naik ke provinsi.', result: 'Kasus tetap lokal. Namun jaringan lebih besar tidak tersentuh.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajati_plan', label: 'Adegan 09', title: 'Provinsi', place: 'Kejaksaan Tinggi · Eselon II · Planning', time: 'Hari 2320 · 08.30',
          text: 'Kamu kini Kajati. Berkas menunjukkan pola lintas kabupaten: vendor yang sama, konsultan yang sama, dan rekening yang bertemu di satu perusahaan. Nilainya Rp1,2 triliun. Kamu harus menyusun strategi provinsi tanpa kehilangan detail lokal.',
          question: 'Bagaimana kamu menyusun strategi?',
          options: [
            { id: 'peta', label: 'Petakan korporasi, aset, yurisdiksi, dan pola lintas kabupaten.', result: 'Gambaran provinsi terlihat. Strategi punya dasar dan prioritas.', strategi: 2, integritas: 1 },
            { id: 'satu', label: 'Fokus pada satu kabupaten agar cepat ada hasil.', result: 'Hasil cepat. Namun jaringan provinsi dan aset tetap aman.', strategi: 2, integritas: 0 },
            { id: 'publik', label: 'Bangun tekanan publik lebih dulu, baru susun strategi.', result: 'Dukungan publik naik. Namun arah dan bukti belum siap.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajati_org', label: 'Adegan 10', title: 'Koordinasi Vertikal', place: 'Ruang Koordinasi · Eselon II · Organizing', time: 'Hari 2321 · 10.00',
          text: 'Kamu harus mengoordinasikan Kajari, kepolisian, audit, dan mitra internasional. Setiap institusi punya kepentingan. Kamu juga harus menjaga agar Kajari tidak merasa dikendalikan dari jauh.',
          question: 'Bagaimana kamu mengoordinasikan?',
          options: [
            { id: 'protokol', label: 'Buat protokol bersama, pembagian tugas, dan satu pintu komunikasi.', result: 'Koordinasi jelas. Kajari tetap punya ruang, kendali provinsi terjaga.', strategi: 2, integritas: 1 },
            { id: 'ambil', label: 'Ambil alih semua perkara Kajari agar seragam.', result: 'Kontrol kuat. Namun Kajari kehilangan kepemilikan dan inisiatif.', strategi: 2, integritas: 0 },
            { id: 'pasif', label: 'Biarkan Kajari bekerja sendiri agar tidak ada konflik.', result: 'Tidak ada gesekan. Namun data dan strategi terpecah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajati_act', label: 'Adegan 11', title: 'Krisis Provinsi', place: 'Ruang Krisis · Eselon II · Actuating', time: 'Hari 2324 · 21.10',
          text: 'Draf strategi bocor. Seorang saksi menarik keterangan setelah diancam. Media provinsi menyebut kasus “politik”. Kamu harus memimpin krisis tanpa kehilangan saksi dan kepercayaan publik.',
          question: 'Apa keputusan krisismu?',
          options: [
            { id: 'krisis', label: 'Lindungi saksi, audit kebocoran, dan komunikasikan fakta terverifikasi.', result: 'Saksi aman dan kebocoran tertelusur. Publik mendapat kejelasan.', strategi: 2, integritas: 1 },
            { id: 'tahan', label: 'Tahan saksi karena keterangannya berubah.', result: 'Ada tindakan tegas. Namun saksi lain makin takut.', strategi: 2, integritas: 0 },
            { id: 'bocor', label: 'Sebarkan rekaman tekanan agar publik marah dan mendukung.', result: 'Dukungan publik naik. Namun prosedur dan keselamatan saksi dikorbankan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kajati_ctrl', label: 'Adegan 12', title: 'Kinerja', place: 'Ruang Monitoring · Eselon II · Controlling', time: 'Hari 2327 · 14.40',
          text: 'Perkara berjalan di banyak kabupaten. Kamu perlu indikator yang mengukur bukti, aset, dan waktu, bukan hanya jumlah tersangka. Anggaran terbatas dan tim mulai lelah.',
          question: 'Bagaimana kamu mengendalikan kinerja?',
          options: [
            { id: 'dashboard', label: 'Pasang dashboard kasus, aset, tenggat, dan risiko; tinjau mingguan.', result: 'Masalah terlihat lebih awal. Keputusan korektif bisa diambil.', strategi: 2, integritas: 1 },
            { id: 'angka', label: 'Ukur keberhasilan dari jumlah tersangka yang ditahan.', result: 'Angka cepat naik. Namun kualitas bukti dan aset terabaikan.', strategi: 2, integritas: 0 },
            { id: 'bebas', label: 'Biarkan tim bekerja tanpa indikator agar tidak tertekan.', result: 'Tim merasa bebas. Namun kamu tidak tahu apakah perkara maju.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'jam_plan', label: 'Adegan 13', title: 'Nasional', place: 'Kejaksaan Agung · Eselon I · Planning', time: 'Hari 2340 · 08.20',
          text: 'Kamu kini Jaksa Agung Muda Pidana Khusus. Kasus ini menyentuh perusahaan pelat merah, mitra asing, dan aset di tiga negara. Nilainya Rp1,2 triliun. Strategi tidak bisa lagi hanya soal satu provinsi.',
          question: 'Bagaimana kamu menyusun strategi nasional?',
          options: [
            { id: 'strategi', label: 'Susun teori kasus, peta aset, yurisdiksi, dan prioritas penuntutan.', result: 'Strategi nasional punya arah. Setiap bidang tahu kontribusinya.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Kejar aktor politik paling besar lebih dulu, apa pun biayanya.', result: 'Publik melihat keberanian. Namun bukti dan waktu bisa habis.', strategi: 2, integritas: 0 },
            { id: 'narasi', label: 'Bangun narasi publik lebih dulu, lalu cari bukti yang cocok.', result: 'Cerita kuat. Namun bukti yang dipaksakan patah di persidangan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'jam_org', label: 'Adegan 14', title: 'Tim Lintas Bidang', place: 'Ruang Rapat Pimpinan · Eselon I · Organizing', time: 'Hari 2341 · 10.10',
          text: 'Kamu membentuk tim lintas bidang: pidsus, intelijen, pengawasan, dan pemulihan aset. Ada ego sektoral, konflik kepentingan, dan permintaan kewenangan penuh. Kamu harus menyusun mandat yang jelas.',
          question: 'Bagaimana kamu menyusun tim?',
          options: [
            { id: 'mandat', label: 'Tetapkan mandat, peran, pemisahan fungsi, dan jalur laporan.', result: 'Tim bekerja dengan batas jelas. Ego sektoral tidak menjadi penghalang.', strategi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di kamu agar tidak ada penyimpangan.', result: 'Kontrol ketat. Namun kamu menjadi hambatan dan tim pasif.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Biarkan setiap bidang bekerja tanpa mandat tertulis.', result: 'Tim bergerak. Namun tanpa batas, konflik dan kebocoran muncul.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'jam_act', label: 'Adegan 15', title: 'Tekanan Nasional', place: 'Ruang JAM Pidsus · Eselon I · Actuating', time: 'Hari 2343 · 19.30',
          text: 'Seorang menteri meminta proyek tidak terganggu. Seorang pengurus partai menawarkan “kesepahaman”. Media nasional menunggu. Kamu harus menjaga independensi tanpa kehilangan dukungan institusi.',
          question: 'Bagaimana kamu merespons tekanan?',
          options: [
            { id: 'batas', label: 'Catat kontak, tolak intervensi, dan buka jalur resmi untuk keberatan.', result: 'Batas jelas. Tekanan tidak mengubah arah dan jejaknya tercatat.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi diam-diam agar anggaran dan proyek tetap aman.', result: 'Anggaran aman. Namun kompromi bawah meja melemahkan independensi.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang menteri di media agar publik melihat keberanian.', result: 'Publik mendukung. Namun konflik terbuka bisa mengorbankan perkara.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'jam_ctrl', label: 'Adegan 16', title: 'Dashboard Nasional', place: 'Ruang Monitoring · Eselon I · Controlling', time: 'Hari 2346 · 09.00',
          text: 'Perkara berjalan di banyak wilayah. Kamu perlu indikator yang mengukur bukti, aset, waktu, dan dampak. Kamu juga harus mengaudit tim sendiri tanpa membuat mereka defensif.',
          question: 'Bagaimana kamu mengendalikan?',
          options: [
            { id: 'monitor', label: 'Gunakan dashboard, audit internal, dan evaluasi berkala.', result: 'Masalah terlihat lebih awal. Keputusan korektif bisa diambil.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup temuan internal agar perkara tidak terganggu.', result: 'Perkara aman sementara. Namun impunitas dan kebocoran berlanjut.', strategi: 2, integritas: 0 },
            { id: 'buka', label: 'Umumkan nama pelanggar sebelum proses internal selesai.', result: 'Publik puas. Namun prosedur dan hak individu dilanggar.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'ja_plan', label: 'Adegan 17', title: 'Kebijakan', place: 'Ruang Jaksa Agung · Jaksa Agung · Planning', time: 'Hari 2360 · 08.00',
          text: 'Kamu kini Jaksa Agung. Kasus ini bukan lagi satu perkara, tetapi ujian kebijakan: seberapa jauh penuntutan, seberapa cepat pemulihan aset, dan seberapa besar ruang diskresi yang boleh diberikan. Pasal 35 ayat (1) huruf a menempatkan kebijakan penegakan hukum di tanganmu.',
          question: 'Apa kebijakan yang kamu tetapkan?',
          options: [
            { id: 'kebijakan', label: 'Tetapkan prioritas, batas diskresi, indikator, dan mekanisme akuntabilitas.', result: 'Kebijakan jelas. Perkara dan institusi bergerak dalam arah yang sama.', strategi: 2, integritas: 1 },
            { id: 'politis', label: 'Sesuaikan kebijakan dengan kepentingan politik yang paling kuat.', result: 'Tekanan mereda. Namun independensi dan kepercayaan publik rusak.', strategi: 2, integritas: 0 },
            { id: 'populis', label: 'Ikuti tuntutan publik agar terlihat tegas, meski sistem belum siap.', result: 'Dukungan naik. Namun kebijakan rapuh dan sulit dipertanggungjawabkan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'ja_org', label: 'Adegan 18', title: 'Struktur Kejaksaan', place: 'Ruang Reformasi · Jaksa Agung · Organizing', time: 'Hari 2362 · 10.20',
          text: 'Kasus ini membuka celah lama: karier tidak berbasis kinerja, pengawasan lemah, dan whistleblower tidak terlindungi. Pasal 9B ayat (1) menuntut karier, promosi, dan penilaian kinerja yang terbuka, profesional, dan akuntabel.',
          question: 'Apa yang kamu ubah?',
          options: [
            { id: 'reformasi', label: 'Perbaiki karier, pengawasan, whistleblower, dan pipeline kepemimpinan.', result: 'Perubahan menyentuh sistem dan menyiapkan pemimpin berikutnya.', strategi: 2, integritas: 1 },
            { id: 'citra', label: 'Fokus pada kampanye citra dan slogan reformasi.', result: 'Publik melihat gerakan. Namun praktik lama tetap berjalan.', strategi: 2, integritas: 0 },
            { id: 'seremonial', label: 'Buat acara besar tanpa mengubah prosedur.', result: 'Sorotan media tinggi. Namun celah yang sama akan terulang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'ja_act', label: 'Adegan 19', title: 'Keputusan Akhir', place: 'Ruang Jaksa Agung · Jaksa Agung · Actuating', time: 'Hari 2365 · 09.10',
          text: 'Ada permintaan agar kasus diselesaikan dengan “denda damai” dan ada tuntutan agar semua pelaku dituntut maksimal. Pasal 35 ayat (1) huruf c memberi ruang mengesampingkan perkara demi kepentingan umum; huruf k memberi denda damai hanya untuk tindak pidana ekonomi tertentu.',
          question: 'Bagaimana kamu memutuskan?',
          options: [
            { id: 'batas', label: 'Gunakan diskresi secara terbatas, tertulis, dan diawasi; fokus pada korupsi besar dan aset.', result: 'Keputusan punya dasar. Diskresi tidak menjadi jalan bebas.', strategi: 2, integritas: 1 },
            { id: 'damai', label: 'Terima denda damai untuk korupsi agar aset cepat kembali.', result: 'Aset cepat. Namun korupsi bukan objek denda damai sembarangan; dasar hukumnya rapuh.', strategi: 2, integritas: 0 },
            { id: 'semua', label: 'Tolak semua diskresi dan tuntut setiap pelaku seberat mungkin.', result: 'Terlihat tegas. Namun sumber daya habis dan keadilan bisa menjadi seragam.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'ja_ctrl', label: 'Adegan 20', title: 'Warisan', place: 'Ruang Laporan Publik · Jaksa Agung · Controlling', time: 'Hari 2380 · 14.00',
          text: 'Perkara selesai, tetapi warisannya belum. Kamu harus melaporkan hasil, mengakui kekurangan, dan memastikan perubahan bertahan setelah kamu tidak lagi menjabat.',
          question: 'Apa yang kamu tinggalkan?',
          options: [
            { id: 'warisan', label: 'Laporkan hasil, audit independen, dan dokumentasikan pelajaran institusi.', result: 'Akuntabilitas publik nyata. Perubahan punya dasar untuk bertahan.', strategi: 2, integritas: 1 },
            { id: 'citra', label: 'Bangun narasi keberhasilan tanpa mengakui kekurangan.', result: 'Citra bagus. Namun pembelajaran dan perbaikan berhenti.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tutup perkara tanpa laporan publik.', result: 'Tidak ada kontroversi. Namun publik kehilangan hak tahu.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 21', title: 'Berkas Rantai', place: 'Ruang Jaksa Agung · Puncak', time: 'Hari 2400 · 17.00',
          text: 'Di meja ada tiga berkas akhir. Satu menunjukkan rantai keputusan yang utuh dari Kasi sampai Jaksa Agung; satu efisien tetapi meninggalkan luka; satu penuh integritas tetapi rapuh karena strategi tidak cukup. Di luar, publik menunggu apakah setiap eselon benar-benar belajar.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'utuh', label: 'Jaga rantai keputusan, akuntabilitas, dan pembelajaran di setiap eselon.', result: 'Tidak semua sempurna, tetapi setiap tingkat memikul tanggung jawabnya.', strategi: 2, integritas: 1 },
            { id: 'efisien', label: 'Utamakan hasil cepat dan efisiensi, meski biaya manusia tinggi.', result: 'Rantai bergerak cepat. Namun kepercayaan dan keadilan terkikis.', strategi: 2, integritas: 0 },
            { id: 'rapuh', label: 'Pertahankan integritas tanpa membangun strategi dan kapasitas.', result: 'Niat baik terjaga. Namun rantai keputusan tidak mampu menahan tekanan.', strategi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'utuh', title: 'Rantai yang Utuh', text: 'Dari Kasi sampai Jaksa Agung, setiap eselon membuat keputusan yang bisa dijelaskan, didelegasikan, dan diaudit. Aset kembali, pelaku dihukum, saksi dilindungi, dan sistem diperbaiki. Rantai tidak sempurna, tetapi tidak ada mata yang hilang.' },
        { id: 'efisien', title: 'Rantai yang Efisien', text: 'Perkara bergerak cepat dan hasil terlihat. Namun efisiensi dibeli dengan kelelahan tim, saksi yang merasa dipakai, dan kepercayaan publik yang tidak pulih. Rantai berjalan, tetapi tidak semua mata memikul tanggung jawab.' },
        { id: 'rapuh', title: 'Rantai yang Rapuh', text: 'Setiap eselon berniat baik, tetapi strategi, kapasitas, dan pengendalian tidak cukup. Tekanan mematahkan rantai di titik terlemah. Integritas tanpa manajemen tidak cukup untuk menjaga keadilan.' }
      ],
      disclaimer: 'Berkas Simulasi: Rantai Keputusan adalah cerita fiktif untuk edukasi hukum dan manajemen. Tidak merujuk orang, perusahaan, atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'puncak_krisis', title: 'Berkas Emas: Puncak Krisis', color: 'Emas', bidang: 'Kepemimpinan · Manajemen Krisis',
      kicker: 'Berkas Lanjutan XXVIII · Jaksa Agung & POAC',
      intro: 'Pukul 03.00, data lima belas saksi bocor. Dua diancam, satu dirawat di rumah sakit. Seorang direktur dituding menjual data. Media menuntut pengunduran diri, mitra internasional mengancam menarik kerja sama, dan faksi internal saling menyalahkan. Sebagai Jaksa Agung, kamu harus memimpin krisis yang menyerang kepercayaan, bukan hanya satu perkara. Dua puluh dua adegan menguji POAC di titik paling dingin: ketika semua orang menunggu keputusanmu.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'integritas'],
      axisLabels: ['Strategi', 'Integritas'],
      scenes: [
        {
          id: 'krisis', label: 'Adegan 01', title: 'Krisis Pukul 03.00', place: 'Ruang Krisis · Planning', time: 'Hari 2501 · 03.10',
          text: 'Lima belas identitas saksi bocor dari sistem internal. Dua saksi diancam, satu dirawat karena serangan panik. Log akses menunjukkan akun direktur Pidsus. Kamu harus mendefinisikan krisis sebelum orang lain mendefinisikannya untukmu.',
          question: 'Apa langkah pertama?',
          options: [
            { id: 'aktifkan', label: 'Aktifkan protokol krisis, amankan saksi, dan bekukan log akses.', result: 'Krisis terdefinisi. Nyawa dan bukti menjadi prioritas pertama.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup kantor dan hentikan semua komunikasi sampai jelas.', result: 'Kebocoran mungkin tertahan. Namun saksi dan publik merasa ditinggalkan.', strategi: 2, integritas: 0 },
            { id: 'umbar', label: 'Umumkan nama direktur sebagai pembocor sebelum audit.', result: 'Publik mendapat sosok yang bisa disalahkan. Namun proses dan keadilan rusak.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'peta', label: 'Adegan 02', title: 'Peta Pemangku Kepentingan', place: 'Ruang Rapat · Planning', time: 'Hari 2501 · 05.40',
          text: 'Ada saksi, keluarga saksi, direktur yang dituding, faksi internal, menteri, partai, media, mitra internasional, dan publik. Semua punya kepentingan, tetapi tidak semua punya pengaruh yang sama.',
          question: 'Bagaimana kamu memetakan pemangku kepentingan?',
          options: [
            { id: 'peta', label: 'Petakan kepentingan, pengaruh, risiko, dan saluran komunikasi.', result: 'Prioritas jelas. Kamu tahu siapa yang harus dilindungi dan siapa yang harus dihadapi.', strategi: 2, integritas: 1 },
            { id: 'presiden', label: 'Fokus hanya pada Presiden dan menteri.', result: 'Garis atas aman. Namun saksi, publik, dan mitra internasional terabaikan.', strategi: 2, integritas: 0 },
            { id: 'media', label: 'Fokus hanya pada media agar citra cepat pulih.', result: 'Sorotan naik. Namun akar masalah dan korban tidak tertangani.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'skenario', label: 'Adegan 03', title: 'Tiga Skenario', place: 'Ruang Strategi · Planning', time: 'Hari 2501 · 08.20',
          text: 'Tim menyiapkan tiga skenario: kebocoran terbatas, kebocoran sistemik, dan krisis kepercayaan nasional. Kamu tidak tahu mana yang akan terjadi. Kamu hanya bisa menyiapkan pemicu dan respons.',
          question: 'Bagaimana kamu merencanakan skenario?',
          options: [
            { id: 'skenario', label: 'Tetapkan skenario, pemicu, respons, dan cadangan sumber daya.', result: 'Tim siap menghadapi beberapa masa depan tanpa panik.', strategi: 2, integritas: 1 },
            { id: 'optimis', label: 'Anggap kebocoran bisa ditutup dalam sehari.', result: 'Rencana ringan. Namun jika meluas, institusi tidak punya cadangan.', strategi: 2, integritas: 0 },
            { id: 'panik', label: 'Evakuasi semua sistem dan hentikan semua perkara.', result: 'Risiko langsung turun. Namun keadilan dan layanan publik berhenti.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kriteria', label: 'Adegan 04', title: 'Kriteria Keputusan', place: 'Ruang Jaksa Agung · Planning', time: 'Hari 2501 · 10.30',
          text: 'Setiap keputusan punya biaya. Menahan direktur bisa mempercepat kepercayaan, tetapi berisiko melanggar prosedur. Menunggu audit bisa adil, tetapi publik bisa kehilangan sabar. Kamu harus menetapkan kriteria sebelum memilih.',
          question: 'Kriteria apa yang kamu pakai?',
          options: [
            { id: 'kriteria', label: 'Tetapkan kriteria hukum, etika, keselamatan saksi, dan kepercayaan publik.', result: 'Keputusan punya dasar yang bisa dijelaskan dan diuji.', strategi: 2, integritas: 1 },
            { id: 'cepat', label: 'Utamakan kecepatan agar krisis segera berakhir.', result: 'Krisis mereda. Namun keputusan cepat bisa salah dan mahal.', strategi: 2, integritas: 0 },
            { id: 'simpati', label: 'Ikuti suara publik paling keras.', result: 'Dukungan naik. Namun keadilan dan prosedur bisa dikorbankan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'komunikasi', label: 'Adegan 05', title: 'Strategi Komunikasi', place: 'Ruang Pers · Planning', time: 'Hari 2501 · 13.00',
          text: 'Publik ingin tahu siapa yang bocor dan apakah saksi aman. Saksi ingin identitasnya tidak makin terbuka. Mitra internasional ingin kepastian. Kamu harus berbicara tanpa memberi amunisi baru.',
          question: 'Bagaimana kamu menyusun komunikasi?',
          options: [
            { id: 'komunikasi', label: 'Sampaikan fakta terverifikasi, langkah perlindungan, dan batas penyelidikan.', result: 'Publik mendapat kejelasan. Identitas saksi dan proses hukum tetap terjaga.', strategi: 2, integritas: 1 },
            { id: 'diam', label: 'Tolak semua komentar sampai audit selesai.', result: 'Tidak ada salah bicara. Namun kekosongan diisi rumor dan ketakutan.', strategi: 2, integritas: 0 },
            { id: 'bocor', label: 'Bocorkan sebagian temuan ke media yang bersimpati.', result: 'Narasi terbentuk. Namun kebocoran baru dan ketidakadilan muncul.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tim_krisis', label: 'Adegan 06', title: 'Tim Krisis', place: 'Ruang Krisis · Organizing', time: 'Hari 2501 · 15.20',
          text: 'Kamu membentuk tim krisis 24 jam. Ada bidang intelijen, pengawasan, hukum, komunikasi, dan perlindungan saksi. Tanpa struktur, semua orang akan menjadi “pemimpin” dan tidak ada yang bertanggung jawab.',
          question: 'Bagaimana kamu menyusun tim?',
          options: [
            { id: 'raci', label: 'Tetapkan RACI, wakil, jalur laporan, dan pengganti shift.', result: 'Tim bekerja 24 jam dengan tanggung jawab jelas.', strategi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di kamu agar tidak ada penyimpangan.', result: 'Kontrol ketat. Namun kamu menjadi titik macet dan kelelahan.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Biarkan setiap bidang bekerja sendiri tanpa koordinasi.', result: 'Tim bergerak. Namun informasi dan keputusan saling bertabrakan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'mandat', label: 'Adegan 07', title: 'Mandat Independen', place: 'Ruang Audit · Organizing', time: 'Hari 2502 · 08.30',
          text: 'Direktur Pidsus yang dituding adalah orang dekatmu. Kamu tidak bisa memimpin audit terhadap diri sendiri. Kamu butuh panel independen, recusal, dan mandat yang tidak bisa diintervensi.',
          question: 'Bagaimana kamu menyusun mandat?',
          options: [
            { id: 'mandat', label: 'Bentuk panel independen, minta recusal, dan tetapkan mandat tertulis.', result: 'Audit kredibel. Konflik kepentingan tidak menjadi celah.', strategi: 2, integritas: 1 },
            { id: 'internal', label: 'Serahkan audit ke tim internal yang kamu pimpin sendiri.', result: 'Cepat. Namun independensi dipertanyakan dan hasilnya mudah diserang.', strategi: 2, integritas: 0 },
            { id: 'tuding', label: 'Umumkan direktur bersalah sebelum audit selesai.', result: 'Publik puas. Namun due process dan keadilan dilanggar.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'koordinasi', label: 'Adegan 08', title: 'Koordinasi', place: 'Ruang Koordinasi · Organizing', time: 'Hari 2502 · 11.10',
          text: 'Kepolisian menangani ancaman, LPSK menangani perlindungan, mitra internasional menahan kerja sama, dan pengawasan internal punya datanya sendiri. Kamu harus menyatukan mereka tanpa kehilangan kendali.',
          question: 'Bagaimana kamu mengoordinasikan?',
          options: [
            { id: 'protokol', label: 'Buat protokol bersama, pembagian tugas, dan satu pintu informasi.', result: 'Koordinasi jelas. Data dan kewenangan tidak tumpang tindih.', strategi: 2, integritas: 1 },
            { id: 'ambil', label: 'Ambil alih semua urusan agar cepat dan seragam.', result: 'Gerak cepat. Namun mitra merasa dilewati dan kerja sama melemah.', strategi: 2, integritas: 0 },
            { id: 'pasif', label: 'Biarkan setiap lembaga bekerja sendiri agar tidak ada konflik.', result: 'Tidak ada gesekan. Namun perlindungan saksi dan data terpecah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'sumber', label: 'Adegan 09', title: 'Sumber Daya', place: 'Ruang Anggaran · Organizing', time: 'Hari 2502 · 14.40',
          text: 'Anggaran darurat terbatas. Kamu bisa membiayai audit forensik, perlindungan saksi, komunikasi krisis, atau tim hukum. Tidak semua bisa penuh. Kamu harus mengalokasikan berdasarkan risiko, bukan berdasarkan siapa yang paling dekat.',
          question: 'Bagaimana kamu mengalokasikan sumber daya?',
          options: [
            { id: 'alokasi', label: 'Alokasikan berdasarkan risiko, siapkan cadangan, dan tinjau ulang harian.', result: 'Sumber daya tepat sasaran. Ada ruang untuk perkembangan tak terduga.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Fokuskan semua sumber daya untuk menjerat satu direktur.', result: 'Satu target terlihat. Namun saksi dan sistem lain kehilangan dukungan.', strategi: 2, integritas: 0 },
            { id: 'minim', label: 'Gunakan sumber daya seminimal mungkin agar tidak dianggap berlebihan.', result: 'Anggaran aman. Namun krisis bisa membesar karena respons lambat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'whistle', label: 'Adegan 10', title: 'Pelindung Whistleblower', place: 'Ruang Aman · Organizing', time: 'Hari 2503 · 09.00',
          text: 'Laras, staf TI, menemukan akses tidak sah dan melaporkannya. Ia takut dipecat dan diancam. Tanpa dia, audit forensik kehilangan saksi kunci. Kamu harus melindungi tanpa menyembunyikan informasinya.',
          question: 'Bagaimana kamu mengelola Laras?',
          options: [
            { id: 'lindungi', label: 'Berikan perlindungan, jaga identitas, dan uji informasinya.', result: 'Laras aman. Informasinya bisa diuji tanpa membahayakan dirinya.', strategi: 2, integritas: 1 },
            { id: 'manfaat', label: 'Gunakan informasinya, tetapi tunda perlindungan sampai audit selesai.', result: 'Informasi didapat. Namun Laras dan keluarganya rentan.', strategi: 2, integritas: 0 },
            { id: 'buka', label: 'Umumkan peran Laras agar publik melindunginya.', result: 'Publik simpati. Namun identitasnya terbuka dan nyawanya terancam.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'kehadiran', label: 'Adegan 11', title: 'Kehadiran Pemimpin', place: 'Aula Kejaksaan · Actuating', time: 'Hari 2503 · 13.00',
          text: 'Pegawai kejaksaan berkumpul. Mereka ingin tahu apakah institusi masih bisa dipercaya. Sebagian menyalahkan direktur, sebagian menyalahkan kamu. Kamu harus hadir, bukan hanya mengirim pernyataan tertulis.',
          question: 'Bagaimana kamu memimpin di depan tim?',
          options: [
            { id: 'hadir', label: 'Hadir langsung, akui krisis, jelaskan langkah, dan buka ruang tanya.', result: 'Tim merasa dipimpin. Kepercayaan internal mulai pulih.', strategi: 2, integritas: 1 },
            { id: 'delegasi', label: 'Kirim juru bicara agar pesan lebih terkendali.', result: 'Pesan rapi. Namun pegawai merasa pemimpin tidak hadir.', strategi: 2, integritas: 0 },
            { id: 'emosi', label: 'Bicara emosional dan menyalahkan pihak luar.', result: 'Semangat naik. Namun akuntabilitas dan kepercayaan tidak terbangun.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'faksi', label: 'Adegan 12', title: 'Faksi Internal', place: 'Ruang Rapat · Actuating', time: 'Hari 2504 · 09.10',
          text: 'Satu faksi menuntut direktur dipecat hari ini. Faksi lain menuntut audit tuntas lebih dulu. Keduanya punya pendukung dan media. Kamu harus memimpin proses, bukan mengikuti faksi terkuat.',
          question: 'Bagaimana kamu menangani faksi?',
          options: [
            { id: 'proses', label: 'Tetapkan due process, panel independen, dan tenggat yang jelas.', result: 'Proses diterima. Faksi tidak bisa memaksa keputusan di luar hukum.', strategi: 2, integritas: 1 },
            { id: 'pecat', label: 'Pecat direktur segera agar krisis mereda.', result: 'Krisis mereda. Namun due process dilanggar dan preseden buruk muncul.', strategi: 2, integritas: 0 },
            { id: 'biarkan', label: 'Biarkan faksi bersaing agar kamu bisa menilai kekuatan.', result: 'Kamu melihat peta kekuatan. Namun institusi terlihat pecah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 13', title: 'Tekanan Politik', place: 'Ruang Jaksa Agung · Actuating', time: 'Hari 2504 · 19.30',
          text: 'Seorang menteri meminta krisis selesai sebelum kunjungan kenegaraan. Seorang pengurus partai menawarkan dukungan jika kasus tertentu dihentikan. Tidak ada tawaran tertulis. Kamu harus menjaga independensi.',
          question: 'Bagaimana kamu merespons tekanan?',
          options: [
            { id: 'batas', label: 'Catat kontak, tolak intervensi, dan buka jalur resmi untuk keberatan.', result: 'Batas jelas. Tekanan tidak mengubah arah dan jejaknya tercatat.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi diam-diam agar dukungan politik tetap aman.', result: 'Dukungan aman. Namun independensi dan kepercayaan publik rusak.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang menteri di media agar publik melihat keberanian.', result: 'Publik mendukung. Namun konflik terbuka bisa mengorbankan institusi.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'media', label: 'Adegan 14', title: 'Media', place: 'Ruang Pers · Actuating', time: 'Hari 2505 · 11.00',
          text: 'Media menuntut nama, kronologi, dan pengunduran diri. Sebagian informasi sudah bocor. Kamu harus berbicara tanpa memperbesar kepanikan atau melanggar hak tersangka.',
          question: 'Bagaimana kamu mengelola media?',
          options: [
            { id: 'fakta', label: 'Sampaikan fakta terverifikasi, batas penyelidikan, dan praduga tak bersalah.', result: 'Publik mendapat kejelasan. Proses dan hak individu tetap terjaga.', strategi: 2, integritas: 1 },
            { id: 'dramatis', label: 'Umumkan nama dan janji hukuman maksimal.', result: 'Media senang. Namun janji dan nama yang belum terbukti merusak perkara.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tolak semua pertanyaan sampai audit selesai.', result: 'Tidak ada salah bicara. Namun rumor mengisi kekosongan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'diskresi', label: 'Adegan 15', title: 'Diskresi', place: 'Ruang Keputusan · Actuating', time: 'Hari 2506 · 09.40',
          text: 'Publik menuntut direktur ditahan. Sebagian internal menuntut ia dibebaskan karena belum terbukti. Pasal 35 ayat (1) huruf c memberi ruang diskresi, tetapi bukan kebebasan tanpa batas. Kamu harus memutuskan dengan alasan tertulis.',
          question: 'Bagaimana kamu menggunakan diskresi?',
          options: [
            { id: 'batas', label: 'Ambil keputusan proporsional, tertulis, dan diawasi panel independen.', result: 'Keputusan punya dasar. Diskresi tidak menjadi balas dendam atau perlindungan.', strategi: 2, integritas: 1 },
            { id: 'damai', label: 'Tawarkan penyelesaian damai agar krisis cepat selesai.', result: 'Krisis mereda. Namun korupsi dan kebocoran data bukan objek damai sembarangan.', strategi: 2, integritas: 0 },
            { id: 'semua', label: 'Tahan semua pihak yang disebut agar terlihat tegas.', result: 'Publik puas. Namun sumber daya habis dan keadilan menjadi seragam.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'monitor', label: 'Adegan 16', title: 'Monitoring', place: 'Ruang Monitoring · Controlling', time: 'Hari 2507 · 08.20',
          text: 'Krisis berjalan, tetapi indikatornya belum jelas. Apakah keberhasilan diukur dari saksi yang aman, data yang terkunci, atau kepercayaan publik? Kamu harus memilih ukuran yang tidak mendorong tim mengejar angka semata.',
          question: 'Bagaimana kamu mengendalikan krisis?',
          options: [
            { id: 'dashboard', label: 'Pantau keselamatan saksi, akses data, progres audit, dan kepercayaan publik.', result: 'Masalah terlihat lebih awal. Keputusan korektif bisa diambil.', strategi: 2, integritas: 1 },
            { id: 'angka', label: 'Ukur keberhasilan hanya dari jumlah orang yang ditahan.', result: 'Angka cepat naik. Namun keselamatan saksi dan tata kelola terabaikan.', strategi: 2, integritas: 0 },
            { id: 'bebas', label: 'Biarkan tim bekerja tanpa indikator agar tidak tertekan.', result: 'Tim merasa bebas. Namun kamu tidak tahu apakah krisis membaik.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'audit', label: 'Adegan 17', title: 'Audit Forensik', place: 'Laboratorium Forensik · Controlling', time: 'Hari 2509 · 14.10',
          text: 'Audit menemukan akses tidak sah dari akun direktur, tetapi juga dari akun lain yang dipakai bersama. Log menunjukkan penghapusan jejak. Kamu harus menindak tanpa menyimpulkan lebih dari bukti.',
          question: 'Bagaimana kamu menindak hasil audit?',
          options: [
            { id: 'forensik', label: 'Lanjutkan audit independen, jaga chain of custody, dan uji semua hipotesis.', result: 'Temuan teruji. Kesimpulan tidak melompat sebelum bukti lengkap.', strategi: 2, integritas: 1 },
            { id: 'tutup', label: 'Tutup temuan agar institusi tidak makin tercoreng.', result: 'Citra aman sementara. Namun kebocoran dan impunitas berlanjut.', strategi: 2, integritas: 0 },
            { id: 'buka', label: 'Umumkan nama semua pemilik akun sebelum proses selesai.', result: 'Publik puas. Namun orang yang belum terbukti dirugikan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'evaluasi', label: 'Adegan 18', title: 'Evaluasi', place: 'Ruang Evaluasi · Controlling', time: 'Hari 2515 · 10.00',
          text: 'Krisis mulai mereda. Ada keberhasilan, tetapi juga biaya: saksi trauma, tim kelelahan, dan kepercayaan publik belum pulih. Evaluasi harus melihat hasil, proses, dan dampak yang tidak direncanakan.',
          question: 'Bagaimana kamu mengevaluasi?',
          options: [
            { id: 'evaluasi', label: 'Lakukan after-action review, akui kekurangan, dan catat pelajaran.', result: 'Keberhasilan dan biaya terlihat. Keputusan berikutnya lebih baik.', strategi: 2, integritas: 1 },
            { id: 'menang', label: 'Fokus pada keberhasilan menangkap pembocor dan abaikan biaya.', result: 'Laporan bagus. Namun kelelahan dan dampak buruk menumpuk.', strategi: 2, integritas: 0 },
            { id: 'salahkan', label: 'Cari satu orang untuk disalahkan atas semua kekurangan.', result: 'Ada kambing hitam. Namun pembelajaran institusi hilang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'reformasi', label: 'Adegan 19', title: 'Reformasi Data', place: 'Ruang Transformasi · Controlling', time: 'Hari 2520 · 09.30',
          text: 'Krisis membuka celah lama: akses data terlalu luas, log tidak dipantau, dan perlindungan saksi tidak terintegrasi. Kamu bisa memperbaiki sistem atau sekadar membuat konferensi pers.',
          question: 'Apa yang kamu reformasi?',
          options: [
            { id: 'reformasi', label: 'Perbaiki kontrol akses, enkripsi, audit log, dan perlindungan saksi.', result: 'Perubahan menyentuh sistem, bukan hanya satu krisis.', strategi: 2, integritas: 1 },
            { id: 'citra', label: 'Fokus pada kampanye citra dan slogan keamanan data.', result: 'Publik melihat gerakan. Namun praktik lama tetap berjalan.', strategi: 2, integritas: 0 },
            { id: 'seremonial', label: 'Buat acara besar tanpa mengubah prosedur.', result: 'Sorotan media tinggi. Namun celah yang sama akan terulang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'suksesi', label: 'Adegan 20', title: 'Suksesi', place: 'Ruang Pimpinan · Controlling', time: 'Hari 2525 · 11.00',
          text: 'Krisis menunjukkan institusi terlalu bergantung pada satu orang. Direktur yang dituding tidak bisa langsung kembali. Kamu harus menyiapkan pelaksana tugas, jalur karier, dan rencana suksesi.',
          question: 'Bagaimana kamu menyiapkan suksesi?',
          options: [
            { id: 'suksesi', label: 'Tetapkan pelaksana tugas, jalur karier, dan handover yang terdokumentasi.', result: 'Organisasi tetap berjalan tanpa kekosongan kewenangan.', strategi: 2, integritas: 1 },
            { id: 'tunggu', label: 'Tunggu krisis selesai baru memikirkan suksesi.', result: 'Fokus pada krisis. Namun kekosongan kewenangan bisa memperparah keadaan.', strategi: 2, integritas: 0 },
            { id: 'kultus', label: 'Buat dirimu seolah tidak tergantikan agar semua bergantung padamu.', result: 'Kontrol kuat. Namun institusi rapuh dan regenerasi berhenti.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'pemulihan', label: 'Adegan 21', title: 'Pemulihan', place: 'Ruang Laporan Publik · Controlling', time: 'Hari 2540 · 14.00',
          text: 'Krisis sudah melewati puncaknya, tetapi kepercayaan belum pulih. Saksi masih trauma, pegawai masih curiga, dan publik masih menunggu laporan. Kamu harus memimpin pemulihan, bukan hanya penutupan kasus.',
          question: 'Apa yang kamu lakukan?',
          options: [
            { id: 'pulih', label: 'Laporkan hasil, dampingi korban, dan lanjutkan reformasi tata kelola.', result: 'Kepercayaan mulai pulih karena ada akuntabilitas dan perbaikan nyata.', strategi: 2, integritas: 1 },
            { id: 'kampanye', label: 'Buat kampanye citra agar publik cepat melupakan krisis.', result: 'Citra naik sementara. Namun akar masalah dan trauma korban tetap.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tutup krisis tanpa laporan publik.', result: 'Tidak ada kontroversi baru. Namun publik kehilangan hak tahu.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 22', title: 'Berkas Puncak', place: 'Ruang Jaksa Agung · Puncak', time: 'Hari 2600 · 17.00',
          text: 'Di meja ada tiga berkas akhir. Satu memulihkan kepercayaan dengan strategi dan integritas; satu memulihkan kendali tetapi mahal; satu menjaga integritas tetapi lumpuh menghadapi tekanan. Di luar, publik menunggu apakah krisis mengubah institusi atau hanya mengganti nama.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'pulih', label: 'Pulihkan kepercayaan, lindungi saksi, dan reformasi tata kelola.', result: 'Krisis tidak hilang tanpa bekas, tetapi institusi keluar lebih kuat.', strategi: 2, integritas: 1 },
            { id: 'kendali', label: 'Pulihkan kendali secepat mungkin, meski biaya kepercayaan tinggi.', result: 'Krisis mereda. Namun institusi belajar bahwa kendali lebih penting dari keadilan.', strategi: 2, integritas: 0 },
            { id: 'lumpuh', label: 'Pertahankan integritas tanpa strategi dan kapasitas yang cukup.', result: 'Niat baik terjaga. Namun krisis melumpuhkan institusi.', strategi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'pulih', title: 'Kepercayaan yang Pulih', text: 'Saksi dilindungi, data diperbaiki, pelaku dipertanggungjawabkan, dan institusi belajar. Kepercayaan tidak kembali dalam semalam, tetapi publik melihat bahwa krisis ditangani dengan jujur dan kompeten.' },
        { id: 'kendali', title: 'Kendali yang Mahal', text: 'Krisis mereda karena kendali dipulihkan dengan cepat. Namun saksi merasa dipakai, pegawai kehilangan kepercayaan, dan reformasi berhenti di permukaan. Institusi tampak kuat, tetapi rapuh di dalam.' },
        { id: 'lumpuh', title: 'Krisis yang Lumpuh', text: 'Integritas dijaga, tetapi strategi, koordinasi, dan kapasitas tidak cukup. Krisis berlarut, kepercayaan runtuh, dan celah lama kembali terbuka. Niat baik tanpa manajemen tidak menyelamatkan institusi.' }
      ],
      disclaimer: 'Berkas Emas: Puncak Krisis adalah cerita fiktif untuk edukasi hukum dan manajemen. Tidak merujuk orang, perusahaan, atau instansi nyata, dan bukan nasihat hukum.'
    },
    {
      id: 'eselon4', title: 'Berkas Perunggu: Meja Kasi', color: 'Perunggu', bidang: 'Eselon IV · Kepemimpinan Operasional',
      kicker: 'Jenjang Karier II · Kasi Pidsus',
      intro: 'Kamu Kasi Pidsus di Kejaksaan Negeri. Sebuah laporan kecil tentang pungutan liar di pasar masuk ke mejamu. Nilainya tidak besar, tetapi menyentuh pedagang, oknum, dan kepercayaan warga. Lima adegan menguji kepemimpinan operasional: rencana, tim, tindakan, tekanan, dan berkas.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['ketelitian', 'kepemimpinan'],
      axisLabels: ['Ketelitian', 'Kepemimpinan'],
      scenes: [
        {
          id: 'laporan', label: 'Adegan 01', title: 'Laporan Pasar', place: 'Kejaksaan Negeri · Planning', time: 'Hari 101 · 08.10',
          text: 'Pedagang melaporkan pungutan Rp50 ribu per kios setiap minggu. Tidak ada kuitansi resmi. Laporan hanya berisi nama panggilan, foto lapak, dan satu rekaman suara. Kamu harus menentukan apakah ini layak dinaikkan.',
          question: 'Apa rencana pertamamu?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi laporan, catat kronologi, dan tetapkan ruang lingkup.', result: 'Laporan punya arah. Tim tahu bukti apa yang harus dicari.', ketelitian: 2, kepemimpinan: 1 },
            { id: 'tutup', label: 'Tutup laporan karena nilainya kecil.', result: 'Beban berkurang. Namun pola pungutan tetap berjalan.', ketelitian: 2, kepemimpinan: 0 },
            { id: 'umbar', label: 'Umumkan ke media agar cepat ditangani.', result: 'Perhatian naik. Namun saksi dan bukti menjadi terbuka.', ketelitian: 0, kepemimpinan: 2 }
          ]
        },
        {
          id: 'tim', label: 'Adegan 02', title: 'Dua Staf', place: 'Ruang Kasi · Organizing', time: 'Hari 101 · 13.00',
          text: 'Timmu hanya dua staf. Salah satunya punya keluarga yang berjualan di pasar. Kamu harus membagi tugas, memeriksa konflik kepentingan, dan memastikan tidak ada pekerjaan yang menumpuk.',
          question: 'Bagaimana kamu membagi tim?',
          options: [
            { id: 'peran', label: 'Tetapkan peran, periksa konflik kepentingan, dan buat jalur laporan.', result: 'Tim kecil bekerja jelas tanpa celah konflik.', ketelitian: 2, kepemimpinan: 1 },
            { id: 'sendiri', label: 'Kerjakan sendiri agar tidak ada kebocoran.', result: 'Kontrol penuh. Namun kamu menjadi bottleneck.', ketelitian: 2, kepemimpinan: 0 },
            { id: 'lepas', label: 'Bagi tugas tanpa memeriksa konflik kepentingan.', result: 'Pekerjaan cepat. Namun risiko kebocoran meningkat.', ketelitian: 0, kepemimpinan: 2 }
          ]
        },
        {
          id: 'langkah', label: 'Adegan 03', title: 'Langkah Pertama', place: 'Pasar Nusa Karya · Actuating', time: 'Hari 102 · 09.30',
          text: 'Di pasar, pedagang takut bicara terbuka. Seorang juru parkir menawarkan “jalan aman” jika kamu mau berdamai. Kamu harus mengamankan bukti dan melindungi saksi tanpa membuat keributan.',
          question: 'Apa tindakan pertamamu?',
          options: [
            { id: 'amankan', label: 'Amankan rekaman, catat saksi, dan koordinasikan dengan inspektorat.', result: 'Bukti dan saksi terjaga. Koordinasi memperkuat laporan.', ketelitian: 2, kepemimpinan: 1 },
            { id: 'sita', label: 'Sita semua barang tanpa catatan.', result: 'Barang berpindah. Namun asal-usulnya sulit dibuktikan.', ketelitian: 2, kepemimpinan: 0 },
            { id: 'damai', label: 'Terima jalan damai agar pasar tenang.', result: 'Pasar tenang. Namun pungutan dan pelaku tetap berjalan.', ketelitian: 0, kepemimpinan: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 04', title: 'Tekanan Kecil', place: 'Ruang Kasi · Actuating', time: 'Hari 103 · 16.20',
          text: 'Seorang oknum dinas meminta kasus tidak dilanjutkan. Ia menyebut pungutan itu “kebiasaan lama”. Ia juga menawarkan bantuan untuk kariermu.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat permintaan, tolak intervensi, dan lanjutkan sesuai prosedur.', result: 'Batas jelas. Kasus berjalan tanpa kompromi.', ketelitian: 2, kepemimpinan: 1 },
            { id: 'tawar', label: 'Bernegosiasi agar kasus tidak melebar.', result: 'Konflik mereda. Namun keadilan dan keberanian melemah.', ketelitian: 2, kepemimpinan: 0 },
            { id: 'lawan', label: 'Tantang oknum di depan publik.', result: 'Publik mendukung. Namun proses dan saksi menjadi rentan.', ketelitian: 0, kepemimpinan: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 05', title: 'Berkas Kasi', place: 'Meja Kasi · Controlling', time: 'Hari 110 · 15.00',
          text: 'Berkas akan dinaikkan ke Kajari. Ada bukti, saksi, dan tekanan yang tercatat. Kamu harus memutuskan apakah berkas ini cukup kuat atau perlu pendalaman.',
          question: 'Apa keputusanmu?',
          options: [
            { id: 'tuntas', label: 'Lengkapi berkas, uji bukti, dan naikkan dengan catatan risiko.', result: 'Berkas siap. Kepemimpinan dan ketelitian berjalan bersama.', ketelitian: 2, kepemimpinan: 1 },
            { id: 'kaku', label: 'Naikkan hanya karena prosedur, tanpa menimbang dampak.', result: 'Prosedur terpenuhi. Namun kepemimpinan dan konteks hilang.', ketelitian: 2, kepemimpinan: 0 },
            { id: 'longgar', label: 'Tahan berkas agar pasar tetap tenang.', result: 'Pasar tenang. Namun keadilan dan akuntabilitas tertunda.', ketelitian: 0, kepemimpinan: 2 }
          ]
        }
      ],
      endings: [
        { id: 'tuntas', title: 'Meja yang Tuntas', text: 'Berkas naik dengan bukti yang teruji dan kepemimpinan yang menjaga saksi. Perkara kecil menjadi awal perubahan budaya di pasar.' },
        { id: 'kaku', title: 'Meja yang Kaku', text: 'Prosedur berjalan, tetapi kepemimpinan tidak hadir. Saksi merasa dipakai dan masalah di pasar tidak selesai.' },
        { id: 'longgar', title: 'Meja yang Longgar', text: 'Pasar tenang karena kasus ditahan. Namun pungutan berlanjut dan warga belajar bahwa laporan tidak selalu membawa keadilan.' }
      ],
      disclaimer: 'Berkas Perunggu: Meja Kasi adalah cerita fiktif untuk edukasi hukum dan manajemen.'
    },
    {
      id: 'eselon3', title: 'Berkas Tembaga: Ruang Kajari', color: 'Tembaga', bidang: 'Eselon III · Manajemen Menengah',
      kicker: 'Jenjang Karier III · Kepala Kejaksaan Negeri',
      intro: 'Kamu kini Kajari. Berkas pungutan pasar berkembang ke dinas dan vendor. Nilainya naik, saksi mulai hilang, dan kepala daerah ikut menekan. Enam adegan menguji manajemen menengah: eskalasi, struktur, koordinasi, tekanan, krisis, dan mutu berkas.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['koordinasi', 'integritas'],
      axisLabels: ['Koordinasi', 'Integritas'],
      scenes: [
        {
          id: 'eskalasi', label: 'Adegan 01', title: 'Naik Berkas', place: 'Ruang Kajari · Planning', time: 'Hari 201 · 08.00',
          text: 'Berkas dari Kasi menunjukkan vendor yang sama dipakai di tiga instansi. Nilainya naik menjadi Rp2 miliar. Kamu harus memutuskan apakah kasus tetap di satu instansi atau melebar.',
          question: 'Bagaimana kamu merencanakan eskalasi?',
          options: [
            { id: 'eskalasi', label: 'Verifikasi lintas instansi, susun rencana, dan siapkan sumber daya.', result: 'Pola terlihat. Eskalasi punya dasar dan kapasitas.', koordinasi: 2, integritas: 1 },
            { id: 'lokal', label: 'Tahan di satu instansi agar tidak menarik perhatian.', result: 'Kontrol lokal kuat. Namun jaringan lebih besar aman.', koordinasi: 2, integritas: 0 },
            { id: 'besar', label: 'Naikkan ke provinsi tanpa verifikasi.', result: 'Kasus terlihat besar. Namun berkas bisa dikembalikan.', koordinasi: 0, integritas: 2 }
          ]
        },
        {
          id: 'struktur', label: 'Adegan 02', title: 'Tiga Kasi', place: 'Ruang Rapat · Organizing', time: 'Hari 201 · 13.10',
          text: 'Kamu membentuk satuan tugas dengan Kasi Pidsus, Kasi Intel, dan staf audit. Ada yang ingin menahan tersangka sekarang; ada yang ingin menunggu. Kamu harus membagi kewenangan.',
          question: 'Bagaimana kamu menyusun satuan tugas?',
          options: [
            { id: 'struktur', label: 'Tetapkan peran, wakil, jalur laporan, dan batas kewenangan.', result: 'Tim bergerak dengan arah jelas dan kontrol terjaga.', koordinasi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di kamu.', result: 'Kontrol ketat. Namun tim menunggu dan kehilangan inisiatif.', koordinasi: 2, integritas: 0 },
            { id: 'lepas', label: 'Biarkan setiap kasi bekerja sendiri.', result: 'Tidak ada gesekan. Namun tugas tumpang tindih.', koordinasi: 0, integritas: 2 }
          ]
        },
        {
          id: 'koordinasi', label: 'Adegan 03', title: 'Rapat Kasi', place: 'Ruang Koordinasi · Actuating', time: 'Hari 202 · 10.00',
          text: 'Kasi Intel punya informasi, Kasi Pidsus punya bukti, dan audit punya data. Mereka berdebat tentang siapa yang berwenang. Kamu harus memimpin rapat tanpa memihak secara buta.',
          question: 'Bagaimana kamu memimpin rapat?',
          options: [
            { id: 'dengar', label: 'Dengar semua, uji data, dan tetapkan pembagian tugas.', result: 'Keputusan diterima karena prosesnya terbuka.', koordinasi: 2, integritas: 1 },
            { id: 'paksa', label: 'Potong perdebatan dan pilih yang paling cepat.', result: 'Rapat selesai. Namun tim merasa tidak didengar.', koordinasi: 2, integritas: 0 },
            { id: 'biarkan', label: 'Biarkan mereka menyelesaikan sendiri.', result: 'Tidak ada konfrontasi. Namun koordinasi kacau.', koordinasi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 04', title: 'Bupati', place: 'Ruang Kajari · Actuating', time: 'Hari 204 · 18.20',
          text: 'Bupati meminta kasus diselesaikan “secara kekeluargaan”. Ia menyebut proyek daerah bisa terganggu. Media lokal mulai memberitakan.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat permintaan, tolak intervensi, dan lindungi saksi.', result: 'Batas jelas. Tekanan tidak mengubah arah.', koordinasi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi agar kasus tidak melebar.', result: 'Konflik mereda. Namun keadilan dikorbankan.', koordinasi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang bupati di media.', result: 'Publik mendukung. Namun proses dan saksi rentan.', koordinasi: 0, integritas: 2 }
          ]
        },
        {
          id: 'krisis', label: 'Adegan 05', title: 'Saksi Hilang', place: 'Ruang Krisis · Actuating', time: 'Hari 206 · 21.00',
          text: 'Saksi kunci tidak kembali ke rumah. Keluarganya panik. Media menyebut kasus runtuh. Kamu harus memimpin krisis tanpa kehilangan bukti dan kepercayaan.',
          question: 'Apa keputusan krisismu?',
          options: [
            { id: 'lindungi', label: 'Cari saksi, amankan keluarga, dan uji ulang keterangan.', result: 'Saksi ditemukan dan keterangan diperkuat bukti lain.', koordinasi: 2, integritas: 1 },
            { id: 'tahan', label: 'Tahan keluarga saksi agar mereka memberi informasi.', result: 'Informasi cepat. Namun hak dan kepercayaan dilanggar.', koordinasi: 2, integritas: 0 },
            { id: 'bocor', label: 'Bocorkan identitas pelaku agar publik menekan.', result: 'Publik marah. Namun proses dan keselamatan saksi rusak.', koordinasi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 06', title: 'Berkas Kajari', place: 'Meja Kajari · Controlling', time: 'Hari 215 · 10.00',
          text: 'Berkas akan dikirim ke Kajati. Ada tekanan agar cepat, tetapi satu dokumen kunci belum lengkap. Kamu harus memutuskan mutu berkas.',
          question: 'Apa keputusanmu?',
          options: [
            { id: 'sinergi', label: 'Lengkapi dokumen, legal review, dan kirim dengan catatan koordinasi.', result: 'Berkas matang dan koordinasi terjaga.', koordinasi: 2, integritas: 1 },
            { id: 'komando', label: 'Kirim sekarang agar cepat, lengkapi belakangan.', result: 'Cepat. Namun berkas bisa dikembalikan.', koordinasi: 2, integritas: 0 },
            { id: 'pecah', label: 'Tahan berkas agar konflik lokal mereda.', result: 'Konflik mereda. Namun jaringan lebih besar aman.', koordinasi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'sinergi', title: 'Ruang yang Sinergis', text: 'Berkas naik dengan koordinasi yang jelas dan integritas yang terjaga. Setiap kasi merasa punya peran, bukan hanya perintah.' },
        { id: 'komando', title: 'Ruang yang Komando', text: 'Berkas bergerak cepat karena semua diputuskan dari atas. Namun koordinasi menjadi formalitas dan mutu bukti terabaikan.' },
        { id: 'pecah', title: 'Ruang yang Pecah', text: 'Konflik lokal mereda karena berkas ditahan. Namun faksi internal dan jaringan luar tetap berjalan.' }
      ],
      disclaimer: 'Berkas Tembaga: Ruang Kajari adalah cerita fiktif untuk edukasi hukum dan manajemen.'
    },
    {
      id: 'eselon2', title: 'Berkas Perak: Ruang Kajati', color: 'Perak', bidang: 'Eselon II · Manajemen Wilayah',
      kicker: 'Jenjang Karier IV · Kepala Kejaksaan Tinggi',
      intro: 'Kamu kini Kajati. Kasus pungutan kecil telah menjadi jaringan lintas kabupaten dengan nilai Rp120 miliar. Tujuh adegan menguji manajemen wilayah: strategi, struktur, anggaran, media, tekanan gubernur, krisis saksi, dan mutu berkas.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'akuntabilitas'],
      axisLabels: ['Strategi', 'Akuntabilitas'],
      scenes: [
        {
          id: 'provinsi', label: 'Adegan 01', title: 'Peta Provinsi', place: 'Kejaksaan Tinggi · Planning', time: 'Hari 301 · 08.30',
          text: 'Berkas menunjukkan vendor yang sama, konsultan yang sama, dan rekening yang bertemu di satu perusahaan. Nilainya Rp120 miliar. Kamu harus menyusun strategi provinsi tanpa kehilangan detail lokal.',
          question: 'Bagaimana kamu menyusun strategi?',
          options: [
            { id: 'peta', label: 'Petakan korporasi, aset, yurisdiksi, dan pola lintas kabupaten.', result: 'Gambaran provinsi terlihat. Strategi punya dasar dan prioritas.', strategi: 2, akuntabilitas: 1 },
            { id: 'satu', label: 'Fokus pada satu kabupaten agar cepat ada hasil.', result: 'Hasil cepat. Namun jaringan provinsi dan aset tetap aman.', strategi: 2, akuntabilitas: 0 },
            { id: 'publik', label: 'Bangun tekanan publik lebih dulu, baru susun strategi.', result: 'Dukungan publik naik. Namun arah dan bukti belum siap.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'struktur', label: 'Adegan 02', title: 'Satgas Provinsi', place: 'Ruang Rapat · Organizing', time: 'Hari 301 · 13.00',
          text: 'Kamu membentuk satuan tugas provinsi. Ada Kajari yang ingin otonomi, ada bidang yang ingin kontrol penuh. Kamu harus membagi kewenangan tanpa membuat mereka merasa dikuasai.',
          question: 'Bagaimana kamu menyusun satgas?',
          options: [
            { id: 'struktur', label: 'Tetapkan peran, jalur laporan, dan ruang otonomi Kajari.', result: 'Satgas bergerak dengan kontrol dan kepemilikan bersama.', strategi: 2, akuntabilitas: 1 },
            { id: 'ambil', label: 'Ambil alih semua perkara agar seragam.', result: 'Kontrol kuat. Namun Kajari kehilangan inisiatif.', strategi: 2, akuntabilitas: 0 },
            { id: 'lepas', label: 'Biarkan setiap Kajari bekerja sendiri.', result: 'Tidak ada gesekan. Namun data dan strategi terpecah.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'anggaran', label: 'Adegan 03', title: 'Anggaran Terbatas', place: 'Ruang Anggaran · Organizing', time: 'Hari 302 · 10.20',
          text: 'Anggaran provinsi terbatas. Kamu bisa membiayai audit forensik, perlindungan saksi, tim hukum, atau perjalanan lintas kabupaten. Tidak semua bisa penuh.',
          question: 'Bagaimana kamu mengalokasikan anggaran?',
          options: [
            { id: 'alokasi', label: 'Alokasikan berdasarkan risiko dan siapkan cadangan.', result: 'Sumber daya tepat sasaran dan ada ruang untuk kejutan.', strategi: 2, akuntabilitas: 1 },
            { id: 'besar', label: 'Fokuskan semua anggaran untuk satu target besar.', result: 'Satu target terlihat. Namun saksi dan audit kehilangan dukungan.', strategi: 2, akuntabilitas: 0 },
            { id: 'minim', label: 'Gunakan anggaran seminimal mungkin.', result: 'Anggaran aman. Namun respons lambat dan krisis bisa membesar.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'media', label: 'Adegan 04', title: 'Media Provinsi', place: 'Ruang Pers · Actuating', time: 'Hari 303 · 11.00',
          text: 'Media provinsi menuntut nama dan kronologi. Sebagian informasi sudah bocor. Kamu harus berbicara tanpa merusak proses dan keselamatan saksi.',
          question: 'Bagaimana kamu mengelola media?',
          options: [
            { id: 'fakta', label: 'Sampaikan fakta terverifikasi, batas penyelidikan, dan praduga tak bersalah.', result: 'Publik mendapat kejelasan. Proses dan saksi terjaga.', strategi: 2, akuntabilitas: 1 },
            { id: 'dramatis', label: 'Umumkan nama besar dan janji hukuman maksimal.', result: 'Media senang. Namun janji dan nama yang belum terbukti merusak perkara.', strategi: 2, akuntabilitas: 0 },
            { id: 'diam', label: 'Tolak semua pertanyaan sampai selesai.', result: 'Tidak ada salah bicara. Namun rumor mengisi kekosongan.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 05', title: 'Gubernur', place: 'Ruang Kajati · Actuating', time: 'Hari 305 · 19.00',
          text: 'Gubernur meminta kasus tidak mengganggu investasi provinsi. Ia menawarkan dukungan anggaran jika kasus “dibingkai ulang”. Tidak ada tawaran tertulis.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat permintaan, tolak intervensi, dan buka jalur resmi.', result: 'Batas jelas. Tekanan tidak mengubah arah.', strategi: 2, akuntabilitas: 1 },
            { id: 'tawar', label: 'Bernegosiasi agar anggaran dan investasi aman.', result: 'Anggaran aman. Namun independensi melemah.', strategi: 2, akuntabilitas: 0 },
            { id: 'lawan', label: 'Tantang gubernur di media.', result: 'Publik mendukung. Namun konflik terbuka mengorbankan perkara.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'krisis', label: 'Adegan 06', title: 'Saksi Berbalik', place: 'Ruang Krisis · Actuating', time: 'Hari 307 · 21.30',
          text: 'Saksi kunci menarik keterangan. Ia mengaku diancam. Media menyebut kasus politik. Kamu harus memimpin krisis tanpa kehilangan saksi dan kepercayaan.',
          question: 'Apa keputusan krisismu?',
          options: [
            { id: 'krisis', label: 'Lindungi saksi, audit kebocoran, dan cari corroborasi.', result: 'Saksi aman dan keterangan diperkuat bukti lain.', strategi: 2, akuntabilitas: 1 },
            { id: 'tahan', label: 'Tahan saksi karena keterangannya berubah.', result: 'Ada tindakan tegas. Namun saksi lain makin takut.', strategi: 2, akuntabilitas: 0 },
            { id: 'bocor', label: 'Sebarkan rekaman tekanan agar publik marah.', result: 'Dukungan naik. Namun prosedur dan keselamatan saksi rusak.', strategi: 0, akuntabilitas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 07', title: 'Berkas Kajati', place: 'Meja Kajati · Controlling', time: 'Hari 320 · 14.00',
          text: 'Berkas akan naik ke Jaksa Agung Muda. Kamu harus memastikan strategi, bukti, dan akuntabilitas berjalan bersama.',
          question: 'Apa keputusanmu?',
          options: [
            { id: 'utuh', label: 'Lengkapi berkas, audit internal, dan kirim dengan peta risiko.', result: 'Berkas matang dan akuntabilitas terjaga.', strategi: 2, akuntabilitas: 1 },
            { id: 'kendali', label: 'Kirim cepat agar kendali provinsi terlihat kuat.', result: 'Cepat. Namun mutu dan akuntabilitas bisa dikorbankan.', strategi: 2, akuntabilitas: 0 },
            { id: 'lepas', label: 'Tahan berkas agar konflik provinsi mereda.', result: 'Konflik mereda. Namun jaringan nasional aman.', strategi: 0, akuntabilitas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'utuh', title: 'Wilayah yang Utuh', text: 'Strategi provinsi berjalan dengan akuntabilitas. Kajari punya peran, bukti teruji, dan aset mulai dilacak.' },
        { id: 'kendali', title: 'Wilayah yang Dikendalikan', text: 'Kendali provinsi terlihat kuat, tetapi akuntabilitas dan mutu berkas melemah. Kajari bekerja karena takut, bukan karena percaya.' },
        { id: 'lepas', title: 'Wilayah yang Lepas', text: 'Konflik provinsi mereda karena berkas ditahan. Namun jaringan nasional dan aset tetap aman.' }
      ],
      disclaimer: 'Berkas Perak: Ruang Kajati adalah cerita fiktif untuk edukasi hukum dan manajemen.'
    },
    {
      id: 'eselon1', title: 'Berkas Emas: Ruang JAM', color: 'Emas', bidang: 'Eselon I · Manajemen Strategis',
      kicker: 'Jenjang Karier V · Jaksa Agung Muda',
      intro: 'Kamu kini Jaksa Agung Muda Pidana Khusus. Kasus provinsi menyentuh perusahaan pelat merah, mitra asing, dan aset di tiga negara. Nilainya Rp1,2 triliun. Delapan adegan menguji manajemen strategis: peta nasional, mandat, koordinasi, anggaran, media, tekanan, diskresi, dan berkas.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'integritas'],
      axisLabels: ['Strategi', 'Integritas'],
      scenes: [
        {
          id: 'nasional', label: 'Adegan 01', title: 'Peta Nasional', place: 'Kejaksaan Agung · Planning', time: 'Hari 401 · 08.20',
          text: 'Kasus ini menyentuh perusahaan pelat merah, mitra asing, dan aset di tiga negara. Kamu harus menyusun strategi nasional tanpa kehilangan detail lokal.',
          question: 'Bagaimana kamu menyusun strategi?',
          options: [
            { id: 'strategi', label: 'Susun teori kasus, peta aset, yurisdiksi, dan prioritas penuntutan.', result: 'Strategi nasional punya arah dan prioritas.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Kejar aktor politik paling besar lebih dulu.', result: 'Publik melihat keberanian. Namun bukti dan waktu bisa habis.', strategi: 2, integritas: 0 },
            { id: 'narasi', label: 'Bangun narasi publik lebih dulu, lalu cari bukti.', result: 'Cerita kuat. Namun bukti yang dipaksakan patah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'mandat', label: 'Adegan 02', title: 'Mandat Lintas Bidang', place: 'Ruang Rapat · Organizing', time: 'Hari 401 · 13.10',
          text: 'Kamu membentuk tim lintas bidang: pidsus, intelijen, pengawasan, dan pemulihan aset. Ada ego sektoral dan permintaan kewenangan penuh.',
          question: 'Bagaimana kamu menyusun tim?',
          options: [
            { id: 'mandat', label: 'Tetapkan mandat, peran, pemisahan fungsi, dan jalur laporan.', result: 'Tim bekerja dengan batas jelas dan fokus.', strategi: 2, integritas: 1 },
            { id: 'sentral', label: 'Pusatkan semua keputusan di kamu.', result: 'Kontrol ketat. Namun tim pasif dan kamu menjadi hambatan.', strategi: 2, integritas: 0 },
            { id: 'lepas', label: 'Biarkan setiap bidang bekerja tanpa mandat.', result: 'Tim bergerak. Namun konflik dan kebocoran muncul.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'koordinasi', label: 'Adegan 03', title: 'Meja JAM', place: 'Ruang Koordinasi · Organizing', time: 'Hari 402 · 10.00',
          text: 'Kepolisian, audit, mitra internasional, dan pengawasan internal punya data sendiri. Kamu harus menyatukan mereka tanpa kehilangan kendali.',
          question: 'Bagaimana kamu mengoordinasikan?',
          options: [
            { id: 'protokol', label: 'Buat protokol bersama, pembagian tugas, dan satu pintu informasi.', result: 'Koordinasi jelas dan data tidak tumpang tindih.', strategi: 2, integritas: 1 },
            { id: 'ambil', label: 'Ambil alih semua urusan agar cepat.', result: 'Gerak cepat. Namun mitra merasa dilewati.', strategi: 2, integritas: 0 },
            { id: 'pasif', label: 'Biarkan setiap lembaga bekerja sendiri.', result: 'Tidak ada gesekan. Namun data dan strategi terpecah.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'anggaran', label: 'Adegan 04', title: 'Anggaran Nasional', place: 'Ruang Anggaran · Organizing', time: 'Hari 403 · 09.00',
          text: 'Anggaran nasional terbatas. Kamu bisa membiayai audit forensik, perlindungan saksi, tim hukum, atau pelacakan aset lintas negara.',
          question: 'Bagaimana kamu mengalokasikan anggaran?',
          options: [
            { id: 'alokasi', label: 'Alokasikan berdasarkan risiko dan siapkan cadangan.', result: 'Sumber daya tepat sasaran dan ada ruang untuk kejutan.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Fokuskan semua anggaran untuk satu target.', result: 'Satu target terlihat. Namun saksi dan aset kehilangan dukungan.', strategi: 2, integritas: 0 },
            { id: 'minim', label: 'Gunakan anggaran seminimal mungkin.', result: 'Anggaran aman. Namun respons lambat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'media', label: 'Adegan 05', title: 'Media Nasional', place: 'Ruang Pers · Actuating', time: 'Hari 404 · 11.00',
          text: 'Media nasional menuntut nama, angka, dan janji. Tersangka belum diadili dan saksi belum aman.',
          question: 'Bagaimana kamu mengelola media?',
          options: [
            { id: 'fakta', label: 'Sampaikan fakta terverifikasi, batas penyelidikan, dan praduga tak bersalah.', result: 'Publik mendapat kejelasan dan proses terjaga.', strategi: 2, integritas: 1 },
            { id: 'dramatis', label: 'Umumkan nama besar dan janji hukuman maksimal.', result: 'Media senang. Namun janji dan nama merusak perkara.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tolak semua pertanyaan sampai selesai.', result: 'Tidak ada salah bicara. Namun rumor mengisi kekosongan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 06', title: 'Menteri', place: 'Ruang JAM · Actuating', time: 'Hari 405 · 19.30',
          text: 'Seorang menteri meminta proyek tidak terganggu. Seorang pengurus partai menawarkan “kesepahaman”. Tidak ada tawaran tertulis.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat kontak, tolak intervensi, dan buka jalur resmi.', result: 'Batas jelas dan tekanan tidak mengubah arah.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi diam-diam agar anggaran aman.', result: 'Anggaran aman. Namun independensi melemah.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang menteri di media.', result: 'Publik mendukung. Namun konflik terbuka mengorbankan perkara.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'diskresi', label: 'Adegan 07', title: 'Diskresi JAM', place: 'Ruang Keputusan · Actuating', time: 'Hari 406 · 09.40',
          text: 'Ada permintaan agar kasus diselesaikan dengan “denda damai” dan tuntutan agar semua pelaku dituntut maksimal. Kamu harus memutuskan dalam batas hukum.',
          question: 'Bagaimana kamu menggunakan diskresi?',
          options: [
            { id: 'batas', label: 'Gunakan diskresi terbatas, tertulis, dan diawasi; fokus pada korupsi besar.', result: 'Keputusan punya dasar dan tidak menjadi jalan bebas.', strategi: 2, integritas: 1 },
            { id: 'damai', label: 'Terima denda damai untuk korupsi agar aset cepat kembali.', result: 'Aset cepat. Namun dasar hukumnya rapuh.', strategi: 2, integritas: 0 },
            { id: 'semua', label: 'Tolak semua diskresi dan tuntut semua pelaku maksimal.', result: 'Terlihat tegas. Namun sumber daya habis.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 08', title: 'Berkas JAM', place: 'Meja JAM · Controlling', time: 'Hari 420 · 14.00',
          text: 'Berkas akan naik ke Jaksa Agung. Kamu harus memastikan strategi, bukti, dan akuntabilitas berjalan bersama.',
          question: 'Apa keputusanmu?',
          options: [
            { id: 'nasional', label: 'Kirim berkas dengan peta risiko, audit, dan rencana pemulihan aset.', result: 'Berkas matang dan strategi nasional terjaga.', strategi: 2, integritas: 1 },
            { id: 'teknokrat', label: 'Kirim cepat agar hasil terlihat, meski biaya tinggi.', result: 'Hasil cepat. Namun kepercayaan dan keadilan bisa terkikis.', strategi: 2, integritas: 0 },
            { id: 'populis', label: 'Ikuti tuntutan publik agar terlihat tegas.', result: 'Dukungan naik. Namun keputusan rapuh.', strategi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'nasional', title: 'Ruang yang Nasional', text: 'Strategi, koordinasi, dan integritas berjalan bersama. Berkas naik dengan peta risiko dan rencana pemulihan aset yang jelas.' },
        { id: 'teknokrat', title: 'Ruang yang Teknokratik', text: 'Hasil terlihat dan berkas bergerak cepat. Namun biaya manusia, saksi, dan kepercayaan publik tidak sepenuhnya dihitung.' },
        { id: 'populis', title: 'Ruang yang Populis', text: 'Dukungan publik naik karena kamu terlihat tegas. Namun bukti dan sistem belum cukup menopang keputusan.' }
      ],
      disclaimer: 'Berkas Emas: Ruang JAM adalah cerita fiktif untuk edukasi hukum dan manajemen.'
    },
    {
      id: 'eselon_agung', title: 'Berkas Emas: Ruang Jaksa Agung', color: 'Emas', bidang: 'Jaksa Agung · Kepemimpinan Institusi',
      kicker: 'Jenjang Karier VI · Puncak',
      intro: 'Kamu kini Jaksa Agung. Kasus ini bukan lagi satu perkara, tetapi ujian kebijakan, struktur, suksesi, dan kepercayaan publik. Sembilan adegan menguji kepemimpinan institusi di titik paling tinggi.',
      locked: 'Selesaikan berkas sebelumnya untuk membuka berkas ini.',
      axes: ['strategi', 'integritas'],
      axisLabels: ['Strategi', 'Integritas'],
      scenes: [
        {
          id: 'kebijakan', label: 'Adegan 01', title: 'Kebijakan Puncak', place: 'Ruang Jaksa Agung · Planning', time: 'Hari 501 · 08.00',
          text: 'Kasus ini menuntut kebijakan: seberapa jauh penuntutan, seberapa cepat pemulihan aset, dan seberapa besar ruang diskresi. Pasal 35 ayat (1) huruf a menempatkan kebijakan di tanganmu.',
          question: 'Apa kebijakan yang kamu tetapkan?',
          options: [
            { id: 'kebijakan', label: 'Tetapkan prioritas, batas diskresi, indikator, dan akuntabilitas.', result: 'Kebijakan jelas dan bisa diuji.', strategi: 2, integritas: 1 },
            { id: 'politis', label: 'Sesuaikan kebijakan dengan kepentingan politik terkuat.', result: 'Tekanan mereda. Namun independensi rusak.', strategi: 2, integritas: 0 },
            { id: 'populis', label: 'Ikuti tuntutan publik agar terlihat tegas.', result: 'Dukungan naik. Namun kebijakan rapuh.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'struktur', label: 'Adegan 02', title: 'Struktur Kejaksaan', place: 'Ruang Reformasi · Organizing', time: 'Hari 502 · 10.20',
          text: 'Kasus ini membuka celah karier, pengawasan, dan perlindungan whistleblower. Pasal 9B ayat (1) menuntut karier dan kinerja yang terbuka serta akuntabel.',
          question: 'Apa yang kamu ubah?',
          options: [
            { id: 'reformasi', label: 'Perbaiki karier, pengawasan, whistleblower, dan pipeline kepemimpinan.', result: 'Perubahan menyentuh sistem dan menyiapkan pemimpin berikutnya.', strategi: 2, integritas: 1 },
            { id: 'citra', label: 'Fokus pada kampanye citra dan slogan reformasi.', result: 'Publik melihat gerakan. Namun praktik lama berjalan.', strategi: 2, integritas: 0 },
            { id: 'seremonial', label: 'Buat acara besar tanpa mengubah prosedur.', result: 'Sorotan tinggi. Namun celah yang sama terulang.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'suksesi', label: 'Adegan 03', title: 'Suksesi', place: 'Ruang Pimpinan · Organizing', time: 'Hari 503 · 09.30',
          text: 'Institusi terlalu bergantung pada satu orang. Kamu harus menyiapkan pelaksana tugas, jalur karier, dan rencana suksesi.',
          question: 'Bagaimana kamu menyiapkan suksesi?',
          options: [
            { id: 'suksesi', label: 'Tetapkan pelaksana tugas, jalur karier, dan handover terdokumentasi.', result: 'Organisasi berjalan tanpa kekosongan kewenangan.', strategi: 2, integritas: 1 },
            { id: 'tunggu', label: 'Tunggu krisis selesai baru memikirkan suksesi.', result: 'Fokus pada krisis. Namun kekosongan bisa memperparah.', strategi: 2, integritas: 0 },
            { id: 'kultus', label: 'Buat dirimu seolah tidak tergantikan.', result: 'Kontrol kuat. Namun regenerasi berhenti.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'anggaran', label: 'Adegan 04', title: 'Anggaran Institusi', place: 'Ruang Anggaran · Organizing', time: 'Hari 504 · 11.00',
          text: 'Anggaran institusi terbatas. Kamu bisa membiayai reformasi digital, perlindungan saksi, pelatihan, atau pemulihan aset.',
          question: 'Bagaimana kamu mengalokasikan anggaran?',
          options: [
            { id: 'alokasi', label: 'Alokasikan berdasarkan risiko dan prioritas institusi.', result: 'Sumber daya tepat sasaran dan reformasi berjalan.', strategi: 2, integritas: 1 },
            { id: 'besar', label: 'Fokuskan semua anggaran untuk satu program besar.', result: 'Program terlihat. Namun kebutuhan lain terabaikan.', strategi: 2, integritas: 0 },
            { id: 'minim', label: 'Gunakan anggaran seminimal mungkin.', result: 'Anggaran aman. Namun reformasi berjalan lambat.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'media', label: 'Adegan 05', title: 'Media Nasional', place: 'Ruang Pers · Actuating', time: 'Hari 505 · 11.00',
          text: 'Media menuntut nama, angka, dan pengunduran diri. Sebagian informasi sudah bocor. Kamu harus berbicara tanpa merusak proses.',
          question: 'Bagaimana kamu mengelola media?',
          options: [
            { id: 'fakta', label: 'Sampaikan fakta terverifikasi, batas penyelidikan, dan praduga tak bersalah.', result: 'Publik mendapat kejelasan dan proses terjaga.', strategi: 2, integritas: 1 },
            { id: 'dramatis', label: 'Umumkan nama dan janji hukuman maksimal.', result: 'Media senang. Namun janji merusak perkara.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tolak semua pertanyaan sampai selesai.', result: 'Tidak ada salah bicara. Namun rumor mengisi kekosongan.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'tekanan', label: 'Adegan 06', title: 'Tekanan Politik', place: 'Ruang Jaksa Agung · Actuating', time: 'Hari 506 · 19.30',
          text: 'Seorang menteri meminta krisis selesai sebelum kunjungan kenegaraan. Seorang pengurus partai menawarkan dukungan jika kasus tertentu dihentikan.',
          question: 'Bagaimana kamu merespons?',
          options: [
            { id: 'batas', label: 'Catat kontak, tolak intervensi, dan buka jalur resmi.', result: 'Batas jelas dan tekanan tidak mengubah arah.', strategi: 2, integritas: 1 },
            { id: 'tawar', label: 'Bernegosiasi diam-diam agar dukungan aman.', result: 'Dukungan aman. Namun independensi rusak.', strategi: 2, integritas: 0 },
            { id: 'lawan', label: 'Tantang menteri di media.', result: 'Publik mendukung. Namun konflik terbuka mengorbankan institusi.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'diskresi', label: 'Adegan 07', title: 'Diskresi Agung', place: 'Ruang Keputusan · Actuating', time: 'Hari 507 · 09.10',
          text: 'Ada permintaan denda damai dan tuntutan agar semua pelaku dituntut maksimal. Pasal 35 ayat (1) huruf c dan k memberi batas, bukan kebebasan tanpa hukum.',
          question: 'Bagaimana kamu memutuskan?',
          options: [
            { id: 'batas', label: 'Gunakan diskresi terbatas, tertulis, dan diawasi; fokus pada korupsi besar.', result: 'Keputusan punya dasar dan tidak menjadi jalan bebas.', strategi: 2, integritas: 1 },
            { id: 'damai', label: 'Terima denda damai untuk korupsi agar aset cepat kembali.', result: 'Aset cepat. Namun dasar hukumnya rapuh.', strategi: 2, integritas: 0 },
            { id: 'semua', label: 'Tolak semua diskresi dan tuntut semua pelaku maksimal.', result: 'Terlihat tegas. Namun sumber daya habis.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'krisis', label: 'Adegan 08', title: 'Krisis Kepercayaan', place: 'Ruang Krisis · Actuating', time: 'Hari 508 · 21.00',
          text: 'Kepercayaan publik turun. Saksi merasa tidak aman. Pegawai kehilangan arah. Kamu harus memimpin pemulihan, bukan hanya penutupan kasus.',
          question: 'Apa keputusan krisismu?',
          options: [
            { id: 'pulih', label: 'Lindungi saksi, akui kekurangan, dan lanjutkan reformasi.', result: 'Kepercayaan mulai pulih karena ada akuntabilitas.', strategi: 2, integritas: 1 },
            { id: 'kampanye', label: 'Buat kampanye citra agar publik cepat melupakan.', result: 'Citra naik sementara. Namun akar masalah tetap.', strategi: 2, integritas: 0 },
            { id: 'diam', label: 'Tutup krisis tanpa laporan publik.', result: 'Tidak ada kontroversi baru. Namun publik kehilangan hak tahu.', strategi: 0, integritas: 2 }
          ]
        },
        {
          id: 'berkas', label: 'Adegan 09', title: 'Berkas Agung', place: 'Ruang Jaksa Agung · Puncak', time: 'Hari 520 · 17.00',
          text: 'Di meja ada tiga berkas akhir. Satu memulihkan kepercayaan; satu memulihkan kendali tetapi mahal; satu menjaga integritas tetapi lumpuh.',
          question: 'Berkas mana yang kamu tanda tangani?',
          options: [
            { id: 'negarawan', label: 'Pulihkan kepercayaan, lindungi saksi, dan reformasi institusi.', result: 'Krisis tidak hilang tanpa bekas, tetapi institusi keluar lebih kuat.', strategi: 2, integritas: 1 },
            { id: 'kendali', label: 'Pulihkan kendali secepat mungkin, meski biaya tinggi.', result: 'Krisis mereda. Namun kepercayaan dan keadilan terkikis.', strategi: 2, integritas: 0 },
            { id: 'lumpuh', label: 'Pertahankan integritas tanpa strategi dan kapasitas.', result: 'Niat baik terjaga. Namun krisis melumpuhkan institusi.', strategi: 0, integritas: 2 }
          ]
        }
      ],
      endings: [
        { id: 'negarawan', title: 'Ruang Negarawan', text: 'Kebijakan, struktur, dan kepercayaan bergerak bersama. Institusi keluar dari krisis dengan luka, tetapi dengan arah yang lebih jelas.' },
        { id: 'kendali', title: 'Ruang Kendali', text: 'Krisis mereda karena kendali dipulihkan cepat. Namun kepercayaan, saksi, dan reformasi menjadi korban.' },
        { id: 'lumpuh', title: 'Ruang Lumpuh', text: 'Integritas dijaga, tetapi strategi dan kapasitas tidak cukup. Krisis berlarut dan institusi kehilangan arah.' }
      ],
      disclaimer: 'Berkas Emas: Ruang Jaksa Agung adalah cerita fiktif untuk edukasi hukum dan manajemen.'
    }
  ];

  var jenjangMap = {
    blue: 'Jaksa Fungsional', green: 'Jaksa Fungsional', asset: 'Jaksa Fungsional', redtua: 'Jaksa Fungsional',
    eselon4: 'Eselon IV', buronan: 'Eselon IV', tikus: 'Eselon IV', audit: 'Eselon IV',
    eselon3: 'Eselon III', jaringan: 'Eselon III', banding: 'Eselon III', hukum: 'Eselon III', dpa: 'Eselon III',
    eselon2: 'Eselon II', saksi: 'Eselon II', tertunda: 'Eselon II', lingkungan: 'Eselon II',
    eselon1: 'Eselon I', protokol: 'Eselon I', rantai: 'Eselon I', gelap: 'Eselon I', laut: 'Eselon I', kristal: 'Eselon I', jendela: 'Eselon I',
    eselon_agung: 'Jaksa Agung', keputusan: 'Jaksa Agung', rantai_keputusan: 'Jaksa Agung', puncak_krisis: 'Jaksa Agung', putih: 'Jaksa Agung'
  };
  D.story.colorArcs.forEach(function (arc) { arc.jenjang = jenjangMap[arc.id] || 'Jaksa Fungsional'; });
  var careerOrder = [
    'blue', 'green', 'asset', 'redtua',
    'eselon4', 'buronan', 'tikus', 'audit',
    'eselon3', 'jaringan', 'banding', 'hukum', 'dpa',
    'eselon2', 'saksi', 'tertunda', 'lingkungan',
    'eselon1', 'protokol', 'rantai', 'gelap', 'laut', 'kristal', 'jendela',
    'eselon_agung', 'keputusan', 'rantai_keputusan', 'puncak_krisis', 'putih'
  ];
  D.story.colorArcs.sort(function (a, b) { return careerOrder.indexOf(a.id) - careerOrder.indexOf(b.id); });

  D.material.fileColors = [
    { color: 'Putih', hex: '#f1ead8', bidang: 'Jaksa Agung dan Wakil Jaksa Agung', note: 'Naskah dinas pimpinan.' },
    { color: 'Kuning Tua', hex: '#a8792c', bidang: 'Pembinaan, termasuk Pusat Pemulihan Aset', note: 'Pemulihan aset memakai warna ini.' },
    { color: 'Hijau Muda', hex: '#7f9b6a', bidang: 'Intelijen, termasuk Pusat Penerangan Hukum', note: 'Penyelidikan, pengamanan, dan penggalangan.' },
    { color: 'Merah Tua', hex: '#8c3434', bidang: 'Tindak Pidana Umum (Pidum)', note: 'Penuntutan pidana umum.' },
    { color: 'Merah Muda', hex: '#c46a6a', bidang: 'Tindak Pidana Khusus (Pidsus)', note: 'Korupsi, pencucian uang, dan pidana khusus lain.' },
    { color: 'Kuning Muda', hex: '#d5b85c', bidang: 'Perdata dan Tata Usaha Negara (Datun)', note: 'Gugatan perdata, TUN, dan bantuan hukum negara.' },
    { color: 'Biru Muda', hex: '#6f91a8', bidang: 'Pengawasan', note: 'Audit internal, pengaduan, dan pengawasan perilaku.' }
  ];
  D.material.fileColorSource = 'Peraturan Kejaksaan Republik Indonesia Nomor 2 Tahun 2019 tentang Administrasi Kejaksaan. Warna Perunggu, Tembaga, Perak, dan Emas adalah penanda jenjang fiktif, bukan warna bidang resmi.';
})(window.GAME_DATA);
