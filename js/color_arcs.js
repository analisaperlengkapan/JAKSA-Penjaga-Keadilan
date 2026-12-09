(function (D) {
  if (!D || !D.story) return;

  D.story.colorArcs = [
    {
      id: 'blue', title: 'Berkas Biru', color: 'Biru Muda', bidang: 'Pengawasan',
      kicker: 'Berkas Lanjutan V · Pengawasan Internal',
      intro: 'Sebuah laporan tanpa nama masuk ke meja pengawasan: seorang jaksa diduga membocorkan berkas perkara ke pihak yang sedang diperiksa. Tidak ada saksi yang mau tampil, dan berkas yang disebut hilang dari arsip. Kamu harus mengawasi pengawas—tanpa menjadi alat siapa pun.',
      locked: 'Berkas Biru terbuka setelah Berkas Kuning selesai.',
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
      locked: 'Berkas Hijau terbuka setelah Berkas Biru selesai.',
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
      locked: 'Berkas Kuning Tua terbuka setelah Berkas Hijau selesai.',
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
    }
  ];

  D.material.fileColors = [
    { color: 'Putih', hex: '#f1ead8', bidang: 'Jaksa Agung dan Wakil Jaksa Agung', note: 'Naskah dinas pimpinan.' },
    { color: 'Kuning Tua', hex: '#a8792c', bidang: 'Pembinaan, termasuk Pusat Pemulihan Aset', note: 'Pemulihan aset memakai warna ini.' },
    { color: 'Hijau Muda', hex: '#7f9b6a', bidang: 'Intelijen, termasuk Pusat Penerangan Hukum', note: 'Penyelidikan, pengamanan, dan penggalangan.' },
    { color: 'Merah Tua', hex: '#8c3434', bidang: 'Tindak Pidana Umum (Pidum)', note: 'Penuntutan pidana umum.' },
    { color: 'Merah Muda', hex: '#c46a6a', bidang: 'Tindak Pidana Khusus (Pidsus)', note: 'Korupsi, pencucian uang, dan pidana khusus lain.' },
    { color: 'Kuning Muda', hex: '#d5b85c', bidang: 'Perdata dan Tata Usaha Negara (Datun)', note: 'Gugatan perdata, TUN, dan bantuan hukum negara.' },
    { color: 'Biru Muda', hex: '#6f91a8', bidang: 'Pengawasan', note: 'Audit internal, pengaduan, dan pengawasan perilaku.' }
  ];
  D.material.fileColorSource = 'Peraturan Kejaksaan Republik Indonesia Nomor 2 Tahun 2019 tentang Administrasi Kejaksaan.';
})(window.GAME_DATA);
