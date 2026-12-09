/* Data edukatif bertema tugas & fungsi Kejaksaan Republik Indonesia.
   Acuan: UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021 tentang Kejaksaan RI. */
window.GAME_DATA = {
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
        { t: 'Pasal 2 ayat (1) jo. Pasal 18 UU Tipikor', correct: true, why: 'Unsur memperkaya diri secara melawan hukum dengan menyalahgunakan kewenangan terpenuhi.' },
        { t: 'Pasal 362 KUHP tentang pencurian', correct: false, why: 'Bukan pencurian: pelaku memiliki kewenangan formal atas anggaran, tetapi menyalahgunakannya.' },
        { t: 'Pasal 372 KUHP tentang penggelapan', correct: false, why: 'Perbuatan lebih tepat dikualifikasi sebagai korupsi karena ada penyalahgunaan kewenangan dan kerugian negara.' }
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
        { t: 'Pasal 362 KUHP tentang pencurian', correct: false, why: 'Tidak ada unsur pengambilan barang milik orang lain.' },
        { t: 'Pasal 2 UU Tipikor', correct: false, why: 'Tidak ada penyalahgunaan kewenangan atau kerugian keuangan negara.' }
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
        { t: 'Jaksa Agung Muda Bidang Pidsus', correct: false },
        { t: 'Jaksa Agung Muda Bidang Datun', correct: false },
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
    }
  ],

  stages: [
    {
      id: 1, icon: 'folder', title: 'Verifikasi Laporan', kicker: 'Intelijen & Klasifikasi',
      desc: 'Laporan masyarakat menumpuk. Klasifikasikan setiap laporan ke bidang yang berwenang sebelum terlambat.',
      skill: 'Mengenal bidang Pidsus, Pidum, Datun, Intelijen, dan Pengawasan.'
    },
    {
      id: 2, icon: 'doc', title: 'Berkas Penuntutan', kicker: 'Penyusunan Berkas',
      desc: 'Susun alat bukti yang sah dan tentukan pasal yang tepat untuk dua berkas perkara.',
      skill: 'Memahami alat bukti dan kualifikasi pasal.'
    },
    {
      id: 3, icon: 'scale', title: 'Ruang Sidang', kicker: 'Uji Kompetensi',
      desc: 'Penasihat hukum mengajukan bantahan. Jawab dengan tepat sebelum waktu habis.',
      skill: 'Menguasai tugas, fungsi, dan asas Kejaksaan.'
    },
    {
      id: 4, icon: 'gavel', title: 'Eksekusi & Pemulihan Aset', kicker: 'Pelaksanaan Putusan',
      desc: 'Cocokkan setiap putusan dengan tindakan eksekusi yang benar.',
      skill: 'Memahami upaya hukum dan pelaksanaan putusan.'
    }
  ],

  ranks: [
    { min: 360, name: 'Jaksa Agung', desc: 'Kepemimpinan, integritas, dan penguasaan hukum yang luar biasa.' },
    { min: 300, name: 'Kepala Kejaksaan Tinggi', desc: 'Kompetensi tinggi dalam mengelola penuntutan dan pengawasan.' },
    { min: 240, name: 'Kepala Kejaksaan Negeri', desc: 'Mampu memimpin satuan kerja dengan baik.' },
    { min: 180, name: 'Jaksa', desc: 'Kompetensi dasar sudah dikuasai. Teruslah belajar.' },
    { min: 0, name: 'Jaksa Muda', desc: 'Awal yang baik. Pelajari kembali tugas dan fungsi kejaksaan.' }
  ],

  material: {
    intro: 'Kejaksaan Republik Indonesia adalah lembaga pemerintah yang melaksanakan kekuasaan negara di bidang penuntutan serta kewenangan lain berdasarkan undang-undang (Pasal 2 UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021).',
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
      { h: 'Intelijen', p: 'Deteksi dini dan pemetaan kerawanan.' },
      { h: 'Pengawasan', p: 'Kode etik, disiplin, dan kinerja.' }
    ]
  }
};
