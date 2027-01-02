/* Data edukatif bertema tugas & fungsi Kejaksaan Republik Indonesia.
   Acuan: UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021 tentang Kejaksaan RI;
   UU No. 1 Tahun 2023 (KUHP); UU No. 20 Tahun 2025 (KUHAP);
   UU No. 1 Tahun 2026 (Penyesuaian Pidana); Perja No. 15 Tahun 2020. */
window.GAME_DATA = {
  areas: [
    {
      id: 'Tugas & Fungsi', name: 'Tugas & Fungsi', kicker: 'Dasar Kejaksaan', icon: 'scale',
      desc: 'Penuntutan, eksekusi, penyidikan, dan kewenangan lain Kejaksaan.'
    },
    {
      id: 'Ujian Karier', name: 'Ujian Karier', kicker: 'Sidang Paripurna', icon: 'gavel',
      desc: 'Materi campuran seluruh jenjang karier dan tugas Adhyaksa.'
    },
    {
      id: 'Operasi Khusus I', name: 'Operasi Khusus I', kicker: 'Korupsi', icon: 'shield',
      desc: 'Penyelidikan, penyidikan, dan penuntutan kasus korupsi.'
    },
    {
      id: 'Operasi Khusus II', name: 'Operasi Khusus II', kicker: 'TPPU', icon: 'coins',
      desc: 'Penyidikan dan penuntutan tindak pidana pencucian uang, bersama bidang Pemulihan Aset.'
    }
  ],

  story: {
    title: 'Jejak Keadilan',
    subtitle: 'Berkas Nusa Karya',
    tagline: 'Satu laporan dari desa, sebuah map kusam, dan kuitansi yang terlalu rapi. Cerita ini terbuka bab demi bab, mengikuti tahap yang kamu selesaikan.',
    disclaimer: 'Cerita fiktif untuk edukasi. Nama, tempat, dan peristiwa tidak merujuk orang atau instansi nyata.',
    prologue: {
      label: 'Prolog · Senin, 05.40',
      title: 'Laporan dari Suka Maju',
      text: 'Hujan belum reda ketika Rina Prameswari, guru SD Suka Maju, meletakkan map kusam di meja jaga. Di dalamnya ada foto ruang kelas yang retak, kuitansi proyek senilai Rp1,8 miliar, dan satu nama yang muncul di setiap dokumen: PT Nusa Karya. "Kami hanya ingin anak-anak punya ruang kelas yang tidak bocor," katanya. Kamu, Ajun Jaksa baru di Kejari Nusa Karya, membuka berkas pertama hari itu.',
      quote: 'Berkas ini terlalu rapi untuk sebuah kebetulan.'
    },
    cast: [
      { initials: 'RP', name: 'Rina Prameswari', role: 'Guru SD Suka Maju · Pelapor', desc: 'Berani membawa bukti kecil yang membuka perkara besar.' },
      { initials: 'HW', name: 'Harun Wibawa', role: 'Kepala Desa Suka Maju · Saksi', desc: 'Tahu banyak, tetapi keluarganya terus ditekan.' },
      { initials: 'RK', name: 'Ratna Kusuma', role: 'Auditor Forensik · Mitra', desc: 'Membaca angka seperti peta dan tidak percaya pada kebetulan.' },
      { initials: 'BA', name: 'Baron Aditama', role: 'Direktur PT Nusa Karya · Tersangka', desc: 'Selalu punya dokumen yang tampak sempurna.' },
      { initials: 'SP', name: 'Seno Pratama', role: 'Perantara · Penghubung', desc: 'Menjual akses, mencari celah, dan menghilang saat dibutuhkan.' },
      { initials: 'BW', name: 'Baskara Wardana', role: 'Bupati Nusa Karya · Aktor Intelektual', desc: 'Tersenyum di depan kamera, menandatangani dari balik meja.' }
    ],
    chapters: [
      {
        stage: 1, tier: 'Dasar', title: 'Laporan yang Terlalu Rapi', place: 'Meja Verifikasi · Kejari Nusa Karya', time: 'Hari 1',
        brief: 'Laporan Rina tenggelam di antara aduan rutin. Pola nama PT Nusa Karya membuatmu berhenti membaca.',
        text: 'Pagi pertama dimulai dengan tumpukan laporan: pencurian, narkotika, sengketa tanah, dan satu map dari Suka Maju. Saat memilah, kamu menyadari tiga proyek desa berbeda memakai nomor kuitansi yang berurutan dan satu rekanan yang sama. Tidak ada yang mencurigakan secara sendiri-sendiri. Justru itu yang membuatnya mencurigakan.',
        clue: 'Cocokkan nomor proyek, tanggal, dan nama rekanan sebelum menentukan bidang.',
        interlude: { label: 'Jeda · Gudang Arsip', text: 'Di gudang arsip, kamu menemukan map lama yang tidak pernah dimasukkan ke berkas. Di dalamnya ada daftar nama warga yang menerima bantuan, dan satu nama yang sama muncul di tiga proyek berbeda.' },
        after: 'Tiga proyek mengarah ke PT Nusa Karya. Berkas naik ke meja penyidikan; pintu pertama menuju jaringan yang lebih besar terbuka.'
      },
      {
        stage: 2, tier: 'Dasar', title: 'Berkas yang Bicara', place: 'Ruang Penyusunan Berkas · Kejari Nusa Karya', time: 'Hari 12',
        brief: 'Saksi mulai berani bicara. Setiap alat bukti harus berdiri di atas prosedur, bukan hanya keyakinan.',
        text: 'Harun Wibawa datang dengan tangan gemetar. Ia mengaku diminta menandatangani laporan proyek yang tidak pernah dikerjakan. Di kantor lain, Ratna mengirim tabel arus kas yang menunjukkan pembayaran ke rekening perusahaan cangkang. Baron Aditama tersenyum lewat kuasa hukumnya dan menantang: "Buktikan mana yang sah."',
        clue: 'Alat bukti yang sah lebih berharga daripada kesaksian yang dramatis.',
        reactions: {
          terima: 'Amplop itu membuat Seno merasa punya pegangan. Ia mulai mengirim pesan-pesan kecil, seolah menguji seberapa jauh kamu bisa dibeli.',
          laporkan: 'Laporanmu membuat pengawasan mencurigai kebocoran. Seno menarik diri, tetapi jejak teleponnya tertinggal.',
          diam: 'Tidak ada catatan, tetapi Seno membaca keheninganmu sebagai celah. Ia kembali menawarkan bantuan pada pertemuan berikutnya.'
        },
        interlude: { label: 'Jeda · Ruang Tunggu', text: 'Rina menunggu di koridor dengan tangan gemetar. Ia membawa foto ruang kelas yang retak, bukan untuk bukti, tetapi untuk mengingatkanmu mengapa berkas ini harus tetap hidup.' },
        after: 'Berkas dilimpahkan ke pengadilan. Di lembar memo yang terselip, nama Bupati Baskara Wardana muncul untuk pertama kali.'
      },
      {
        stage: 3, tier: 'Menengah', title: 'Meja Hijau', place: 'Pengadilan Negeri Nusa Karya', time: 'Hari 47',
        brief: 'Pembela mencoba membalik fakta. Kamu harus menjaga konstruksi dakwaan tetap utuh di bawah tekanan.',
        text: 'Ruang sidang penuh. Penasihat hukum menyebut laporan audit "hanya dugaan" dan menyorot setiap celah prosedur. Rina hadir, kali ini bukan sebagai pelapor, melainkan saksi. Saat ia menunjukkan foto ruang kelas yang retak, ruangan hening. Kamu menyadari perkara ini bukan tentang satu proyek, melainkan tentang siapa yang boleh mengambil uang rakyat.',
        clue: 'Jawab bantahan dengan pasal dan alat bukti, bukan dengan emosi.',
        reactions: {
          lindungi: 'Harun bersaksi lebih tenang. Ia menyebut nama seorang pejabat desa yang menerima setoran dari proyek fiktif.',
          paksa: 'Harun bersaksi, tetapi matanya terus ke pintu. Sebagian keterangannya goyah saat pembela menekan.',
          tunda: 'Kesaksian Harun tertunda. Jaksa pembela memanfaatkan waktu untuk menyusun bantahan baru.'
        },
        interlude: { label: 'Jeda · Koridor Pengadilan', text: 'Di koridor, Seno menawarkan jabat tangan dan janji bahwa semuanya bisa diselesaikan tanpa sorotan. Kamu melihat jam dinding: sidang pertama baru dimulai, tetapi tekanan sudah lebih dulu masuk.' },
        after: 'Baron divonis di tingkat pertama. Namun uang negara belum kembali, dan jejak asetnya mulai menghilang.'
      },
      {
        stage: 4, tier: 'Menengah', title: 'Aset yang Menghilang', place: 'Ruang Eksekusi · Kejaksaan Negeri', time: 'Hari 70',
        brief: 'Putusan tidak otomatis mengembalikan uang rakyat. Ada rekening, tanah, dan kendaraan yang berpindah tangan.',
        text: 'Satu per satu aset Baron diperiksa. Sebuah rumah sudah dialihkan ke nama kerabat, dua kendaraan dijual di bawah harga pasar, dan rekening perusahaan kosong. Di sudut ruang eksekusi, Ratna menyerahkan berkas baru: aliran dana berujung ke yayasan pendidikan yang tidak pernah memiliki siswa.',
        clue: 'Bedakan putusan, upaya hukum, dan tindakan eksekusi yang tepat.',
        reactions: {
          tolak: 'Tawaran damai gagal. Tim pembela menyiapkan serangan baru, tetapi kamu punya waktu untuk memperkuat alat bukti.',
          terima: 'Uang kembali, tetapi Baron tersenyum. Ia tahu ada celah yang bisa dipakai untuk menekan proses hukum.',
          tunda: 'Penundaan memberi Baron waktu memindahkan aset. Ratna mencatat perpindahan itu sebagai temuan baru.'
        },
        interlude: { label: 'Jeda · Malam di Kantor', text: 'Lampu kantor menyala sampai larut. Ratna menempel peta aliran dana di dinding, sementara kamu membaca ulang laporan Baron dan menyadari ada satu rekening yang tidak pernah muncul di berkas.' },
        after: 'Jejak aset mengarah ke yayasan dan rekening di luar daerah. Perkara bergerak dari korupsi menuju pencucian uang.'
      },
      {
        stage: 5, tier: 'Lanjut', title: 'Peta Aliran Dana', place: 'Tim Khusus · Kejaksaan Tinggi', time: 'Hari 95',
        brief: 'Aliran dana membentuk pola. Setiap simpul membawa nama baru, termasuk pejabat yang selama ini diam.',
        text: 'Di ruang koordinasi, peta aliran dana dipasang di dinding. Garis merah menghubungkan proyek desa, bantuan sosial, yayasan, dan sebuah perusahaan konsultan. Seno Pratama, perantara yang selalu muncul di persimpangan, ternyata menerima transfer dari dua sumber berbeda. Semakin dalam kamu menggali, semakin jelas bahwa ini bukan perbuatan tunggal.',
        clue: 'Susun urutan peristiwa dari laporan masyarakat sampai eksekusi; jangan melompati tahap.',
        route: {
          dana: 'Kamu memilih mengikuti arus uang. Ratna memetakan rekening yayasan dan menemukan pembayaran ke perusahaan konsultan yang tidak punya kantor. Nama Baskara muncul di dua dokumen berbeda.',
          saksi: 'Kamu memilih mengamankan saksi. Rina dan Harun dipindahkan ke rumah aman; dari balik pintu, Harun menyebut seorang pejabat desa yang menerima setoran bulanan.',
          politik: 'Kamu memilih membongkar jalur politik. Seno ternyata menghubungkan Baskara dengan dua pengusaha yang mendapat proyek tanpa tender; telepon mereka terekam dalam catatan kunjungan.'
        },
        reactions: {
          sesuai: 'Eksekusi berjalan. Anak-anak Baron dipindahkan dengan pendampingan sosial; tetangga mulai bicara tentang aset lain.',
          lepas: 'Aset dilepas. Ratna mencatat kejanggalan, tetapi jalan untuk memulihkannya menjadi lebih panjang.',
          tunda: 'Aset bergerak. Bukti baru muncul, tetapi sebagian uang sudah berpindah tangan.'
        },
        interlude: { label: 'Jeda · Peta di Dinding', text: 'Peta aliran dana mulai membentuk wajah: desa, yayasan, konsultan, dan perusahaan cangkang. Setiap garis yang kamu tarik menambah nama, tetapi juga menambah risiko bagi orang yang membantumu.' },
        after: 'Kamu menemukan bukti bahwa dana bansos dipakai menutup kerugian proyek. Baskara mulai menyiapkan pembelaan.'
      },
      {
        stage: 6, tier: 'Lanjut', title: 'Audit di Balik Pintu', place: 'Pengawasan Internal · Kejaksaan Agung', time: 'Hari 120',
        brief: 'Ada kebocoran di dalam tim. Audit menguji bukan hanya berkas, tetapi juga integritas penuntut.',
        text: 'Sebuah dokumen rahasia muncul di grup percakapan yang seharusnya tidak tahu apa-apa. Ratna menemukan tanda tangan yang hilang dan tanggal penyitaan yang tidak cocok. Tim mulai saling curiga. Di tengah tekanan, kamu harus memilih: menutupi celah agar perkara terlihat rapi, atau membukanya meski nama baik sendiri dipertaruhkan.',
        clue: 'Rantai bukti dan hak tersangka tidak boleh dikorbankan demi hasil cepat.',
        route: {
          dana: 'Berkas rekening mengarah ke yayasan pendidikan yang tidak memiliki siswa. Ratna menemukan dana bantuan sosial diputar melalui tiga rekening sebelum kembali ke proyek.',
          saksi: 'Kesaksian Harun menguat. Ia mengaku diminta menandatangani laporan palsu oleh seorang pejabat yang kini berusaha menghubunginya lagi.',
          politik: 'Jejak Baskara makin jelas. Dokumen perjalanan dan jadwal pertemuan menunjukkan ia hadir saat proyek-proyek itu disetujui.'
        },
        reactions: {
          verifikasi: 'Memo terverifikasi. Sumber dilindungi dan temuanmu masuk ke rantai bukti resmi.',
          sebar: 'Memo tersebar. Penyelidikan menjadi sorotan, tetapi sejumlah saksi menarik diri karena takut.',
          abaikan: 'Memo hilang dari peredaran. Peluang menghubungkan dokumen itu dengan tersangka lain tertutup.'
        },
        interlude: { label: 'Jeda · Suara dari Balik Pintu', text: 'Di balik pintu ruang audit, dua pegawai berbicara pelan tentang dokumen yang diminta atasan. Kamu tidak membuka pintu; kamu mencatat waktu, nama, dan alasan mereka takut.' },
        after: 'Satu oknum diamankan. Baskara kehilangan kendali, tetapi serangan balik justru baru dimulai.'
      },
      {
        stage: 7, tier: 'Sulit', title: 'Badai di Nusa Karya', place: 'Ruang Krisis · Kejaksaan Tinggi', time: 'Hari 140',
        brief: 'Tekanan politik, berita palsu, dan ancaman kepada saksi datang bersamaan. Keputusanmu menentukan kepercayaan publik.',
        text: 'Seorang penyebar informasi mengunggah video yang menyebut kasus ini "rekayasa". Rumah Rina dilempari batu, dan Harun mencabut kesaksiannya karena takut. Di ruang krisis, telepon terus berbunyi: ada yang menawarkan damai, ada yang mengancam. Kamu sadar satu keputusan salah bisa menghapus bertahun-tahun kerja.',
        clue: 'Lindungi saksi, jaga data, dan komunikasikan proses hukum secara terbuka.',
        route: {
          dana: 'Serangan balik menyasar audit. Seseorang mengirim surat yang menyebut Ratna melanggar prosedur; kamu harus menjaga rantai bukti tetap utuh.',
          saksi: 'Tekanan beralih ke Rina. Kamu menambah pengamanan dan menyiapkan pernyataan publik yang menenangkan warga.',
          politik: 'Manuver Baskara tercium. Ia mencoba memindahkan dana kampanye ke rekening keluarga, tetapi timmu sudah menandai polanya.'
        },
        reactions: {
          lindungi: 'Rina terlindungi dan bersedia menjadi saksi utama. Kesaksiannya menjadi jangkar di tengah badai.',
          diam: 'Rina menarik diri. Kesaksian melemah, dan ruang sidang kehilangan suara yang paling gigih.',
          pindah: 'Perkara berpindah. Koordinasi terhambat, meski berkas tetap berjalan.'
        },
        strategy: {
          terbuka: 'Kamu membuka sebagian berkas ke publik. Wartawan mulai membandingkan dokumen, dan tekanan justru berpindah ke pihak yang selama ini menutup pintu.',
          terukur: 'Kamu menyusun skenario pemulihan aset. Tim keuangan menawarkan jalur damai yang ketat, sementara penyidik terus mengunci rekening yang tersisa.',
          terlindung: 'Kamu memilih jalur senyap. Rina dan Harun dipindahkan lagi, sementara timmu bekerja dari keterangan yang tidak pernah muncul di berita.'
        },
        interlude: { label: 'Jeda · Telepon Tengah Malam', text: 'Telepon berdering pukul dua pagi. Suara di seberang tidak mau menyebut nama, hanya berkata bahwa daftar saksi sudah bocor. Kamu mencatat nomor itu, lalu memeriksa siapa yang memiliki akses.' },
        after: 'Dengan perlindungan saksi dan keterbukaan, jaringan mulai retak. Baskara dan Baron bersiap menghadapi babak akhir.'
      },
      {
        stage: 8, tier: 'Puncak', title: 'Sidang Paripurna', place: 'Kejaksaan Agung · Jakarta', time: 'Hari 180',
        brief: 'Semua benang bertemu. Baskara, Baron, dan jaringan penggelapan dana rakyat diadili di bawah sorotan.',
        text: 'Berkas Nusa Karya kini setebal tiga lemari. Di ruang paripurna, para pemangku kepentingan mendengar rangkaian temuan: proyek fiktif, bantuan sosial yang dibelokkan, yayasan tanpa siswa, dan aliran dana lintas daerah. Kamu berdiri di podium, bukan sebagai satu jaksa, tetapi sebagai penjaga keadilan yang mewakili banyak orang yang pernah diam.',
        clue: 'Gunakan seluruh pengetahuan tugas, fungsi, struktur, dan etika Kejaksaan.',
        route: {
          dana: 'Di podium, kamu membuka peta aliran dana: proyek desa, bansos, yayasan, dan konsultan menjadi satu rantai yang sulit dibantah.',
          saksi: 'Di podium, kamu mengutip kesaksian Rina dan Harun. Ruang sidang hening ketika nama-nama yang selama ini diam disebut satu per satu.',
          politik: 'Di podium, kamu membuka dokumen pertemuan dan aliran dana politik. Baskara menyadari bahwa koneksinya tidak lagi cukup melindunginya.'
        },
        reactions: {
          tolak: 'Intervensi tercatat. Pengawasan turun, dan permintaan itu justru menjadi bukti tambahan.',
          turut: 'Permintaan itu membuka celah. Tim kehilangan arah, dan sebagian berkas harus disusun ulang.',
          tunda: 'Waktu habis. Keputusan menunda menjadi beban yang harus kamu bawa ke ruang paripurna.'
        },
        strategy: {
          terbuka: 'Di ruang sidang, kamu membuka dokumen yang selama ini disembunyikan. Publik mengikuti setiap angka, dan Baskara kehilangan ruang untuk bermanuver.',
          terukur: 'Di ruang sidang, kamu menempatkan pemulihan aset sebagai ukuran keberhasilan. Sebagian tersangka bekerja sama, tetapi keadilan bagi korban tetap harus dibuktikan.',
          terlindung: 'Di ruang sidang, kamu menjaga nama saksi tetap terlindung. Keterangan mereka dibacakan dengan hati-hati, dan Baskara tidak sempat menekan mereka lagi.'
        },
        interlude: { label: 'Jeda · Sebelum Palu', text: 'Lima menit sebelum sidang, kamu berdiri di balik pintu ruang paripurna. Di luar, warga Desa Suka Maju menunggu di bawah payung. Kamu membetulkan dasi, menarik napas, dan melangkah masuk.' },
        after: 'Baskara dan Baron dinyatakan bersalah. Uang negara dikembalikan, sekolah Suka Maju dibangun ulang, dan nama Rina kembali disebut—bukan sebagai korban, tetapi sebagai orang yang berani.'
      }
    ],
    routes: [
      { id: 'dana', title: 'Aliran Dana', short: 'Ikuti rekening, yayasan, dan perusahaan cangkang.', desc: 'Ratna membantu memetakan aliran uang dari proyek desa sampai dana bantuan sosial.' },
      { id: 'saksi', title: 'Perlindungan Saksi', short: 'Amankan Rina, Harun, dan suara warga.', desc: 'Keselamatan saksi menjadi prioritas; keterangan mereka membuka nama-nama baru.' },
      { id: 'politik', title: 'Jejak Politik', short: 'Bongkar hubungan Baskara dan para penyandang dana.', desc: 'Seno, dokumen perjalanan, dan jadwal pertemuan membuka jalur kekuasaan di balik proyek.' }
    ],
    strategies: [
      { id: 'terbuka', title: 'Terbuka', short: 'Bawa perkara ke ruang publik.', desc: 'Buka sebagian berkas dan hadapi tekanan dengan transparansi; publik menjadi pengawas.' },
      { id: 'terukur', title: 'Terukur', short: 'Utamakan pemulihan aset negara.', desc: 'Susun skenario pemulihan aset dan batasi ruang negosiasi hanya pada tersangka yang bekerja sama.' },
      { id: 'terlindung', title: 'Terlindung', short: 'Lindungi saksi sampai putusan.', desc: 'Jalankan perkara secara senyap, amankan saksi, dan serang jaringan lewat keterangan yang tercatat.' }
    ],
    strategyEnd: {
      terbuka: 'Strategi terbuka yang kamu pilih membuat ruang sidang menjadi panggung publik: setiap dokumen yang dibuka mempersempit ruang bagi kompromi.',
      terukur: 'Strategi terukur yang kamu pilih memulihkan aset lebih cepat, tetapi meninggalkan catatan bahwa tidak semua pertanyaan berakhir di ruang sidang.',
      terlindung: 'Strategi terlindung yang kamu pilih menjaga nyawa saksi di atas sorotan; kemenangan ini tidak selalu terlihat, tetapi jejaknya terasa di setiap keterangan yang selamat.'
    },
    shadow: {
      title: 'Berkas Bayangan',
      subtitle: 'Empat ruangan setelah putusan.',
      kicker: 'Berkas Lanjutan · Pasca-Putusan',
      intro: 'Putusan sudah dibacakan, tetapi tidak semua pintu tertutup. Sebuah map tanpa nomor sampai ke mejamu, dan di dalamnya ada nama-nama yang tidak pernah muncul di ruang sidang. Berkas Bayangan adalah cerita tentang apa yang terjadi setelah keadilan terlihat selesai.',
      locked: 'Berkas Bayangan terbuka setelah Bab 08 selesai. Di sanalah sisa pertanyaan dari Berkas Nusa Karya menunggu.',
      scenes: [
        {
          id: 'surat', label: 'Adegan 01', title: 'Surat dari Masa Lalu', place: 'Meja Kerja · Kejaksaan Agung', time: 'Hari 181 · 07.10',
          text: 'Kurir menyerahkan map cokelat tanpa pengirim. Di dalamnya ada surat dari akuntan Baron yang menghilang sebelum sidang, salinan rekening yayasan, dan satu kalimat: “Masih ada Rp4,2 miliar yang tidak masuk dakwaan.” Di sudut surat, sebuah nama baru: Garda Nusa—konsultan yang tidak pernah muncul di berkas.',
          question: 'Apa yang kamu lakukan dengan surat itu?',
          options: [
            { id: 'buka', label: 'Buka di depan tim dan catat sebagai bukti baru.', result: 'Tim melihat sumbernya bersama-sama. Tidak ada yang bisa mengubah cerita di belakang meja.', trait: 'terang' },
            { id: 'simpan', label: 'Baca sendiri dulu, lalu hubungi akuntan itu.', result: 'Kamu mendapatkan petunjuk pertama, tetapi tim menunggu dan waktu terus berjalan.', trait: 'hati' },
            { id: 'pengawas', label: 'Serahkan map ke pengawas internal sebelum dibuka.', result: 'Jalur resmi terbuka. Berkas bergerak lebih lambat, tetapi setiap langkah tercatat.', trait: 'taat' }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 02', title: 'Ruang Tunggu', place: 'Ruang Saksi · Lantai Tiga', time: 'Hari 182 · 13.40',
          text: 'Harun datang tanpa dijadwalkan. Ia mengatakan akuntan Baron bersedia bicara, tetapi hanya jika tidak ada polisi di ruangan. Di luar, Rina menunggu dengan map berisi nama-nama penerima bantuan. Kamu hanya punya satu ruang, satu jam, dan dua orang yang sama-sama takut.',
          question: 'Siapa yang kamu temui lebih dulu?',
          options: [
            { id: 'harun', label: 'Temui Harun dan minta perlindungan resmi untuk akuntan.', result: 'Harun mau membuka nama Garda Nusa, tetapi ia meminta jaminan tertulis sebelum bicara.', trait: 'hati' },
            { id: 'rina', label: 'Dengarkan Rina bersama tim dan buka catatannya.', result: 'Rina memberikan daftar warga yang menerima tekanan. Nama-nama itu menguatkan pola, bukan hanya cerita.', trait: 'terang' },
            { id: 'prosedur', label: 'Minta keduanya mengikuti prosedur dan membuat laporan tertulis.', result: 'Semua tercatat rapi. Tidak ada yang merasa didahulukan, tetapi kepercayaan mereka belum sepenuhnya pulih.', trait: 'taat' }
          ]
        },
        {
          id: 'rekening', label: 'Adegan 03', title: 'Rekening di Luar Peta', place: 'Ruang Data · Kejaksaan Tinggi', time: 'Hari 184 · 22.15',
          text: 'Ratna menemukan rekening Garda Nusa di sebuah bank daerah. Dana masuk melalui proyek konsultasi fiktif, lalu berpindah ke yayasan yang tidak memiliki kegiatan. Ada dua cara menutupnya: membekukan rekening sekarang atau membiarkannya terbuka untuk melihat siapa yang datang mengambil uang.',
          question: 'Apa yang kamu pilih?',
          options: [
            { id: 'bekukan', label: 'Bekukan rekening dan amankan seluruh dokumen.', result: 'Uang berhenti bergerak. Bukti terselamatkan, tetapi satu nama besar tidak pernah datang ke bank.', trait: 'taat' },
            { id: 'pantau', label: 'Pantau rekening dan siapkan jebakan transaksi.', result: 'Seorang kurir muncul dua hari kemudian. Kamu mendapatkan nama baru, tetapi risikonya ikut membesar.', trait: 'terang' },
            { id: 'lindungi', label: 'Lindungi sumber data dan jangan sentuh rekening dulu.', result: 'Sumbermu tetap aman. Rekening bergerak, tetapi keterangan yang kamu pegang jauh lebih berharga.', trait: 'hati' }
          ]
        },
        {
          id: 'meja', label: 'Adegan 04', title: 'Meja Bundar', place: 'Ruang Rapat · Kejaksaan Agung', time: 'Hari 186 · 09.00',
          text: 'Semua pihak duduk di meja yang sama: pengawas, tim penyidik, perwakilan warga, dan seorang kuasa hukum Garda Nusa. Di depanmu ada tiga map. Satu berisi bukti lengkap, satu berisi nama saksi, dan satu berisi surat perintah yang belum ditandatangani. Putusan terakhir tidak akan dibacakan oleh hakim.',
          question: 'Bagaimana kamu menutup Berkas Bayangan?',
          options: [
            { id: 'buka', label: 'Buka semua temuan ke publik dan minta pengawasan bersama.', result: 'Tekanan publik menjadi pengawal baru. Berkas ini tidak lagi milik satu institusi saja.', trait: 'terang' },
            { id: 'tutup', label: 'Tutup rapat berkas dan prioritaskan keselamatan saksi.', result: 'Nama-nama saksi tetap terlindung. Kebenaran tidak hilang, hanya disimpan sampai waktunya aman.', trait: 'hati' },
            { id: 'serah', label: 'Serahkan seluruh berkas ke pengawas dan minta audit independen.', result: 'Berkas berpindah tangan. Kamu melepaskan kendali, tetapi membangun rantai pertanggungjawaban yang lebih panjang.', trait: 'taat' }
          ]
        }
      ],
      endings: [
        { id: 'terang', title: 'Berkas yang Menyala', text: 'Kamu memilih membuka Berkas Bayangan ke publik. Garda Nusa menjadi nama yang tidak bisa lagi disembunyikan, dan warga Desa Suka Maju belajar bahwa putusan bukan akhir dari pengawasan.' },
        { id: 'hati', title: 'Jejak yang Terlindung', text: 'Kamu memilih melindungi orang-orang yang membuat berkas ini hidup. Tidak semua nama masuk berita, tetapi setiap saksi yang selamat adalah kemenangan yang tidak bisa dihitung dengan angka.' },
        { id: 'taat', title: 'Rantai yang Rapi', text: 'Kamu memilih menyerahkan berkas melalui jalur resmi. Prosesnya lebih lambat, tetapi setiap dokumen memiliki tanda tangan, setiap langkah memiliki pengawas, dan tidak ada kebenaran yang bergantung pada satu orang saja.' }
      ],
      disclaimer: 'Berkas Bayangan adalah epilog fiktif untuk pendidikan. Nama, tempat, dan peristiwa tidak merujuk orang atau instansi nyata.'
    },
    black: {
      title: 'Berkas Hitam',
      subtitle: 'Lima ruangan, satu jaringan yang tidak pernah benar-benar pergi.',
      kicker: 'Berkas Lanjutan II · Jaringan Terakhir',
      intro: 'Berkas Bayangan sudah ditutup, tetapi sebuah kotak besi ditemukan di balik dinding gudang arsip. Di dalamnya ada buku hitam berisi nama penerima, nomor rekening, dan satu halaman yang disobek. Halaman itu tidak berisi uang; ia berisi nama orang-orang yang selama ini menjaga agar berkas tidak pernah sampai ke pengadilan.',
      introByEnding: {
        terang: 'Berkas Bayangan sudah dibuka ke publik. Tekanan itu membuat seseorang panik dan meninggalkan kotak besi di gudang arsip. Di dalamnya ada buku hitam berisi nama penerima, nomor rekening, dan satu halaman yang disobek.',
        hati: 'Berkas Bayangan ditutup dengan nama-nama saksi tetap terlindung. Seorang informan mengirim pesan singkat: “Kotaknya masih di gudang.” Di dalamnya ada buku hitam yang tidak pernah masuk daftar barang bukti.',
        taat: 'Berkas Bayangan sudah diserahkan ke pengawas. Salinan buku hitam ditemukan di ruang arsip pengawasan, bersama catatan bahwa halaman terakhirnya “hilang saat pemindahan.”'
      },
      locked: 'Berkas Hitam terbuka setelah lima adegan Berkas Bayangan selesai.',
      scenes: [
        {
          id: 'kotak', label: 'Adegan 01', title: 'Kotak di Balik Dinding', place: 'Gudang Arsip · Kejaksaan Agung', time: 'Hari 190 · 06.20',
          text: 'Kotak besi itu terkunci, tetapi kuncinya tergantung di dalam lemari arsip yang seharusnya sudah dikosongkan. Di dalamnya ada buku hitam, peta rekening, dan sebuah flash drive bertuliskan “Nama Terlindung”. Kamu hanya punya waktu sebelum gedung mulai ramai.',
          question: 'Apa yang kamu lakukan dengan kotak itu?',
          options: [
            { id: 'tim', label: 'Buka bersama tim dan catat semuanya sebagai barang bukti.', result: 'Tim melihat isi kotak bersama-sama. Tidak ada satu nama pun yang bisa dihapus tanpa jejak.', bukti: 2, trust: 1 },
            { id: 'pengawas', label: 'Segel kotak dan serahkan ke pengawas internal.', result: 'Kotak berpindah ke ruang pengawasan. Jalurnya resmi, tetapi waktu berjalan lebih lambat.', bukti: 1, trust: 2 },
            { id: 'foto', label: 'Foto semua dokumen dulu, baru laporkan.', result: 'Kamu menyimpan salinan di dua tempat. Bukti aman, tetapi tim merasa tidak dilibatkan.', bukti: 2, trust: 0 }
          ]
        },
        {
          id: 'nama', label: 'Adegan 02', title: 'Nama yang Tidak Boleh Disebut', place: 'Ruang Kerja · Lantai Lima', time: 'Hari 191 · 11.05',
          text: 'Di halaman terakhir buku hitam, ada nama seorang pejabat pengawasan yang selama ini menandatangani surat penutupan penyelidikan. Ia bukan Baskara, bukan Baron, dan tidak pernah muncul di berita. Sekretarisnya menelepon: ia ingin bertemu empat mata sebelum berkas ini naik.',
          question: 'Bagaimana kamu menghadapi nama itu?',
          options: [
            { id: 'audit', label: 'Minta audit independen dan jangan bertemu sendirian.', result: 'Audit dibuka. Pejabat itu kehilangan ruang gerak, tetapi jaringan mulai menutup celah lain.', bukti: 2, trust: 1 },
            { id: 'temui', label: 'Temui langsung dengan perekam dan saksi.', result: 'Pertemuan berlangsung tegang. Kamu mendapatkan pengakuan, tetapi risikonya menjadi pribadi.', bukti: 1, trust: 2 },
            { id: 'publik', label: 'Buka nama itu ke publik melalui konferensi pers.', result: 'Publik menekan, tetapi proses etik menjadi sorotan dan sebagian saksi takut berbicara.', bukti: 2, trust: 0 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 03', title: 'Saksi yang Menyanyi Dua Kali', place: 'Ruang Saksi · Lantai Tiga', time: 'Hari 193 · 15.30',
          text: 'Harun datang lagi, kali ini dengan pengacara. Ia mengatakan rekaman lama itu “tidak lengkap” dan ingin mencabut keterangan tentang transfer ke yayasan. Di mejamu ada rekaman asli, surat ancaman, dan seorang Rina yang menunggu di luar.',
          question: 'Langkah mana yang kamu ambil?',
          options: [
            { id: 'lindung', label: 'Tempatkan Harun di rumah aman dan rekam ulang keterangannya.', result: 'Harun tenang dan mengakui tekanan. Keterangannya menguat, tetapi prosesnya lebih lama.', bukti: 1, trust: 2 },
            { id: 'rekaman', label: 'Gunakan rekaman asli dan minta ahli forensik digital menguji.', result: 'Rekaman asli terbukti utuh. Harun terpojok, tetapi keluarganya merasa tidak dilindungi.', bukti: 2, trust: 0 },
            { id: 'tunda', label: 'Tunda pemeriksaan dan beri Harun waktu bersama keluarganya.', result: 'Harun kembali beberapa hari kemudian dengan cerita yang lebih utuh, meski waktu terus menipis.', bukti: 0, trust: 2 }
          ]
        },
        {
          id: 'abadi', label: 'Adegan 04', title: 'Rekening Abadi', place: 'Ruang Data · Bank Daerah', time: 'Hari 195 · 21.40',
          text: 'Ratna menemukan rekening yayasan yang tidak pernah tidur: setiap kali disita, dana baru masuk dari proyek lain. Pemilik rekening adalah koperasi yang anggotanya memakai nama warga Desa Suka Maju. Ada tiga cara menutupnya, dan tidak ada yang tanpa biaya.',
          question: 'Apa yang kamu pilih?',
          options: [
            { id: 'bekukan', label: 'Bekukan rekening dan ajukan mutual legal assistance.', result: 'Dana berhenti mengalir. Jalur internasional terbuka, tetapi butuh kesabaran panjang.', bukti: 2, trust: 1 },
            { id: 'bocor', label: 'Bocorkan pola rekening ke publik dan minta pengawasan.', result: 'Publik memahami polanya. Bank menutup rekening, tetapi sumber data menjadi rentan.', bukti: 2, trust: 0 },
            { id: 'koperasi', label: 'Temui koperasi dan tawarkan pengembalian dana secara terukur.', result: 'Sebagian dana kembali. Warga merasa didengar, tetapi tidak semua nama bisa dijangkau.', bukti: 0, trust: 2 }
          ]
        },
        {
          id: 'palu', label: 'Adegan 05', title: 'Palu Terakhir', place: 'Ruang Sidang Tertutup · Kejaksaan Agung', time: 'Hari 198 · 08.00',
          text: 'Sidang tertutup dimulai. Di kursi saksi duduk seorang pejabat pengawasan; di kursi penonton, Rina dan warga Suka Maju. Hakim meminta kamu memilih cara menutup Berkas Hitam: membuka seluruh catatan, melindungi nama-nama yang bekerja sama, atau menyerahkan semuanya ke mekanisme internal.',
          question: 'Bagaimana kamu menutup Berkas Hitam?',
          options: [
            { id: 'buka', label: 'Buka seluruh catatan dan biarkan publik menilai.', result: 'Kebenaran menjadi milik publik. Tidak semua saksi merasa aman, tetapi tidak ada nama yang bisa disembunyikan lagi.', bukti: 2, trust: 1 },
            { id: 'lindung', label: 'Tutup sidang untuk melindungi saksi dan keluarganya.', result: 'Nama-nama tetap terlindung. Putusan diumumkan tanpa detail, dan warga percaya prosesnya berjalan.', bukti: 1, trust: 2 },
            { id: 'serah', label: 'Serahkan seluruh berkas ke pengawas dan minta reformasi internal.', result: 'Berkas berpindah ke tangan institusi. Kamu kehilangan kendali, tetapi membangun pengawasan yang lebih panjang.', bukti: 2, trust: 1 }
          ]
        }
      ],
      endings: [
        { id: 'utuh', title: 'Berkas yang Utuh', text: 'Bukti dan kepercayaan berjalan bersama. Berkas Hitam tidak hanya menutup satu jaringan; ia membuka cara baru bagi warga untuk mengawal proses hukum.' },
        { id: 'suara', title: 'Kebenaran Tanpa Suara', text: 'Kamu berhasil membongkar jaringan, tetapi sebagian saksi memilih diam. Kemenangan ini tercatat di berkas, bukan di hati orang-orang yang harus membayarnya.' },
        { id: 'lindung', title: 'Perlindungan Tanpa Nama', text: 'Nama-nama saksi selamat, tetapi beberapa pelaku besar lolos dari sorotan. Keadilan berjalan pelan, dan kamu belajar bahwa melindungi orang juga berarti menerima bahwa tidak semua kebenaran bisa diumumkan.' },
        { id: 'sisa', title: 'Jaringan yang Tersisa', text: 'Berkas Hitam ditutup, tetapi beberapa halaman tetap kosong. Jaringan itu tidak hilang; ia hanya berpindah ke tempat yang belum kamu jangkau.' }
      ],
      disclaimer: 'Berkas Hitam adalah epilog fiktif untuk pendidikan. Nama, tempat, dan peristiwa tidak merujuk orang atau instansi nyata.'
    },
    red: {
      title: 'Berkas Merah',
      subtitle: 'Enam ruangan, satu peninjauan kembali.',
      kicker: 'Berkas Lanjutan III · Palu Kedua',
      intro: 'Baron mengirim surat dari penjara: ia mengaku memiliki bukti baru bahwa saksi kunci memberikan keterangan palsu. Di luar, Rina menerima ancaman. Di dalam, sebuah fraksi di kejaksaan ingin menutup berkas sebelum publik tahu. Berkas Merah bukan tentang mencari siapa yang paling salah, tetapi tentang memilih apa yang harus diselamatkan lebih dulu.',
      introByEnding: {
        utuh: 'Berkas Hitam ditutup dengan bukti dan kepercayaan yang seimbang. Baron membaca putusan itu dari sel, lalu mengirim surat yang tidak biasa: ia menantang pengadilan untuk membuka kembali perkara—bukan untuk membebaskannya, tetapi untuk menyeret nama lain.',
        suara: 'Berkas Hitam menghasilkan bukti kuat, tetapi banyak saksi memilih diam. Dari sel, Baron mengirim surat yang menyebut satu nama yang tidak pernah hadir di persidangan. Ia tahu keheningan itu masih bisa dipakai.',
        lindung: 'Berkas Hitam melindungi nama-nama saksi, tetapi beberapa pelaku besar lolos dari sorotan. Baron memakai celah itu untuk mengirim surat dari penjara, seolah ingin membuktikan bahwa perlindungan tanpa putusan hanya menunda masalah.',
        sisa: 'Berkas Hitam ditutup dengan beberapa halaman kosong. Baron menemukan halaman yang hilang itu dan mengirimkannya dari penjara, disertai satu kalimat: “Kalian menutup berkas, bukan jaringannya.”'
      },
      locked: 'Berkas Merah terbuka setelah lima adegan Berkas Hitam selesai.',
      scenes: [
        {
          id: 'surat', label: 'Adegan 01', title: 'Surat dari Sel', place: 'Ruang Kerja · Kejaksaan Agung', time: 'Hari 205 · 07.45',
          text: 'Surat Baron ditulis dengan tangan, empat halaman, dan satu lampiran rekaman kunjungan. Ia mengaku pernah memerintahkan seseorang menekan Harun, tetapi menyebut nama pejabat pengawasan yang “meminta” ia melakukan itu. Di sudut surat, ada tanda tangan yang tidak pernah muncul di berkas mana pun.',
          question: 'Apa yang kamu lakukan dengan surat itu?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi tanda tangan dan rekaman sebelum membuka apa pun.', result: 'Tim forensik bekerja diam-diam. Bukti mulai mengeras, tetapi Rina belum tahu bahwa namanya disebut lagi.', hukum: 2, manusia: 1, institusi: 1 },
            { id: 'rina', label: 'Temui Rina lebih dulu dan jelaskan risikonya.', result: 'Rina menerima kenyataan itu dengan tenang. Ia meminta satu hal: jangan biarkan namanya dipakai tanpa izin.', hukum: 1, manusia: 2, institusi: 1 },
            { id: 'publik', label: 'Umumkan surat itu dan minta pengawasan publik.', result: 'Publik menekan, tetapi surat yang belum diverifikasi membuat sebagian pihak menyebut ini drama.', hukum: 1, manusia: 1, institusi: 2 }
          ]
        },
        {
          id: 'rekaman', label: 'Adegan 02', title: 'Rekaman dari Blok C', place: 'Lembaga Pemasyarakatan · Blok C', time: 'Hari 207 · 14.10',
          text: 'Seorang sipir menyerahkan rekaman kamera pengawas: Baron terlihat berbicara dengan seorang pengacara yang tidak terdaftar. Di menit kesebelas, Baron menyebut nama pejabat pengawasan dan kata “tutup”. Sipir itu meminta perlindungan sebelum rekaman dipakai.',
          question: 'Bagaimana kamu mengamankan rekaman dan sipir itu?',
          options: [
            { id: 'forensik', label: 'Uji forensik rekaman dan jaga rantai kustodi.', result: 'Rekaman terbukti utuh. Sipir tetap bekerja, tetapi ia mulai merasa diawasi.', hukum: 2, manusia: 0, institusi: 1 },
            { id: 'sipir', label: 'Pindahkan sipir ke rumah aman sebelum memakai rekaman.', result: 'Sipir selamat dan bersedia bersaksi. Waktu untuk memeriksa rekaman menjadi lebih sempit.', hukum: 1, manusia: 2, institusi: 1 },
            { id: 'pengawas', label: 'Serahkan rekaman ke pengawas dan minta audit internal.', result: 'Jalur resmi terbuka. Rekaman aman, tetapi sipir merasa tidak dilindungi.', hukum: 1, manusia: 0, institusi: 2 }
          ]
        },
        {
          id: 'saksi', label: 'Adegan 03', title: 'Saksi yang Kembali', place: 'Ruang Saksi · Lantai Tiga', time: 'Hari 210 · 10.20',
          text: 'Harun kembali, kali ini tanpa pengacara. Ia mengatakan seseorang memberinya naskah sebelum sidang pertama dan memintanya menyebut nama yang salah. Di mejamu ada rekaman lama, surat perintah peninjauan kembali, dan Rina yang menunggu di luar.',
          question: 'Bagaimana kamu menangani keterangan baru Harun?',
          options: [
            { id: 'sidang', label: 'Buka sidang peninjauan kembali dan uji keterangannya di depan hakim.', result: 'Harun bersaksi di ruang terbuka. Kebenaran menjadi catatan resmi, tetapi keluarganya terekspos.', hukum: 2, manusia: 1, institusi: 1 },
            { id: 'lindung', label: 'Rekam keterangan di rumah aman dan ajukan sebagai bukti tertulis.', result: 'Harun merasa aman. Keterangannya kuat, tetapi tidak semua pihak percaya pada proses tertutup.', hukum: 1, manusia: 2, institusi: 1 },
            { id: 'mediasi', label: 'Tawarkan kesepakatan keterangan dengan jaminan pemulihan.', result: 'Harun bekerja sama dan sebagian dana kembali. Namun kesepakatan itu membuat beberapa pertanyaan tidak diajukan.', hukum: 0, manusia: 2, institusi: 2 }
          ]
        },
        {
          id: 'rumah', label: 'Adegan 04', title: 'Rumah di Ujung Jalan', place: 'Desa Suka Maju · 22.30', time: 'Hari 212 · 22.30',
          text: 'Jendela rumah Rina pecah. Di dinding teras ada tulisan: “Berhenti sebelum anakmu ikut.” Rina tidak ingin pindah, tetapi anaknya mulai takut ke sekolah. Kamu hanya punya satu malam untuk memilih cara melindungi mereka.',
          question: 'Apa yang kamu lakukan untuk Rina dan keluarganya?',
          options: [
            { id: 'relokasi', label: 'Pindahkan mereka ke rumah aman dan jaga identitasnya.', result: 'Rina dan anaknya selamat. Ia kehilangan rutinitas, tetapi mendapat ruang untuk bernapas.', hukum: 1, manusia: 2, institusi: 0 },
            { id: 'jaga', label: 'Tempatkan penjagaan terbuka dan libatkan aparat desa.', result: 'Warga melihat negara hadir. Rina merasa dilindungi, tetapi pelaku bisa membaca pola penjagaan.', hukum: 1, manusia: 1, institusi: 2 },
            { id: 'dokumen', label: 'Dokumentasikan ancaman dan ajukan perlindungan resmi.', result: 'Setiap ancaman menjadi bukti. Prosesnya lambat, tetapi tidak ada langkah yang dilakukan di luar hukum.', hukum: 2, manusia: 1, institusi: 1 }
          ]
        },
        {
          id: 'etik', label: 'Adegan 05', title: 'Meja Etik', place: 'Ruang Rapat · Lantai Delapan', time: 'Hari 214 · 16.00',
          text: 'Seorang senior memanggilmu ke ruang rapat. Ia menawarkan jalan tengah: peninjauan kembali ditunda, nama pejabat pengawasan tidak disebut, dan jabatanmu dipertahankan. Di luar pintu, Rina menunggu dengan berkas ancaman. Kamu bisa merekam percakapan itu, menolak langsung, atau keluar dari ruangan.',
          question: 'Bagaimana kamu merespons tawaran itu?',
          options: [
            { id: 'tolak', label: 'Tolak tawaran dan laporkan ke pengawasan.', result: 'Tawaran itu menjadi catatan resmi. Kariermu terancam, tetapi berkas tetap hidup.', hukum: 2, manusia: 1, institusi: 1 },
            { id: 'rekam', label: 'Rekam percakapan dan buka ruang negosiasi yang transparan.', result: 'Kamu mendapatkan bukti tekanan. Negosiasi berjalan, tetapi kepercayaan di dalam kantor retak.', hukum: 1, manusia: 1, institusi: 2 },
            { id: 'mundur', label: 'Mundur dari berkas dan serahkan ke tim lain yang lebih aman.', result: 'Rina kehilangan pendamping yang ia kenal. Berkas berjalan, tetapi tanpa suara yang paling memahami desa.', hukum: 0, manusia: 2, institusi: 1 }
          ]
        },
        {
          id: 'palu', label: 'Adegan 06', title: 'Palu Kedua', place: 'Ruang Sidang Peninjauan Kembali', time: 'Hari 220 · 09.00',
          text: 'Hakim membuka sidang peninjauan kembali. Baron duduk di kursi terdakwa, Rina di barisan penonton, dan pejabat pengawasan di kursi saksi. Di depanmu ada tiga map: satu berisi bukti hukum, satu berisi nama saksi, dan satu berisi rancangan reformasi pengawasan.',
          question: 'Apa yang kamu letakkan di atas meja terakhir?',
          options: [
            { id: 'buka', label: 'Buka seluruh bukti dan minta putusan diumumkan.', result: 'Kebenaran menjadi milik publik. Rina mendengar nama suaminya disebut dengan hormat, tetapi keluarganya harus menghadapi sorotan.', hukum: 2, manusia: 1, institusi: 1 },
            { id: 'lindung', label: 'Utamakan perlindungan saksi dan bacakan putusan tanpa nama.', result: 'Nama-nama selamat. Publik tidak mendapatkan semua detail, tetapi Rina pulang tanpa ancaman baru.', hukum: 1, manusia: 2, institusi: 1 },
            { id: 'reformasi', label: 'Serahkan berkas dan rancangan reformasi ke pengawas.', result: 'Berkas berpindah ke jalur institusi. Perubahan berjalan lambat, tetapi tidak bergantung pada satu orang.', hukum: 1, manusia: 1, institusi: 2 }
          ]
        }
      ],
      endings: [
        { id: 'utuh', title: 'Keadilan yang Utuh', text: 'Hukum, kemanusiaan, dan institusi berjalan bersama. Putusan peninjauan kembali tidak hanya menghukum satu orang; ia mengubah cara kejaksaan menjaga saksi dan mengawasi dirinya sendiri.' },
        { id: 'hukum', title: 'Hukum yang Terlambat', text: 'Kamu memenangkan perkara, tetapi Rina dan saksi lain membayar harganya. Putusan tercatat rapi, sementara bekas luka di desa tidak ikut diputuskan.' },
        { id: 'manusia', title: 'Perlindungan yang Menang', text: 'Rina dan saksi lain selamat. Beberapa pelaku besar tidak terjangkau, tetapi tidak ada nama yang dikorbankan untuk sebuah berita.' },
        { id: 'institusi', title: 'Institusi yang Bertahan', text: 'Kamu memilih memperkuat mekanisme, bukan mengejar satu kemenangan. Perubahan terasa lambat, tetapi jaringan tidak lagi hanya bergantung pada keberanian satu jaksa.' },
        { id: 'tertutup', title: 'Berkas yang Tertutup', text: 'Tidak ada pihak yang cukup kuat untuk menang. Berkas Merah disimpan kembali ke lemari, dan pertanyaan-pertanyaannya menunggu jaksa lain yang belum lahir.' }
      ],
      disclaimer: 'Berkas Merah adalah epilog fiktif untuk pendidikan. Nama, tempat, dan peristiwa tidak merujuk orang atau instansi nyata.'
    },
    yellow: {
      title: 'Berkas Kuning',
      subtitle: 'Tanah, sertifikat, dan tiga cara mempertahankan negara.',
      kicker: 'Berkas Lanjutan IV · Negara Menggugat',
      intro: 'Sertifikat tanah sekolah Suka Maju hilang dari arsip desa dan muncul di meja sebuah perusahaan properti. Rina membawa salinan surat peringatan: dalam tiga puluh hari, anak-anak bisa kehilangan sekolah. Kali ini kamu tidak hanya menuntut pidana; kamu harus memilih cara mempertahankan tanah negara—lewat pengadilan, perundingan, atau mediasi warga.',
      introByEnding: {
        utuh: 'Berkas Merah berakhir dengan keadilan yang utuh. Namun putusan itu membuka satu pertanyaan yang tidak pernah diajukan: tanah sekolah Suka Maju masih tercatat atas nama yayasan yang kini dibekukan. Negara harus menggugat, dan kamu yang memegang mandatnya.',
        hukum: 'Berkas Merah berakhir dengan putusan hukum yang kuat, tetapi warga merasa suara mereka tidak didengar. Ketika sertifikat tanah sekolah hilang, kepercayaan itu menjadi ujian baru: menang di pengadilan belum tentu mengembalikan tanah.',
        manusia: 'Berkas Merah berakhir dengan perlindungan saksi yang kuat. Rina dan warga percaya kepadamu, tetapi sertifikat tanah sekolah tetap di tangan perusahaan. Kali ini kepercayaan itu harus diubah menjadi kekuatan hukum.',
        institusi: 'Berkas Merah berakhir dengan penguatan institusi. Namun reformasi belum menyentuh aset daerah. Ketika sertifikat sekolah hilang, kamu harus membuktikan bahwa institusi yang rapi juga bisa memenangkan kembali tanah rakyat.',
        tertutup: 'Berkas Merah ditutup tanpa penyelesaian. Beberapa bulan kemudian, sertifikat tanah sekolah muncul di meja lelang. Tidak ada berkas pidana yang bisa dipakai; hanya hukum perdata yang tersisa.'
      },
      locked: 'Berkas Kuning terbuka setelah enam adegan Berkas Merah selesai.',
      start: [
        {
          id: 'sertifikat', label: 'Adegan 01', title: 'Sertifikat di Laci', place: 'Kantor Desa · Suka Maju', time: 'Hari 240 · 08.15',
          text: 'Di laci meja kepala desa, kamu menemukan salinan sertifikat tanah sekolah atas nama Yayasan Nusa Cendana—yayasan yang dibekukan dalam Berkas Hitam. Di belakangnya ada tanda tangan notaris dan stempel perusahaan properti. Kepala desa mengaku tidak pernah melihat dokumen itu.',
          question: 'Langkah pertama apa yang kamu ambil?',
          options: [
            { id: 'verifikasi', label: 'Verifikasi sertifikat ke BPN dan minta salinan resmi.', result: 'Dokumen asli ditemukan di arsip BPN. Jalur hukum terbuka, tetapi prosesnya memakan waktu.', mandat: 2, komunitas: 1 },
            { id: 'warga', label: 'Duduk bersama warga dan jelaskan status tanah.', result: 'Warga memahami duduk perkara. Mereka membentuk tim pemantau, tetapi belum ada langkah hukum resmi.', mandat: 1, komunitas: 2 },
            { id: 'somasi', label: 'Kirim somasi ke perusahaan dan umumkan ke publik.', result: 'Perusahaan merespons cepat. Publik mengawasi, tetapi somasi tanpa verifikasi mudah dibantah.', mandat: 1, komunitas: 1 }
          ]
        },
        {
          id: 'rapat', label: 'Adegan 02', title: 'Rapat Desa', place: 'Balai Desa · Suka Maju', time: 'Hari 242 · 19.30',
          text: 'Rapat desa terbelah. Sebagian warga ingin tanah dijual kepada perusahaan agar mendapat uang cepat; sebagian lain menuntut sekolah dipertahankan. Rina membawa surat dari orang tua murid. Di sudut ruangan, seorang utusan perusahaan menawarkan “kompensasi” untuk desa.',
          question: 'Bagaimana kamu memimpin rapat itu?',
          options: [
            { id: 'transparan', label: 'Buka semua dokumen dan biarkan warga memutuskan.', result: 'Warga melihat peta dan sertifikat. Keputusan menjadi milik mereka, tetapi perdebatan berlangsung panas.', mandat: 1, komunitas: 2 },
            { id: 'bantuan', label: 'Tawarkan pendampingan hukum gratis dan tunda keputusan.', result: 'Warga mendapat waktu untuk berpikir. Perusahaan menuduh negara memperlambat investasi.', mandat: 2, komunitas: 1 },
            { id: 'mediasi', label: 'Ajak perusahaan duduk dalam mediasi desa.', result: 'Semua pihak bicara. Kesepakatan belum tercapai, tetapi kekerasan verbal mereda.', mandat: 1, komunitas: 1 }
          ]
        },
        {
          id: 'jalur', label: 'Adegan 03', title: 'Tiga Pintu', place: 'Ruang Kerja · Kejaksaan Negeri', time: 'Hari 245 · 10.00',
          text: 'Mandat Datun sudah di tanganmu. Ada tiga pintu: menggugat ke pengadilan, bernegosiasi dengan perusahaan, atau membangun mediasi warga. Setiap pintu punya biaya politik dan risiko yang berbeda. Tidak ada pilihan yang bisa ditarik kembali.',
          question: 'Pintu mana yang kamu buka?',
          options: [
            { id: 'litigasi', label: 'Litigasi — bawa perkara ke pengadilan perdata.', result: 'Gugatan didaftarkan. Perusahaan menyiapkan tim hukum besar, dan publik menunggu putusan.', route: 'litigasi', mandat: 0, komunitas: 0 },
            { id: 'negosiasi', label: 'Negosiasi — tawarkan pengembalian tanah dengan kompensasi terukur.', result: 'Perusahaan membuka ruang negosiasi. Warga khawatir tanah mereka dijadikan alat tawar.', route: 'negosiasi', mandat: 0, komunitas: 0 },
            { id: 'mediasi', label: 'Mediasi — libatkan tokoh desa dan mediator independen.', result: 'Mediasi dimulai. Prosesnya lambat, tetapi semua pihak punya kursi di meja.', route: 'mediasi', mandat: 0, komunitas: 0 }
          ]
        }
      ],
      routes: {
        litigasi: {
          label: 'Jalur Litigasi',
          scenes: [
            {
              id: 'sidang', label: 'Adegan 04', title: 'Ruang Sidang Perdata', place: 'Pengadilan Negeri · Ruang II', time: 'Hari 260 · 09.30',
              text: 'Sidang pertama dimulai. Kuasa hukum perusahaan menyerang legitimasi negara: “Sertifikat ini sah, dan negara tidak punya standing.” Di mejamu ada salinan BPN, keterangan notaris, dan saksi warga yang menandatangani surat pernyataan.',
              question: 'Apa senjata utama yang kamu ajukan?',
              options: [
                { id: 'ahli', label: 'Ajukan ahli hukum tanah dan bukti BPN.', result: 'Ahli menerangkan cacat prosedur sertifikat. Hakim meminta perusahaan menyerahkan dokumen asli.', mandat: 2, komunitas: 1 },
                { id: 'warga', label: 'Hadirkan warga sebagai saksi penggunaan tanah.', result: 'Warga menceritakan sekolah sejak puluhan tahun. Perusahaan menilai ini sentimen, bukan hukum.', mandat: 1, komunitas: 2 },
                { id: 'dokumen', label: 'Fokus pada rantai dokumen dan tanda tangan notaris.', result: 'Dokumen mulai terbaca. Sidang berjalan teknis, dan warga merasa tidak dilibatkan.', mandat: 2, komunitas: 0 }
              ]
            },
            {
              id: 'putusan', label: 'Adegan 05', title: 'Putusan Sela', place: 'Pengadilan Negeri · Ruang II', time: 'Hari 275 · 14.00',
              text: 'Hakim mengeluarkan putusan sela: sertifikat perusahaan ditangguhkan, tetapi sekolah belum bisa dipakai sampai putusan akhir. Perusahaan menawarkan banding. Warga menuntut agar sekolah segera dibuka.',
              question: 'Bagaimana kamu merespons putusan sela itu?',
              options: [
                { id: 'eksekusi', label: 'Ajukan eksekusi agar sekolah segera dipakai.', result: 'Sekolah dibuka kembali. Perusahaan mengajukan banding, dan konflik hukum berlanjut.', mandat: 2, komunitas: 1 },
                { id: 'banding', label: 'Siapkan jawaban banding dan jaga bukti.', result: 'Berkas banding disusun rapi. Warga harus menunggu lebih lama, tetapi putusan akhir lebih kuat.', mandat: 2, komunitas: 0 },
                { id: 'dialog', label: 'Buka dialog dengan warga dan perusahaan.', result: 'Ketegangan mereda. Sekolah belum dibuka, tetapi tidak ada bentrokan.', mandat: 1, komunitas: 2 }
              ]
            }
          ]
        },
        negosiasi: {
          label: 'Jalur Negosiasi',
          scenes: [
            {
              id: 'meja', label: 'Adegan 04', title: 'Meja Perundingan', place: 'Hotel Daerah · Ruang Nusa', time: 'Hari 260 · 13.00',
              text: 'Perusahaan menawarkan tiga opsi: membeli tanah dengan harga pasar, menukar dengan tanah di luar desa, atau membangun sekolah baru di lokasi lain. Warga menginginkan sekolah tetap di tempat yang sama.',
              question: 'Opsi mana yang kamu dukung?',
              options: [
                { id: 'nilai', label: 'Tolak jual dan minta pengembalian tanah tanpa syarat.', result: 'Perusahaan menolak. Negosiasi memanas, tetapi posisi negara jelas.', mandat: 2, komunitas: 1 },
                { id: 'warga', label: 'Minta sekolah dibangun ulang di lokasi asal sebagai syarat.', result: 'Perusahaan membuka ruang. Warga merasa didengar, tetapi biaya pembangunan menjadi perdebatan.', mandat: 1, komunitas: 2 },
                { id: 'bertahap', label: 'Terima kompensasi bertahap sambil mengajukan gugatan cadangan.', result: 'Kesepakatan awal tercapai. Namun sebagian warga menilai ini jalan menuju penjualan.', mandat: 1, komunitas: 1 }
              ]
            },
            {
              id: 'koperasi', label: 'Adegan 05', title: 'Koperasi Desa', place: 'Koperasi Suka Maju', time: 'Hari 270 · 16.20',
              text: 'Koperasi desa menawarkan membeli kembali tanah dengan dana kolektif. Perusahaan bersedia menjual jika harga cocok. Rina menghitung iuran warga; angkanya jauh dari harga pasar.',
              question: 'Apa yang kamu lakukan?',
              options: [
                { id: 'dukung', label: 'Dukung koperasi dan carikan pendampingan pembiayaan.', result: 'Koperasi mendapat pendamping. Warga merasa memiliki tanah, tetapi prosesnya panjang.', mandat: 1, komunitas: 2 },
                { id: 'tekan', label: 'Tekan perusahaan agar menurunkan harga.', result: 'Harga turun sedikit. Perusahaan menuntut konsesi lain, dan sebagian warga curiga.', mandat: 2, komunitas: 1 },
                { id: 'cadangan', label: 'Siapkan gugatan jika negosiasi gagal.', result: 'Dua jalur berjalan. Negosiasi tetap hidup, tetapi perusahaan menuduh negara bernegosiasi dengan pistol di meja.', mandat: 2, komunitas: 0 }
              ]
            }
          ]
        },
        mediasi: {
          label: 'Jalur Mediasi',
          scenes: [
            {
              id: 'mediator', label: 'Adegan 04', title: 'Mediator Desa', place: 'Balai Desa · Ruang Bundar', time: 'Hari 260 · 10.00',
              text: 'Mediator independen membuka pertemuan. Perusahaan, warga, dan pemerintah desa duduk melingkar. Rina membawa foto sekolah; perwakilan perusahaan membawa peta. Tidak ada meja untuk berdebat, hanya satu papan untuk menulis kepentingan.',
              question: 'Apa yang kamu tulis sebagai kepentingan utama?',
              options: [
                { id: 'sekolah', label: 'Sekolah tetap di lokasi asal dan dapat dipakai selama sengketa.', result: 'Semua pihak setuju sementara. Perusahaan meminta jaminan kompensasi di kemudian hari.', mandat: 1, komunitas: 2 },
                { id: 'hukum', label: 'Status tanah harus jelas sebelum sekolah dipakai.', result: 'Warga kecewa karena sekolah belum dibuka. Namun tidak ada keputusan di atas dokumen yang belum sah.', mandat: 2, komunitas: 0 },
                { id: 'bersama', label: 'Bentuk tim pemantau bersama warga dan perusahaan.', result: 'Kepercayaan mulai tumbuh. Tim pemantau tidak punya kewenangan memutus, tetapi konflik mereda.', mandat: 1, komunitas: 1 }
              ]
            },
            {
              id: 'peta', label: 'Adegan 05', title: 'Peta Tanah', place: 'Balai Desa · Meja Peta', time: 'Hari 270 · 15.00',
              text: 'Peta lama desa menunjukkan batas sekolah yang berbeda dari sertifikat perusahaan. Seorang tetua mengatakan batas itu disepakati puluhan tahun lalu. Perusahaan meminta pengukuran ulang; warga takut tanah mereka ikut tergerus.',
              question: 'Bagaimana kamu menyikapi perbedaan peta?',
              options: [
                { id: 'ukur', label: 'Minta pengukuran ulang independen dan buka hasilnya.', result: 'Pengukuran membuktikan selisih batas. Warga lega, tetapi proses hukum tetap harus berjalan.', mandat: 2, komunitas: 1 },
                { id: 'tetua', label: 'Dengarkan tetua dan dokumentasikan kesaksian sejarah.', result: 'Kesaksian tetua memperkuat cerita desa. Perusahaan menilai itu bukan bukti hukum.', mandat: 1, komunitas: 2 },
                { id: 'tunda', label: 'Tunda mediasi sampai dokumen resmi lengkap.', result: 'Mediasi berhenti sementara. Warga merasa ditinggalkan, tetapi tidak ada keputusan tergesa-gesa.', mandat: 1, komunitas: 0 }
              ]
            }
          ]
        }
      },
      final: {
        id: 'tanah', label: 'Adegan 06', title: 'Tanah Terakhir', place: 'Suka Maju · Halaman Sekolah', time: 'Hari 290 · 08.00',
        text: 'Hari putusan tiba. Di halaman sekolah, warga memasang spanduk; perusahaan memasang papan proyek. Kamu memegang tiga map: putusan, kesepakatan, dan rancangan mediasi. Apa pun yang kamu pilih, ada pihak yang akan merasa kalah.',
        question: 'Apa yang kamu letakkan di meja terakhir?',
        options: [
          { id: 'eksekusi', label: 'Eksekusi putusan dan kembalikan tanah kepada negara.', result: 'Tanah kembali ke negara. Sekolah dibuka, tetapi perusahaan melawan di tingkat banding.', mandat: 2, komunitas: 1 },
          { id: 'damai', label: 'Tandatangani kesepakatan damai dengan jaminan sekolah tetap.', result: 'Warga mendapatkan sekolah. Perusahaan mendapatkan kompensasi, dan sebagian pihak menilai negara terlalu lunak.', mandat: 1, komunitas: 2 },
          { id: 'tunda', label: 'Tunda keputusan dan serahkan ke pengadilan yang lebih tinggi.', result: 'Tidak ada yang menang hari ini. Sekolah tetap menunggu, dan warga mulai kehilangan kepercayaan.', mandat: 0, komunitas: 0 }
        ]
      },
      endings: [
        { id: 'kembali', title: 'Tanah Kembali', text: 'Tanah sekolah kembali kepada negara dan warga. Kemenangan ini bukan hanya soal sertifikat; ia membuktikan bahwa hukum perdata bisa menjadi alat perlindungan, bukan hanya penyelesaian sengketa.' },
        { id: 'damai', title: 'Damai yang Mahal', text: 'Sekolah tetap berdiri, tetapi negara harus membayar kompensasi dan perusahaan mendapat konsesi. Warga pulang dengan sekolah, sementara sebagian keadilan masih tertinggal di meja perundingan.' },
        { id: 'kertas', title: 'Putusan di Atas Kertas', text: 'Putusan berpihak pada negara, tetapi pelaksanaannya tersendat. Dokumen menjadi kuat, sementara warga masih menunggu tanahnya bisa dipakai.' },
        { id: 'menunggu', title: 'Desa yang Menunggu', text: 'Tidak ada keputusan final. Sekolah tetap berdiri di atas tanah yang statusnya diperdebatkan, dan warga belajar bahwa keadilan kadang hanya berpindah ruang tunggu.' }
      ],
      disclaimer: 'Berkas Kuning adalah epilog fiktif untuk pendidikan. Nama, tempat, dan peristiwa tidak merujuk orang atau instansi nyata.'
    },
    routeEnd: {
      dana: 'Jalur aliran dana yang kamu pilih membuat pemulihan aset menjadi lebih terukur: setiap rekening yang dibuka menutup satu celah bagi jaringan.',
      saksi: 'Jalur perlindungan saksi yang kamu pilih membuat keberanian warga menjadi bagian dari putusan; tanpa mereka, berkas ini tidak akan pernah sampai ke meja hakim.',
      politik: 'Jalur politik yang kamu pilih membuka kotak koneksi yang selama ini terlindungi; sebagian nama besar harus menjelaskan pertemuan dan dana mereka.'
    },
    endings: [
      {
        min: 80, title: 'Adhyaksa Teladan',
        short: 'Dengan integritas terjaga, kamu menutup berkas Nusa Karya tanpa kompromi. Baron dan Baskara dijatuhi hukuman, aset negara kembali, dan sekolah Suka Maju berdiri lagi. Rina mengirim foto kelas baru: bukti bahwa keberanian kecil bisa mengubah banyak hal.',
        text: 'Dengan integritas terjaga, kamu menutup berkas Nusa Karya tanpa kompromi. Baron dan Baskara dijatuhi hukuman, aset negara kembali, dan sekolah Suka Maju berdiri lagi. Rina mengirim foto kelas baru: jendela bening, dinding utuh, dan anak-anak yang tidak lagi belajar di bawah atap bocor. Di meja Jaksa Agung, kamu menulis catatan penutup: keadilan bukan satu putusan, tetapi rangkaian keberanian kecil yang dijaga sampai akhir.'
      },
      {
        min: 50, title: 'Adhyaksa Teguh',
        short: 'Perjalanan tidak selalu lurus. Kamu berhasil menutup berkas utama, tetapi beberapa kompromi membuat jejak jaringan belum sepenuhnya hilang. Sekolah Suka Maju berdiri lagi; di meja Jaksa Agung, kamu menyimpan catatan untuk perkara berikutnya.',
        text: 'Perjalanan tidak selalu lurus. Kamu berhasil menutup berkas utama dan mengembalikan sebagian besar uang negara, tetapi beberapa kompromi membuat jejak jaringan belum sepenuhnya hilang. Sekolah Suka Maju berdiri lagi, meski perbaikan lain harus menunggu. Di meja Jaksa Agung, kamu menyimpan catatan untuk perkara berikutnya: integritas bukan hadiah sekali jadi, melainkan latihan setiap hari.'
      },
      {
        min: 0, title: 'Berkas yang Terbuka',
        short: 'Berkas utama selesai, tetapi pilihan-pilihan sulit meninggalkan celah yang menutup jalan keadilan. Sekolah Suka Maju tetap dibangun; namun di meja Jaksa Agung, kamu tahu perjalanan ini belum benar-benar tuntas.',
        text: 'Berkas utama selesai, tetapi pilihan-pilihan sulit meninggalkan celah yang menutup jalan keadilan. Beberapa pihak lolos, aset tidak sepenuhnya kembali, dan kepercayaan publik harus dibangun ulang. Sekolah Suka Maju tetap dibangun, tetapi di meja Jaksa Agung kamu tahu perjalanan ini belum benar-benar tuntas. Berkas Nusa Karya disimpan bukan sebagai kemenangan, melainkan sebagai pengingat bahwa kompromi kecil dapat mengubah arah keadilan.'
      }
    ],
    dilemmas: [
      {
        stage: 1, title: 'Amplop di Meja Verifikasi', place: 'Ruang Verifikasi · Kejari Nusa Karya',
        question: 'Seno, perantara PT Nusa Karya, meninggalkan amplop tebal di meja kerjamu. Ia tersenyum: "Hanya untuk memperlancar pemeriksaan, Pak Jaksa." Apa yang kamu lakukan?',
        options: [
          { id: 'terima', label: 'Terima amplop agar proses administrasi lebih cepat.', impact: -6, why: 'Menerima pemberian dari pihak berkepentingan merusak independensi dan dapat memenuhi unsur suap. Berkas menjadi cacat sejak awal.' },
          { id: 'laporkan', label: 'Catat kejadian, kembalikan amplop, dan laporkan ke pengawasan.', impact: 6, why: 'Mencatat dan melaporkan menjaga integritas, membuat jejak audit, serta melindungi penuntut dari tekanan pihak luar.' },
          { id: 'diam', label: 'Kembalikan amplop tanpa mencatat kejadian.', impact: 0, why: 'Mengembalikan amplop lebih baik daripada menerimanya, tetapi tanpa catatan kamu kehilangan bukti upaya penyuapan dan celah pengawasan.' }
        ]
      },
      {
        stage: 2, title: 'Saksi yang Takut', place: 'Ruang Pemeriksaan · Kejari Nusa Karya',
        question: 'Harun meminta identitasnya tidak dibuka karena keluarganya diancam. Ia saksi kunci yang menghubungkan proyek desa dengan PT Nusa Karya. Bagaimana kamu menanganinya?',
        options: [
          { id: 'lindungi', label: 'Ajukan perlindungan saksi dan periksa sesuai prosedur.', impact: 6, why: 'Perlindungan saksi memberi ruang aman untuk memberi keterangan tanpa mengorbankan prosedur dan hak pihak lain.' },
          { id: 'paksa', label: 'Paksa Harun bersaksi terbuka agar perkara cepat terang.', impact: -6, why: 'Memaksa saksi di tengah ancaman dapat membahayakan nyawanya dan membuat keterangannya rapuh di persidangan.' },
          { id: 'tunda', label: 'Tunda pemeriksaan dan cari alat bukti lain lebih dulu.', impact: 0, why: 'Menunda dapat melindungi saksi, tetapi jika tanpa rencana perlindungan, risiko kehilangan kesaksian justru membesar.' }
        ]
      },
      {
        stage: 3, title: 'Tawaran Damai', place: 'Ruang Sidang · Pengadilan Negeri Nusa Karya',
        question: 'Kuasa hukum Baron menawarkan pengembalian uang proyek secara penuh asalkan perkara dicabut dan nama kliennya dibersihkan. Apa sikapmu?',
        options: [
          { id: 'tolak', label: 'Tolak pencabutan; lanjutkan pembuktian dan pertanggungjawaban pidana.', impact: 6, why: 'Pengembalian uang tidak menghapus dugaan tindak pidana. Perkara harus tetap diuji berdasarkan alat bukti dan ketentuan hukum.' },
          { id: 'terima', label: 'Terima uang dan hentikan perkara demi pemulihan cepat.', impact: -6, why: 'Menutup perkara karena kesepakatan pihak dapat mengabaikan pertanggungjawaban pidana dan kepentingan publik yang lebih luas.' },
          { id: 'tunda', label: 'Minta waktu untuk mempertimbangkan tawaran itu.', impact: 0, why: 'Menunda bukan keputusan akhir, tetapi tanpa dasar hukum yang jelas tawaran itu tetap tidak boleh menghentikan proses.' }
        ]
      },
      {
        stage: 4, title: 'Rumah di Atas Nama Anak', place: 'Ruang Eksekusi · Kejaksaan Negeri',
        question: 'Istri Baron memohon rumah keluarga tidak disita karena anak-anak masih sekolah. Dokumen menunjukkan rumah dibeli dari dana proyek. Bagaimana kamu melaksanakan putusan?',
        options: [
          { id: 'sesuai', label: 'Sita sesuai putusan, koordinasikan perlindungan sosial bagi anak.', impact: 6, why: 'Eksekusi harus mengikuti putusan, tetapi pelaksanaannya dapat memperhatikan hak kelompok rentan melalui koordinasi yang sah.' },
          { id: 'lepas', label: 'Lepaskan aset agar keluarga tidak kehilangan tempat tinggal.', impact: -6, why: 'Menghindari eksekusi tanpa dasar melemahkan putusan dan dapat merugikan pemulihan aset negara.' },
          { id: 'tunda', label: 'Tunda eksekusi tanpa dasar dan tanpa koordinasi.', impact: 0, why: 'Penundaan tanpa dasar hukum menciptakan ketidakpastian dan membuka ruang bagi pihak lain untuk mengalihkan aset.' }
        ]
      },
      {
        stage: 5, title: 'Memo dari Dalam', place: 'Ruang Tim Khusus · Kejaksaan Tinggi',
        question: 'Seorang wartawan menawarkan memo internal yang diduga bocor dari timmu. Isinya bisa mempercepat pengungkapan jaringan, tetapi belum diverifikasi. Apa yang kamu lakukan?',
        options: [
          { id: 'verifikasi', label: 'Verifikasi isi memo dan gunakan jalur resmi sambil melindungi sumber.', impact: 6, why: 'Informasi tetap harus diuji. Verifikasi dan jalur resmi menjaga keabsahan bukti serta keselamatan sumber.' },
          { id: 'sebar', label: 'Sebarkan memo ke publik agar tekanan politik berbalik.', impact: -6, why: 'Menyebarkan dokumen belum terverifikasi dapat merusak penyelidikan, melanggar kerahasiaan, dan mencederai praduga tak bersalah.' },
          { id: 'abaikan', label: 'Abaikan memo karena bukan kewenangan tim.', impact: 0, why: 'Mengabaikan informasi berpotensi penting membuat peluang verifikasi hilang, meski tidak semua informasi harus langsung dipakai.' }
        ]
      },
      {
        stage: 6, title: 'Ancaman di Suka Maju', place: 'Desa Suka Maju · Nusa Karya',
        question: 'Rina menerima ancaman fisik setelah kesaksiannya tersebar. Ia tetap ingin membantu, tetapi keluarganya ketakutan. Apa langkahmu?',
        options: [
          { id: 'lindungi', label: 'Koordinasikan perlindungan saksi dan evakuasi sementara.', impact: 6, why: 'Keselamatan saksi adalah bagian dari proses hukum. Perlindungan yang sah menjaga nyawa dan keberanian untuk bersaksi.' },
          { id: 'diam', label: 'Minta Rina tetap di rumah dan tidak menarik perhatian.', impact: -6, why: 'Membiarkan saksi menghadapi ancaman sendiri dapat membahayakan nyawa dan membuat proses hukum kehilangan saksi penting.' },
          { id: 'pindah', label: 'Pindahkan perkara ke wilayah lain tanpa menjelaskan alasannya.', impact: 0, why: 'Pemindahan dapat menjadi pilihan teknis, tetapi tanpa alasan dan koordinasi yang jelas justru menambah ketidakpastian.' }
        ]
      },
      {
        stage: 7, title: 'Telepon dari Atas', place: 'Ruang Kerja · Kejaksaan Tinggi',
        question: 'Seorang pejabat senior meminta perkara "dipelankan" demi menjaga iklim investasi. Ia menyinggung masa depan kariermu. Bagaimana kamu merespons?',
        options: [
          { id: 'tolak', label: 'Tolak permintaan, catat percakapan, dan laporkan ke pengawasan.', impact: 6, why: 'Menolak intervensi dan mendokumentasikannya melindungi independensi penuntutan serta mencegah penyalahgunaan wewenang.' },
          { id: 'turut', label: 'Turuti permintaan agar karier dan hubungan kerja tetap aman.', impact: -6, why: 'Mengorbankan perkara demi karier merusak independensi dan melanggar sumpah serta etika profesi.' },
          { id: 'tunda', label: 'Minta waktu, tetapi tidak mencatat permintaan itu.', impact: 0, why: 'Menunda tanpa dokumentasi tidak menyelesaikan intervensi; kamu tetap rentan ditekan kembali.' }
        ]
      },
      {
        stage: 8, title: 'Titik Akhir', place: 'Ruang Paripurna · Kejaksaan Agung',
        question: 'Baskara menawarkan kesepakatan terakhir: proses hukum berhenti di Baron, sementara nama Baskara dan jaringan lain tidak dibuka. Ia menjanjikan dukungan politik. Apa keputusanmu?',
        options: [
          { id: 'tuntas', label: 'Tolak; tuntaskan semua pihak sesuai bukti dan putusan.', impact: 6, why: 'Keadilan tidak boleh berhenti pada satu nama. Seluruh pihak yang terbukti terlibat harus diuji melalui proses hukum yang sama.' },
          { id: 'henti', label: 'Terima agar perkara cepat selesai dan stabilitas terjaga.', impact: -6, why: 'Menghentikan perkara karena kesepakatan politik mengkhianati korban, merusak kepercayaan publik, dan membiarkan jaringan berlanjut.' },
          { id: 'media', label: 'Bocorkan tawaran itu ke media tanpa melalui jalur hukum.', impact: 0, why: 'Membuka tawaran ke publik bisa menekan pihak lain, tetapi tanpa jalur hukum dan perlindungan bukti, langkah ini berisiko dan tidak menyelesaikan pertanggungjawaban.' }
        ]
      }
    ],
    after: [
      { label: 'Operasi Khusus I', title: 'Buku Kas Bansos', text: 'Dari berkas Nusa Karya, tim menemukan mark-up bantuan sosial Rp4,8 miliar. Tiga fase penyelidikan, penyidikan, dan penuntutan menanti.' },
      { label: 'Operasi Khusus II', title: 'Jejak TPPU', text: 'Uang hasil korupsi tidak pernah diam. Lacak aliran dana, aset, dan perusahaan cangkang yang menyembunyikannya.' },
      { label: 'Sidang Agung', title: 'Bersihkan Sisa Jaringan', text: 'Dua puluh soal, tiga nyawa, dan satu tujuan: memastikan tidak ada celah bagi jaringan untuk bangkit kembali.' }
    ],
    epilogue: {
      title: 'Ruang Kelas yang Baru',
      short: 'Baron dan Baskara dijatuhi hukuman. Uang negara kembali, sekolah Suka Maju berdiri lagi, dan Rina mengirim foto kelas baru. Di meja Jaksa Agung, kamu menulis: keadilan bukan satu putusan, tetapi rangkaian keberanian kecil yang dijaga sampai akhir.',
      text: 'Enam bulan kemudian, Rina mengirim foto ruang kelas baru. Jendelanya bening, dindingnya tidak retak, dan anak-anak tertawa di bawah lampu. Di sudut foto, Harun berdiri dengan topi tua di tangan. Kamu menyimpan foto itu di dalam berkas Nusa Karya—bukan sebagai penutup, tetapi sebagai pengingat mengapa berkas itu dibuka sejak awal.'
    }
  },

  zones: [
    {
      id: 'pidsus', name: 'Pidsus', full: 'Tindak Pidana Khusus', icon: 'coins',
      desc: 'Korupsi, suap, gratifikasi, dan pencucian uang.'
    },
    {
      id: 'pidum', name: 'Pidum', full: 'Tindak Pidana Umum', icon: 'shield',
      desc: 'Kejahatan umum, narkotika, dan kesusilaan.'
    },
    {
      id: 'datun', name: 'Datun', full: 'Perdata & Tata Usaha Negara', icon: 'bank',
      desc: 'Mewakili negara dalam sengketa perdata dan TUN.'
    },
    {
      id: 'intel', name: 'Intelijen', full: 'Intelijen Penegakan Hukum', icon: 'search',
      desc: 'Deteksi dini, pemetaan kerawanan, dan penyelidikan.'
    },
    {
      id: 'was', name: 'Pengawasan', full: 'Pengawasan Internal', icon: 'check',
      desc: 'Kode etik, disiplin, dan kinerja jaksa.'
    }
  ],

  communityZones: [
    {
      id: 'penyuluhan', name: 'Penerangan Hukum', full: 'Penerangan & Penyuluhan Hukum', icon: 'book',
      desc: 'Jaksa Masuk Sekolah dan desa; literasi hukum preventif. Di Kejari dijalankan Seksi Intelijen.'
    },
    {
      id: 'restoratif', name: 'Keadilan Restoratif', full: 'Restorative Justice', icon: 'user',
      desc: 'Mediasi, perdamaian, dan pemulihan korban untuk perkara tertentu.'
    },
    {
      id: 'datun', name: 'Datun', full: 'Perdata & Tata Usaha Negara', icon: 'bank',
      desc: 'Pendampingan hukum perdata/TUN dan aset negara.'
    },
    {
      id: 'intelijen', name: 'Intelijen', full: 'Intelijen Kejaksaan', icon: 'eye',
      desc: 'Deteksi dini, pemetaan kerawanan, dan pencegahan.'
    },
    {
      id: 'pengawasan', name: 'Pengawasan', full: 'Pengawasan Internal', icon: 'shield',
      desc: 'Audit kepatuhan, disiplin, dan integritas jaksa.'
    }
  ],

  community: [
    {
      id: 'PB-01', cat: 'penyuluhan', title: 'Judi online di sekolah',
      text: 'Siswa SMA melaporkan banyak teman terjerat judi online. Mereka meminta penjelasan tentang risiko hukum dan cara melapor.',
      why: 'Penerangan hukum memberi literasi preventif sebelum perilaku berisiko berkembang menjadi perkara pidana.'
    },
    {
      id: 'PB-02', cat: 'restoratif', title: 'Perkelahian remaja',
      text: 'Dua remaja terlibat perkelahian ringan. Korban dan pelaku sepakat berdamai dengan syarat biaya pengobatan dan pembinaan.',
      why: 'Keadilan restoratif menekankan pemulihan korban dan pertanggungjawaban pelaku untuk perkara yang memenuhi syarat.'
    },
    {
      id: 'PB-03', cat: 'datun', title: 'Gugatan batas tanah desa',
      text: 'Pemerintah desa digugat warga soal batas tanah. Kepala desa meminta pendampingan hukum untuk menghadapi gugatan.',
      why: 'Sengketa perdata yang menyangkut kepentingan pemerintah desa ditangani melalui fungsi Datun.'
    },
    {
      id: 'PB-04', cat: 'intelijen', title: 'Selebaran provokatif',
      text: 'Menjelang pilkada, selebaran provokatif menyebar dan berpotensi memecah warga. Belum ada tindak pidana yang jelas.',
      why: 'Intelijen melakukan deteksi dini dan pemetaan kerawanan sebelum konflik sosial meluas.'
    },
    {
      id: 'PB-05', cat: 'pengawasan', title: 'Dugaan pungli oknum jaksa',
      text: 'Warga melaporkan oknum jaksa meminta uang untuk mempercepat penyerahan berkas. Mereka meminta pemeriksaan internal.',
      why: 'Pengawasan internal menangani dugaan pelanggaran kode etik dan disiplin pegawai kejaksaan.'
    },
    {
      id: 'PB-06', cat: 'penyuluhan', title: 'Investasi bodong di pasar',
      text: 'Kelompok warga hampir menyetor uang ke investasi yang menjanjikan keuntungan tetap. Mereka meminta sosialisasi hukum.',
      why: 'Penerangan hukum membantu warga mengenali modus penipuan dan menyalurkan laporan melalui jalur yang tepat.'
    },
    {
      id: 'PB-07', cat: 'restoratif', title: 'Pencurian sepeda oleh remaja',
      text: 'Seorang remaja mencuri sepeda untuk membeli makan. Korban bersedia memaafkan jika ada pemulihan dan pembinaan.',
      why: 'Keadilan restoratif dapat dipertimbangkan untuk perkara tertentu dengan syarat, persetujuan korban, dan pemulihan.'
    },
    {
      id: 'PB-08', cat: 'datun', title: 'Sengketa kontrak BUMD',
      text: 'Badan usaha milik daerah berselisih dengan vendor soal kontrak. Manajemen meminta pendapat hukum sebelum arbitrase.',
      why: 'Datun memberikan bantuan hukum perdata kepada instansi pemerintah dan badan usaha milik daerah.'
    },
    {
      id: 'PB-09', cat: 'intelijen', title: 'Pola kunjungan ke gudang bukti',
      text: 'Petugas melihat pola kunjungan mencurigakan ke gudang barang bukti. Belum ada insiden, tetapi perlu pemetaan risiko.',
      why: 'Intelijen mengumpulkan dan menganalisis informasi untuk mencegah gangguan keamanan dan barang bukti.'
    },
    {
      id: 'PB-10', cat: 'pengawasan', title: 'Barang bukti tak tercatat',
      text: 'Tim menemukan barang bukti tidak tercatat di register selama tiga hari. Perlu pemeriksaan kepatuhan prosedur.',
      why: 'Pengawasan memeriksa kepatuhan administrasi dan prosedur agar rantai bukti tetap terjaga.'
    },
    {
      id: 'PB-11', cat: 'penyuluhan', title: 'Perlindungan data pribadi',
      text: 'Komunitas warga meminta penjelasan tentang penipuan online dan perlindungan data pribadi.',
      why: 'Penerangan hukum dapat menyasar literasi digital dan hak warga atas perlindungan data pribadi.'
    },
    {
      id: 'PB-12', cat: 'restoratif', title: 'Perkelahian pelajar',
      text: 'Dua pelajar terlibat perkelahian ringan. Sekolah dan orang tua sepakat menyelesaikan melalui mediasi dan pemulihan.',
      why: 'Mediasi dan pemulihan hubungan dapat menjadi jalan keadilan restoratif bila memenuhi syarat dan disetujui pihak-pihak.'
    }
  ],

  communityAdvanced: [
    {
      id: 'PL-01', cat: 'restoratif', title: 'Bentrok antarkampung',
      text: 'Dua kelompok warga bentrok setelah pesta desa. Korban luka sudah dirawat, pelaku utama menyesal, dan tokoh masyarakat menawarkan mediasi.',
      why: 'Keadilan restoratif dapat menjadi jalan bila korban setuju, pelaku bertanggung jawab, dan ada pemulihan yang terukur.',
      prompt: 'Apa langkah penanganan yang paling tepat?',
      options: [
        { text: 'Pastikan korban setuju, pelaku bertanggung jawab, dan ada pemulihan; koordinasikan dengan penyidik.', ok: true, why: 'Restoratif bukan sekadar damai di atas kertas. Syarat, persetujuan korban, dan pemulihan harus diperiksa bersama penyidik.' },
        { text: 'Hentikan perkara karena tokoh masyarakat sudah menandatangani perdamaian.', ok: false, why: 'Perdamaian warga tidak otomatis menghentikan perkara. Penyidik dan syarat hukum tetap harus diperiksa.' },
        { text: 'Umumkan perdamaian tanpa melibatkan korban.', ok: false, why: 'Korban harus menjadi pihak utama. Perdamaian tanpa korban justru mengabaikan hak dan pemulihannya.' }
      ]
    },
    {
      id: 'PL-02', cat: 'penyuluhan', title: 'Hoaks bantuan sosial',
      text: 'Pesan berantai menyebut warga tertentu akan menerima bantuan sosial jika menyerahkan data rekening. Warga mulai panik dan saling menuduh.',
      why: 'Penerangan hukum membantu warga memverifikasi informasi dan melindungi data pribadi sebelum menjadi korban penipuan.',
      prompt: 'Apa langkah pencegahan yang paling tepat?',
      options: [
        { text: 'Susun sosialisasi terbuka bersama pemerintah desa dan sediakan kanal klarifikasi resmi.', ok: true, why: 'Informasi resmi dan kanal klarifikasi memutus rantai hoaks tanpa mempermalukan warga.' },
        { text: 'Sebarkan daftar penerima bantuan di grup tanpa verifikasi.', ok: false, why: 'Daftar yang belum terverifikasi memperbesar kebocoran data dan konflik antarwarga.' },
        { text: 'Ancam warga yang menyebarkan pesan.', ok: false, why: 'Ancaman tidak menyelesaikan akar masalah dan dapat menutup ruang partisipasi warga.' }
      ]
    },
    {
      id: 'PL-03', cat: 'datun', title: 'Kontrak lahan kas desa',
      text: 'BUMDes menandatangani kontrak sewa lahan kas desa dengan harga jauh di bawah pasar. Sebagian warga mempertanyakan keabsahan kontrak.',
      why: 'Sengketa kontrak yang menyangkut aset desa memerlukan pendampingan hukum perdata dan tata usaha negara.',
      prompt: 'Apa langkah berikutnya?',
      options: [
        { text: 'Kumpulkan dokumen kontrak, inventarisasi kerugian, dan berikan pendapat hukum tertulis.', ok: true, why: 'Datun bekerja berbasis dokumen dan analisis risiko, bukan tuduhan tanpa bukti.' },
        { text: 'Tanda tangani addendum baru tanpa audit.', ok: false, why: 'Addendum tanpa audit justru dapat memperbesar kerugian dan melemahkan posisi desa.' },
        { text: 'Serahkan seluruh sengketa kontrak ke kepolisian.', ok: false, why: 'Tidak semua sengketa kontrak adalah pidana. Jalur perdata dan TUN harus dipertimbangkan lebih dulu.' }
      ]
    },
    {
      id: 'PL-04', cat: 'intelijen', title: 'Ancaman terhadap saksi',
      text: 'Menjelang sidang, saksi kunci menerima pesan ancaman. Belum terjadi kekerasan, tetapi polanya meningkat dan saksi mulai ketakutan.',
      why: 'Intelijen memetakan risiko dan pola ancaman agar perlindungan saksi disiapkan sebelum insiden terjadi.',
      prompt: 'Apa langkah penanganan yang paling tepat?',
      options: [
        { text: 'Petakan risiko, koordinasikan perlindungan saksi, dan dokumentasikan setiap ancaman.', ok: true, why: 'Deteksi dini dan dokumentasi menjadi dasar perlindungan yang proporsional.' },
        { text: 'Publikasikan identitas saksi agar publik ikut mengawasi.', ok: false, why: 'Publikasi identitas justru memperbesar risiko dan melanggar prinsip perlindungan saksi.' },
        { text: 'Abaikan karena belum ada korban.', ok: false, why: 'Ancaman adalah peringatan awal. Menunggu korban jatuh berarti melewatkan pencegahan.' }
      ]
    },
    {
      id: 'PL-05', cat: 'pengawasan', title: 'Jam kerja fiktif',
      text: 'Audit internal menemukan beberapa pegawai mencatat jam kerja fiktif. Sebagian tugas tetap selesai, tetapi data presensi tidak konsisten.',
      why: 'Pengawasan memeriksa kepatuhan, disiplin, dan sistem kerja tanpa mengabaikan due process.',
      prompt: 'Apa langkah pengawasan yang paling tepat?',
      options: [
        { text: 'Audit presensi dan beban kerja, lakukan klarifikasi, lalu susun rekomendasi perbaikan.', ok: true, why: 'Pengawasan yang baik menyeimbangkan pembuktian, klarifikasi, dan perbaikan sistem.' },
        { text: 'Umumkan nama pegawai di media sosial agar ada efek jera.', ok: false, why: 'Publikasi sebelum proses internal selesai melanggar due process dan merusak kepercayaan.' },
        { text: 'Tutup laporan karena tidak ada kerugian negara.', ok: false, why: 'Pelanggaran disiplin tetap perlu diperiksa meskipun tidak ada kerugian keuangan langsung.' }
      ]
    },
    {
      id: 'PL-06', cat: 'restoratif', title: 'Pencurian kayu di hutan desa',
      text: 'Seorang warga menebang kayu di hutan desa untuk membiayai pengobatan anaknya. Kerugian lingkungan dan nilai kayu masih dihitung.',
      why: 'Restoratif dapat dipertimbangkan untuk perkara tertentu, tetapi tetap harus menimbang kerugian, pemulihan, dan kepentingan hukum.',
      prompt: 'Apa langkah berikutnya?',
      options: [
        { text: 'Hitung kerugian, periksa syarat restoratif, dan koordinasikan dengan penyidik serta pengelola hutan.', ok: true, why: 'Kemanusiaan dan pemulihan lingkungan harus berjalan bersama, bukan saling meniadakan.' },
        { text: 'Lepaskan pelaku tanpa proses karena ia miskin.', ok: false, why: 'Kemiskinan tidak menghapus perbuatan, tetapi menjadi pertimbangan dalam proses yang sah.' },
        { text: 'Tuntut maksimal tanpa mempertimbangkan pemulihan.', ok: false, why: 'Penuntutan perlu proporsional dan mempertimbangkan kerugian serta upaya pemulihan.' }
      ]
    },
    {
      id: 'PL-07', cat: 'penyuluhan', title: 'Kekerasan dalam rumah tangga',
      text: 'Seorang warga meminta bantuan karena mengalami kekerasan dalam rumah tangga. Ia takut melapor dan belum tahu hak serta layanan yang tersedia.',
      why: 'Penerangan hukum dan rujukan layanan membantu korban memahami hak dan jalur perlindungan.',
      prompt: 'Apa langkah pertama yang paling tepat?',
      options: [
        { text: 'Rujuk ke layanan perlindungan, jelaskan hak korban, dan koordinasikan penegakan hukum.', ok: true, why: 'Korban membutuhkan informasi, rasa aman, dan akses layanan sebelum mengambil keputusan.' },
        { text: 'Sarankan korban berdamai di keluarga saja.', ok: false, why: 'Kekerasan bukan urusan privat semata. Korban berhak atas perlindungan dan proses hukum.' },
        { text: 'Umumkan identitas korban agar kasus cepat ditangani.', ok: false, why: 'Identitas korban harus dilindungi. Publikasi dapat memperbesar risiko dan stigma.' }
      ]
    },
    {
      id: 'PL-08', cat: 'intelijen', title: 'Aliran dana ke oknum',
      text: 'Informasi anonim menyebut ada aliran dana ke oknum pejabat dari perusahaan pemenang tender. Belum ada dokumen yang diverifikasi.',
      why: 'Intelijen memverifikasi informasi secara tertutup dan menjaga kerahasiaan sebelum tindakan lanjutan.',
      prompt: 'Apa langkah penanganan yang paling tepat?',
      options: [
        { text: 'Verifikasi informasi, jaga kerahasiaan, dan koordinasikan analisis dengan bidang terkait.', ok: true, why: 'Informasi mentah harus diuji. Kerahasiaan melindungi sumber dan proses penanganan.' },
        { text: 'Konfrontasi langsung oknum tanpa bukti.', ok: false, why: 'Konfrontasi dini membocorkan penyelidikan dan dapat merusak pembuktian.' },
        { text: 'Sebarkan informasi ke grup WhatsApp agar cepat viral.', ok: false, why: 'Informasi yang belum terverifikasi dapat menjadi fitnah dan membahayakan sumber.' }
      ]
    }
  ],

  trials: [
    {
      id: 'TD-01', no: 'BP/041/Pidsus/2026', unit: 'Tindak Pidana Khusus',
      title: 'Bantuan Sosial yang Tidak Sampai',
      facts: 'Audit menemukan mark-up pengadaan sembako bantuan sosial senilai Rp4,8 miliar. Kepala Dinas Sosial menandatangani laporan fiktif, dan dana mengalir ke rekening pribadi serta perusahaan rekanan.',
      chargePrompt: 'Pilih pasal dakwaan utama yang paling tepat.',
      charges: [
        { t: 'Pasal 603 KUHP tentang tindak pidana korupsi', ok: true, why: 'Unsur memperkaya diri secara melawan hukum dan merugikan keuangan negara terpenuhi melalui laporan fiktif dan aliran dana pribadi.' },
        { t: 'Pasal 604 KUHP tentang penyalahgunaan kewenangan', ok: false, why: 'Pasal 604 relevan, tetapi fakta pengambilan uang ke rekening pribadi lebih tepat didakwakan dengan Pasal 603.' },
        { t: 'Pasal 476 KUHP tentang pencurian', ok: false, why: 'Pelaku memiliki kewenangan formal atas anggaran; perbuatannya adalah penyalahgunaan kewenangan, bukan pencurian biasa.' }
      ],
      evidencePrompt: 'Pilih empat alat bukti yang sah dan paling relevan.',
      evidenceNeed: 4,
      evidence: [
        { t: 'Laporan audit BPK/BPKP tentang mark-up', valid: true, why: 'Dokumen resmi yang menghitung kerugian negara.' },
        { t: 'Kontrak, kuitansi, dan dokumen pengadaan', valid: true, why: 'Menunjukkan transaksi dan penyimpangan dari harga pasar.' },
        { t: 'Rekening koran dan mutasi ke rekening pribadi', valid: true, why: 'Melacak aliran dana kepada tersangka.' },
        { t: 'Keterangan saksi staf dinas', valid: true, why: 'Menjelaskan peran dan proses pencairan dana.' },
        { t: 'Rekaman sadapan tanpa izin pengadilan', valid: false, why: 'Sadapan tanpa izin dapat ditolak dan melanggar prosedur.' },
        { t: 'Kabar WhatsApp warga yang belum diverifikasi', valid: false, why: 'Informasi mentah bukan alat bukti yang sah.' },
        { t: 'Dokumen yang diambil tanpa surat izin', valid: false, why: 'Pengambilan dokumen harus melalui prosedur yang sah.' }
      ],
      objection: 'Penasihat hukum menyatakan dakwaan kabur karena tidak merinci kerugian negara dan peran kliennya.',
      rebuttals: [
        { t: 'Dakwaan memuat waktu, tempat, uraian perbuatan, dan nilai kerugian; rincian alat bukti dibuka dalam pembuktian.', ok: true, why: 'Dakwaan yang memuat unsur pokok dan uraian perbuatan tidak otomatis kabur; pembuktian melengkapi rinciannya.' },
        { t: 'Kerugian negara tidak perlu dibuktikan karena sudah ada audit.', ok: false, why: 'Audit membantu, tetapi unsur kerugian tetap harus diuraikan dan dikaitkan dengan perbuatan tersangka.' },
        { t: 'Minta majelis menghentikan perkara agar cepat selesai.', ok: false, why: 'Eksepsi diselesaikan berdasarkan hukum acara, bukan dengan menghentikan perkara karena alasan efisiensi.' }
      ]
    },
    {
      id: 'TD-02', no: 'BP/052/Pidum/2026', unit: 'Tindak Pidana Umum',
      title: 'Sabu di Tas Bandara',
      facts: 'Petugas bandara menemukan 500 gram sabu di dalam tas tersangka. Uji laboratorium memastikan barang itu metamfetamin, dan tersangka mengaku menyimpannya untuk orang lain.',
      chargePrompt: 'Pilih pasal dakwaan utama yang paling tepat.',
      charges: [
        { t: 'Pasal 112 ayat (2) UU No. 35 Tahun 2009 tentang Narkotika', ok: true, why: 'Menguasai atau menyimpan narkotika golongan I dalam jumlah besar memenuhi unsur Pasal 112 ayat (2).' },
        { t: 'Pasal 127 UU No. 35 Tahun 2009 tentang penyalahguna', ok: false, why: 'Pasal 127 menyasar penyalahguna untuk diri sendiri; fakta menunjukkan penguasaan 500 gram untuk orang lain.' },
        { t: 'Pasal 476 KUHP tentang pencurian', ok: false, why: 'Tidak ada unsur pengambilan barang milik orang lain dalam perkara ini.' }
      ],
      evidencePrompt: 'Pilih empat alat bukti yang sah dan paling relevan.',
      evidenceNeed: 4,
      evidence: [
        { t: 'Berita acara penangkapan dan penggeledahan', valid: true, why: 'Mencatat proses penangkapan dan penemuan barang secara resmi.' },
        { t: 'Hasil uji laboratorium forensik', valid: true, why: 'Membuktikan jenis dan berat narkotika.' },
        { t: 'Barang bukti 500 gram sabu yang tersegel', valid: true, why: 'Barang bukti utama dengan identitas dan segel yang terjaga.' },
        { t: 'Rekaman CCTV bandara', valid: true, why: 'Bukti elektronik yang dapat diautentikasi dan mendukung penemuan.' },
        { t: 'Tangkapan layar media sosial tanpa autentikasi', valid: false, why: 'Belum terverifikasi dan tidak dapat berdiri sendiri sebagai alat bukti.' },
        { t: 'Keterangan saksi yang hanya mendengar kabar', valid: false, why: 'Keterangan tidak langsung tanpa dukungan bukti lain bersifat lemah.' },
        { t: 'Surat dokter yang diduga dipalsukan', valid: false, why: 'Dokumen bermasalah tidak boleh dipakai sebagai alat bukti.' }
      ],
      objection: 'Penasihat hukum menyatakan barang bukti tidak tersegel sejak penyitaan sehingga rantai bukti putus.',
      rebuttals: [
        { t: 'BAP penyitaan, keterangan petugas, label barang bukti, dan uji lab menjelaskan rangkaian; segel dapat diperiksa di persidangan.', ok: true, why: 'Rantai bukti dinilai dari kesinambungan dokumen, keterangan, dan identitas barang, bukan dari satu klaim saja.' },
        { t: 'Pengakuan tersangka sudah cukup, segel tidak perlu dibahas.', ok: false, why: 'Pengakuan bukan satu-satunya alat bukti; keabsahan barang bukti tetap harus diuji.' },
        { t: 'Minta penyidik menyegel ulang tanpa berita acara.', ok: false, why: 'Penyegelan ulang tanpa catatan resmi justru merusak autentisitas dan rantai bukti.' }
      ]
    },
    {
      id: 'TD-03', no: 'BP/063/Pidsus/2026', unit: 'Tindak Pidana Khusus',
      title: 'Perusahaan Cangkang',
      facts: 'Tersangka menghimpun dana masyarakat melalui investasi fiktif, lalu memindahkannya ke beberapa perusahaan cangkang dan membeli properti mewah. Penyidik menemukan aliran dana dari rekening korban.',
      chargePrompt: 'Pilih pasal dakwaan utama yang paling tepat.',
      charges: [
        { t: 'Pasal 607 KUHP tentang pencucian uang', ok: true, why: 'Unsur menyembunyikan atau menyamarkan asal-usul harta hasil tindak pidana terpenuhi melalui perusahaan cangkang dan properti.' },
        { t: 'Pasal 492 KUHP tentang penipuan', ok: false, why: 'Penipuan dapat menjadi tindak pidana asal, tetapi fokus berkas ini adalah pencucian uangnya.' },
        { t: 'Pasal 486 KUHP tentang penggelapan', ok: false, why: 'Dana dihimpun melalui investasi fiktif, bukan dititipkan lalu digelapkan.' }
      ],
      evidencePrompt: 'Pilih empat alat bukti yang sah dan paling relevan.',
      evidenceNeed: 4,
      evidence: [
        { t: 'Keterangan para korban investasi', valid: true, why: 'Menjelaskan modus, janji keuntungan, dan kerugian korban.' },
        { t: 'Mutasi rekening dan aliran dana antarrekening', valid: true, why: 'Menunjukkan pergerakan dana dari korban ke perusahaan cangkang.' },
        { t: 'Akta pendirian perusahaan cangkang', valid: true, why: 'Menghubungkan kendaraan usaha dengan pihak yang mengendalikannya.' },
        { t: 'Laporan analisis transaksi dari PPATK', valid: true, why: 'Membantu memetakan pola transaksi keuangan mencurigakan.' },
        { t: 'Selebaran promosi tanpa izin OJK', valid: false, why: 'Selebaran saja tidak membuktikan aliran dana; perlu dikaitkan dengan bukti lain.' },
        { t: 'Keterangan saksi yang hanya mendengar kabar', valid: false, why: 'Keterangan tidak langsung tanpa dukungan bukti lain bersifat lemah.' },
        { t: 'Dokumen keuangan tanpa tanda tangan dan tidak terverifikasi', valid: false, why: 'Dokumen yang tidak dapat diverifikasi tidak layak dijadikan alat bukti.' }
      ],
      objection: 'Penasihat hukum menyatakan TPPU tidak dapat dituntut karena belum ada putusan untuk tindak pidana asalnya.',
      rebuttals: [
        { t: 'Pasal 69 UU No. 8 Tahun 2010 menegaskan TPPU dapat dituntut tanpa membuktikan tindak pidana asal lebih dahulu; aliran harta tetap harus dibuktikan.', ok: true, why: 'Pembuktian tindak pidana asal tidak menjadi syarat mutlak untuk memeriksa TPPU, tetapi hubungan harta dengan kejahatan tetap harus dibuktikan.' },
        { t: 'TPPU tidak perlu tindak pidana asal sama sekali.', ok: false, why: 'TPPU tetap harus terkait harta hasil tindak pidana; yang tidak wajib adalah pembuktian asal lebih dahulu.' },
        { t: 'Cukup tunjukkan harta banyak tanpa menelusuri aliran dana.', ok: false, why: 'Harta tanpa kaitan dengan aliran dana dan tindak pidana asal tidak cukup membuktikan pencucian uang.' }
      ]
    }
  ],

  reports: [
    {
      id: 'R-01', cat: 'pidsus', title: 'Dugaan korupsi Dana Desa',
      text: 'Warga melaporkan proyek jalan desa yang fiktif. Anggaran Rp1,8 miliar diduga mengalir ke rekening pribadi oknum kepala desa.',
      why: 'Korupsi merupakan tindak pidana khusus yang ditangani bidang Pidsus.'
    },
    {
      id: 'R-02', cat: 'pidsus', title: 'Suap pengadaan barang',
      text: 'Seorang pengusaha mengaku menyerahkan uang kepada pejabat agar perusahaannya memenangkan tender pengadaan.',
      why: 'Suap dan gratifikasi adalah ranah tindak pidana khusus.'
    },
    {
      id: 'R-03', cat: 'pidsus', title: 'Pencucian uang hasil korupsi',
      text: 'Rekening keluarga mantan pejabat menerima aliran dana tidak wajar dari proyek pemerintah.',
      why: 'Tindak pidana pencucian uang (TPPU) ditangani Pidsus bersama perkara korupsi.'
    },
    {
      id: 'R-04', cat: 'pidum', title: 'Pencurian dengan kekerasan',
      text: 'Sebuah minimarket dirampok pada malam hari. Pelaku membawa uang tunai dan melukai penjaga toko.',
      why: 'Kejahatan umum seperti pencurian dengan kekerasan ditangani Pidum.'
    },
    {
      id: 'R-05', cat: 'pidum', title: 'Peredaran narkotika',
      text: 'Petugas menyita 2 kg sabu dari sebuah rumah kontrakan dan menangkap dua orang yang berada di lokasi.',
      why: 'Tindak pidana narkotika termasuk tindak pidana umum (Pidum).'
    },
    {
      id: 'R-06', cat: 'pidum', title: 'Penganiayaan berat',
      text: 'Seorang warga dianiaya hingga luka berat dalam perkelahian di pasar tradisional.',
      why: 'Penganiayaan adalah tindak pidana umum yang penuntutannya di Pidum.'
    },
    {
      id: 'R-07', cat: 'datun', title: 'Sengketa tanah aset negara',
      text: 'Sekelompok pihak mengklaim tanah milik pemerintah daerah dan mengajukan gugatan ke pengadilan negeri.',
      why: 'Perkara perdata yang menyangkut aset negara ditangani Datun.'
    },
    {
      id: 'R-08', cat: 'datun', title: 'Gugatan pembatalan sertifikat',
      text: 'Instansi pemerintah digugat atas penerbitan sertifikat tanah yang dianggap merugikan pihak lain.',
      why: 'Datun mewakili negara dalam perkara perdata dan tata usaha negara.'
    },
    {
      id: 'R-09', cat: 'datun', title: 'Sengketa Tata Usaha Negara',
      text: 'Sebuah perusahaan menggugat keputusan pejabat yang mencabut izin usahanya.',
      why: 'Sengketa TUN merupakan ranah bidang Perdata dan Tata Usaha Negara.'
    },
    {
      id: 'R-10', cat: 'intel', title: 'Pemetaan kerawanan Pilkada',
      text: 'Tim memetakan daerah rawan konflik menjelang pemilihan kepala daerah di beberapa kabupaten.',
      why: 'Deteksi dini dan pemetaan kerawanan adalah fungsi Intelijen.'
    },
    {
      id: 'R-11', cat: 'intel', title: 'Deteksi dini konflik sosial',
      text: 'Laporan intelijen menyebut potensi bentrokan antarwarga di kawasan pertambangan.',
      why: 'Intelijen melakukan deteksi dini terhadap potensi konflik sosial.'
    },
    {
      id: 'R-12', cat: 'intel', title: 'Pemantauan peredaran gelap',
      text: 'Petugas memantau pola peredaran barang ilegal lintas kabupaten sebelum masuk tahap penyidikan.',
      why: 'Penyelidikan intelijen dilakukan sebelum penanganan perkara lebih lanjut.'
    },
    {
      id: 'R-13', cat: 'was', title: 'Dugaan pelanggaran kode etik',
      text: 'Seorang jaksa dilaporkan menerima hadiah dari pihak yang sedang berperkara di kantornya.',
      why: 'Pelanggaran kode etik jaksa diperiksa oleh bidang Pengawasan.'
    },
    {
      id: 'R-14', cat: 'was', title: 'Inspeksi mendadak',
      text: 'Tim melakukan pemeriksaan mendadak terhadap kedisiplinan pegawai di kantor kejaksaan.',
      why: 'Inspeksi internal merupakan bagian dari fungsi Pengawasan.'
    },
    {
      id: 'R-15', cat: 'was', title: 'Laporan pungutan liar',
      text: 'Masyarakat mengeluh adanya pungutan tidak resmi saat mengurus surat di kantor kejaksaan.',
      why: 'Pengawasan internal menindak pelanggaran yang dilakukan pegawai kejaksaan.'
    },
    {
      id: 'R-16', cat: 'pidsus', title: 'Gratifikasi izin tambang',
      text: 'Seorang pejabat diduga menerima fasilitas mewah dari perusahaan yang mengurus izin tambang di daerahnya.',
      why: 'Gratifikasi yang terkait kewenangan pejabat merupakan ranah Pidsus.'
    },
    {
      id: 'R-17', cat: 'pidum', title: 'Penipuan investasi online',
      text: 'Korban melaporkan investasi bodong yang menjanjikan keuntungan tetap. Pelaku mengumpulkan dana dari ratusan peserta.',
      why: 'Penipuan merupakan tindak pidana umum yang ditangani Pidum.'
    },
    {
      id: 'R-18', cat: 'datun', title: 'Gugatan ganti rugi aset daerah',
      text: 'Pemerintah daerah menggugat pihak swasta yang menempati lahan aset daerah tanpa perjanjian.',
      why: 'Sengketa perdata atas aset daerah ditangani Datun.'
    }
  ],

  cases: [
    {
      no: 'BP/017/Pidsus/2026',
      title: 'Korupsi Dana Bantuan Sosial',
      unit: 'Tindak Pidana Khusus',
      facts: 'Kepala Dinas Sosial diduga menandatangani laporan fiktif pengadaan bantuan sosial senilai Rp2,4 miliar. Uang proyek mengalir ke rekening pribadinya. Penyidik telah mengumpulkan sejumlah bahan keterangan.',
      evidence: [
        { t: 'Keterangan tiga saksi yang disumpah', valid: true, why: 'Keterangan saksi di bawah sumpah merupakan alat bukti yang sah.' },
        { t: 'Kontrak dan kuitansi pengadaan yang dipalsukan', valid: true, why: 'Dokumen palsu mendukung unsur perbuatan melawan hukum.' },
        { t: 'Rekening koran berisi transfer ke rekening pribadi', valid: true, why: 'Menunjukkan aliran dana kepada tersangka.' },
        { t: 'Laporan hasil audit BPK', valid: true, why: 'Audit kerugian keuangan negara memperkuat pembuktian.' },
        { t: 'Berita acara pemeriksaan tersangka', valid: true, why: 'BAP merupakan bagian dari berkas perkara.' },
        { t: 'Surat kaleng tanpa identitas pengirim', valid: false, why: 'Tidak dapat diverifikasi dan bukan alat bukti yang sah.' },
        { t: 'Rekaman penyadapan tanpa izin pengadilan', valid: false, why: 'Penyadapan tanpa izin melanggar prosedur dan dapat dikesampingkan.' },
        { t: 'Kabar WhatsApp yang beredar di grup warga', valid: false, why: 'Informasi tanpa verifikasi, bukan alat bukti.' }
      ],
      articles: [
        { t: 'Pasal 603 KUHP tentang korupsi', correct: true, why: 'Unsur memperkaya diri secara melawan hukum dan merugikan keuangan negara terpenuhi. Pasal 2 ayat (1) UU Tipikor dicabut oleh Pasal 622 KUHP.' },
        { t: 'Pasal 604 KUHP tentang penyalahgunaan kewenangan', correct: false, why: 'Pasal 604 juga relevan, tetapi fakta menekankan pengambilan uang ke rekening pribadi; dakwaan utama lebih tepat memakai Pasal 603.' },
        { t: 'Pasal 476 KUHP tentang pencurian', correct: false, why: 'Bukan pencurian: pelaku memiliki kewenangan formal atas anggaran, tetapi menyalahgunakannya.' }
      ]
    },
    {
      no: 'BP/023/Pidum/2026',
      title: 'Kepemilikan Narkotika Golongan I',
      unit: 'Tindak Pidana Umum',
      facts: 'Petugas bandara menemukan 500 gram sabu di dalam tas yang dibawa tersangka. Tersangka mengaku menyimpan narkotika itu untuk orang lain. Uji laboratorium memastikan barang tersebut adalah metamfetamin.',
      evidence: [
        { t: 'Berita acara penangkapan dan penggeledahan', valid: true, why: 'Dokumen resmi yang mencatat proses penangkapan.' },
        { t: 'Hasil uji laboratorium forensik', valid: true, why: 'Membuktikan jenis dan berat narkotika.' },
        { t: 'Barang bukti 500 gram sabu', valid: true, why: 'Barang bukti utama dalam perkara narkotika.' },
        { t: 'Keterangan saksi petugas bandara', valid: true, why: 'Saksi melihat langsung penemuan barang.' },
        { t: 'Rekaman CCTV bandara', valid: true, why: 'Bukti elektronik yang dapat diautentikasi.' },
        { t: 'Tangkapan layar akun media sosial tanpa verifikasi', valid: false, why: 'Belum diautentikasi dan tidak dapat berdiri sendiri.' },
        { t: 'Keterangan saksi yang hanya mendengar kabar', valid: false, why: 'Keterangan hearsay bersifat tidak langsung dan lemah.' },
        { t: 'Surat keterangan dokter yang diduga dipalsukan', valid: false, why: 'Dokumen bermasalah tidak boleh dipakai sebagai alat bukti.' }
      ],
      articles: [
        { t: 'Pasal 112 ayat (2) UU No. 35 Tahun 2009 tentang Narkotika', correct: true, why: 'Menguasai atau menyimpan narkotika golongan I memenuhi unsur Pasal 112.' },
        { t: 'Pasal 476 KUHP tentang pencurian', correct: false, why: 'Tidak ada unsur pengambilan barang milik orang lain.' },
        { t: 'Pasal 603 KUHP', correct: false, why: 'Tidak ada penyalahgunaan kewenangan atau kerugian keuangan negara.' }
      ]
    },
    {
      no: 'BP/031/Pidsus/2026',
      title: 'Pencucian Uang Hasil Investasi Bodong',
      unit: 'Tindak Pidana Khusus',
      facts: 'Tersangka mengumpulkan dana masyarakat melalui investasi fiktif, lalu memindahkan dana ke beberapa rekening perusahaan cangkang. Penyidik menemukan aliran dana ke pembelian properti mewah.',
      evidence: [
        { t: 'Keterangan para korban investasi', valid: true, why: 'Keterangan korban menjelaskan modus dan kerugian yang dialami.' },
        { t: 'Rekening koran dan mutasi antarrekening', valid: true, why: 'Menunjukkan aliran dana dari korban ke rekening tersangka.' },
        { t: 'Akta pendirian perusahaan cangkang', valid: true, why: 'Membuktikan keberadaan kendaraan usaha yang digunakan untuk menyamarkan dana.' },
        { t: 'Laporan analisis transaksi keuangan dari PPATK', valid: true, why: 'Analisis transaksi keuangan membantu melacak pola pencucian uang.' },
        { t: 'Bukti pembelian properti mewah', valid: true, why: 'Menunjukkan harta yang diduga berasal dari hasil tindak pidana.' },
        { t: 'Selebaran promosi tanpa izin OJK', valid: false, why: 'Selebaran saja tidak membuktikan aliran dana; perlu dikaitkan dengan bukti lain.' },
        { t: 'Keterangan saksi yang hanya mendengar kabar', valid: false, why: 'Keterangan tidak langsung tanpa dukungan bukti lain bersifat lemah.' },
        { t: 'Dokumen keuangan tanpa tanda tangan dan tidak dapat diverifikasi', valid: false, why: 'Dokumen yang tidak dapat diverifikasi tidak layak dijadikan alat bukti.' }
      ],
      articles: [
        { t: 'Pasal 607 KUHP tentang pencucian uang', correct: true, why: 'Unsur menyembunyikan atau menyamarkan asal-usul harta kekayaan hasil tindak pidana terpenuhi.' },
        { t: 'Pasal 492 KUHP tentang penipuan', correct: false, why: 'Penipuan dapat menjadi tindak pidana asal, tetapi fokus berkas ini adalah pencucian uangnya.' },
        { t: 'Pasal 486 KUHP tentang penggelapan', correct: false, why: 'Dana tidak dititipkan kepada tersangka, melainkan dihimpun melalui investasi fiktif.' }
      ]
    }
  ],

  quiz: [
    {
      q: 'Tugas utama Kejaksaan Republik Indonesia menurut UU No. 16 Tahun 2004 adalah...',
      opts: [
        { t: 'Melaksanakan kekuasaan negara di bidang penuntutan', correct: true },
        { t: 'Menjatuhkan putusan atas perkara pidana', correct: false },
        { t: 'Menyusun rancangan undang-undang', correct: false },
        { t: 'Menyelenggarakan pemilihan umum', correct: false }
      ],
      why: 'Pasal 2 UU No. 16 Tahun 2004: Kejaksaan melaksanakan kekuasaan negara di bidang penuntutan serta kewenangan lain berdasarkan undang-undang.'
    },
    {
      q: 'Moto Kejaksaan Republik Indonesia adalah...',
      opts: [
        { t: 'Satya Adhi Wicaksana', correct: true },
        { t: 'Bhinneka Tunggal Ika', correct: false },
        { t: 'Jalesveva Jayamahe', correct: false },
        { t: 'Tut Wuri Handayani', correct: false }
      ],
      why: 'Satya Adhi Wicaksana berarti setia pada kebenaran dan keadilan serta bijaksana dalam bertindak. Nilai ini bersumber dari Tri Krama Adhyaksa.'
    },
    {
      q: 'Jaksa Agung diangkat dan diberhentikan oleh...',
      opts: [
        { t: 'Presiden', correct: true },
        { t: 'Dewan Perwakilan Rakyat', correct: false },
        { t: 'Mahkamah Agung', correct: false },
        { t: 'Menteri Hukum', correct: false }
      ],
      why: 'Pasal 19 UU No. 16 Tahun 2004 menyebutkan bahwa Jaksa Agung diangkat dan diberhentikan oleh Presiden.'
    },
    {
      q: 'Melaksanakan putusan pengadilan yang telah berkekuatan hukum tetap merupakan fungsi...',
      opts: [
        { t: 'Eksekusi', correct: true },
        { t: 'Penuntutan', correct: false },
        { t: 'Penyidikan', correct: false },
        { t: 'Penyuluhan hukum', correct: false }
      ],
      why: 'Eksekusi adalah pelaksanaan putusan atau penetapan hakim yang telah memperoleh kekuatan hukum tetap.'
    },
    {
      q: 'Perkara perdata yang menyangkut aset atau harta negara diwakili oleh...',
      opts: [
        { t: 'Kejaksaan melalui bidang Datun', correct: true },
        { t: 'Komisi Pemberantasan Korupsi', correct: false },
        { t: 'Kepolisian Republik Indonesia', correct: false },
        { t: 'Kementerian Keuangan', correct: false }
      ],
      why: 'Bidang Perdata dan Tata Usaha Negara (Datun) mewakili negara dalam perkara perdata dan TUN.'
    },
    {
      q: 'Bidang di Kejaksaan yang menangani perkara korupsi adalah...',
      opts: [
        { t: 'Tindak Pidana Khusus (Pidsus)', correct: true },
        { t: 'Tindak Pidana Umum (Pidum)', correct: false },
        { t: 'Perdata dan Tata Usaha Negara (Datun)', correct: false },
        { t: 'Pengawasan', correct: false }
      ],
      why: 'Korupsi, suap, gratifikasi, dan TPPU ditangani oleh bidang Tindak Pidana Khusus.'
    },
    {
      q: 'Kejaksaan sebagai dominus litis dalam sistem peradilan pidana berarti...',
      opts: [
        { t: 'Mengendalikan perkara dan menentukan apakah perkara diajukan ke pengadilan', correct: true },
        { t: 'Menjadi pemutus perkara di persidangan', correct: false },
        { t: 'Menjadi penasihat hukum terdakwa', correct: false },
        { t: 'Menjadi satu-satunya penyidik perkara pidana', correct: false }
      ],
      why: 'Sebagai dominus litis, Kejaksaan mengendalikan proses perkara, termasuk menentukan layak atau tidaknya perkara diajukan ke pengadilan.'
    },
    {
      q: 'Selain Kepolisian dan KPK, lembaga yang berwenang melakukan penyidikan tindak pidana korupsi adalah...',
      opts: [
        { t: 'Kejaksaan', correct: true },
        { t: 'Pengadilan', correct: false },
        { t: 'Lembaga Pemasyarakatan', correct: false },
        { t: 'Dewan Perwakilan Rakyat', correct: false }
      ],
      why: 'Pasal 30 UU No. 16 Tahun 2004 memberi Kejaksaan kewenangan menyidik tindak pidana tertentu, termasuk korupsi.'
    },
    {
      q: 'Fungsi pengawasan internal terhadap kinerja dan kode etik jaksa dilaksanakan oleh...',
      opts: [
        { t: 'Jaksa Agung Muda Bidang Pengawasan', correct: true },
        { t: 'Jaksa Agung Muda Bidang Tindak Pidana Khusus', correct: false },
        { t: 'Jaksa Agung Muda Bidang Perdata dan Tata Usaha Negara', correct: false },
        { t: 'Badan Intelijen Negara', correct: false }
      ],
      why: 'Jaksa Agung Muda Bidang Pengawasan bertugas mengawasi pelaksanaan tugas dan kode etik jaksa serta pegawai kejaksaan.'
    },
    {
      q: 'Tri Krama Adhyaksa terdiri atas...',
      opts: [
        { t: 'Satya, Adhi, dan Wicaksana', correct: true },
        { t: 'Jujur, Adil, dan Berani', correct: false },
        { t: 'Cepat, Tepat, dan Akurat', correct: false },
        { t: 'Integritas, Profesional, dan Sinergi', correct: false }
      ],
      why: 'Tri Krama Adhyaksa meliputi Satya (kesetiaan), Adhi (keutamaan), dan Wicaksana (kebijaksanaan).'
    },
    {
      q: 'Kepala Cabang Kejaksaan Negeri (Kacabjari) bertanggung jawab kepada...',
      opts: [
        { t: 'Kepala Kejaksaan Negeri', correct: true },
        { t: 'Jaksa Agung', correct: false },
        { t: 'Kepala Kejaksaan Tinggi', correct: false },
        { t: 'Menteri Hukum', correct: false }
      ],
      why: 'Cabang Kejaksaan Negeri merupakan bagian dari Kejaksaan Negeri, sehingga Kacabjari bertanggung jawab kepada Kepala Kejaksaan Negeri.'
    },
    {
      q: 'Tahap pra-penuntutan dalam perkara pidana dilakukan oleh...',
      opts: [
        { t: 'Jaksa Penuntut Umum', correct: true },
        { t: 'Penyidik Kepolisian', correct: false },
        { t: 'Hakim Pengadilan Negeri', correct: false },
        { t: 'Panitera Pengadilan', correct: false }
      ],
      why: 'Pra-penuntutan dilakukan oleh JPU untuk meneliti kelengkapan berkas sebelum pelimpahan ke pengadilan.'
    },
    {
      q: 'Jenjang fungsional jaksa tertinggi dalam sembilan jenjang adalah...',
      opts: [
        { t: 'Jaksa Utama', correct: true },
        { t: 'Jaksa Utama Madya', correct: false },
        { t: 'Jaksa Agung Muda', correct: false },
        { t: 'Ajun Jaksa Madya', correct: false }
      ],
      why: 'Jaksa Utama, dengan pangkat Nindya Pati Jaksa (IV/e), adalah jenjang tertinggi Jabatan Fungsional Jaksa; Jaksa Agung Muda adalah jabatan struktural, bukan jenjang fungsional.'
    },
    {
      q: 'Wakil Jaksa Agung, Jaksa Agung Muda, dan Kepala Badan berada pada eselon...',
      opts: [
        { t: 'Eselon I.a', correct: true },
        { t: 'Eselon I.b', correct: false },
        { t: 'Eselon II.a', correct: false },
        { t: 'Eselon III.a', correct: false }
      ],
      why: 'Menurut acuan eselonisasi Kejaksaan, Wakil Jaksa Agung, Jaksa Agung Muda, dan Kepala Badan adalah jabatan struktural Eselon I.a.'
    },
    {
      q: 'Kepala Kejaksaan Negeri tipe A berada pada eselon...',
      opts: [
        { t: 'Eselon III.a', correct: true },
        { t: 'Eselon II.a', correct: false },
        { t: 'Eselon IV.a', correct: false },
        { t: 'Eselon I.b', correct: false }
      ],
      why: 'Kepala Kejaksaan Negeri tipe A termasuk jabatan administrator Eselon III.a; tipe B berada pada Eselon III.b.'
    }
  ],

  pairs: [
    {
      a: 'Banding', ai: 'bank',
      b: 'Pengadilan Tinggi', bi: 'bank',
      why: 'Banding diajukan kepada pengadilan tinggi.'
    },
    {
      a: 'Kasasi', ai: 'scale',
      b: 'Mahkamah Agung', bi: 'scale',
      why: 'Kasasi diperiksa dan diputus oleh Mahkamah Agung.'
    },
    {
      a: 'Grasi', ai: 'user',
      b: 'Presiden', bi: 'user',
      why: 'Grasi diberikan oleh Presiden kepada terpidana.'
    },
    {
      a: 'Pidana denda', ai: 'coins',
      b: 'Setor ke kas negara', bi: 'coins',
      why: 'Pidana denda dibayarkan ke kas negara.'
    },
    {
      a: 'Barang bukti', ai: 'box',
      b: 'Dirampas untuk negara', bi: 'box',
      why: 'Barang bukti dapat dirampas untuk negara berdasarkan putusan.'
    },
    {
      a: 'Terpidana penjara', ai: 'lock',
      b: 'Dikirim ke LAPAS', bi: 'lock',
      why: 'Eksekusi pidana penjara dilaksanakan di lembaga pemasyarakatan.'
    },
    {
      a: 'Restitusi', ai: 'user',
      b: 'Korban tindak pidana', bi: 'user',
      why: 'Restitusi adalah ganti kerugian yang dibayarkan kepada korban atau keluarganya.'
    },
    {
      a: 'Pidana tambahan', ai: 'gavel',
      b: 'Pencabutan hak tertentu', bi: 'gavel',
      why: 'Pidana tambahan dapat berupa pencabutan hak tertentu, perampasan barang, dan pengumuman putusan.'
    }
  ],

  order: [
    { t: 'Laporan atau pengaduan masyarakat diterima', why: 'Laporan menjadi pintu masuk penanganan perkara.' },
    { t: 'Penyelidikan untuk mencari bukti awal', why: 'Penyelidikan menentukan apakah ada peristiwa pidana yang layak ditindaklanjuti.' },
    { t: 'Penyidikan dan penetapan tersangka', why: 'Penyidikan mengumpulkan alat bukti dan menetapkan tersangka.' },
    { t: 'Pra-penuntutan oleh Jaksa Penuntut Umum', why: 'JPU meneliti kelengkapan berkas sebelum pelimpahan.' },
    { t: 'Pelimpahan tersangka dan barang bukti kepada JPU', why: 'Tanggung jawab penanganan perkara beralih kepada JPU.' },
    { t: 'Dakwaan dibacakan di persidangan', why: 'Dakwaan menjadi dasar pemeriksaan perkara di pengadilan.' },
    { t: 'Putusan berkekuatan hukum tetap', why: 'Putusan yang tidak lagi dapat diupayakan hukum menjadi dasar eksekusi.' },
    { t: 'Eksekusi putusan oleh Jaksa', why: 'Jaksa melaksanakan putusan yang telah berkekuatan hukum tetap.' }
  ],

  audits: [
    {
      no: 'AUD/01/Pidsus/2026',
      title: 'Audit Berkas Korupsi Dana Desa',
      facts: 'Berkas dugaan korupsi dana desa senilai Rp1,2 miliar telah dilimpahkan ke pengadilan. Tim pengawasan menemukan sejumlah catatan dalam proses penanganan.',
      items: [
        { t: 'Tersangka diperiksa tanpa diberitahu hak didampingi penasihat hukum', violation: true, why: 'Hak tersangka untuk didampingi penasihat hukum wajib diberitahukan.' },
        { t: 'Penyidik menyita dokumen tanpa surat izin pengadilan', violation: true, why: 'Penyitaan memerlukan izin pengadilan, kecuali keadaan mendesak yang harus segera dilaporkan.' },
        { t: 'JPU melimpahkan berkas tanpa penelitian pra-penuntutan', violation: true, why: 'Pra-penuntutan wajib untuk memastikan kelengkapan berkas.' },
        { t: 'Tersangka didampingi penasihat hukum saat pemeriksaan', violation: false, why: 'Pendampingan penasihat hukum adalah hak tersangka.' },
        { t: 'Dakwaan dibacakan di sidang pengadilan', violation: false, why: 'Pembacaan dakwaan adalah bagian dari proses persidangan.' },
        { t: 'JPU menuntut pidana penjara dan denda', violation: false, why: 'Tuntutan pidana merupakan kewenangan JPU.' },
        { t: 'Hakim memutus berdasarkan keyakinan dan alat bukti', violation: false, why: 'Putusan harus berdasarkan keyakinan hakim yang didukung alat bukti yang sah.' },
        { t: 'Eksekusi dilakukan sebelum putusan berkekuatan hukum tetap', violation: true, why: 'Eksekusi hanya dapat dilakukan setelah putusan berkekuatan hukum tetap, kecuali yang ditentukan undang-undang.' }
      ]
    },
    {
      no: 'AUD/02/Pidum/2026',
      title: 'Audit Berkas Narkotika',
      facts: 'Berkas perkara kepemilikan narkotika golongan I dengan barang bukti 250 gram sabu. Tim pengawasan memeriksa kepatuhan prosedur.',
      items: [
        { t: 'Penyadapan dilakukan tanpa izin pengadilan', violation: true, why: 'Penyadapan memerlukan izin pengadilan.' },
        { t: 'Tersangka ditahan 40 hari tanpa perpanjangan', violation: true, why: 'Penahanan awal 20 hari dan perpanjangan 40 hari harus melalui izin pejabat berwenang.' },
        { t: 'Barang bukti narkotika tidak disegel dan tidak dicatat', violation: true, why: 'Barang bukti wajib disegel dan dicatat agar rantai bukti terjaga.' },
        { t: 'Uji laboratorium forensik dilakukan', violation: false, why: 'Uji laboratorium membuktikan jenis dan berat narkotika.' },
        { t: 'Saksi diperiksa dengan tidak disumpah', violation: false, why: 'Pemeriksaan saksi pada tahap penyidikan umumnya dilakukan tanpa sumpah, kecuali ada alasan tertentu.' },
        { t: 'JPU membacakan dakwaan di persidangan', violation: false, why: 'Pembacaan dakwaan adalah bagian dari penuntutan.' },
        { t: 'JPU mengajukan kasasi sebelum putusan berkekuatan hukum tetap', violation: true, why: 'Kasasi diajukan setelah putusan tingkat akhir dan dalam tenggat yang ditentukan.' },
        { t: 'Terpidana dikirim ke LAPAS setelah putusan berkekuatan hukum tetap', violation: false, why: 'Eksekusi pidana penjara dilakukan setelah putusan berkekuatan hukum tetap.' }
      ]
    }
  ],

  crisis: [
    {
      title: 'Kebakaran di Gudang Barang Bukti',
      severity: 'Kritis',
      text: 'Api muncul di gudang barang bukti. Sejumlah barang bukti perkara besar terancam rusak. Apa tindakan pertama yang paling tepat?',
      opts: [
        { t: 'Evakuasi barang bukti yang masih bisa diselamatkan, hubungi pemadam, dan buat berita acara', correct: true, why: 'Keselamatan, penyelamatan barang bukti, dan dokumentasi adalah prioritas.' },
        { t: 'Menunggu perintah Jaksa Agung sebelum bertindak', correct: false, why: 'Krisis membutuhkan tindakan cepat; atasan dapat diinformasikan sambil bertindak.' },
        { t: 'Mengumumkan insiden ke media sosial agar publik tahu', correct: false, why: 'Informasi yang belum terverifikasi dapat menimbulkan kepanikan.' },
        { t: 'Memindahkan barang bukti ke rumah pejabat terdekat', correct: false, why: 'Pemindahan harus melalui prosedur dan menjaga rantai bukti.' }
      ]
    },
    {
      title: 'Oknum Jaksa Diduga Menerima Suap',
      severity: 'Tinggi',
      text: 'Seorang jaksa dilaporkan menerima uang dari pihak yang berperkara. Apa langkah yang paling tepat?',
      opts: [
        { t: 'Laporkan ke Pengawasan Internal dan hentikan penanganan perkara oleh yang bersangkutan', correct: true, why: 'Integritas dan imparsialitas harus dijaga melalui mekanisme pengawasan.' },
        { t: 'Selesaikan secara kekeluargaan agar nama lembaga tidak tercoreng', correct: false, why: 'Pelanggaran tidak boleh ditutupi; proses etik harus berjalan.' },
        { t: 'Diamkan sampai ada bukti yang benar-benar kuat', correct: false, why: 'Diam dapat memperbesar risiko dan merusak kepercayaan publik.' },
        { t: 'Minta uang dikembalikan lalu beri sanksi lisan', correct: false, why: 'Pengembalian uang tidak menghapus dugaan pelanggaran.' }
      ]
    },
    {
      title: 'Demo Massa Menuntut Penuntasan Kasus',
      severity: 'Sedang',
      text: 'Massa berunjuk rasa menuntut perkara segera dituntaskan. Apa respons yang paling tepat?',
      opts: [
        { t: 'Terima perwakilan, jelaskan tahapan perkara, dan pastikan proses sesuai prosedur', correct: true, why: 'Komunikasi publik yang transparan dan tetap berpegang pada prosedur.' },
        { t: 'Janjikan vonis tertentu agar massa bubar', correct: false, why: 'Penuntutan tidak boleh dipengaruhi tekanan atau janji politik.' },
        { t: 'Bubarkan paksa tanpa koordinasi aparat keamanan', correct: false, why: 'Tindakan represif tanpa koordinasi berisiko melanggar hak dan memperbesar konflik.' },
        { t: 'Abaikan karena massa tidak memahami hukum', correct: false, why: 'Aspirasi publik perlu dijawab dengan penjelasan yang baik.' }
      ]
    },
    {
      title: 'Data Perkara Bocor ke Publik',
      severity: 'Tinggi',
      text: 'Dokumen perkara yang bersifat rahasia beredar di grup percakapan. Apa tindakan yang paling tepat?',
      opts: [
        { t: 'Audit akses, perketat keamanan data, dan koordinasikan dengan tim TI', correct: true, why: 'Kebocoran harus dihentikan, ditelusuri, dan dicegah berulang.' },
        { t: 'Hapus semua data perkara agar tidak ada yang bocor lagi', correct: false, why: 'Penghapusan data dapat merusak berkas dan menghilangkan bukti.' },
        { t: 'Umumkan nama terduga pembocor tanpa proses pemeriksaan', correct: false, why: 'Penetapan pelanggaran harus melalui proses yang sah.' },
        { t: 'Biarkan karena data sudah terlanjur tersebar', correct: false, why: 'Pembiaran memperbesar dampak dan tidak menyelesaikan akar masalah.' }
      ]
    }
  ],

  exam: [
    {
      q: 'Dalam sistem peradilan pidana, Kejaksaan sebagai dominus litis berarti...',
      opts: [
        { t: 'Mengendalikan perkara dan menentukan apakah perkara diajukan ke pengadilan', correct: true },
        { t: 'Menjatuhkan putusan akhir atas perkara pidana', correct: false },
        { t: 'Menjadi penasihat hukum bagi terdakwa', correct: false },
        { t: 'Menjadi satu-satunya penyidik seluruh perkara pidana', correct: false }
      ],
      why: 'Sebagai dominus litis, Kejaksaan mengendalikan proses perkara, termasuk menentukan layak atau tidaknya perkara diajukan ke pengadilan.'
    },
    {
      q: 'Perbedaan utama penyelidikan dan penyidikan adalah...',
      opts: [
        { t: 'Penyelidikan mencari bukti awal, sedangkan penyidikan mengumpulkan alat bukti dan menetapkan tersangka', correct: true },
        { t: 'Penyelidikan dilakukan hakim, sedangkan penyidikan dilakukan jaksa', correct: false },
        { t: 'Penyelidikan hanya untuk perkara perdata', correct: false },
        { t: 'Keduanya sama saja, hanya berbeda istilah', correct: false }
      ],
      why: 'Penyelidikan mencari dan menemukan peristiwa yang diduga pidana; penyidikan mengumpulkan alat bukti dan mencari tersangka.'
    },
    {
      q: 'Dalam proses perkara pidana, tahap pra-penuntutan dilakukan oleh...',
      opts: [
        { t: 'Jaksa Penuntut Umum', correct: true },
        { t: 'Penyidik Kepolisian', correct: false },
        { t: 'Hakim Pengadilan Negeri', correct: false },
        { t: 'Oditur Militer', correct: false }
      ],
      why: 'Pra-penuntutan dilakukan JPU untuk meneliti kelengkapan berkas sebelum pelimpahan ke pengadilan.'
    },
    {
      q: 'Dalam struktur Kejaksaan, Kepala Cabang Kejaksaan Negeri (Kacabjari) bertanggung jawab kepada...',
      opts: [
        { t: 'Kepala Kejaksaan Negeri', correct: true },
        { t: 'Jaksa Agung', correct: false },
        { t: 'Kepala Kejaksaan Tinggi', correct: false },
        { t: 'Menteri Hukum', correct: false }
      ],
      why: 'Cabang Kejaksaan Negeri merupakan bagian dari Kejaksaan Negeri, sehingga Kacabjari bertanggung jawab kepada Kepala Kejaksaan Negeri.'
    },
    {
      q: 'Kepala Kejaksaan Negeri memimpin kejaksaan di wilayah...',
      opts: [
        { t: 'Kabupaten/kota', correct: true },
        { t: 'Provinsi', correct: false },
        { t: 'Nasional', correct: false },
        { t: 'Kecamatan', correct: false }
      ],
      why: 'Kejaksaan Negeri berkedudukan di kabupaten/kota dan dipimpin oleh Kepala Kejaksaan Negeri.'
    },
    {
      q: 'Kepala Kejaksaan Tinggi berkedudukan di...',
      opts: [
        { t: 'Ibu kota provinsi', correct: true },
        { t: 'Ibu kota kabupaten', correct: false },
        { t: 'Ibu kota negara', correct: false },
        { t: 'Setiap kecamatan', correct: false }
      ],
      why: 'Kejaksaan Tinggi berkedudukan di ibu kota provinsi dan dipimpin oleh Kepala Kejaksaan Tinggi.'
    },
    {
      q: 'Jaksa Agung Muda Bidang Tindak Pidana Khusus menangani perkara...',
      opts: [
        { t: 'Korupsi, suap, dan pencucian uang', correct: true },
        { t: 'Narkotika dan pencurian', correct: false },
        { t: 'Sengketa tanah dan perdata', correct: false },
        { t: 'Pelanggaran kode etik jaksa', correct: false }
      ],
      why: 'Bidang Pidsus menangani tindak pidana khusus seperti korupsi, suap, gratifikasi, dan TPPU.'
    },
    {
      q: 'Wakil Jaksa Agung bertugas...',
      opts: [
        { t: 'Membantu Jaksa Agung dalam menjalankan tugas dan kewenangannya', correct: true },
        { t: 'Memimpin Kejaksaan Negeri', correct: false },
        { t: 'Menjadi hakim agung', correct: false },
        { t: 'Mengawasi Dewan Perwakilan Rakyat', correct: false }
      ],
      why: 'Wakil Jaksa Agung membantu Jaksa Agung dalam menjalankan tugas dan kewenangannya.'
    },
    {
      q: 'Eksekusi putusan pidana yang telah berkekuatan hukum tetap dilaksanakan oleh...',
      opts: [
        { t: 'Jaksa', correct: true },
        { t: 'Kepolisian', correct: false },
        { t: 'Hakim', correct: false },
        { t: 'Panitera', correct: false }
      ],
      why: 'Jaksa melaksanakan putusan pengadilan yang telah berkekuatan hukum tetap.'
    },
    {
      q: 'Asas praduga tak bersalah berarti...',
      opts: [
        { t: 'Seseorang dianggap tidak bersalah sampai putusan berkekuatan hukum tetap', correct: true },
        { t: 'Tersangka harus membuktikan bahwa dirinya tidak bersalah', correct: false },
        { t: 'Semua tersangka harus ditahan', correct: false },
        { t: 'Putusan hakim tidak perlu alat bukti', correct: false }
      ],
      why: 'Asas praduga tak bersalah menempatkan beban pembuktian pada penuntut umum, bukan pada tersangka.'
    },
    {
      q: 'Upaya hukum setelah putusan Pengadilan Negeri adalah...',
      opts: [
        { t: 'Banding ke Pengadilan Tinggi', correct: true },
        { t: 'Kasasi langsung ke Mahkamah Agung', correct: false },
        { t: 'Grasi kepada Presiden', correct: false },
        { t: 'Amnesti kepada Presiden', correct: false }
      ],
      why: 'Banding diajukan ke pengadilan tinggi; kasasi merupakan upaya hukum setelah putusan tingkat banding.'
    },
    {
      q: 'Grasi diberikan oleh...',
      opts: [
        { t: 'Presiden', correct: true },
        { t: 'Mahkamah Agung', correct: false },
        { t: 'Dewan Perwakilan Rakyat', correct: false },
        { t: 'Menteri Hukum', correct: false }
      ],
      why: 'Grasi diberikan oleh Presiden kepada terpidana.'
    },
    {
      q: 'Restitusi dalam perkara pidana adalah...',
      opts: [
        { t: 'Ganti kerugian yang dibayarkan kepada korban', correct: true },
        { t: 'Pengurangan masa hukuman', correct: false },
        { t: 'Pembebasan dari tuntutan pidana', correct: false },
        { t: 'Biaya administrasi pengadilan', correct: false }
      ],
      why: 'Restitusi adalah ganti kerugian yang dibayarkan kepada korban atau keluarganya.'
    },
    {
      q: 'Seorang JPU menemukan alat bukti yang diperoleh tanpa izin. Tindakan paling tepat adalah...',
      opts: [
        { t: 'Tidak menggunakan alat bukti itu dan mencari bukti lain yang sah', correct: true },
        { t: 'Tetap menggunakan karena perkara dianggap penting', correct: false },
        { t: 'Menghapus alat bukti itu tanpa catatan', correct: false },
        { t: 'Mengumumkan alat bukti itu ke media', correct: false }
      ],
      why: 'Alat bukti yang diperoleh secara melanggar prosedur tidak boleh digunakan; penuntut umum harus mencari bukti yang sah.'
    },
    {
      q: 'Fungsi Intelijen Kejaksaan adalah...',
      opts: [
        { t: 'Deteksi dini dan pemetaan kerawanan', correct: true },
        { t: 'Menjatuhkan putusan perkara', correct: false },
        { t: 'Mewakili negara dalam sengketa perdata', correct: false },
        { t: 'Melaksanakan eksekusi putusan', correct: false }
      ],
      why: 'Intelijen Kejaksaan melakukan deteksi dini, pemetaan kerawanan, dan penyelidikan intelijen.'
    },
    {
      q: 'KUHAP yang berlaku sejak 2 Januari 2026 adalah...',
      opts: [
        { t: 'UU No. 20 Tahun 2025', correct: true },
        { t: 'UU No. 8 Tahun 1981', correct: false },
        { t: 'UU No. 1 Tahun 2023', correct: false },
        { t: 'UU No. 11 Tahun 2021', correct: false }
      ],
      why: 'UU No. 20 Tahun 2025 tentang KUHAP berlaku 2 Januari 2026 dan mencabut UU No. 8 Tahun 1981.'
    },
    {
      q: 'Mengapa tindak pidana korupsi tidak dapat diselesaikan dengan keadilan restoratif?',
      opts: [
        { t: 'Karena Pasal 82 huruf c KUHAP 2025 mengecualikan korupsi', correct: true },
        { t: 'Karena korupsi bukan tindak pidana', correct: false },
        { t: 'Karena korupsi hanya boleh diselesaikan secara perdata', correct: false },
        { t: 'Karena keadilan restoratif hanya untuk perkara perdata', correct: false }
      ],
      why: 'KUHAP 2025 Pasal 82 huruf c secara tegas mengecualikan tindak pidana korupsi dari mekanisme keadilan restoratif.'
    },
    {
      q: 'Jalur pengakuan bersalah dalam KUHAP 2025 Pasal 78 dibatasi untuk...',
      opts: [
        { t: 'Tindak pidana pertama dengan ancaman paling lama 5 tahun atau denda kategori V', correct: true },
        { t: 'Semua tindak pidana tanpa batas ancaman', correct: false },
        { t: 'Hanya tindak pidana korupsi', correct: false },
        { t: 'Hanya perkara yang sudah berkekuatan hukum tetap', correct: false }
      ],
      why: 'Pasal 78 membatasi pengakuan bersalah pada tindak pidana pertama dengan ancaman paling lama 5 tahun atau denda kategori V, dan/atau kesediaan membayar ganti rugi/restitusi.'
    },
    {
      q: 'Agar rekaman percakapan digital dapat menjadi alat bukti, KUHAP 2025 menekankan...',
      opts: [
        { t: 'Autentisitas dan cara perolehan yang tidak melawan hukum', correct: true },
        { t: 'Cukup diunggah ke media sosial', correct: false },
        { t: 'Cukup satu tangkapan layar tanpa metadata', correct: false },
        { t: 'Tidak perlu diperiksa hakim', correct: false }
      ],
      why: 'Pasal 235 dan Pasal 242 KUHAP 2025 mengakui bukti elektronik, tetapi autentisitas dan cara perolehannya harus dapat dibuktikan.'
    },
    {
      q: 'Pertanggungjawaban pidana korporasi dalam KUHP 2023 diatur antara lain dalam...',
      opts: [
        { t: 'Pasal 45–49 KUHP', correct: true },
        { t: 'Pasal 184 KUHAP lama', correct: false },
        { t: 'Pasal 476 KUHP', correct: false },
        { t: 'Pasal 30A UU Kejaksaan', correct: false }
      ],
      why: 'Pasal 45–49 KUHP 2023 mengatur korporasi sebagai subjek tindak pidana, perbuatan oleh pengurus/pemilik manfaat, dan syarat pertanggungjawabannya.'
    },
    {
      q: 'UU No. 1 Tahun 2026 tentang Penyesuaian Pidana tetap mempertahankan pidana minimum khusus untuk...',
      opts: [
        { t: 'Korupsi, terorisme, TPPU, dan HAM berat', correct: true },
        { t: 'Semua tindak pidana', correct: false },
        { t: 'Hanya pelanggaran lalu lintas', correct: false },
        { t: 'Hanya tindak pidana ringan', correct: false }
      ],
      why: 'Pasal I UU 1/2026 menghapus minimum khusus, tetapi mengecualikan HAM berat, terorisme, korupsi, dan pencucian uang.'
    }
  ],

  stages: [
    {
      id: 1, role: 'Ajun Jaksa', rank: 'Muda Wira Jaksa · Jaksa Ahli Pertama (III/b)', echelon: 'Fungsional', icon: 'folder', title: 'Verifikasi Laporan', kicker: 'Intelijen & Klasifikasi',
      desc: 'Laporan masyarakat menumpuk. Klasifikasikan setiap laporan ke bidang yang berwenang sebelum terlambat.',
      skill: 'Mengenal bidang Pidsus, Pidum, Datun, Intelijen, dan Pengawasan.'
    },
    {
      id: 2, role: 'Kacabjari', rank: 'Madya Wira Jaksa · Jaksa Ahli Muda (III/c)', echelon: 'Eselon IV.a', icon: 'doc', title: 'Berkas Penuntutan', kicker: 'Penyusunan Berkas',
      desc: 'Susun alat bukti yang sah dan tentukan pasal yang tepat untuk tiga berkas perkara.',
      skill: 'Memahami alat bukti dan kualifikasi pasal.'
    },
    {
      id: 3, role: 'Kajari', rank: 'Sena Wira Jaksa · Jaksa Ahli Muda (III/d)', echelon: 'Eselon III.a', icon: 'scale', title: 'Ruang Sidang', kicker: 'Uji Kompetensi',
      desc: 'Penasihat hukum mengajukan bantahan. Jawab lima belas pertanyaan sebelum waktu habis.',
      skill: 'Menguasai tugas, fungsi, dan asas Kejaksaan.'
    },
    {
      id: 4, role: 'Wakajati', rank: 'Adi Wira Jaksa · Jaksa Ahli Madya (IV/a)', echelon: 'Eselon II.b', icon: 'gavel', title: 'Eksekusi & Pemulihan Aset', kicker: 'Pelaksanaan Putusan',
      desc: 'Cocokkan delapan pasangan putusan atau upaya hukum dengan tindakan eksekusi yang benar.',
      skill: 'Memahami upaya hukum dan pelaksanaan putusan.'
    },
    {
      id: 5, role: 'Kajati', rank: 'Nindya Wira Jaksa · Jaksa Ahli Madya (IV/b)', echelon: 'Eselon II.a', icon: 'search', title: 'Rekonstruksi Alur Perkara', kicker: 'Koordinasi Penuntutan',
      desc: 'Susun alur penanganan perkara pidana dari laporan masyarakat hingga eksekusi putusan.',
      skill: 'Memahami tahapan penyelidikan, penyidikan, penuntutan, dan eksekusi.'
    },
    {
      id: 6, role: 'Jaksa Agung Muda', rank: 'Muda Pati Jaksa · Jaksa Ahli Utama (IV/c)', echelon: 'Eselon I.a', icon: 'check', title: 'Audit Berkas', kicker: 'Pengawasan Mutu',
      desc: 'Temukan pelanggaran prosedur dalam dua berkas perkara sebelum berkas itu merusak penuntutan.',
      skill: 'Menguasai kepatuhan prosedur, hak tersangka, dan rantai bukti.'
    },
    {
      id: 7, role: 'Wakil Jaksa Agung', rank: 'Madya Pati Jaksa · Jaksa Ahli Utama (IV/d)', echelon: 'Eselon I.a', icon: 'shield', title: 'Manajemen Krisis', kicker: 'Kepemimpinan Operasional',
      desc: 'Ambil keputusan tepat dalam empat situasi krisis yang menguji integritas dan koordinasi.',
      skill: 'Mengelola risiko, integritas, komunikasi publik, dan keamanan data.'
    },
    {
      id: 8, role: 'Jaksa Agung RI', rank: 'Adhyaksa Utama · Pimpinan Kejaksaan', echelon: 'Pimpinan', icon: 'star', title: 'Sidang Paripurna', kicker: 'Ujian Akhir Karier',
      desc: 'Hadapi ujian campuran dari seluruh jenjang. Buktikan penguasaan hukum dan kepemimpinanmu.',
      skill: 'Menguasai tugas, fungsi, struktur, dan etika Kejaksaan.'
    }
  ],

  ranks: [
    { name: 'Ajun Jaksa', short: 'Ajun Jaksa', rank: 'Muda Wira Jaksa · III/b', echelon: 'Fungsional', desc: 'Jaksa tahap awal yang melaksanakan tugas penuntutan dan tugas lain sesuai penugasan.' },
    { name: 'Kepala Cabang Kejaksaan Negeri', short: 'Kacabjari', rank: 'Madya Wira Jaksa · III/c', echelon: 'Eselon IV.a', desc: 'Memimpin cabang kejaksaan negeri di wilayah kerja yang ditetapkan.' },
    { name: 'Kepala Kejaksaan Negeri', short: 'Kajari', rank: 'Sena Wira Jaksa · III/d', echelon: 'Eselon III.a', desc: 'Memimpin Kejaksaan Negeri tipe A di wilayah kabupaten/kota.' },
    { name: 'Wakil Kepala Kejaksaan Tinggi', short: 'Wakajati', rank: 'Adi Wira Jaksa · IV/a', echelon: 'Eselon II.b', desc: 'Membantu Kepala Kejaksaan Tinggi mengoordinasikan penuntutan dan pengawasan.' },
    { name: 'Kepala Kejaksaan Tinggi', short: 'Kajati', rank: 'Nindya Wira Jaksa · IV/b', echelon: 'Eselon II.a', desc: 'Memimpin Kejaksaan Tinggi di wilayah provinsi.' },
    { name: 'Jaksa Agung Muda', short: 'JAM', rank: 'Muda Pati Jaksa · IV/c', echelon: 'Eselon I.a', desc: 'Memimpin bidang tertentu di Kejaksaan Agung, seperti Pidum, Pidsus, Datun, Intelijen, atau Pengawasan.' },
    { name: 'Wakil Jaksa Agung', short: 'WJA', rank: 'Madya Pati Jaksa · IV/d', echelon: 'Eselon I.a', desc: 'Membantu Jaksa Agung dalam menjalankan tugas dan kewenangannya.' },
    { name: 'Jaksa Agung Republik Indonesia', short: 'Jaksa Agung RI', rank: 'Adhyaksa Utama', echelon: 'Pimpinan', desc: 'Pimpinan tertinggi Kejaksaan Republik Indonesia; diangkat dan diberhentikan Presiden.' }
  ],

  predikat: [
    { min: 90, name: 'Adhyaksa Teladan', desc: 'Penguasaan hukum, integritas, dan kepemimpinan luar biasa.' },
    { min: 80, name: 'Adhyaksa Cakap', desc: 'Kompetensi tinggi dengan pemahaman yang kuat.' },
    { min: 70, name: 'Adhyaksa Tumbuh', desc: 'Kompetensi baik; teruskan pengembangan diri.' },
    { min: 0, name: 'Perlu Pembinaan', desc: 'Pelajari kembali materi dan ulangi tahap yang lemah.' }
  ],

  badges: [
    { id: 'first_step', name: 'Langkah Pertama', icon: 'foot', desc: 'Selesaikan tahap pertama.' },
    { id: 'stage1_expert', name: 'Verifikator', icon: 'folder', desc: 'Raih minimal 85 pada Verifikasi Laporan.' },
    { id: 'stage2_expert', name: 'Berkas Rapi', icon: 'doc', desc: 'Raih minimal 85 pada Berkas Penuntutan.' },
    { id: 'stage3_expert', name: 'Meja Hijau', icon: 'gavel', desc: 'Raih minimal 85 pada Ruang Sidang.' },
    { id: 'stage4_expert', name: 'Eksekutor', icon: 'box', desc: 'Raih minimal 85 pada Eksekusi & Pemulihan Aset.' },
    { id: 'stage5_expert', name: 'Alur Terang', icon: 'search', desc: 'Raih minimal 85 pada Rekonstruksi Alur Perkara.' },
    { id: 'stage6_expert', name: 'Mata Elang', icon: 'eye', desc: 'Raih minimal 85 pada Audit Berkas.' },
    { id: 'stage7_expert', name: 'Kepala Dingin', icon: 'shield', desc: 'Raih minimal 85 pada Manajemen Krisis.' },
    { id: 'stage8_expert', name: 'Paripurna', icon: 'scale', desc: 'Raih minimal 85 pada Sidang Paripurna.' },
    { id: 'perfect_stage', name: 'Tanpa Cela', icon: 'star', desc: 'Raih nilai 100 pada satu tahap.' },
    { id: 'three_perfect', name: 'Tiga Sempurna', icon: 'medal', desc: 'Raih nilai 100 pada tiga tahap.' },
    { id: 'all_perfect', name: 'Adhyaksa Sempurna', icon: 'crown', desc: 'Raih nilai 100 pada seluruh delapan tahap.' },
    { id: 'jaksa_agung', name: 'Jaksa Agung RI', icon: 'scale', desc: 'Selesaikan seluruh delapan tahap.' },
    { id: 'star_collector', name: 'Kolektor Bintang', icon: 'star', desc: 'Kumpulkan 18 bintang dari delapan tahap.' },
    { id: 'star_full', name: 'Langit Penuh', icon: 'spark', desc: 'Kumpulkan seluruh 24 bintang.' },
    { id: 'record_700', name: 'Rekor 700', icon: 'chart', desc: 'Capai total skor minimal 700 dari 800.' },
    { id: 'daily_first', name: 'Disiplin Harian', icon: 'calendar', desc: 'Selesaikan Tantangan Harian pertamamu.' },
    { id: 'daily_streak3', name: 'Tiga Hari Berturut', icon: 'flame', desc: 'Selesaikan Tantangan Harian tiga hari berturut-turut.' },
    { id: 'ops_first', name: 'Operasi Bersih', icon: 'shield', desc: 'Selesaikan Operasi Khusus I tiga fase.' },
    { id: 'ops_perfect', name: 'Tanpa Noda', icon: 'crown', desc: 'Raih 300/300 pada Operasi Khusus I.' },
    { id: 'ops2_first', name: 'Pelacak Aset', icon: 'search', desc: 'Selesaikan Operasi Khusus II tiga fase.' },
    { id: 'ops2_perfect', name: 'Jejak Sempurna', icon: 'crown', desc: 'Raih 300/300 pada Operasi Khusus II.' },
    { id: 'agung_first', name: 'Meja Agung', icon: 'gavel', desc: 'Selesaikan Sidang Agung 20 soal.' },
    { id: 'agung_streak10', name: 'Rentetan Emas', icon: 'flame', desc: 'Capai streak 10 jawaban benar di Sidang Agung.' },
    { id: 'agung_3500', name: 'Rekor Agung', icon: 'chart', desc: 'Raih minimal 3500 poin di Sidang Agung.' },
    { id: 'banding_first', name: 'Meja Banding', icon: 'gavel', desc: 'Selesaikan satu sesi Sidang Banding.' },
    { id: 'banding_clear', name: 'Berkas Bersih', icon: 'check', desc: 'Tuntaskan semua soal yang pernah salah di Berkas Evaluasi.' },
    { id: 'practice_first', name: 'Ruang Latihan', icon: 'medal', desc: 'Selesaikan satu sesi Latihan Terarah.' },
    { id: 'practice_perfect', name: 'Latihan Sempurna', icon: 'star', desc: 'Raih nilai 100 pada Latihan Terarah.' },
    { id: 'community_expert', name: 'Jaksa Pembina', icon: 'book', desc: 'Raih minimal 85 pada Berkas Pengabdian.' },
    { id: 'community_utama', name: 'Jaksa Pembina Utama', icon: 'medal', desc: 'Raih minimal 90 pada Berkas Pengabdian II.' },
    { id: 'trial_handal', name: 'Jaksa Penuntut Handal', icon: 'gavel', desc: 'Raih minimal 270 dari 300 pada Berkas Dakwaan.' },
    { id: 'dilemma_first', name: 'Meja Dilema', icon: 'gavel', desc: 'Hadapi satu Dilema Adhyaksa.' },
    { id: 'dilemma_all', name: 'Delapan Keputusan', icon: 'check', desc: 'Hadapi seluruh delapan dilema cerita.' },
    { id: 'integrity_80', name: 'Integritas Terjaga', icon: 'shield', desc: 'Pertahankan integritas minimal 80 setelah dilema.' },
    { id: 'prestige_1', name: 'Karier Baru+', icon: 'crown', desc: 'Mulai karier baru setelah menuntaskan delapan tahap.' },
    { id: 'prestige_3', name: 'Veteran Adhyaksa', icon: 'medal', desc: 'Mulai karier baru untuk ketiga kalinya.' },
    { id: 'prestige_5', name: 'Legenda Keadilan', icon: 'star', desc: 'Mulai karier baru untuk kelima kalinya.' },
    { id: 'route_dana', name: 'Peta Uang', icon: 'coins', desc: 'Pilih jalur investigasi aliran dana.' },
    { id: 'route_saksi', name: 'Perisai Saksi', icon: 'shield', desc: 'Pilih jalur perlindungan saksi.' },
    { id: 'route_politik', name: 'Jejak Kekuasaan', icon: 'eye', desc: 'Pilih jalur investigasi politik.' },
    { id: 'strategy_terbuka', name: 'Ruang Terbuka', icon: 'eye', desc: 'Pilih strategi akhir terbuka.' },
    { id: 'strategy_terukur', name: 'Pulihkan Aset', icon: 'coins', desc: 'Pilih strategi akhir terukur.' },
    { id: 'strategy_terlindung', name: 'Perisai Terakhir', icon: 'shield', desc: 'Pilih strategi akhir terlindung.' },
    { id: 'shadow_done', name: 'Berkas Bayangan', icon: 'folder', desc: 'Selesaikan empat adegan Berkas Bayangan.' },
    { id: 'shadow_terang', name: 'Berkas Menyala', icon: 'eye', desc: 'Akhiri Berkas Bayangan dengan keterbukaan.' },
    { id: 'shadow_hati', name: 'Jejak Terlindung', icon: 'shield', desc: 'Akhiri Berkas Bayangan dengan perlindungan.' },
    { id: 'shadow_taat', name: 'Rantai Rapi', icon: 'scale', desc: 'Akhiri Berkas Bayangan melalui jalur resmi.' },
    { id: 'black_done', name: 'Berkas Hitam', icon: 'folder', desc: 'Selesaikan lima adegan Berkas Hitam.' },
    { id: 'black_utuh', name: 'Berkas Utuh', icon: 'scale', desc: 'Akhiri Berkas Hitam dengan bukti dan kepercayaan.' },
    { id: 'black_suara', name: 'Kebenaran Tanpa Suara', icon: 'eye', desc: 'Akhiri Berkas Hitam dengan bukti kuat tetapi saksi diam.' },
    { id: 'black_lindung', name: 'Perlindungan Tanpa Nama', icon: 'shield', desc: 'Akhiri Berkas Hitam dengan melindungi saksi.' },
    { id: 'red_done', name: 'Berkas Merah', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Merah.' },
    { id: 'red_utuh', name: 'Keadilan Utuh', icon: 'scale', desc: 'Seimbangkan hukum, kemanusiaan, dan institusi di Berkas Merah.' },
    { id: 'red_hukum', name: 'Hukum yang Terlambat', icon: 'gavel', desc: 'Akhiri Berkas Merah dengan jalur hukum.' },
    { id: 'red_manusia', name: 'Perlindungan yang Menang', icon: 'shield', desc: 'Akhiri Berkas Merah dengan jalur perlindungan.' },
    { id: 'red_institusi', name: 'Institusi yang Bertahan', icon: 'check', desc: 'Akhiri Berkas Merah dengan jalur institusi.' },
    { id: 'red_tertutup', name: 'Berkas yang Tertutup', icon: 'folder', desc: 'Akhiri Berkas Merah dengan berkas yang kembali tertutup.' },
    { id: 'yellow_done', name: 'Berkas Kuning', icon: 'folder', desc: 'Selesaikan enam adegan aktif Berkas Kuning.' },
    { id: 'yellow_kembali', name: 'Tanah Kembali', icon: 'scale', desc: 'Akhiri Berkas Kuning dengan pengembalian tanah.' },
    { id: 'yellow_damai', name: 'Damai yang Mahal', icon: 'check', desc: 'Akhiri Berkas Kuning dengan kesepakatan damai.' },
    { id: 'yellow_kertas', name: 'Putusan di Atas Kertas', icon: 'doc', desc: 'Akhiri Berkas Kuning dengan putusan yang tersendat.' },
    { id: 'yellow_menunggu', name: 'Desa yang Menunggu', icon: 'clock', desc: 'Akhiri Berkas Kuning tanpa keputusan final.' },
    { id: 'blue_done', name: 'Berkas Biru', icon: 'folder', desc: 'Selesaikan empat adegan Berkas Biru.' },
    { id: 'blue_bersih', name: 'Pengawasan Bersih', icon: 'shield', desc: 'Seimbangkan integritas dan kepercayaan di Berkas Biru.' },
    { id: 'blue_diam', name: 'Kebenaran Diredam', icon: 'folder', desc: 'Akhiri Berkas Biru dengan suara yang dibungkam.' },
    { id: 'blue_seremonial', name: 'Audit Seremonial', icon: 'doc', desc: 'Akhiri Berkas Biru dengan pengawasan tanpa gigi.' },
    { id: 'green_done', name: 'Berkas Hijau', icon: 'folder', desc: 'Selesaikan empat adegan Berkas Hijau.' },
    { id: 'green_cerdas', name: 'Intelijen Cerdas', icon: 'eye', desc: 'Seimbangkan informasi dan pencegahan di Berkas Hijau.' },
    { id: 'green_buta', name: 'Operasi Tanpa Arah', icon: 'eye', desc: 'Akhiri Berkas Hijau dengan informasi yang tidak menjadi tindakan.' },
    { id: 'green_terbuka', name: 'Peringatan Terlambat', icon: 'alert', desc: 'Akhiri Berkas Hijau dengan peringatan setelah kerugian.' },
    { id: 'asset_done', name: 'Berkas Kuning Tua', icon: 'folder', desc: 'Selesaikan empat adegan Berkas Kuning Tua.' },
    { id: 'asset_pulih', name: 'Aset Pulih', icon: 'scale', desc: 'Seimbangkan aset dan pemulihan di Berkas Kuning Tua.' },
    { id: 'asset_negara', name: 'Aset Negara', icon: 'doc', desc: 'Akhiri Berkas Kuning Tua dengan aset kembali ke negara.' },
    { id: 'asset_hilang', name: 'Jejak yang Hilang', icon: 'clock', desc: 'Akhiri Berkas Kuning Tua dengan aset yang tidak terlacak.' },
    { id: 'redtua_done', name: 'Berkas Merah Tua', icon: 'folder', desc: 'Selesaikan empat adegan Berkas Merah Tua.' },
    { id: 'redtua_adil', name: 'Keadilan di Jalan', icon: 'scale', desc: 'Seimbangkan keadilan dan ketertiban di Berkas Merah Tua.' },
    { id: 'redtua_cepat', name: 'Keadilan Kilat', icon: 'gavel', desc: 'Akhiri Berkas Merah Tua dengan jalan cepat.' },
    { id: 'redtua_luka', name: 'Luka yang Ditinggalkan', icon: 'alert', desc: 'Akhiri Berkas Merah Tua dengan keadilan yang tertinggal.' },
    { id: 'putih_done', name: 'Berkas Putih', icon: 'folder', desc: 'Selesaikan lima adegan Berkas Putih.' },
    { id: 'putih_warisan', name: 'Warisan yang Hidup', icon: 'scale', desc: 'Seimbangkan institusi dan publik di Berkas Putih.' },
    { id: 'putih_seremonial', name: 'Kebijakan di Atas Kertas', icon: 'doc', desc: 'Akhiri Berkas Putih dengan kebijakan tanpa perubahan.' },
    { id: 'putih_rapuh', name: 'Institusi yang Rapuh', icon: 'alert', desc: 'Akhiri Berkas Putih dengan janji yang belum siap.' },
    { id: 'buronan_done', name: 'Berkas Buronan', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Merah Muda: Buronan.' },
    { id: 'buronan_pulang', name: 'Buronan Pulang', icon: 'scale', desc: 'Seimbangkan diplomasi dan keadilan di Berkas Buronan.' },
    { id: 'buronan_lambat', name: 'Keadilan Terlambat', icon: 'clock', desc: 'Akhiri Berkas Buronan dengan proses yang panjang.' },
    { id: 'buronan_lepas', name: 'Jejak yang Lepas', icon: 'alert', desc: 'Akhiri Berkas Buronan dengan buronan tetap di luar negeri.' },
    { id: 'tikus_done', name: 'Berkas Tikus Kantor', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Hijau: Tikus Kantor.' },
    { id: 'tikus_bersih', name: 'Tikus Tertangkap', icon: 'shield', desc: 'Seimbangkan informasi dan kepercayaan di Berkas Tikus Kantor.' },
    { id: 'tikus_paranoia', name: 'Kantor Tanpa Percaya', icon: 'eye', desc: 'Akhiri Berkas Tikus Kantor dengan saling curiga.' },
    { id: 'tikus_bocor', name: 'Operasi Bocor', icon: 'alert', desc: 'Akhiri Berkas Tikus Kantor dengan tikus masih di dalam.' },
    { id: 'audit_done', name: 'Berkas Audit Total', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Biru: Audit Total.' },
    { id: 'audit_sehat', name: 'Pengawasan yang Menyembuhkan', icon: 'shield', desc: 'Seimbangkan akuntabilitas dan pemulihan di Berkas Audit Total.' },
    { id: 'audit_dingin', name: 'Kantor yang Membeku', icon: 'eye', desc: 'Akhiri Berkas Audit Total dengan prosedur yang membekukan.' },
    { id: 'audit_lunak', name: 'Sanksi Tanpa Perubahan', icon: 'alert', desc: 'Akhiri Berkas Audit Total tanpa perubahan berarti.' },
    { id: 'jaringan_done', name: 'Berkas Sidang Jaringan', icon: 'folder', desc: 'Selesaikan tujuh adegan Berkas Merah Muda: Sidang Jaringan.' },
    { id: 'jaringan_terbongkar', name: 'Jaringan Terbongkar', icon: 'scale', desc: 'Seimbangkan pembuktian dan keadilan di Berkas Sidang Jaringan.' },
    { id: 'jaringan_akar', name: 'Sidang Tanpa Akar', icon: 'eye', desc: 'Akhiri Berkas Sidang Jaringan tanpa menyentuh akar jaringan.' },
    { id: 'jaringan_simbolik', name: 'Vonis Simbolik', icon: 'gavel', desc: 'Akhiri Berkas Sidang Jaringan dengan putusan simbolik.' },
    { id: 'banding_done', name: 'Berkas Banding', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Merah Muda: Banding.' },
    { id: 'banding_kuat', name: 'Putusan yang Kuat', icon: 'scale', desc: 'Seimbangkan ketahanan dan keadilan di Berkas Banding.' },
    { id: 'banding_teknis', name: 'Kemenangan Teknis', icon: 'doc', desc: 'Akhiri Berkas Banding dengan putusan yang bertahan secara teknis.' },
    { id: 'banding_batal', name: 'Putusan yang Batal', icon: 'alert', desc: 'Akhiri Berkas Banding dengan putusan yang dibatalkan.' },
    { id: 'hukum_done', name: 'Berkas Dakwaan 2026', icon: 'folder', desc: 'Selesaikan tujuh adegan Berkas Merah Muda: Dakwaan 2026.' },
    { id: 'hukum_preseden', name: 'Preseden Baru', icon: 'scale', desc: 'Seimbangkan kepatuhan hukum dan keadilan di Berkas Dakwaan 2026.' },
    { id: 'hukum_formal', name: 'Formalitas Baru', icon: 'doc', desc: 'Akhiri Berkas Dakwaan 2026 dengan kemenangan formal.' },
    { id: 'hukum_kosong', name: 'Kekosongan Hukum', icon: 'alert', desc: 'Akhiri Berkas Dakwaan 2026 dengan dakwaan yang rapuh.' },
    { id: 'dpa_done', name: 'Berkas Labirin Korporasi', icon: 'folder', desc: 'Selesaikan sembilan adegan Berkas Merah Muda: Labirin Korporasi.' },
    { id: 'dpa_integratif', name: 'Keadilan Integratif', icon: 'scale', desc: 'Seimbangkan kepatuhan hukum dan keadilan di Berkas Labirin Korporasi.' },
    { id: 'dpa_formal', name: 'Kemenangan Prosedural', icon: 'doc', desc: 'Akhiri Berkas Labirin Korporasi dengan kemenangan formal.' },
    { id: 'dpa_moral', name: 'Keadilan tanpa Pijakan', icon: 'alert', desc: 'Akhiri Berkas Labirin Korporasi dengan keadilan yang rapuh secara hukum.' },
    { id: 'saksi_done', name: 'Berkas Saksi 07', icon: 'folder', desc: 'Selesaikan sepuluh adegan Berkas Merah Muda: Saksi 07.' },
    { id: 'saksi_terlindungi', name: 'Kebenaran yang Terlindungi', icon: 'shield', desc: 'Seimbangkan perlindungan saksi dan kebenaran di Berkas Saksi 07.' },
    { id: 'saksi_sunyi', name: 'Kebenaran yang Sunyi', icon: 'lock', desc: 'Akhiri Berkas Saksi 07 dengan saksi aman tetapi kebenaran tidak utuh.' },
    { id: 'saksi_terbuka', name: 'Proses yang Terbuka', icon: 'alert', desc: 'Akhiri Berkas Saksi 07 dengan kebenaran terbuka tetapi saksi terekspos.' },
    { id: 'tertunda_done', name: 'Berkas Kebenaran yang Tertunda', icon: 'folder', desc: 'Selesaikan dua belas adegan Berkas Merah Tua: Kebenaran yang Tertunda.' },
    { id: 'tertunda_pulih', name: 'Keadilan yang Dipulihkan', icon: 'scale', desc: 'Seimbangkan koreksi dan keadilan di Berkas Kebenaran yang Tertunda.' },
    { id: 'tertunda_setengah', name: 'Koreksi Setengah Hati', icon: 'doc', desc: 'Akhiri Berkas Kebenaran yang Tertunda dengan koreksi tanpa pemulihan utuh.' },
    { id: 'tertunda_terlambat', name: 'Kebenaran yang Terlambat', icon: 'alert', desc: 'Akhiri Berkas Kebenaran yang Tertunda dengan kebenaran yang datang terlambat.' },
    { id: 'lingkungan_done', name: 'Berkas Sungai yang Mati', icon: 'folder', desc: 'Selesaikan tiga belas adegan Berkas Hijau: Sungai yang Mati.' },
    { id: 'lingkungan_pulih', name: 'Sungai yang Pulih', icon: 'scale', desc: 'Seimbangkan penegakan hukum dan pemulihan lingkungan.' },
    { id: 'lingkungan_hukum', name: 'Kemenangan di Pengadilan', icon: 'doc', desc: 'Akhiri Berkas Sungai yang Mati dengan kemenangan tanpa pemulihan penuh.' },
    { id: 'lingkungan_diam', name: 'Sungai yang Diam', icon: 'alert', desc: 'Akhiri Berkas Sungai yang Mati dengan pemulihan yang rapuh.' },
    { id: 'protokol_done', name: 'Berkas Protokol Nol', icon: 'folder', desc: 'Selesaikan empat belas adegan Berkas Merah Muda: Protokol Nol.' },
    { id: 'protokol_autentik', name: 'Kebenaran yang Terautentikasi', icon: 'shield', desc: 'Seimbangkan ketelitian forensik dan keadilan di Berkas Protokol Nol.' },
    { id: 'protokol_ragu', name: 'Keraguan yang Sehat', icon: 'lock', desc: 'Akhiri Berkas Protokol Nol dengan bukti yang bersih tetapi perkara melemah.' },
    { id: 'protokol_bayangan', name: 'Bayangan yang Dipercaya', icon: 'alert', desc: 'Akhiri Berkas Protokol Nol dengan keyakinan tanpa autentikasi.' },
    { id: 'korupsi_done', name: 'Berkas Rantai Emas', icon: 'folder', desc: 'Selesaikan lima belas adegan Berkas Merah Muda: Rantai Emas.' },
    { id: 'korupsi_terbukti', name: 'Terbukti Tanpa Keraguan', icon: 'shield', desc: 'Seimbangkan ketelitian pembuktian dan keadilan di Berkas Rantai Emas.' },
    { id: 'korupsi_kertas', name: 'Kemenangan di Atas Kertas', icon: 'doc', desc: 'Akhiri Berkas Rantai Emas dengan pembuktian kuat tetapi pemulihan tidak utuh.' },
    { id: 'korupsi_yakin', name: 'Keyakinan Tanpa Rantai', icon: 'alert', desc: 'Akhiri Berkas Rantai Emas dengan keyakinan tanpa rantai bukti yang cukup.' },
    { id: 'gelap_done', name: 'Berkas Ruang Gelap', icon: 'folder', desc: 'Selesaikan enam belas adegan Berkas Merah Muda: Ruang Gelap.' },
    { id: 'gelap_bersih', name: 'Ruang Sidang yang Bersih', icon: 'shield', desc: 'Seimbangkan integritas dan keadilan di Berkas Ruang Gelap.' },
    { id: 'gelap_kertas', name: 'Bersih di Atas Kertas', icon: 'doc', desc: 'Akhiri Berkas Ruang Gelap dengan integritas formal tanpa pemulihan utuh.' },
    { id: 'gelap_kompromi', name: 'Kompromi yang Rapi', icon: 'alert', desc: 'Akhiri Berkas Ruang Gelap dengan kompromi yang mengorbankan integritas.' },
    { id: 'laut_done', name: 'Berkas Laut yang Dibeli', icon: 'folder', desc: 'Selesaikan tujuh belas adegan Berkas Biru: Laut yang Dibeli.' },
    { id: 'laut_kembali', name: 'Laut yang Kembali', icon: 'shield', desc: 'Seimbangkan ketelitian dan keberanian di Berkas Laut yang Dibeli.' },
    { id: 'laut_pelabuhan', name: 'Kemenangan di Pelabuhan', icon: 'doc', desc: 'Akhiri Berkas Laut yang Dibeli dengan kemenangan hukum tanpa pemulihan laut.' },
    { id: 'laut_hilang', name: 'Laut yang Hilang', icon: 'alert', desc: 'Akhiri Berkas Laut yang Dibeli dengan keberanian tanpa pembuktian yang cukup.' },
    { id: 'kristal_done', name: 'Berkas Labirin Kristal', icon: 'folder', desc: 'Selesaikan delapan belas adegan Berkas Merah Muda: Labirin Kristal.' },
    { id: 'kristal_terang', name: 'Labirin yang Terbongkar', icon: 'shield', desc: 'Seimbangkan ketelitian dan keadilan di Berkas Labirin Kristal.' },
    { id: 'kristal_kertas', name: 'Kemenangan di Laboratorium', icon: 'doc', desc: 'Akhiri Berkas Labirin Kristal dengan pembuktian kuat tanpa pemulihan utuh.' },
    { id: 'kristal_pecah', name: 'Labirin yang Pecah', icon: 'alert', desc: 'Akhiri Berkas Labirin Kristal dengan keyakinan tanpa rantai bukti yang cukup.' },
    { id: 'jendela_done', name: 'Berkas Kota Tanpa Jendela', icon: 'folder', desc: 'Selesaikan sembilan belas adegan Berkas Merah Muda: Kota Tanpa Jendela.' },
    { id: 'jendela_bebas', name: 'Kota yang Terbuka', icon: 'shield', desc: 'Seimbangkan ketelitian dan kemanusiaan di Berkas Kota Tanpa Jendela.' },
    { id: 'jendela_kertas', name: 'Kemenangan di Pengadilan', icon: 'doc', desc: 'Akhiri Berkas Kota Tanpa Jendela dengan pembuktian kuat tanpa pemulihan korban.' },
    { id: 'jendela_hilang', name: 'Kota Tanpa Suara', icon: 'alert', desc: 'Akhiri Berkas Kota Tanpa Jendela dengan empati tanpa pembuktian yang cukup.' },
    { id: 'keputusan_done', name: 'Berkas Ruang Keputusan', icon: 'folder', desc: 'Selesaikan dua puluh adegan Berkas Emas: Ruang Keputusan.' },
    { id: 'keputusan_negarawan', name: 'Keputusan Negarawan', icon: 'shield', desc: 'Seimbangkan strategi dan integritas di Berkas Ruang Keputusan.' },
    { id: 'keputusan_teknokrat', name: 'Kemenangan Teknokratik', icon: 'doc', desc: 'Akhiri Berkas Ruang Keputusan dengan strategi kuat tanpa integritas penuh.' },
    { id: 'keputusan_populis', name: 'Keputusan Populis', icon: 'alert', desc: 'Akhiri Berkas Ruang Keputusan dengan integritas tinggi tanpa strategi yang cukup.' },
    { id: 'rantai_done', name: 'Berkas Simulasi Rantai', icon: 'folder', desc: 'Selesaikan dua puluh satu adegan Berkas Simulasi: Rantai Keputusan.' },
    { id: 'rantai_utuh', name: 'Rantai yang Utuh', icon: 'shield', desc: 'Seimbangkan strategi dan integritas di Berkas Simulasi: Rantai Keputusan.' },
    { id: 'rantai_efisien', name: 'Rantai yang Efisien', icon: 'doc', desc: 'Akhiri Berkas Simulasi: Rantai Keputusan dengan strategi kuat tanpa integritas penuh.' },
    { id: 'rantai_rapuh', name: 'Rantai yang Rapuh', icon: 'alert', desc: 'Akhiri Berkas Simulasi: Rantai Keputusan dengan integritas tinggi tanpa strategi yang cukup.' },
    { id: 'puncak_done', name: 'Berkas Puncak Krisis', icon: 'folder', desc: 'Selesaikan dua puluh dua adegan Berkas Emas: Puncak Krisis.' },
    { id: 'puncak_pulih', name: 'Kepercayaan yang Pulih', icon: 'shield', desc: 'Seimbangkan strategi dan integritas di Berkas Puncak Krisis.' },
    { id: 'puncak_kendali', name: 'Kendali yang Mahal', icon: 'doc', desc: 'Akhiri Berkas Puncak Krisis dengan kendali kuat tanpa integritas penuh.' },
    { id: 'puncak_lumpuh', name: 'Krisis yang Lumpuh', icon: 'alert', desc: 'Akhiri Berkas Puncak Krisis dengan integritas tinggi tanpa strategi yang cukup.' },
    { id: 'eselon4_done', name: 'Berkas Meja Kasi', icon: 'folder', desc: 'Selesaikan lima adegan Berkas Perunggu: Meja Kasi.' },
    { id: 'eselon4_tuntas', name: 'Meja yang Tuntas', icon: 'shield', desc: 'Seimbangkan ketelitian dan kepemimpinan di Meja Kasi.' },
    { id: 'eselon4_kaku', name: 'Meja yang Kaku', icon: 'doc', desc: 'Akhiri Meja Kasi dengan ketelitian tanpa kepemimpinan.' },
    { id: 'eselon4_longgar', name: 'Meja yang Longgar', icon: 'alert', desc: 'Akhiri Meja Kasi dengan kepemimpinan tanpa ketelitian.' },
    { id: 'eselon3_done', name: 'Berkas Ruang Kajari', icon: 'folder', desc: 'Selesaikan enam adegan Berkas Tembaga: Ruang Kajari.' },
    { id: 'eselon3_sinergi', name: 'Ruang yang Sinergis', icon: 'shield', desc: 'Seimbangkan koordinasi dan integritas di Ruang Kajari.' },
    { id: 'eselon3_komando', name: 'Ruang yang Komando', icon: 'doc', desc: 'Akhiri Ruang Kajari dengan koordinasi tanpa integritas.' },
    { id: 'eselon3_pecah', name: 'Ruang yang Pecah', icon: 'alert', desc: 'Akhiri Ruang Kajari dengan integritas tanpa koordinasi.' },
    { id: 'eselon2_done', name: 'Berkas Ruang Kajati', icon: 'folder', desc: 'Selesaikan tujuh adegan Berkas Perak: Ruang Kajati.' },
    { id: 'eselon2_utuh', name: 'Wilayah yang Utuh', icon: 'shield', desc: 'Seimbangkan strategi dan akuntabilitas di Ruang Kajati.' },
    { id: 'eselon2_kendali', name: 'Wilayah yang Dikendalikan', icon: 'doc', desc: 'Akhiri Ruang Kajati dengan strategi tanpa akuntabilitas.' },
    { id: 'eselon2_lepas', name: 'Wilayah yang Lepas', icon: 'alert', desc: 'Akhiri Ruang Kajati dengan akuntabilitas tanpa strategi.' },
    { id: 'eselon1_done', name: 'Berkas Ruang JAM', icon: 'folder', desc: 'Selesaikan delapan adegan Berkas Emas: Ruang JAM.' },
    { id: 'eselon1_nasional', name: 'Ruang yang Nasional', icon: 'shield', desc: 'Seimbangkan strategi dan integritas di Ruang JAM.' },
    { id: 'eselon1_teknokrat', name: 'Ruang yang Teknokratik', icon: 'doc', desc: 'Akhiri Ruang JAM dengan strategi tanpa integritas.' },
    { id: 'eselon1_populis', name: 'Ruang yang Populis', icon: 'alert', desc: 'Akhiri Ruang JAM dengan integritas tanpa strategi.' },
    { id: 'eselon_agung_done', name: 'Berkas Ruang Jaksa Agung', icon: 'folder', desc: 'Selesaikan sembilan adegan Berkas Emas: Ruang Jaksa Agung.' },
    { id: 'eselon_agung_negarawan', name: 'Ruang Negarawan', icon: 'shield', desc: 'Seimbangkan strategi dan integritas di Ruang Jaksa Agung.' },
    { id: 'eselon_agung_kendali', name: 'Ruang Kendali', icon: 'doc', desc: 'Akhiri Ruang Jaksa Agung dengan strategi tanpa integritas.' },
    { id: 'eselon_agung_lumpuh', name: 'Ruang Lumpuh', icon: 'alert', desc: 'Akhiri Ruang Jaksa Agung dengan integritas tanpa strategi.' },
    { id: 'glossary_reader', name: 'Pembelajar', icon: 'book', desc: 'Buka Glosarium Adhyaksa.' }
  ],

  special: {
    title: 'Operasi Bersih',
    caseNo: 'OPS-01/NK/2026',
    brief: 'Dana Bantuan Sosial Kabupaten Nusa Karya',
    facts: 'Audit menemukan mark-up pengadaan sembako bantuan sosial senilai Rp 4,8 miliar. Kasus ini melibatkan Kepala Dinas Sosial, bendahara, dan rekanan. Kamu memimpin tim khusus dari Kejaksaan Agung.',
    tag: 'Kasus Khusus · Korupsi',
    actions: [
      { t: 'Menelaah laporan audit dan dokumen pengadaan', valid: true, why: 'Dokumen audit adalah pintu masuk yang sah untuk memetakan modus dan pihak yang terlibat.' },
      { t: 'Mengumpulkan keterangan awal pelapor dan saksi kunci', valid: true, why: 'Keterangan awal membantu memastikan peristiwa dan menghindari kesimpulan sepihak.' },
      { t: 'Mengintai rumah tersangka tanpa surat tugas', valid: false, why: 'Pengintaian tanpa dasar tugas dan rencana yang jelas berpotensi melanggar prosedur serta hak privasi.' },
      { t: 'Meminta klarifikasi terbuka kepada Kepala Dinas', valid: false, why: 'Klarifikasi terbuka pada tahap awal berisiko membocorkan penyelidikan; gunakan mekanisme koordinasi resmi.' },
      { t: 'Berkoordinasi dengan BPK, BPKP, dan penyidik', valid: true, why: 'Koordinasi antarinstansi memperkuat data dan menghindari tumpang tindih kewenangan.' },
      { t: 'Menyita ponsel tersangka tanpa surat izin', valid: false, why: 'Penyitaan harus didasarkan pada surat izin dan prosedur yang sah; jika tidak, barang bukti dapat dipersoalkan.' },
      { t: 'Menyusun rencana penyelidikan dan surat tugas tim', valid: true, why: 'Rencana dan surat tugas menjadi dasar akuntabilitas setiap tindakan penyelidikan.' },
      { t: 'Mengunggah identitas tersangka ke media sosial', valid: false, why: 'Menyebarkan identitas tersangka melanggar praduga tak bersalah dan dapat merusak proses hukum.' }
    ],
    evidence: [
      { t: 'Laporan audit BPK tentang mark-up pengadaan', valid: true, why: 'Laporan audit merupakan dokumen resmi yang relevan untuk membuktikan kerugian negara.' },
      { t: 'Kontrak, kuitansi, dan dokumen pengadaan sembako', valid: true, why: 'Dokumen transaksi menunjukkan hubungan antara anggaran, rekanan, dan pengeluaran.' },
      { t: 'Rekaman sadapan tanpa izin pengadilan', valid: false, why: 'Penyadapan memerlukan izin pengadilan; tanpa izin, bukti dapat ditolak dan berpotensi melanggar hak.' },
      { t: 'Keterangan saksi pelapor dan staf dinas', valid: true, why: 'Keterangan saksi yang diperoleh sesuai prosedur memperkuat konstruksi perkara.' },
      { t: 'Rekening koran dan mutasi bank rekanan', valid: true, why: 'Mutasi bank membantu melacak aliran dana dan kaitan dengan tersangka.' },
      { t: 'Ponsel tersangka yang disita tanpa surat izin', valid: false, why: 'Penyitaan tanpa surat izin membuat rantai bukti bermasalah dan dapat mengurangi kekuatan pembuktian.' },
      { t: 'Berita acara pemeriksaan dan penyitaan yang lengkap', valid: true, why: 'Berita acara menjaga autentisitas dan kesinambungan rantai bukti.' },
      { t: 'Kabar burung di media sosial', valid: false, why: 'Informasi media sosial bukan alat bukti yang sah dan belum terverifikasi.' },
      { t: 'Keterangan ahli audit forensik', valid: true, why: 'Keterangan ahli membantu menjelaskan perhitungan kerugian negara dan modusnya.' },
      { t: 'Dokumen rahasia yang diambil dari rumah tanpa izin', valid: false, why: 'Penggeledahan dan pengambilan dokumen harus melalui prosedur dan izin yang sah.' }
    ],
    quiz: [
      { q: 'Setelah berkas perkara dinyatakan lengkap, langkah penuntut umum adalah...', opts: [
        { t: 'Melimpahkan perkara ke pengadilan dengan dakwaan', correct: true },
        { t: 'Mengembalikan perkara ke penyidik tanpa alasan', correct: false },
        { t: 'Menghentikan perkara karena ada tekanan', correct: false },
        { t: 'Menunggu putusan sebelum menyusun dakwaan', correct: false }
      ], why: 'Berkas lengkap menjadi dasar penuntut umum menyusun dakwaan dan melimpahkan perkara ke pengadilan.' },
      { q: 'Pasal yang paling tepat untuk penyalahgunaan wewenang yang merugikan keuangan negara setelah 2 Januari 2026 adalah...', opts: [
        { t: 'Pasal 604 KUHP', correct: true },
        { t: 'Pasal 2 atau Pasal 3 UU Tipikor', correct: false },
        { t: 'Pasal 466 KUHP', correct: false },
        { t: 'Pasal 492 KUHP', correct: false }
      ], why: 'Pasal 604 KUHP mengatur penyalahgunaan kewenangan yang menguntungkan diri sendiri atau korporasi dan merugikan keuangan negara. Pasal 2 ayat (1) dan Pasal 3 UU Tipikor dicabut oleh Pasal 622 KUHP.' },
      { q: 'Untuk memulihkan kerugian negara, penuntut umum dapat menuntut...', opts: [
        { t: 'Pidana tambahan berupa pembayaran ganti rugi dan/atau perampasan keuntungan', correct: true },
        { t: 'Penghapusan seluruh kerugian', correct: false },
        { t: 'Pengalihan perkara ke media', correct: false },
        { t: 'Pembebasan tanpa pertimbangan', correct: false }
      ], why: 'KUHP 2023 Pasal 66 mengenal pidana tambahan berupa pembayaran ganti rugi dan perampasan barang atau keuntungan hasil tindak pidana.' },
      { q: 'Dalam proses penuntutan, asas praduga tak bersalah berarti...', opts: [
        { t: 'Tersangka dianggap tidak bersalah sampai putusan berkekuatan hukum tetap', correct: true },
        { t: 'Tersangka wajib membuktikan dirinya tidak bersalah', correct: false },
        { t: 'Media dapat menentukan kesalahan tersangka', correct: false },
        { t: 'Penyidik berhak menjatuhkan pidana', correct: false }
      ], why: 'Praduga tak bersalah menempatkan pembuktian pada proses peradilan yang sah, bukan pada opini publik.' },
      { q: 'Pengembalian sebagian kerugian negara oleh tersangka...', opts: [
        { t: 'Dapat menjadi pertimbangan keringanan, tetapi tidak otomatis menghapus pidana', correct: true },
        { t: 'Otomatis menghapus semua tuduhan', correct: false },
        { t: 'Menghentikan penyidikan', correct: false },
        { t: 'Membebaskan tersangka', correct: false }
      ], why: 'Pengembalian kerugian dapat meringankan, namun pertanggungjawaban pidana tetap diputus melalui proses hukum.' },
      { q: 'Pemulihan aset dalam perkara korupsi biasanya melibatkan...', opts: [
        { t: 'Kejaksaan, PPATK, dan instansi pengelola aset', correct: true },
        { t: 'Hanya media massa', correct: false },
        { t: 'Hanya tersangka', correct: false },
        { t: 'Hanya pengadilan', correct: false }
      ], why: 'Pemulihan aset membutuhkan koordinasi lintas instansi untuk pelacakan, pemblokiran, dan pengembalian aset.' }
    ]
  },

  special2: {
    title: 'Jejak Uang',
    caseNo: 'OPS-02/NK/2026',
    brief: 'Pencucian Uang Hasil Korupsi Bantuan Sosial',
    facts: 'Aliran dana Rp 4,8 miliar dari kasus bantuan sosial diduga dicuci melalui perusahaan cangkang, pembelian properti, dan transaksi tunai. Kamu memimpin penyidikan dan penyiapan penuntutan TPPU, sementara bidang Pemulihan Aset menelusuri hartanya.',
    tag: 'Kasus Khusus · TPPU',
    actions: [
      { t: 'Menelusuri aliran dana melalui rekening dan perusahaan cangkang', valid: true, why: 'Pelacakan transaksi menunjukkan hubungan antara dana korupsi, rekening, dan pihak penerima manfaat.' },
      { t: 'Meminta data transaksi ke PPATK melalui mekanisme resmi', valid: true, why: 'Permintaan melalui jalur resmi menjaga legalitas dan kerahasiaan data keuangan.' },
      { t: 'Menyusun kronologi transaksi dan profil aset', valid: true, why: 'Kronologi dan profil aset memudahkan penyidik membuktikan pola pencucian uang.' },
      { t: 'Berkoordinasi dengan penyidik dan bidang Pemulihan Aset', valid: true, why: 'Penyidik menyita untuk pembuktian. Penelusuran, pengelolaan, dan pengembalian asetnya dikerjakan bidang Pemulihan Aset.' },
      { t: 'Membekukan rekening tanpa dasar kewenangan', valid: false, why: 'Pemblokiran harus melalui mekanisme dan kewenangan yang sah, bukan tindakan sepihak.' },
      { t: 'Menyebarkan identitas tersangka ke media sosial', valid: false, why: 'Menyebarkan identitas tersangka melanggar praduga tak bersalah dan merusak proses hukum.' },
      { t: 'Memakai data nasabah dari bocoran', valid: false, why: 'Data nasabah yang diperoleh secara tidak sah tidak dapat dijadikan dasar tindakan dan melanggar privasi.' },
      { t: 'Menyita properti tanpa penetapan', valid: false, why: 'Penyitaan aset memerlukan dasar dan prosedur yang sah agar dapat dipertanggungjawabkan.' }
    ],
    evidence: [
      { t: 'Laporan transaksi keuangan mencurigakan dari PPATK', valid: true, why: 'LTKM merupakan informasi resmi yang menjadi pintu masuk analisis TPPU.' },
      { t: 'Rekening koran dan mutasi perusahaan cangkang', valid: true, why: 'Mutasi menunjukkan pergerakan dana dan keterkaitan dengan rekening lain.' },
      { t: 'Akta pendirian dan dokumen kepemilikan properti', valid: true, why: 'Dokumen ini menghubungkan perusahaan, aset, dan pihak yang mengendalikannya.' },
      { t: 'Keterangan saksi notaris dan staf keuangan', valid: true, why: 'Keterangan saksi menjelaskan peran pihak-pihak dalam transaksi dan pendirian perusahaan.' },
      { t: 'Keterangan ahli pencucian uang', valid: true, why: 'Ahli membantu menjelaskan pola dan tahapan pencucian uang di persidangan.' },
      { t: 'Berita acara penyitaan dan penetapan pengadilan', valid: true, why: 'Dokumen ini menjaga legalitas penyitaan dan kesinambungan rantai bukti.' },
      { t: 'Daftar kekayaan dari bocoran data pribadi', valid: false, why: 'Bocoran data pribadi bukan alat bukti yang sah dan berpotensi melanggar hak.' },
      { t: 'Rekaman percakapan tanpa izin', valid: false, why: 'Rekaman yang diperoleh tanpa dasar hukum dapat ditolak dan melanggar privasi.' },
      { t: 'Kabar burung di media sosial', valid: false, why: 'Informasi media sosial belum terverifikasi dan bukan alat bukti yang sah.' },
      { t: 'Dokumen hasil peretasan', valid: false, why: 'Dokumen yang diperoleh melalui peretasan tidak sah dan merusak integritas pembuktian.' }
    ],
    quiz: [
      { q: 'Tujuan utama tindak pidana pencucian uang adalah...', opts: [
        { t: 'Menyamarkan asal harta hasil tindak pidana', correct: true },
        { t: 'Menghapus seluruh utang pelaku', correct: false },
        { t: 'Mempercepat pengembalian pajak', correct: false },
        { t: 'Mengalihkan perkara ke perdata', correct: false }
      ], why: 'TPPU menyamarkan asal-usul harta agar tampak sah dan sulit dilacak sebagai hasil kejahatan.' },
      { q: 'Tahapan umum pencucian uang adalah...', opts: [
        { t: 'Penempatan, pelapisan, integrasi', correct: true },
        { t: 'Penyelidikan, penyidikan, penuntutan', correct: false },
        { t: 'Pemeriksaan, penyitaan, lelang', correct: false },
        { t: 'Dakwaan, tuntutan, putusan', correct: false }
      ], why: 'Dana ditempatkan, dilapisi melalui transaksi berlapis, lalu diintegrasikan ke dalam aset yang tampak sah.' },
      { q: 'Lembaga yang menerima dan menganalisis laporan transaksi keuangan mencurigakan adalah...', opts: [
        { t: 'PPATK', correct: true },
        { t: 'BPK', correct: false },
        { t: 'OJK', correct: false },
        { t: 'KPK', correct: false }
      ], why: 'PPATK menerima, menganalisis, dan meneruskan hasil analisis transaksi keuangan mencurigakan kepada penegak hukum.' },
      { q: 'Alat bukti yang sah untuk membuktikan TPPU antara lain...', opts: [
        { t: 'Dokumen transaksi, keterangan ahli, dan bukti elektronik yang sah', correct: true },
        { t: 'Kabar media sosial yang viral', correct: false },
        { t: 'Bocoran data pribadi', correct: false },
        { t: 'Asumsi penyidik tanpa dokumen', correct: false }
      ], why: 'Pembuktian TPPU memerlukan dokumen transaksi, keterangan ahli, dan bukti elektronik yang diperoleh secara sah.' },
      { q: 'Pemulihan aset dalam perkara TPPU dilakukan melalui...', opts: [
        { t: 'Pelacakan, pemblokiran, penyitaan, dan pengembalian aset', correct: true },
        { t: 'Penghapusan rekening tanpa prosedur', correct: false },
        { t: 'Pembebasan pelaku tanpa syarat', correct: false },
        { t: 'Pengalihan aset ke media massa', correct: false }
      ], why: 'Pemulihan aset membutuhkan rangkaian tindakan hukum untuk menemukan, mengamankan, dan mengembalikan aset.' },
      { q: 'Undang-undang yang menjadi dasar utama pemberantasan TPPU adalah...', opts: [
        { t: 'UU No. 8 Tahun 2010', correct: true },
        { t: 'UU No. 16 Tahun 2004', correct: false },
        { t: 'UU No. 11 Tahun 2021', correct: false },
        { t: 'KUHP', correct: false }
      ], why: 'UU No. 8 Tahun 2010 mengatur pencegahan dan pemberantasan tindak pidana pencucian uang.' }
    ]
  },

  glossary: [
    { term: 'Adhyaksa', tag: 'Umum', def: 'Sebutan bagi jaksa; dalam tradisi Kejaksaan bermakna penegak kebenaran dan keadilan.' },
    { term: 'Jaksa', tag: 'Umum', def: 'Pejabat fungsional yang diberi wewenang oleh undang-undang untuk bertindak sebagai penuntut umum serta melaksanakan putusan pengadilan.' },
    { term: 'Penuntut Umum', tag: 'Penuntutan', def: 'Jaksa yang diberi wewenang melakukan penuntutan dan melaksanakan penetapan hakim.' },
    { term: 'Dominus Litis', tag: 'Penuntutan', def: 'Asas yang menempatkan jaksa sebagai pengendali perkara, termasuk menentukan layak atau tidaknya perkara diajukan ke pengadilan.' },
    { term: 'Pra-penuntutan', tag: 'Penuntutan', def: 'Tahap penelitian kelengkapan berkas penyidikan oleh penuntut umum sebelum perkara dilimpahkan ke pengadilan.' },
    { term: 'Penyelidikan', tag: 'Penyidikan', def: 'Serangkaian tindakan untuk mencari dan menemukan peristiwa yang diduga sebagai tindak pidana.' },
    { term: 'Penyidikan', tag: 'Penyidikan', def: 'Serangkaian tindakan untuk mencari serta mengumpulkan alat bukti dan menentukan tersangka.' },
    { term: 'Tersangka', tag: 'Penyidikan', def: 'Orang yang diduga melakukan tindak pidana berdasarkan bukti permulaan.' },
    { term: 'Terdakwa', tag: 'Persidangan', def: 'Tersangka yang dituntut, diperiksa, dan diadili di sidang pengadilan.' },
    { term: 'Alat Bukti', tag: 'Pembuktian', def: 'Sarana sah untuk membuktikan dakwaan. KUHAP 2025 Pasal 235 menyebut keterangan saksi, keterangan ahli, surat, keterangan terdakwa, barang bukti, bukti elektronik, pengamatan hakim, dan alat bukti lain yang diperoleh tidak melawan hukum.' },
    { term: 'Keterangan Saksi', tag: 'Pembuktian', def: 'Keterangan di sidang tentang peristiwa yang dialami, didengar, atau dilihat sendiri; di tahap penyidikan dapat diminta tanpa sumpah.' },
    { term: 'Keterangan Ahli', tag: 'Pembuktian', def: 'Keterangan yang diberikan orang dengan keahlian khusus tentang hal yang diperlukan untuk penyelesaian perkara.' },
    { term: 'Surat', tag: 'Pembuktian', def: 'Dokumen resmi, akta, surat keterangan, atau catatan yang dibuat pejabat berwenang dan berkaitan dengan perkara.' },
    { term: 'Petunjuk', tag: 'Pembuktian', def: 'Perbuatan, keadaan, atau benda yang memiliki hubungan dengan tindak pidana dan menunjukkan pelakunya.' },
    { term: 'Keterangan Terdakwa', tag: 'Pembuktian', def: 'Keterangan terdakwa di sidang tentang perbuatan yang ia lakukan atau ketahui.' },
    { term: 'Dakwaan', tag: 'Persidangan', def: 'Surat dari penuntut umum yang memuat identitas terdakwa dan rumusan tindak pidana yang didakwakan.' },
    { term: 'Tuntutan Pidana', tag: 'Persidangan', def: 'Permintaan penuntut umum kepada majelis hakim mengenai pidana yang seharusnya dijatuhkan.' },
    { term: 'Putusan', tag: 'Persidangan', def: 'Keputusan hakim atas perkara yang diadili, dapat berupa pemidanaan, bebas, atau lepas.' },
    { term: 'Eksekusi', tag: 'Eksekusi', def: 'Pelaksanaan putusan pengadilan yang telah memperoleh kekuatan hukum tetap.' },
    { term: 'Banding', tag: 'Upaya Hukum', def: 'Upaya hukum terhadap putusan pengadilan tingkat pertama yang diajukan ke pengadilan tinggi.' },
    { term: 'Kasasi', tag: 'Upaya Hukum', def: 'Upaya hukum ke Mahkamah Agung terhadap putusan tingkat banding.' },
    { term: 'Peninjauan Kembali', tag: 'Upaya Hukum', def: 'Upaya hukum luar biasa terhadap putusan yang telah berkekuatan hukum tetap.' },
    { term: 'Keadilan Restoratif', tag: 'Umum', def: 'Pendekatan pemulihan korban, pelaku, dan masyarakat. KUHAP 2025 Pasal 79–88 mengaturnya, tetapi Pasal 82 huruf c mengecualikan tindak pidana korupsi.' },
    { term: 'Praduga Tak Bersalah', tag: 'Persidangan', def: 'Asas yang menyatakan seseorang dianggap tidak bersalah sampai ada putusan pengadilan yang berkekuatan hukum tetap.' },
    { term: 'Uang Pengganti', tag: 'Eksekusi', def: 'Pidana tambahan untuk mengganti kerugian keuangan negara. KUHP 2023 Pasal 66 mengenal pembayaran ganti rugi dan perampasan keuntungan; pelaksanaannya tetap memperhatikan kerugian korban dan negara.' },
    { term: 'Gratifikasi', tag: 'Pidsus', def: 'Pemberian dalam arti luas kepada pejabat yang berhubungan dengan jabatan dan bertentangan dengan kewajibannya.' },
    { term: 'Tipikor', tag: 'Pidsus', def: 'Tindak Pidana Korupsi. Setelah 2 Januari 2026, inti perbuatannya dirumuskan dalam Pasal 603–604 KUHP; Pasal 2 ayat (1) dan Pasal 3 UU Tipikor dicabut oleh Pasal 622 KUHP.' },
    { term: 'TPPU', tag: 'Pidsus', def: 'Tindak Pidana Pencucian Uang, yaitu menyamarkan asal harta hasil tindak pidana. KUHP 2023 Pasal 607 memuat rumusan barunya.' },
    { term: 'LTKM', tag: 'Pidsus', def: 'Laporan Transaksi Keuangan Mencurigakan yang disampaikan kepada PPATK untuk dianalisis.' },
    { term: 'Perusahaan Cangkang', tag: 'Pidsus', def: 'Perusahaan yang didirikan tanpa kegiatan usaha nyata dan digunakan untuk menyamarkan aliran dana atau kepemilikan aset.' },
    { term: 'Pemulihan Aset', tag: 'Bidang', def: 'Rangkaian tindakan untuk melacak, mengamankan, dan mengembalikan aset hasil tindak pidana kepada negara atau korban. Dikerjakan Badan Pemulihan Aset, Asisten Bidang Pemulihan Aset di Kejati, dan Seksi Pemulihan Aset dan Pengelolaan Barang Bukti di Kejari.' },
    { term: 'Pembinaan', tag: 'Bidang', def: 'Bidang yang mengurus kepegawaian, keuangan, serta perlengkapan seperti gedung, rumah dinas, dan kendaraan dinas. Di Kejari dijalankan Subbagian Pembinaan.' },
    { term: 'Pidsus', tag: 'Bidang', def: 'Bidang Tindak Pidana Khusus, menangani antara lain korupsi, suap, gratifikasi, dan TPPU.' },
    { term: 'Pidum', tag: 'Bidang', def: 'Bidang Tindak Pidana Umum, menangani perkara pidana umum dan narkotika.' },
    { term: 'Datun', tag: 'Bidang', def: 'Bidang Perdata dan Tata Usaha Negara yang mewakili negara di luar perkara pidana.' },
    { term: 'Intelijen', tag: 'Bidang', def: 'Bidang yang melakukan deteksi dini, pemetaan kerawanan, dan penyelidikan intelijen penegakan hukum, serta penerangan hukum kepada masyarakat.' },
    { term: 'Pengawasan', tag: 'Bidang', def: 'Bidang yang mengawasi pelaksanaan tugas, kode etik, dan disiplin jaksa serta pegawai kejaksaan.' },
    { term: 'Tri Krama Adhyaksa', tag: 'Integritas', def: 'Tiga nilai dasar: Satya (kesetiaan pada kebenaran), Adhi (keutamaan), dan Wicaksana (bijaksana).' },
    { term: 'Jenjang Fungsional Jaksa', tag: 'Karier', def: 'Sembilan tingkat keahlian jaksa: Ajun Jaksa Madya, Ajun Jaksa, Jaksa Pratama, Jaksa Muda, Jaksa Madya, Jaksa Utama Pratama, Jaksa Utama Muda, Jaksa Utama Madya, dan Jaksa Utama.' },
    { term: 'Pangkat Jaksa', tag: 'Karier', def: 'Menurut PP 46/2026: Yuana, Muda, Madya, dan Sena Wira Jaksa (III/a sampai III/d); Adi dan Nindya Wira Jaksa (IV/a dan IV/b); Muda, Madya, dan Nindya Pati Jaksa (IV/c sampai IV/e). Jaksa Agung berpangkat Adhyaksa Utama.' },
    { term: 'Eselon', tag: 'Karier', def: 'Tingkat jabatan struktural dalam birokrasi, dari Eselon I.a sampai Eselon V.a. Jaksa Agung adalah pejabat negara, bukan jabatan eselon.' },
    { term: 'KUHP 2023', tag: 'Hukum 2026', def: 'UU No. 1 Tahun 2023 tentang KUHP, berlaku 2 Januari 2026. Memuat Pasal 603–607 tentang korupsi dan pencucian uang, serta Pasal 45–49 tentang pertanggungjawaban korporasi.' },
    { term: 'KUHAP 2025', tag: 'Hukum 2026', def: 'UU No. 20 Tahun 2025 tentang KUHAP, berlaku 2 Januari 2026 dan mencabut UU No. 8 Tahun 1981. Mengatur pengakuan bersalah, keadilan restoratif, bukti elektronik, praperadilan, dan pemaafan hakim.' },
    { term: 'Pengakuan Bersalah', tag: 'Hukum 2026', def: 'Jalur khusus KUHAP 2025 Pasal 78 untuk tindak pidana pertama dengan ancaman paling lama 5 tahun atau denda kategori V, dan/atau bersedia membayar ganti rugi/restitusi. Tidak berlaku untuk korupsi yang ancamannya 20 tahun.' },
    { term: 'Pemaafan Hakim', tag: 'Hukum 2026', def: 'Putusan yang menyatakan terdakwa terbukti bersalah tetapi tidak menjatuhkan pidana atau tindakan, berdasarkan KUHAP 2025 Pasal 246 dan KUHP 2023 Pasal 54 ayat (2). Ukurannya dirinci dalam Perma 3/2026. Penggunaannya harus mempertimbangkan ringannya perbuatan, keadaan pelaku, dan keadilan korban.' },
    { term: 'Bukti Elektronik', tag: 'Hukum 2026', def: 'Informasi atau dokumen elektronik yang dapat menjadi alat bukti sah menurut KUHAP 2025 Pasal 235 dan Pasal 242, sepanjang autentisitas dan cara perolehannya dapat dibuktikan.' },
    { term: 'Perjanjian Penundaan Penuntutan', tag: 'Hukum 2026', def: 'Deferred Prosecution Agreement (DPA) menurut KUHAP 2025 Pasal 328. Hanya dapat diterapkan pada tindak pidana oleh korporasi, dengan syarat restitusi, program kepatuhan, kerja sama, dan pengesahan pengadilan.' },
    { term: 'Saksi Mahkota', tag: 'Hukum 2026', def: 'Tersangka yang bekerja sama mengungkap tersangka lain dan mendapat keringanan tuntutan melalui kesepakatan tertulis serta penetapan pengadilan (KUHAP 2025 Pasal 73–74).' },
    { term: 'Kepatuhan Korporasi', tag: 'Hukum 2026', def: 'Program dan tata kelola yang mencegah korupsi, memastikan pelaporan, serta memperbaiki perilaku korporasi. Menjadi syarat penting DPA dalam Pasal 328 KUHAP.' },
    { term: 'Perlindungan Saksi', tag: 'Hukum 2026', def: 'Hak pelapor, pengadu, saksi, dan korban atas perlindungan pada setiap tahap pemeriksaan menurut KUHAP 2025 Pasal 53, termasuk perlindungan khusus tanpa batas waktu melalui lembaga perlindungan saksi dan korban.' },
    { term: 'Restitusi', tag: 'Hukum 2026', def: 'Ganti rugi kepada korban atas kehilangan kekayaan, penderitaan, atau biaya medis/psikologis. KUHAP 2025 Pasal 179–181 mengatur hak, penghitungan, jaminan, dan pembayaran paling lama 30 hari.' },
    { term: 'Kesaksian Jarak Jauh', tag: 'Hukum 2026', def: 'Penyampaian keterangan saksi melalui alat komunikasi audio visual menurut KUHAP 2025 Pasal 236 ketika saksi tidak dapat hadir langsung di sidang.' },
    { term: 'Peninjauan Kembali (KUHAP 2025)', tag: 'Hukum 2026', def: 'Upaya hukum luar biasa terhadap putusan berkekuatan hukum tetap. KUHAP 2025 Pasal 318 membatasi permintaan kepada terpidana atau ahli warisnya, sedangkan UU Kejaksaan Pasal 30C huruf h juga menyebut kewenangan Kejaksaan mengajukan PK; jalur dan dasar hukumnya harus diselaraskan.' },
    { term: 'Novum', tag: 'Hukum 2026', def: 'Keadaan atau bukti baru yang jika diketahui saat sidang dapat menghasilkan putusan bebas, lepas, tidak dapat diterima, atau pidana lebih ringan (KUHAP 2025 Pasal 318 ayat (5) huruf a).' },
    { term: 'Rehabilitasi', tag: 'Hukum 2026', def: 'Pemulihan hak, kondisi sosial, medis, dan reintegrasi bagi orang yang diputus bebas atau lepas dari segala tuntutan hukum (KUHAP 2025 Pasal 176).' },
    { term: 'Ganti Rugi', tag: 'Hukum 2026', def: 'Hak tersangka, terdakwa, atau terpidana yang ditangkap, ditahan, dituntut, atau diadili tanpa dasar hukum atau karena kekeliruan (KUHAP 2025 Pasal 173–175).' },
    { term: 'Pencemaran Lingkungan', tag: 'Lingkungan', def: 'Masuknya zat, energi, atau komponen lain ke lingkungan yang melampaui baku mutu. UU PPLH Pasal 98–99 mengatur pidana bagi perbuatan sengaja maupun kelalaian.' },
    { term: 'Tanggung Jawab Mutlak', tag: 'Lingkungan', def: 'Pertanggungjawaban tanpa perlu membuktikan unsur kesalahan bagi kegiatan yang menggunakan B3, menghasilkan limbah B3, atau menimbulkan ancaman serius terhadap lingkungan (UU PPLH Pasal 88).' },
    { term: 'Pidana Tambahan Korporasi', tag: 'Lingkungan', def: 'Sanksi tambahan bagi badan usaha menurut UU PPLH Pasal 119, antara lain perampasan keuntungan, penutupan tempat usaha, perbaikan akibat tindak pidana, dan pengampuan.' },
    { term: 'Bukti Elektronik (KUHAP 2025)', tag: 'Hukum 2026', def: 'Segala informasi elektronik, dokumen elektronik, dan/atau sistem elektronik yang berkaitan dengan tindak pidana (KUHAP 2025 Pasal 242).' },
    { term: 'Autentikasi', tag: 'Hukum 2026', def: 'Pembuktian bahwa alat bukti benar berasal dari sumber yang diklaim dan tidak diubah. KUHAP 2025 Pasal 235 ayat (3)–(5) mewajibkan autentikasi dan perolehan yang sah.' },
    { term: 'Rantai Kustodi', tag: 'Forensik', def: 'Catatan lengkap siapa memegang, memindahkan, dan memeriksa barang bukti sejak disita hingga di sidang, untuk mencegah perubahan atau pemalsuan.' },
    { term: 'Deepfake', tag: 'Forensik', def: 'Audio, video, atau gambar yang dibuat atau dimanipulasi dengan kecerdasan artifisial sehingga tampak asli. Autentikasinya harus diuji dengan metadata, artefak, dan keterangan ahli.' },
    { term: 'Uang Pengganti (Tipikor)', tag: 'Tipikor', def: 'Pidana tambahan berupa kewajiban membayar sejumlah uang setara kerugian negara atau harta hasil korupsi yang tidak dapat dikembalikan (UU Tipikor Pasal 18).' },
    { term: 'Penyamaran Aset', tag: 'TPPU', def: 'Upaya menyembunyikan atau mengaburkan asal-usul harta hasil tindak pidana melalui transfer berlapis, perusahaan cangkang, aset kripto, atau nama pihak lain.' },
    { term: 'Pemilik Manfaat', tag: 'TPPU', def: 'Orang yang sebenarnya mengendalikan atau menerima manfaat dari suatu korporasi atau rekening, meskipun namanya tidak tercantum sebagai pemilik formal.' },
    { term: 'Gratifikasi (Tipikor)', tag: 'Tipikor', def: 'Pemberian kepada pegawai negeri atau penyelenggara negara yang berhubungan dengan jabatannya dan tidak dilaporkan. Menurut UU Tipikor Pasal 12B, gratifikasi dapat dianggap suap.' },
    { term: 'Mafia Peradilan', tag: 'Integritas', def: 'Jaringan orang di dalam dan di luar pengadilan yang memperdagangkan pengaruh, putusan, atau proses perkara untuk keuntungan pribadi.' },
    { term: 'Konflik Kepentingan', tag: 'Integritas', def: 'Keadaan ketika kepentingan pribadi, keluarga, atau bisnis seseorang dapat memengaruhi keputusan tugasnya. Wajib diungkap dan dihindari.' },
    { term: 'IUU Fishing', tag: 'Perikanan', def: 'Illegal, unreported, and unregulated fishing: penangkapan ikan yang melanggar hukum, tidak dilaporkan, atau tidak diatur. Sering melibatkan kapal asing, transshipment, dan dokumen palsu.' },
    { term: 'Transshipment', tag: 'Perikanan', def: 'Pemindahan hasil tangkapan dari kapal penangkap ke kapal pengangkut di laut. Tanpa izin dan laporan, praktik ini menyembunyikan asal tangkapan.' },
    { term: 'VMS', tag: 'Perikanan', def: 'Vessel Monitoring System: sistem pemantauan kapal yang mengirim posisi secara berkala. Kesenjangan data dapat menunjukkan AIS dimatikan atau kapal keluar jalur.' },
    { term: 'Prekursor Narkotika', tag: 'Narkotika', def: 'Bahan atau zat yang dapat digunakan untuk membuat narkotika. Penguasaan, produksi, atau pengedarannya tanpa hak diatur dalam UU Narkotika Pasal 129.' },
    { term: 'Controlled Delivery', tag: 'Narkotika', def: 'Pengiriman barang yang diawasi aparat, dibiarkan berjalan agar jaringan penerima terungkap, dengan pencatatan dan pengamanan ketat.' },
    { term: 'Rehabilitasi (Narkotika)', tag: 'Narkotika', def: 'Pemulihan kesehatan bagi penyalah guna narkotika. UU Narkotika Pasal 54, 55, dan 103 mengatur rehabilitasi medis dan sosial.' },
    { term: 'TPPO', tag: 'TPPO', def: 'Tindak Pidana Perdagangan Orang: perekrutan, pengangkutan, penampungan, pengiriman, pemindahan, atau penerimaan orang untuk dieksploitasi, termasuk dengan penipuan dan penjeratan utang.' },
    { term: 'Penjeratan Utang', tag: 'TPPO', def: 'Cara menjerat korban dengan utang biaya rekrutmen, transportasi, atau tempat tinggal sehingga korban terus bekerja tanpa upah yang layak.' },
    { term: 'Restitusi (TPPO)', tag: 'TPPO', def: 'Ganti kerugian bagi korban perdagangan orang atas kehilangan penghasilan, penderitaan, biaya medis, dan kerugian lain. Diatur dalam Pasal 48 UU TPPO.' },
    { term: 'POAC', tag: 'Manajemen', def: 'Planning, Organizing, Actuating, Controlling: empat fungsi manajemen untuk merencanakan, menyusun sumber daya, menggerakkan tim, dan mengendalikan hasil.' },
    { term: 'Diskresi Penuntutan', tag: 'Manajemen', def: 'Kewenangan memilih tindakan dalam ruang yang tidak diatur secara kaku, dibatasi hukum, akuntabilitas, dan kepentingan umum. Bukan kebebasan tanpa batas.' },
    { term: 'Denda Damai', tag: 'Manajemen', def: 'Kewenangan Jaksa Agung dalam tindak pidana ekonomi tertentu berdasarkan undang-undang, dengan tetap memperhatikan pemulihan kerugian negara.' },
    { term: 'Eselon (Kejaksaan)', tag: 'Manajemen', def: 'Tingkatan jabatan dalam struktur organisasi. Di Kejaksaan: Eselon IV (Kasi), III (Kajari), II (Kajati), I (Jaksa Agung Muda), dan puncak Jaksa Agung.' },
    { term: 'Delegasi Berjenjang', tag: 'Manajemen', def: 'Pelimpahan wewenang dari atasan ke bawahan dengan batas, tanggung jawab, dan jalur pelaporan yang jelas. Bukan pelepasan tanggung jawab.' },
    { term: 'Span of Control', tag: 'Manajemen', def: 'Jumlah bawahan yang dapat dikendalikan secara efektif oleh seorang pemimpin. Terlalu lebar membuat kontrol lemah; terlalu sempit membuat organisasi lambat.' },
    { term: 'Manajemen Krisis', tag: 'Manajemen', def: 'Proses mengenali, membatasi, dan memulihkan organisasi dari peristiwa yang mengancam kepercayaan, keselamatan, atau kelangsungan lembaga.' },
    { term: 'Pemangku Kepentingan', tag: 'Manajemen', def: 'Pihak yang berkepentingan atau terdampak keputusan: publik, saksi, pemerintah, mitra internasional, dan internal organisasi.' },
    { term: 'RACI', tag: 'Manajemen', def: 'Matriks Responsible, Accountable, Consulted, Informed untuk memperjelas siapa mengerjakan, siapa bertanggung jawab, siapa dimintai pendapat, dan siapa diberi informasi.' },
    { term: 'Suksesi', tag: 'Manajemen', def: 'Rencana pergantian pemimpin dan pejabat kunci agar organisasi tetap berjalan tanpa kekosongan kewenangan.' },
    { term: 'UU Penyesuaian Pidana', tag: 'Hukum 2026', def: 'UU No. 1 Tahun 2026 yang menyesuaikan ancaman pidana dengan KUHP 2023. Pidana minimum khusus dihapus, kecuali untuk HAM berat, terorisme, korupsi, dan pencucian uang.' }
  ],

  material: {
    intro: 'Kejaksaan Republik Indonesia adalah lembaga pemerintah yang melaksanakan kekuasaan negara di bidang penuntutan serta kewenangan lain berdasarkan undang-undang (Pasal 2 UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021).',
    career: [
      { h: 'Ajun Jaksa', p: 'Jaksa Ahli Pertama, pangkat Muda Wira Jaksa (III/b). Jenjang di bawahnya, Ajun Jaksa Madya, berpangkat Yuana Wira Jaksa (III/a).' },
      { h: 'Kacabjari', p: 'Kepala Cabang Kejaksaan Negeri, jabatan struktural Eselon IV.a; umumnya diisi Madya Wira Jaksa (III/c).' },
      { h: 'Kajari', p: 'Kepala Kejaksaan Negeri tipe A, jabatan struktural Eselon III.a; diisi Sena Wira Jaksa (III/d).' },
      { h: 'Wakajati', p: 'Wakil Kepala Kejaksaan Tinggi, jabatan struktural Eselon II.b; diisi Adi Wira Jaksa (IV/a).' },
      { h: 'Kajati', p: 'Kepala Kejaksaan Tinggi, jabatan struktural Eselon II.a; diisi Nindya Wira Jaksa (IV/b).' },
      { h: 'Jaksa Agung Muda', p: 'Jabatan struktural Eselon I.a; diisi Muda Pati Jaksa (IV/c) dan memimpin bidang di Kejaksaan Agung.' },
      { h: 'Wakil Jaksa Agung', p: 'Jabatan struktural Eselon I.a; diisi Madya Pati Jaksa (IV/d) dan membantu Jaksa Agung.' },
      { h: 'Jaksa Agung RI', p: 'Pejabat Negara dan pimpinan tertinggi Kejaksaan, berpangkat Adhyaksa Utama; diangkat dan diberhentikan oleh Presiden.' }
    ],
    careerLadder: {
      functional: [
        { rank: 'Ajun Jaksa Madya', gol: 'III/a', group: 'Jaksa Ahli Pertama · Yuana Wira Jaksa' },
        { rank: 'Ajun Jaksa', gol: 'III/b', group: 'Jaksa Ahli Pertama · Muda Wira Jaksa' },
        { rank: 'Jaksa Pratama', gol: 'III/c', group: 'Jaksa Ahli Muda · Madya Wira Jaksa' },
        { rank: 'Jaksa Muda', gol: 'III/d', group: 'Jaksa Ahli Muda · Sena Wira Jaksa' },
        { rank: 'Jaksa Madya', gol: 'IV/a', group: 'Jaksa Ahli Madya · Adi Wira Jaksa' },
        { rank: 'Jaksa Utama Pratama', gol: 'IV/b', group: 'Jaksa Ahli Madya · Nindya Wira Jaksa' },
        { rank: 'Jaksa Utama Muda', gol: 'IV/c', group: 'Jaksa Ahli Utama · Muda Pati Jaksa' },
        { rank: 'Jaksa Utama Madya', gol: 'IV/d', group: 'Jaksa Ahli Utama · Madya Pati Jaksa' },
        { rank: 'Jaksa Utama', gol: 'IV/e', group: 'Jaksa Ahli Utama · Nindya Pati Jaksa' }
      ],
      structural: [
        { position: 'Wakil Jaksa Agung · Jaksa Agung Muda · Kepala Badan', echelon: 'Eselon I.a' },
        { position: 'Staf Ahli Jaksa Agung', echelon: 'Eselon I.b' },
        { position: 'Sekretaris JAM · Sekretaris Badan · Kepala Biro · Direktur · Inspektur · Kepala Pusat · Kepala Kejaksaan Tinggi', echelon: 'Eselon II.a' },
        { position: 'Asisten Jaksa Agung · Koordinator pada JAM · Wakil Kepala Kejaksaan Tinggi', echelon: 'Eselon II.b' },
        { position: 'Asisten pada Kejaksaan Tinggi · Kepala Bagian · Kepala Subdirektorat · Kepala Bidang · Inspektur Muda · Kepala Kejaksaan Negeri tipe A', echelon: 'Eselon III.a' },
        { position: 'Kepala Kejaksaan Negeri tipe B · Kepala Bagian Tata Usaha pada Kejaksaan Tinggi · Koordinator pada Kejaksaan Tinggi', echelon: 'Eselon III.b' },
        { position: 'Kepala Subbagian · Kepala Seksi · Kepala Subbidang · Pemeriksa · Kepala Cabang Kejaksaan Negeri', echelon: 'Eselon IV.a' },
        { position: 'Kepala Urusan', echelon: 'Eselon V.a' }
      ],
      note: 'Acuan jenjang fungsional: Peraturan Kejaksaan No. 11 Tahun 2019 tentang Manajemen Karier Pegawai Kejaksaan. Acuan eselonisasi: Perpres No. 38 Tahun 2010; struktur dan nomenklatur dapat diperbarui sesuai regulasi terbaru. Jaksa Agung adalah pejabat negara, bukan jabatan eselon.'
    },
    howto: [
      { h: '1. Verifikasi Laporan', p: 'Klasifikasikan laporan ke bidang Pidsus, Pidum, Datun, Intelijen, atau Pengawasan.' },
      { h: '2. Berkas Penuntutan', p: 'Pilih alat bukti sah dan tentukan pasal untuk tiga berkas perkara.' },
      { h: '3. Ruang Sidang', p: 'Jawab lima belas pertanyaan tentang tugas, fungsi, jenjang, dan eselon Kejaksaan.' },
      { h: '4. Eksekusi & Pemulihan Aset', p: 'Cocokkan delapan pasangan putusan dengan tindakan eksekusi.' },
      { h: '5. Rekonstruksi Alur Perkara', p: 'Susun delapan tahap penanganan perkara dari laporan hingga eksekusi.' },
      { h: '6. Audit Berkas', p: 'Tandai pelanggaran prosedur dalam dua berkas perkara.' },
      { h: '7. Manajemen Krisis', p: 'Ambil keputusan tepat dalam empat situasi krisis.' },
      { h: '8. Sidang Paripurna', p: 'Hadapi dua puluh satu soal campuran dengan waktu terbatas.' },
      { h: '9. Operasi Khusus I & II', p: 'Setelah delapan tahap selesai, tangani kasus korupsi lalu TPPU. Masing-masing tiga fase: penyelidikan, penyidikan, dan penuntutan.' },
      { h: '10. Sidang Agung', p: 'Setelah kedua operasi selesai, hadapi dua puluh soal acak dengan tiga nyawa. Jawaban cepat dan beruntun menambah poin; kejar rekor 4000.' },
      { h: '11. Berkas Evaluasi & Sidang Banding', p: 'Soal yang jawaban terakhirmu belum tepat masuk ke Berkas Evaluasi. Tinjau rekap dan pembahasan, lalu tuntaskan lewat Sidang Banding.' },
      { h: '12. Peta Kompetensi & Latihan Terarah', p: 'Buka Lencana & Statistik untuk melihat penguasaan per area. Pilih area terlemah dan asah soalnya lewat Latihan Terarah.' },
      { h: '13. Jejak Keadilan & Dilema Adhyaksa', p: 'Berkas Nusa Karya menghubungkan delapan jenjang. Setiap bab punya dilema etika dan hukum; pilihanmu membentuk Jejak Integritas dan salah satu dari tiga akhir cerita.' },
      { h: '14. Karier Baru+', p: 'Setelah delapan tahap selesai, mulai karier baru dengan Prestise. Lencana, rekor, dan statistik utama tetap; skor tahap, cerita, dan dilema dimulai ulang dengan integritas awal yang lebih tinggi.' },
      { h: '15. Cabang Investigasi', p: 'Setelah Bab 04, pilih Aliran Dana, Perlindungan Saksi, atau Jejak Politik. Pilihan ini mengubah teks Bab 05–08, menambah lencana jalur, dan memberi paragraf epilog khusus.' },
      { h: '16. Strategi Akhir', p: 'Setelah Bab 06, pilih sikap Terbuka, Terukur, atau Terlindung. Strategi ini mengubah Bab 07–08, menambah lencana strategi, dan melengkapi epilog bersama jalur investigasimu.' },
      { h: '17. Berkas Bayangan', p: 'Setelah Bab 08, buka Berkas Bayangan di Berkas Cerita. Empat adegan, tiga pilihan sikap, dan tiga akhir tambahan menanti.' },
      { h: '18. Jenjang & Eselon', p: 'Buka Materi untuk melihat sembilan jenjang fungsional jaksa, jabatan struktural, dan eselon I–V. Delapan tahap permainan adalah versi terkompresi dari lintasan itu.' },
      { h: '19. Berkas Hitam', p: 'Setelah Berkas Bayangan selesai, buka Berkas Hitam. Lima adegan, pilihan bukti dan kepercayaan, serta empat akhir menanti.' },
      { h: '20. Berkas Merah', p: 'Setelah Berkas Hitam selesai, buka Berkas Merah. Enam adegan peninjauan kembali dengan tiga jalur—hukum, kemanusiaan, institusi—dan lima akhir.' },
      { h: '21. Berkas Kuning', p: 'Setelah Berkas Merah selesai, buka Berkas Kuning. Tiga adegan awal, pilihan Litigasi/Negosiasi/Mediasi, dua adegan jalur, dan satu adegan akhir dengan empat ending.' },
      { h: '22. Kode Warna Berkas', p: 'Putih untuk pimpinan; Kuning Tua untuk Pembinaan, dan di mode ini dipakai juga untuk berkas Pemulihan Aset; Hijau Muda untuk Intelijen; Merah Tua untuk Pidum; Merah Muda untuk Pidsus; Kuning Muda untuk Datun; Biru Muda untuk Pengawasan.' },
      { h: '23. Berkas Merah Tua dan Putih', p: 'Berkas Merah Tua menutup pidana umum; Berkas Putih adalah berkas kebijakan pimpinan penutup setelah semua berkas bidang selesai.' },
      { h: '24. Berkas Buronan', p: 'Berkas Merah Muda: Buronan adalah arc ekstradisi enam adegan. Nilai Diplomasi dan Keadilan menentukan apakah bankir Nusa Karya pulang, terlambat, atau lepas.' },
      { h: '25. Berkas Tikus Kantor', p: 'Berkas Hijau: Tikus Kantor adalah arc kontra-intelijen enam adegan. Nilai Informasi dan Kepercayaan menentukan apakah tikus tertangkap, kantor jadi paranoid, atau operasi bocor.' },
      { h: '26. Berkas Audit Total', p: 'Berkas Biru: Audit Total adalah arc pengawasan enam adegan. Nilai Akuntabilitas dan Pemulihan menentukan apakah pengawasan menyembuhkan, membekukan, atau hanya menjadi sanksi tanpa perubahan.' },
      { h: '27. Berkas Sidang Jaringan', p: 'Berkas Merah Muda: Sidang Jaringan adalah arc penuntutan tujuh adegan. Nilai Pembuktian dan Keadilan menentukan apakah jaringan terbongkar, hanya menyentuh pelaku kecil, atau berakhir sebagai vonis simbolik.' },
      { h: '28. Berkas Banding', p: 'Berkas Merah Muda: Banding adalah arc banding enam adegan. Nilai Ketahanan dan Keadilan menentukan apakah putusan tetap kuat, menang secara teknis, atau dibatalkan.' },
      { h: '29. Berkas Dakwaan 2026', p: 'Berkas Merah Muda: Dakwaan 2026 adalah arc hukum baru tujuh adegan. Nilai Kepatuhan Hukum dan Keadilan menentukan apakah dakwaan menjadi preseden baru, formalitas baru, atau kekosongan hukum.' },
      { h: '30. Pembaruan Hukum 2026', p: 'Sejak 2 Januari 2026 berlaku UU No. 1 Tahun 2023 (KUHP) dan UU No. 20 Tahun 2025 (KUHAP). Pelajari Pasal 603–607 KUHP, Pasal 45–49 KUHP, Pasal 78–88 KUHAP, Pasal 235/242 KUHAP, dan Pasal 30A UU No. 11 Tahun 2021 di panel Materi.' },
      { h: '31. Berkas Labirin Korporasi', p: 'Berkas Merah Muda: Labirin Korporasi adalah arc sembilan adegan tentang Perjanjian Penundaan Penuntutan (Pasal 328 KUHAP), saksi mahkota (Pasal 73–74 KUHAP), kepatuhan korporasi, dan pemulihan korban. Nilai Kepatuhan Hukum dan Keadilan menentukan tiga akhir.' },
      { h: '32. Berkas Saksi 07', p: 'Berkas Merah Muda: Saksi 07 adalah arc sepuluh adegan tentang perlindungan pelapor dan saksi (Pasal 53 KUHAP), kesaksian jarak jauh (Pasal 236), restitusi (Pasal 179–181), saksi mahkota, dan pemulihan aset. Nilai Perlindungan Saksi dan Kebenaran menentukan tiga akhir.' },
      { h: '33. Berkas Kebenaran yang Tertunda', p: 'Berkas Merah Tua: Kebenaran yang Tertunda adalah arc dua belas adegan tentang peninjauan kembali (Pasal 318–322 KUHAP), novum, etika jaksa, ganti rugi, dan rehabilitasi (Pasal 173–176). Nilai Keberanian Koreksi dan Keadilan menentukan tiga akhir.' },
      { h: '34. Berkas Sungai yang Mati', p: 'Berkas Hijau: Sungai yang Mati adalah arc tiga belas adegan tentang pencemaran lingkungan oleh korporasi, pertanggungjawaban badan usaha (Pasal 116–119 UU PPLH), gugatan ganti rugi (Pasal 87–88), dan pemulihan lingkungan. Nilai Penegakan Hukum dan Pemulihan Lingkungan menentukan tiga akhir.' },
      { h: '35. Berkas Protokol Nol', p: 'Berkas Merah Muda: Protokol Nol adalah arc empat belas adegan tentang bukti elektronik, deepfake, ransomware, rantai kustodi, autentikasi (Pasal 235 dan 242 KUHAP), dan batas antara keyakinan dan pembuktian. Nilai Ketelitian Forensik dan Keadilan menentukan tiga akhir.' },
      { h: '36. Berkas Rantai Emas', p: 'Berkas Merah Muda: Rantai Emas adalah arc lima belas adegan tentang korupsi pengadaan, penyamaran aset, TPPU, chat terenkripsi, perusahaan cangkang, dan pembuktian berlapis. Nilai Ketelitian Pembuktian dan Keadilan menentukan tiga akhir.' },
      { h: '37. Berkas Ruang Gelap', p: 'Berkas Merah Muda: Ruang Gelap adalah arc enam belas adegan tentang mafia peradilan, suap panitera, penyadapan, saksi berbalik, konflik kepentingan, dan integritas penuntutan. Nilai Integritas dan Keadilan menentukan tiga akhir.' },
      { h: '38. Berkas Laut yang Dibeli', p: 'Berkas Biru: Laut yang Dibeli adalah arc tujuh belas adegan tentang illegal fishing, SIPI palsu, transshipment, VMS, citra satelit, awak kapal, dan pertanggungjawaban korporasi. Nilai Ketelitian dan Keberanian menentukan tiga akhir.' },
      { h: '39. Berkas Labirin Kristal', p: 'Berkas Merah Muda: Labirin Kristal adalah arc delapan belas adegan tentang pabrik narkotika sintetis, prekursor, controlled delivery, chat terenkripsi, korban ledakan, rehabilitasi, dan TPPU narkotika. Nilai Ketelitian dan Keadilan menentukan tiga akhir.' },
      { h: '40. Berkas Kota Tanpa Jendela', p: 'Berkas Merah Muda: Kota Tanpa Jendela adalah arc sembilan belas adegan tentang perdagangan orang, rekrutmen palsu, penjeratan utang, pusat penipuan daring, perlindungan korban, restitusi, dan pertanggungjawaban korporasi. Nilai Ketelitian dan Kemanusiaan menentukan tiga akhir.' },
      { h: '41. Berkas Ruang Keputusan', p: 'Berkas Emas: Ruang Keputusan adalah arc dua puluh adegan tentang kepemimpinan eselon I, proyek strategis nasional, tekanan politik, diskresi penuntutan, manajemen krisis, dan POAC: Planning, Organizing, Actuating, Controlling. Nilai Strategi dan Integritas menentukan tiga akhir.' },
      { h: '42. Berkas Simulasi: Rantai Keputusan', p: 'Berkas Simulasi: Rantai Keputusan adalah arc dua puluh satu adegan yang naik dari Eselon IV, III, II, I, sampai Jaksa Agung. Setiap eselon memiliki Planning, Organizing, Actuating, dan Controlling sendiri, dengan diskresi dan tekanan yang berbeda. Nilai Strategi dan Integritas menentukan tiga akhir.' },
      { h: '43. Berkas Puncak Krisis', p: 'Berkas Emas: Puncak Krisis adalah arc dua puluh dua adegan tentang kebocoran data saksi, krisis kepercayaan publik, tekanan politik, audit forensik, perlindungan whistleblower, suksesi, dan reformasi tata kelola data di tingkat Jaksa Agung. Nilai Strategi dan Integritas menentukan tiga akhir.' },
      { h: '44. Tangga Eselon', p: 'Alur berkas kini disusun sebagai tangga karier: Jaksa Fungsional, Eselon IV (Kasi), Eselon III (Kajari), Eselon II (Kajati), Eselon I (JAM), lalu Jaksa Agung. Setiap jenjang punya arc sendiri, dari perkara kecil sampai krisis institusi.' },
      { h: '45. Berkas Perunggu: Meja Kasi', p: 'Arc lima adegan untuk Eselon IV. Kamu memimpin satu seksi kecil, menimbang delegasi tugas, kualitas berkas, dan tekanan dari atasan. Nilai Ketelitian dan Kepemimpinan menentukan tiga akhir.' },
      { h: '46. Berkas Tembaga: Ruang Kajari', p: 'Arc enam adegan untuk Eselon III. Sebagai Kepala Kejaksaan Negeri, kamu mengelola anggaran, prioritas perkara, dan koordinasi lintas sektor. Nilai Koordinasi dan Integritas menentukan tiga akhir.' },
      { h: '47. Berkas Perak: Ruang Kajati', p: 'Arc tujuh adegan untuk Eselon II. Sebagai Kepala Kejaksaan Tinggi, kamu menghadapi perkara lintas kabupaten, tekanan politik, dan keputusan sumber daya. Nilai Strategi dan Akuntabilitas menentukan tiga akhir.' },
      { h: '48. Berkas Emas: Ruang JAM', p: 'Arc delapan adegan untuk Eselon I. Di ruang Jaksa Agung Muda, kamu menyelaraskan kebijakan nasional, pengawasan, dan koordinasi antar-bidang. Nilai Strategi dan Integritas menentukan tiga akhir.' },
      { h: '49. Berkas Emas: Ruang Jaksa Agung', p: 'Arc sembilan adegan untuk Jaksa Agung. Kamu memimpin institusi, menjaga independensi, dan memutuskan arah reformasi di tengah krisis kepercayaan. Nilai Strategi dan Integritas menentukan tiga akhir.' },
      { h: '50. Berkas Pengabdian', p: 'Mode pembinaan masyarakat di Peta Karier. Dua belas situasi warga menuntutmu memilih program yang tepat: penerangan hukum, keadilan restoratif, Datun, Intelijen, atau Pengawasan. Rekor tersimpan terpisah dari skor delapan tahap.' },
      { h: '51. Berkas Pengabdian II', p: 'Tingkat lanjutan setelah skor 85+ pada Berkas Pengabdian. Delapan situasi berlapis: pilih program yang tepat, lalu pilih langkah penanganan yang menjaga korban, prosedur, dan integritas. Lencana Jaksa Pembina Utama menanti pada skor 90+.' }
,
      { h: '52. Berkas Dakwaan', p: 'Mode penuntutan setelah Tahap 2 selesai. Tiga berkas, tiga fase: pilih pasal dakwaan, ajukan empat alat bukti yang sah, lalu jawab eksepsi penasihat hukum. Skor maksimal 300; lencana Jaksa Penuntut Handal pada 270+.' }
    ],
    legalUpdates: {
      intro: 'Per 2 Januari 2026, Indonesia memakai KUHP baru dan KUHAP baru. Game ini memakai rujukan berikut, termasuk hukum lingkungan, agar cerita dan kuis tidak tertinggal dari hukum positif.',
      items: [
        {
          law: 'UU No. 1 Tahun 2023 tentang KUHP',
          effective: 'Berlaku 2 Januari 2026',
          points: [
            'Pasal 603: memperkaya diri, orang lain, atau korporasi secara melawan hukum dan merugikan keuangan negara.',
            'Pasal 604: menyalahgunakan kewenangan, kesempatan, atau sarana jabatan untuk menguntungkan diri sendiri atau korporasi.',
            'Pasal 605–606: suap dan pemberian hadiah kepada pejabat.',
            'Pasal 607: tindak pidana pencucian uang.',
            'Pasal 45–49: korporasi sebagai subjek tindak pidana dan syarat pertanggungjawabannya.',
            'Pasal 66: pidana tambahan, termasuk perampasan barang/keuntungan dan pembayaran ganti rugi.',
            'Pasal 622: mencabut Pasal 2 ayat (1), 3, 5, 11, dan 13 UU Tipikor.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023',
          sourceLabel: 'JDIH BPK · UU 1/2023'
        },
        {
          law: 'UU No. 20 Tahun 2025 tentang KUHAP',
          effective: 'Berlaku 2 Januari 2026',
          points: [
            'Pasal 78: pengakuan bersalah hanya untuk tindak pidana pertama dengan ancaman paling lama 5 tahun atau denda kategori V, dan/atau bersedia membayar ganti rugi/restitusi.',
            'Pasal 79–88: mekanisme keadilan restoratif pada penyelidikan, penyidikan, penuntutan, dan persidangan.',
            'Pasal 82 huruf c: keadilan restoratif dikecualikan untuk tindak pidana korupsi.',
            'Pasal 328: Perjanjian Penundaan Penuntutan hanya untuk korporasi, dengan syarat restitusi, kepatuhan, dan kerja sama; wajib disahkan pengadilan.',
            'Pasal 73–74: saksi mahkota melalui kesepakatan tertulis dan penetapan pengadilan; keterangan negosiasi yang gagal tidak boleh dipakai sebagai alat bukti.',
            'Pasal 53: pelapor, pengadu, saksi, dan korban berhak atas perlindungan pada setiap tahap, termasuk perlindungan khusus tanpa batas waktu.',
            'Pasal 179–181: hak restitusi, kewajiban fasilitasi penghitungan, penyitaan jaminan dengan izin pengadilan, dan pembayaran paling lama 30 hari.',
            'Pasal 236: keterangan saksi dapat disampaikan melalui alat komunikasi audio visual jika tidak dapat hadir langsung.',
            'Pasal 318–322: permintaan PK dibatasi kepada terpidana atau ahli warisnya; perwakilan Jaksa Agung dapat hadir dan berpendapat. Pasal 30C huruf h UU Kejaksaan juga menyebut kewenangan mengajukan PK, sehingga kedua norma perlu diselaraskan.',
            'Pasal 173–176: ganti rugi atas penangkapan/penuntutan tanpa dasar dan rehabilitasi setelah putusan bebas/lepas yang berkekuatan hukum tetap.',
            'Pasal 235 ayat (3)–(5): setiap alat bukti, termasuk bukti elektronik, wajib dibuktikan autentikasinya dan diperoleh secara tidak melawan hukum; hakim menilai, dan bukti yang tidak autentik tidak memiliki kekuatan pembuktian.',
            'Pasal 242: bukti elektronik mencakup informasi elektronik, dokumen elektronik, dan/atau sistem elektronik yang berkaitan dengan tindak pidana.',
            'Pasal 237: keterangan satu orang saksi tidak cukup; perlu alat bukti lain yang saling menguatkan.',
            'Pasal 238: keterangan ahli disampaikan di sidang pengadilan di bawah sumpah atau janji.',
            'Pasal 246: putusan pemaafan hakim, dengan pertimbangan ringannya perbuatan dan keadaan pelaku.',
            'Pasal 158: praperadilan menguji sahnya upaya paksa dan penghentian penyidikan/penuntutan.',
            'Pasal 362: mencabut UU No. 8 Tahun 1981; Pasal 369: mulai berlaku 2 Januari 2026.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/337302/uu-no-20-tahun-2025',
          sourceLabel: 'JDIH BPK · UU 20/2025'
        },
        {
          law: 'UU No. 11 Tahun 2021 tentang Kejaksaan',
          effective: 'Berlaku sejak 31 Desember 2021',
          points: [
            'Pasal 8A: Jaksa dan anggota keluarganya berhak mendapat perlindungan negara dari ancaman yang membahayakan diri, jiwa, dan/atau harta benda.',
            'Pasal 8 ayat (2): Jaksa bertindak untuk dan atas nama negara serta bertanggung jawab menurut saluran hierarki.',
            'Pasal 9B ayat (1): karier, promosi, mutasi, dan penilaian kinerja Jaksa dilakukan terbuka, profesional, dan akuntabel berdasarkan kualifikasi, kompetensi, dan kinerja.',
            'Pasal 18 ayat (4): Jaksa Agung adalah pimpinan dan penanggung jawab tertinggi Kejaksaan.',
            'Pasal 35 ayat (1) huruf a: Jaksa Agung menetapkan dan mengendalikan kebijakan penegakan hukum.',
            'Pasal 35 ayat (1) huruf c: Jaksa Agung dapat mengesampingkan perkara demi kepentingan umum.',
            'Pasal 35 ayat (1) huruf k: Jaksa Agung dapat menggunakan denda damai dalam tindak pidana ekonomi tertentu.',
            'Pasal 30A: Kejaksaan berwenang menelusuri, merampas, dan mengembalikan aset perolehan tindak pidana kepada negara, korban, atau pihak yang berhak.',
            'Pasal 30B: intelijen penegakan hukum, termasuk pencegahan korupsi, kolusi, dan nepotisme.',
            'Pasal 30C: mediasi penal, sita eksekusi, restitusi, dan kerja sama penanganan saksi/korban.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/195550/uu-no-11-tahun-2021',
          sourceLabel: 'JDIH BPK · UU 11/2021'
        },
        {
          law: 'UU No. 1 Tahun 2026 tentang Penyesuaian Pidana',
          effective: 'Berlaku 2 Januari 2026',
          points: [
            'Pasal I menghapus ancaman pidana minimum khusus dalam undang-undang di luar KUHP.',
            'Pengecualian: tindak pidana berat terhadap HAM, terorisme, korupsi, dan pencucian uang.',
            'Sistem denda memakai kategori I–VIII; pidana kurungan dialihkan ke denda.',
            'Lampiran mengubah ancaman pidana dalam banyak undang-undang sektor.'
          ],
          source: 'https://peraturan.bpk.go.id/Read/400929/UU%20Nomor%201%20Tahun%202026.pdf',
          sourceLabel: 'JDIH BPK · UU 1/2026'
        },
        {
          law: 'Peraturan Kejaksaan No. 15 Tahun 2020',
          effective: 'Pedoman pelaksanaan keadilan restoratif',
          points: [
            'Mengatur syarat formil dan materiil penghentian penuntutan berdasarkan keadilan restoratif.',
            'Korupsi, narkotika, lingkungan hidup, dan tindak pidana korporasi dikecualikan.',
            'Setelah KUHAP 2025 berlaku, dasar hukum acara utama adalah Pasal 79–88 KUHAP; Perja tetap menjadi rujukan pelaksanaan sepanjang tidak bertentangan.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/169939/peraturan-kejaksaan-no-15-tahun-2020',
          sourceLabel: 'JDIH BPK · Perja 15/2020'
        },
        {
          law: 'UU No. 32 Tahun 2009 tentang PPLH',
          effective: 'Berlaku',
          points: [
            'Pasal 98–99: pidana pencemaran/perusakan lingkungan karena sengaja atau kelalaian.',
            'Pasal 116–119: pertanggungjawaban badan usaha, pemberi perintah, dan pidana tambahan korporasi.',
            'Pasal 87: kewajiban membayar ganti rugi dan/atau melakukan tindakan tertentu.',
            'Pasal 88: tanggung jawab mutlak untuk kegiatan B3 atau yang menimbulkan ancaman serius terhadap lingkungan.'
          ],
          source: 'https://jdih.esdm.go.id/common/dokumen-external/UU%2032%20Tahun%202009%20(PPLH).pdf',
          sourceLabel: 'JDIH ESDM — UU 32/2009'
        },
        {
          law: 'UU No. 31 Tahun 1999 jo. UU No. 20 Tahun 2001 tentang Tipikor',
          effective: 'Berlaku',
          points: [
            'Pasal 2–3: memperkaya diri secara melawan hukum dan menyalahgunakan kewenangan yang merugikan keuangan negara.',
            'Pasal 5–6 dan 12B: suap, pemberian hadiah, dan gratifikasi yang tidak dilaporkan.',
            'Pasal 18: pidana tambahan, termasuk uang pengganti dan perampasan aset.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/45350/uu-no-31-tahun-1999',
          sourceLabel: 'JDIH BPK — UU 31/1999'
        },
        {
          law: 'UU No. 21 Tahun 2007 tentang Pemberantasan TPPO',
          effective: 'Berlaku',
          points: [
            'Pasal 2–4: perekrutan, pengangkutan, penampungan, pengiriman, pemindahan, atau penerimaan orang untuk dieksploitasi, termasuk lintas negara.',
            'Pasal 15: korporasi yang melakukan TPPO dapat dikenai denda tiga kali lipat dan pencabutan izin usaha.',
            'Pasal 48: korban berhak atas restitusi untuk kehilangan penghasilan, penderitaan, biaya medis, dan kerugian lain.'
          ],
          source: 'https://jdih.kemenkeu.go.id/dok/uu-21-tahun-2007',
          sourceLabel: 'JDIH Kemenkeu — UU 21/2007'
        },
        {
          law: 'UU No. 35 Tahun 2009 tentang Narkotika',
          effective: 'Berlaku',
          points: [
            'Pasal 114: menawarkan, menjual, membeli, atau menjadi perantara Narkotika Golongan I.',
            'Pasal 129: memiliki, memproduksi, mengedarkan, atau mengangkut Prekursor Narkotika untuk pembuatan narkotika.',
            'Pasal 132: percobaan atau permufakatan jahat dipidana sama dengan tindak pidana pokoknya.',
            'Pasal 130: korporasi yang melakukan tindak pidana narkotika dapat dikenai denda tiga kali lipat dan pencabutan izin usaha.',
            'Pasal 138: menghalang-halangi penyidikan, penuntutan, atau pemeriksaan narkotika dapat dipidana.',
            'Pasal 137: menempatkan, menyembunyikan, atau mentransfer harta hasil tindak pidana Narkotika.',
            'Pasal 54, 55, dan 103: rehabilitasi medis dan sosial bagi penyalah guna.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/38776/uu-no-35-tahun-2009',
          sourceLabel: 'JDIH BPK — UU 35/2009'
        },
        {
          law: 'UU No. 45 Tahun 2009 tentang Perikanan',
          effective: 'Berlaku',
          points: [
            'Pasal 93 ayat (2): kapal berbendera asing yang menangkap ikan di ZEEI tanpa SIPI dapat dipidana.',
            'Pasal 94A: memalsukan atau menggunakan SIPI palsu dapat dipidana.',
            'Pasal 94 ayat (1): kapal pengangkut ikan yang beroperasi tanpa SIKPI dapat dipidana.',
            'Pasal 83A: awak kapal yang bukan tersangka dapat dipulangkan, termasuk awak berkewarganegaraan asing.',
            'Pasal 85: menggunakan alat tangkap yang merusak keberlanjutan sumber daya ikan dapat dipidana.',
            'Pasal 101: tindak pidana perikanan oleh korporasi dituntut terhadap pengurus, dengan denda ditambah sepertiga.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/38790/uu-no-45-tahun-2009',
          sourceLabel: 'JDIH BPK — UU 45/2009'
        },
        {
          law: 'UU No. 8 Tahun 2010 tentang TPPU',
          effective: 'Berlaku',
          points: [
            'Pasal 3–5: menempatkan, mentransfer, menyembunyikan, atau menggunakan harta hasil tindak pidana.',
            'Pasal 69: penyidikan dan penuntutan TPPU tidak wajib menunggu pembuktian tindak pidana asal lebih dahulu.',
            'Pembuktian TPPU menuntut rangkaian transaksi, pemilik manfaat, dan alat bukti yang saling menguatkan.'
          ],
          source: 'https://peraturan.bpk.go.id/Details/38547/uu-no-8-tahun-2010',
          sourceLabel: 'JDIH BPK — UU 8/2010'
        }
      ],
      note: 'Peraturan dapat berubah. Panel ini untuk edukasi, bukan nasihat hukum. Selalu periksa teks resmi dan peraturan pelaksanaan terbaru.'
    },
    duties: [
      { h: 'Penuntutan', p: 'Melakukan penuntutan perkara pidana di pengadilan sebagai Jaksa Penuntut Umum.' },
      { h: 'Eksekusi', p: 'Melaksanakan penetapan hakim dan putusan pengadilan yang telah berkekuatan hukum tetap.' },
      { h: 'Penyidikan tindak pidana tertentu', p: 'Menyidik tindak pidana tertentu, antara lain korupsi.' },
      { h: 'Pengawasan putusan bersyarat', p: 'Mengawasi pelaksanaan pidana bersyarat, pidana pengawasan, dan keputusan lepas bersyarat.' },
      { h: 'Perdata & Tata Usaha Negara', p: 'Mewakili negara dalam perkara perdata dan tata usaha negara.' },
      { h: 'Intelijen penegakan hukum', p: 'Melakukan deteksi dini, pemetaan kerawanan, dan penyelidikan intelijen.' },
      { h: 'Pengawasan internal', p: 'Mengawasi pelaksanaan tugas dan kode etik jaksa serta pegawai kejaksaan.' },
      { h: 'Penyuluhan hukum', p: 'Meningkatkan kesadaran hukum dan membina masyarakat taat hukum.' }
    ],
    principles: [
      { h: 'Satya', p: 'Kesetiaan pada kebenaran dan keadilan.' },
      { h: 'Adhi', p: 'Keutamaan dalam menjalankan tugas.' },
      { h: 'Wicaksana', p: 'Bijaksana dalam bertindak dan mengambil keputusan.' }
    ],
    units: [
      { h: 'Pidum', p: 'Tindak Pidana Umum: kejahatan umum dan narkotika.' },
      { h: 'Pidsus', p: 'Tindak Pidana Khusus: korupsi, suap, gratifikasi, TPPU.' },
      { h: 'Datun', p: 'Perdata dan Tata Usaha Negara: mewakili negara.' },
      { h: 'Intelijen', p: 'Deteksi dini, pemetaan kerawanan, dan penerangan hukum.' },
      { h: 'Pemulihan Aset', p: 'Penelusuran, perampasan, pengelolaan, dan pengembalian aset.' },
      { h: 'Pembinaan', p: 'Kepegawaian, keuangan, gedung, rumah dinas, dan kendaraan.' },
      { h: 'Pengawasan', p: 'Kode etik, disiplin, dan kinerja.' }
    ]
  }
};
