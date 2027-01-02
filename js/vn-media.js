/* Peta gambar JAKSA: latar, potret, dan foto alat bukti di folder img/.
 * Latar dipilih dari nama tempat dan jam bab, bukan dari naskah, jadi bab baru
 * otomatis mendapat latar. Periksa dengan: node scripts/check-media.mjs */
(function () {
  'use strict';

  // [pola nama tempat, latar siang, latar malam]. Aturan pertama yang cocok dipakai, jadi yang khusus ditulis lebih dulu.
  var PLACE = [
    // Kebun Randu dan perkara Kalisuwung.
    [/Kebun Randu · Ruang Tunggu/, 'rumah-dukun', 'rumah-dukun-malam'],
    [/Kebun Randu · Dapur/, 'dapur-malam'],
    [/Warung Kebun Randu/, 'warung-siang', 'warung'],
    [/^Kebun Randu/, 'kebun-siang', 'kebun-malam'],
    [/Rumah Kepala Desa Kalisuwung|Rumah Mbah Darmi/, 'rumah-dukun', 'rumah-dukun-malam'],
    [/Pos Polisi Nomor/, 'pos-polisi'],
    [/^Polsek/, 'periksa'],
    // Perkara pejabat tinggi.
    [/Polres Watulawang · Gudang/, 'gudang-peti'],
    [/Mata Garuda · Ruang Layar/, 'ruang-layar'],
    [/Ruang Sidang Praperadilan/, 'sidang'],
    [/Gerbang Depan|Jeruji Gerbang/, 'gerbang-malam'],
    [/Polda.*Lapangan Upacara/, 'halaman', 'halaman-malam'],
    // Hari kerja di berbagai kantor.
    [/Halaman Penampungan/, 'halaman-motor'],
    [/Gudang Pupuk/, 'gudang-karung'],
    [/Ruang Ketel/, 'ruang-ketel'],
    [/Dermaga Kecil/, 'pesisir', 'dermaga-malam'],
    // Diklat pembentukan jaksa.
    [/Badiklat.*(Kelas|Sidang Semu)/, 'kelas'],
    [/Badiklat.*Asrama/, 'kos', 'kos-malam'],
    // Kendaraan dan jalan.
    [/^Mobil/, 'mobil', 'mobil-malam'],
    [/^Bus /, 'bus'],
    [/^Pesawat/, 'pesawat'],
    [/Ambulans/, 'ambulans'],
    [/^Halte/, 'halte'],
    [/Jalan Lintas|Pelabuhan Lama/, 'jalan-lintas'],
    [/^Jalan |Jembatan/, 'desa-siang'],
    [/Bundaran/, 'bundaran'],
    // Ibadah dan makam.
    [/Musala|Masjid/, 'masjid'],
    [/TPU|Pemakaman/, 'makam', 'makam-malam'],
    // Bagian gedung yang bentuknya sama di mana pun kantornya.
    [/Bekas Gedung/, 'bekas-gedung-siang', 'bekas-gedung'],
    [/Terbakar/, 'kebakaran'],
    [/Gudang|Pergudangan/, 'gudang'],
    [/Kotak Deposit/, 'kotak-deposit'],
    [/Tanpa Jendela/, 'arsip-malam'],
    [/Atap/, 'atap'],
    [/Lobi|Lantai Dasar/, 'lobi'],
    [/Tangga Depan/, 'tangga'],
    // Kesehatan.
    [/(RS|Rumah Sakit).*Parkir/, 'parkiran'],
    [/(RS|Rumah Sakit).*(Lorong|Lantai Paviliun)/, 'rs-lorong'],
    [/(RS|Rumah Sakit).*(Autopsi|Identifikasi|Laboratorium)/, 'rs-lab'],
    [/RSUD|RS |Rumah Sakit|Ruang Medis/, 'rs-kamar-siang', 'rs-kamar'],
    // Penjara dan tahanan.
    [/Lapas.*Gerbang/, 'gerbang-lapas'],
    [/Lapas.*Ruang Belajar/, 'kelas'],
    [/(Lapas|Rutan|Tahanan).*(Kunjungan|Isolasi)/, 'tahanan'],
    [/Lapas|Rutan|Tahanan/, 'blok-sel'],
    // Lorong, halaman, dan teras gedung negara; istana memakai gambarnya sendiri.
    [/^(?!Istana).*(Koridor|Selasar|Lorong)/, 'koridor', 'koridor-malam'],
    [/^(?!Rumah).*(Halaman|Teras)|Garasi/, 'halaman', 'halaman-malam'],
    // Luar negeri, laut, dan pelabuhan.
    [/Kedai Kopi/, 'kedai-pelabuhan'],
    [/Hotel Tua/, 'den-haag'],
    [/Saint Corvin/, 'ruang-tunggu'],
    [/Hotel Nusa/, 'hotel-malam'],
    [/Hotel Delegasi/, 'hotel-kamar-siang', 'hotel-kamar'],
    [/Tepi Danau/, 'vila-danau'],
    [/Bukit Pinus/, 'vila-pinus'],
    [/Kanopi Advisory/, 'menara'],
    [/Istana Perdamaian/, 'arbitrase'],
    [/Aster Grey · Palka/, 'kapal-palka'],
    [/Aster Grey/, 'anjungan'],
    [/Palka Nomor Tiga/, 'palka'],
    [/Kapal Patroli/, 'anjungan', 'laut-malam'],
    [/Muara Kampung/, 'muara'],
    [/Koperasi Nelayan|Dermaga Kayu/, 'pesisir', 'dermaga-malam'],
    [/Dermaga Patroli/, 'pelabuhan', 'dermaga-malam'],
    [/Syahbandar/, 'arsip-siang'],
    [/Bandara/, 'bandara-siang', 'bandara'],
    [/Pasir Putih/, 'pesisir'],
    [/Terminal Waringin/, 'terminal', 'jalan-malam'],
    [/Hulu Sungai Rambai/, 'tambang-emas'],
    // Pasar, desa, dan tempat umum.
    [/Warung Mak Lela/, 'warung-kelontong'],
    [/Pasar/, 'pasar-siang', 'pasar-subuh'],
    [/Pelabuhan|Muara Sagara/, 'pelabuhan', 'pelabuhan-malam'],
    [/Posko/, 'posko', 'posko-malam'],
    [/Balai|Pemungutan Suara/, 'balai-desa', 'balai-malam'],
    [/Fotokopi/, 'fotokopi'],
    [/Ekspedisi|Kurir/, 'ekspedisi'],
    [/Rumah Makan/, 'warung-siang', 'warung'],
    [/Kawasan Industri/, 'smelter'],
    // Rumah dan kamar.
    [/Kos |Penginapan/, 'kos', 'kos-malam'],
    [/Rumah Ibu/, 'rumah-jahit'],
    [/Rumah Tono/, 'rumah-marmer'],
    [/Rumah Dinas Gubernur|Pendopo/, 'pendopo'],
    [/Rumah Dinas Jaksa Agung · Ruang Kerja/, 'agung-malam'],
    [/Rumah Aman.*Teras/, 'rumah-padam'],
    [/Rumah.*Teras/, 'rumah-malam'],
    [/Rumah Aman.*Kebun/, 'kebun-siang', 'kebun-malam'],
    [/Rumah Aman.*Kamar/, 'kos-malam'],
    [/^Rumah|Rumah (Kepala Desa|Aman)|Kediaman|Apartemen/, 'ruang-keluarga-siang', 'ruang-keluarga'],
    [/^Desa/, 'desa-siang'],
    // Pengadilan dan lembaga negara.
    [/Ruang Tunggu Jaksa/, 'kantor-siang', 'kantor-malam'],
    [/Ruang Mediasi/, 'mediasi'],
    [/Mahkamah Konstitusi/, 'mahkamah'],
    [/Hakim Agung/, 'ruang-kepala', 'ruang-kepala-malam'],
    [/Pengadilan/, 'sidang'],
    [/DPR/, 'parlemen'],
    [/Istana.*Halaman/, 'halaman', 'halaman-malam'],
    [/Istana Wakil|Ruang Kerja (Presiden|Mensesneg)/, 'istana-malam'],
    [/Istana/, 'istana', 'istana-malam'],
    [/Pleno|Konferensi Tingkat|Forum Integritas Global · Jenewa/, 'pleno'],
    [/Ruang Tunggu Pimpinan|Ruang Tunggu$|Ruang Tamu Direktur|Ruang Tamu Menteri/, 'ruang-tunggu'],
    // Ruang kerja menurut fungsinya.
    [/Kepulauan Sagara.*Pemeriksaan/, 'periksa'],
    [/Kepulauan Sagara/, 'sagara-siang', 'sagara-malam'],
    [/Pemeriksaan|Ruang Saksi/, 'periksa'],
    [/Ramah Anak/, 'ruang-anak'],
    [/Ruang Server|Pusat Data|Menara Kilat/, 'server'],
    [/Laboratorium|Badan Siber|PPATK|Ruang Analisis|Mitra Survei|Demonstrasi/, 'analisis'],
    [/Ruang Perang|Ruang Krisis|Ruang Kendali|Tim Simpang Lima/, 'ruang-perang'],
    [/Gedung Bundar.*(Rapat|Tim|Gelar|Video|Kajian)|Kejaksaan Agung.*Rapat Pimpinan|Perundingan/, 'rapat-agung'],
    [/(Sekolah|Lembaga Pembinaan).*Aula/, 'aula-sekolah'],
    [/Aula/, 'aula'],
    [/Barang Bukti|Arsip|Penelitian Berkas|Perlintasan|Yayasan/, 'arsip-siang', 'arsip-malam'],
    [/Rapat|Gelar|Restoratif|Proyektor|Gakkumdu|Koordinasi/, 'ruang-rapat'],
    [/Tata Usaha|Gedung Bundar · Ruang Kerja/, 'kantor-siang', 'kantor-malam'],
    [/Kepala Subdirektorat|Staf Ahli|Kantor Menteri/, 'tinggi-siang', 'tinggi-malam'],
    [/Gedung Bundar|Kejaksaan Agung/, 'agung-siang', 'agung-malam'],
    [/Kejati|Polda|Bank Karya|Dirjen|Merah Putih/, 'tinggi-siang', 'tinggi-malam'],
    [/Kepala Kejaksaan Negeri|Bupati/, 'ruang-kepala', 'ruang-kepala-malam'],
    [/Kejari|Polres|Kantor/, 'kantor-siang', 'kantor-malam']
  ];
  // Cadangan bila nama tempat tidak dikenali: dari kunci @bg bab.
  var FALLBACK = {
    office: 'kantor-siang', archive: 'arsip-siang', market: 'pasar-siang', court: 'sidang', night: 'jalan-malam',
    village: 'desa-siang', school: 'halaman', harbor: 'pelabuhan', smelter: 'smelter', hq: 'tinggi-siang', palace: 'istana',
    crisis: 'ruang-perang', summit: 'pleno', server: 'server', sea: 'laut-malam', detention: 'tahanan', hospital: 'rs-kamar',
    road: 'jalan-lintas', foreign: 'menara', agung: 'agung-siang'
  };
  // Foto -> bukti yang memakainya (tanpa awalan b_).
  var CLUE_PHOTOS = {
    'visum-malam': 'visum_malam',
    'halaman-40': 'memori_fotokopi',
    'obat-tanpa-nama': 'obat_tanpa_nama',
    'lima-rompi': 'lima_rompi',
    'kafan': 'makam_tanpa_nama',
    'pesan-rum': 'pesan_rum',
    'menara-sinyal': 'ponsel_lokasi',
    'rak-ponsel': 'rak_ponsel',
    'cangkul': 'dua_belas_pohon',
    'piagam-wajar': 'piagam_wajar',
    'kotak-nasi': 'kotak_bekal',
    'kartu-meja': 'daftar_fraksi',
    'surat-randu': 'surat_randu',
    'tawas': 'lima_tawas',
    'sepatu-bot': 'lantai_pos',
    'liontin': 'liontin',
    'kartu-memori': 'suara_ajeng',
    'peti': 'enam_peti',
    'kamera': 'mata_balik',
    'laporan': 'paragraf_hilang',
    'tutup-saji': 'foto_pantulan',
    'radio': 'perintah_lisan',
    'meteran': 'jalan_kertas',
    'kuitansi-iyah': 'kuitansi_iyah',
    'jaring': 'perahu_sandera',
    'slip-iuran': 'slip_iuran',
    'gembok': 'gembok_muda',
    'raksa-murid': 'raksa_murid',
    'tenda-resor': 'hari_keenam',
    'kunci-gudang': 'gudang_bersama',
    'bijih': 'urukan_nikel',
    'koper': 'koper_restu',
    'surat-tugas': 'tanggal_kemarin',
    'tamu-wapres': 'buku_tamu',
    'ongkos-sukses': 'ongkos_sukses',
    'kontrak-karang': 'kolom_karang',
    'padanan-pasal': 'padanan_pasal',
    'contoh-batal': 'contoh_batal',
    'mikrofon': 'dibayar_penuh',
    'aliran': 'dua_belanja',
    'uji-ulang': 'juru_tulis',
    'pesan-lukas': 'perintah_lukas',
    'ponsel-jadul': 'ponsel_lapas',
    'mesin-absen': 'deepfake_sumber',
    'kontrak-cakra': 'kontrak_cakra',
    'koperasi-tunas': 'tunas_koperasi',
    'rekening-diam': 'rekening_diam',
    'kartu-atm': 'kobra_ganda',
    'buku-rapi': 'buku_rapi',
    'tera-timbangan': 'timbangan',
    'buku-utang': 'buku_utang',
    'kalender-banjir': 'tanggal_banjir',
    'bap-laras': 'kesaksian_laras',
    'tes-lab': 'urine_negatif',
    'kardus-satwa': 'kardus_kukang',
    'setoran-rokok': 'setoran_rokok',
    'bon-solar': 'bon_solar',
    'rekam-kembar': 'rekam_medis',
    'admin-judi': 'server_judi',
    'polis-guru': 'polis_ratih',
    'aliran-jm': 'jm_aliran',
    'log-akses': 'log_akses',
    'ktp-rio': 'paspor_rio',
    'tagihan-danakilat': 'pinjol_palsu',
    'tato': 'kobra_tato',
    'surat-merpati': 'surat_merpati',
    'ttd-tempelan': 'ttd_tempel',
    'faktur-tunas': 'invoice_tunas',
    'putusan-karsono': 'putusan_karsono',
    'halaman-agenda': 'halaman_pertama',
    'akta-tunas': 'akta_tunas',
    'resi-merpati': 'merpati_jejak',
    'flashdisk': 'flashdisk_sari',
    'kapal-nelayan': 'kapal_hantu',
    'utang-rusli': 'utang_rusli',
    'tongkang': 'tongkang_snp',
    'sampel-air': 'sampel_independen',
    'autopsi-kedua': 'autopsi',
    'saham-snp': 'saham_snp',
    'akses-menara': 'garda_sarmin',
    'tamu-arsip': 'warkah_hilang',
    'map-tunas': 'tunas_jaringan',
    'dua-ponsel': 'reza_bocor',
    'uang': 'uang_mesin',
    'map-baskara': 'dokumen_baskara',
    'hgu-habis': 'hgu_kemuning',
    'isi-saldo': 'topup_kilatpay',
    'swafoto-kembar': 'data_danakilat',
    'folder-knp': 'server_kilat',
    'memo-komisaris': 'memo_rudy',
    'foto-lapangan': 'foto_tiara',
    'gps-tenda': 'truk_gps',
    'tenda': 'tenda_dijual',
    'yayasan-tunas': 'yayasan_tunas',
    'pelat-kapal': 'kapal_sama',
    'buku-rasyid': 'buku_nakhoda',
    'sandi-tbxtb': 'sandi_aswas',
    'lelang-satu-persen': 'lelang_atur',
    'batch-sbp': 'bahan_peledak',
    'ransel': 'tas_ditanam',
    'jam': 'jam_galang',
    'target-galang': 'target_kedua',
    'perekam': 'rekaman_gubernur',
    'paket': 'sipir_kurir',
    'dompet-jumat': 'dompet_kripto',
    'manifes-kuarsa': 'pasir_kuarsa',
    'kapal-kargo': 'kapal_lintang',
    'audio': 'sadap_teddy',
    'amplop': 'teddy_pelanggan',
    'amplop-merpati': 'kirana_merpati',
    'indeks-am80': 'indeks_am',
    'proyek-cermin': 'proyek_cermin',
    'profil-merah': 'arsip_merah',
    'kotak-suara': 'pemilu_lalu',
    'kunci-usb': 'kunci_kanopi',
    'draf-medis': 'draf_medis',
    'infus-lab': 'infus_diganti',
    'nota-kanopi': 'kanopi_nota',
    'paspor-elena': 'paspor_elena',
    'peta-dunia': 'pilot_tiga',
    'dewan-corvin': 'wexley_kanopi',
    'kabel': 'arus_selatan',
    'penyadap': 'penyadap_kabel',
    'dosir-kael': 'kael_intel',
    'diska': 'folder_dewan',
    'satelit': 'dua_tujuan',
    'trust-el': 'weaver_trust',
    'kode-lumen': 'lumen_kode',
    'dna-makam': 'dna_berbeda',
    'kartu-sumarni': 'korban_sumarni',
    'hibah-integritas': 'hibah_delegasi',
    'kunci-kuno': 'kunci_penenun',
    'dokumen-k2': 'dokumen_niat',
    'podium': 'kesaksian_pleno',
    'malam-padam': 'malam_padam',
    'kotak-tumpuk': 'kotak_nasi',
    'sprindik-dini': 'sprindik_dini',
    'tanda-terima': 'ponsel_kedua_belas',
    'izin-gudang': 'paraf_gudang',
    'pesan-meleset': 'pesan_meleset',
    'buku-kas': 'buku_kas_tono',
    'buku-darsa': 'buku_darsa',
    'buku-pakde': 'buku_pakde',
    'catatan-warung': 'catatan_warung',
    'jadwal-fajar': 'jadwal_fajar',
    'bap-dimas': 'pengakuan_dimas',
    'tolak-tawaran': 'rekaman_wibisono',
    'catatan-merdeka': 'jalan_merdeka',
    'pengakuan-pembuat': 'bagas_jc',
    'suara-setuju': 'satu_suara',
    'suara-omj': 'chat_jarot',
    'pesan-pemesan': 'johan_pesan',
    'pesan-ulangtahun': 'pesan_ajeng',
    'va-danakilat': 'va_danakilat',
    'satu-pembayar': 'garda_corvin',
    'meridian-trust': 'meridian_trust',
    'login-rio': 'login_rio',
    'api-skor': 'api_skor',
    'nilai-hash': 'hash_arisan',
    'surel-kael': 'email_kael',
    'daftar-penunggak': 'daftar_penunggak',
    'racun-kanopi': 'racun_kanopi',
    'sebelas-penerima': 'merpati_sebelas',
    'invoice-kemuning': 'pkdd_kemuning',
    'akta-berkah': 'akta_berkah',
    'ajb-mati': 'ajb_mati',
    'titik-hulu': 'lab_palsu',
    'yayasan-wiratama': 'yayasan_wiratama',
    'induk-halcyon': 'halcyon_induk',
    'tujuh-kursi': 'tujuh_perwalian',
    'peta-tunas': 'peta_tunas',
    'papan-faksi': 'papan_faksi',
    'kontak-bw': 'bw_baskara',
    'pola-baskara': 'pola_baskara',
    'sumber-topup': 'sumber_topup',
    'mandat-weaver': 'perintah_weaver',
    'titik-tempel': 'kurir_tempel',
    'pelat-cetak': 'pelat_lintang',
    'kode-makelar': 'catatan_makelar',
    'jaminan-tunas': 'jaminan_tunas',
    'rekaman-dewan': 'rekaman_dewan',
    'dompet-corvin': 'corvin_custody',
    'data-cermin': 'mirror_data',
    'rekom-hendarto': 'rekom_hendarto',
    'suara-utusan': 'utusan_kejaksaan',
    'suara-penenun': 'suara_penenun',
    'layar-lumen': 'lumen_data',
    'profil-arief': 'arief_diperas',
    'laporan-benih': 'benih_kemuning',
    'pasal-sembilan': 'pasal_sembilan',
    'dua-kontrak': 'dua_bendera',
    'akreditasi-brenner': 'brenner_paspor',
    'putusan-suap': 'suap_perisai',
    'registri-t114': 'agen_t114',
    'buku-besar-tunas': 'usb_endah',
    'identifikasi-gigi': 'dvi_ragu',
    'cadangan-cermin': 'server_cadangan',
    'amplop-kembali': 'rekaman_paulus',
    'daftar-kapal': 'kapal_sewa',
    'fidusia-terlambat': 'fidusia_terlambat',
    'daftar-buru': 'daftar_buru',
    'nama-titipan': 'nama_titipan',
    'kolom-skor': 'kolom_skor'
  };
  // Tokoh yang menua atau naik pangkat: [mulai akta, berkas potret].
  // Seragam, tanda pangkat, dan tanda jabatan Kejaksaan mengikuti Lampiran I dan II Perja 4/2021.
  // Tokoh yang berhenti dari jabatan atau menjalani pidana tidak lagi memakai seragam dan pakaian lamanya.
  var AGES = {
    arief: [[28, 'arief-sipil'], [1, 'arief']],
    bagas: [[7, 'bagas-2'], [1, 'bagas']],
    dimas: [[23, 'dimas-5'], [18, 'dimas-4'], [17, 'dimas-gb'], [7, 'dimas-3'], [4, 'dimas-2'], [1, 'dimas']],
    endah: [[13, 'endah-2'], [7, 'endah-wakajati'], [1, 'endah']],
    fadli: [[28, 'fadli-2'], [1, 'fadli']],
    hasan: [[23, 'hasan-sipil'], [1, 'hasan']],
    irvan: [[19, 'irvan-2'], [1, 'irvan']],
    kobra: [[19, 'kobra-lapas'], [1, 'kobra']],
    maya: [[29, 'maya-3'], [24, 'maya-2'], [21, 'maya-kasubdit'], [1, 'maya']],
    meilani: [[37, 'meilani-3'], [28, 'meilani-2'], [1, 'meilani']],
    ningsih: [[35, 'ningsih-2'], [1, 'ningsih']],
    // Tanda pangkat Polri: balok dan melati untuk perwira pertama dan menengah, bintang untuk perwira tinggi.
    panji: [[31, 'panji-4'], [22, 'panji-3'], [14, 'panji-2'], [1, 'panji']],
    randu: [[14, 'randu-2'], [1, 'randu']],
    rusdi: [[11, 'rusdi-2'], [1, 'rusdi']],
    sari: [[13, 'sari-2'], [1, 'sari']],
    seno: [[10, 'seno-lapas'], [1, 'seno']],
    sundari: [[31, 'sundari-4'], [22, 'sundari-3'], [14, 'sundari-2'], [1, 'sundari']]
  };
  // Potret tokoh utama per jabatan: [pola jabatan bab, berkas]. Pola pertama yang cocok dipakai.
  // Pelaksana tugas tetap memakai lambang jabatan definitifnya.
  var RANKS = [
    [/^Calon Jaksa · Siswa PPPJ/, 'you-calon'], // tanda siswa hanya selama diklat
    [/^Calon Jaksa/, 'you-capeg'], // satu balok, tulisan KEJAKSAAN RI
    [/^Jaksa Agung Republik/, 'you-3-ja'],
    [/^Wakil Jaksa Agung|^Pelaksana Tugas Jaksa Agung ·/, 'you-3-waja'],
    [/^Jaksa Agung Muda/, 'you-2-jam'],
    [/^(Direktur|Pelaksana Tugas Jaksa Agung Muda).*Madya Pati Jaksa/, 'you-2-dirdik2'],
    [/^Direktur/, 'you-2-dirdik'],
    [/^Pelaksana Tugas Kepala Kejaksaan Tinggi · Muda Pati Jaksa/, 'you-2-plt'],
    [/^Kepala Kejaksaan Tinggi/, 'you-2-kajati'],
    [/Kejaksaan Tinggi.*Kepulauan Sagara/, 'you-2-sagara'],
    [/Kejaksaan Tinggi/, 'you-2-wakajati'],
    [/^Asisten.*Nindya Wira Jaksa/, 'you-2-aspidsus'],
    [/^Asisten/, 'you-2'],
    [/^Kepala Kejaksaan Negeri/, 'you-kajari'],
    [/· Sena Wira Jaksa ·/, 'you-kasi2'],
    [/^Kepala Seksi/, 'you-kasi'],
    [/^Kepala Subseksi/, 'you-kasubsi'],
    [/· Muda Wira Jaksa ·/, 'you-ajun']
  ];
  // Pakaian khusus per bab atau per akhir cerita, selebihnya PDH.
  // - Sidang pidana: toga untuk penuntut umum dan advokat.
  // - Perkara anak: tanpa toga dan tanpa atribut kedinasan (Pasal 22 UU 11/2012).
  // - Upacara kenegaraan, kunjungan resmi ke luar negeri, dan pertemuan internasional: PSL dengan
  //   lencana Kejaksaan (Pasal 10 dan 35 PER-002/A/JA/04/2018 jo. Perja 13/2020 dan Perja 4/2021).
  // - Nonaktif, di luar dinas, ditahan, atau purnatugas: tanpa seragam.
  var OUTFIT = {
    you: wear({
      'you-toga': [1152, 1405, 1607, 2405],
      'you-sipil': [1151, 1201, 1204, 1252, 1552],
      'you-2-sipil': [4402, 4451, 4403, 4404],
      'you-3-sipil': [5101, 5405, 6351, 7101, 7106, 7306, 7354, 7408, 7405, 7406],
      'you-3-psl-waja': [5102],
      'you-3-psl': [5401, 6151, 6103, 6301, 6303, 6401, 6402, 6404, 7401, 7451, 7402, 7403]
    }),
    endah: wear({ 'endah-2': [2505] }), // dilantik menjadi Kajati di bab terakhir Akta 12
    yoga: wear({ 'yoga-sipil': [1151, 1201, 1252] }),
    hadi: wear({ 'hadi-toga': [1405, 3404, 5403, 7408] }),
    bantuan: wear({ 'bantuan-toga': [1152] }),
    harun: wear({ 'harun-sipil': [1452] }),
    johan: wear({ 'johan-tahanan': [4404] }),
    reza: wear({ 'reza-2': [2406] }), // sesudah tidak lagi menjabat Kepala Seksi Intelijen
    dimas: wear({ 'dimas-capeg': [1100], 'dimas-calon': [1001, 1004, 1002, 1003], 'dimas-5': [4251, 4202, 4203, 4204, 'sahabat_dilindungi'] }), // ditahan sesudah malam di atap
    wibisono: wear({ 'wibisono-rawat': [2304] }),
    teddy: wear({ 'teddy-tahanan': [4304, 'palu_dibeli'] }),
    heru: wear({ 'heru-sipil': [4404] }),
    kirana: wear({ 'kirana-rutan': ['s5_mahkota_hukum'] }),
    bondan: wear({ 'bondan-rutan': ['istana_kosong'] })
  };
  // Pakaian yang berganti karena adegannya pindah ke tempat lain di bab yang sama: [tokoh, bab, pola tempat, berkas].
  var SPOT_WEAR = [
    ['you', 1206, /Ruang Sidang/, 'you-toga'],
    ['theo', 1206, /Ruang Sidang/, 'theo-toga'],
    ['you', 1306, /Ruang Sidang/, 'you-toga'],
    ['theo', 1306, /Ruang Sidang/, 'theo-toga'],
    ['dimas', 2510, /Ruang Sidang/, 'dimas-toga'],
    ['theo', 2510, /Ruang Sidang/, 'theo-toga']
  ];
  function wear(map) {
    var out = {};
    Object.keys(map).forEach(function (file) { map[file].forEach(function (id) { out[id] = file; }); });
    return out;
  }
  // Papan nama kosong pada potret tokoh utama: [x, y, lebar] di bidang 640 x 800.
  var PLATES = [[/^you-(2-|3-)?(sipil|toga)$/, null], [/^you-3-psl/, [162.1, 571.5, 85.4]], [/^you-3/, [183.9, 578.3, 90.5]], [/^you/, [185.3, 575.7, 89.4]]];
  // Simpul Pohon Perkara yang namanya berbeda dari kunci tokoh.
  var NODE_FACE = {
    mirah_korban: 'mirah', danakilat: 'danakilat', kobra: 'kobra', merpati: 'merpati', supomo: 'supomo', bupati: 'bupati',
    melinda: 'melinda', gubernur: 'gubernur', galang: 'galang', benny: 'benny', hendarto: 'hendarto', lintang: 'lintang',
    dimas_node: 'dimas', iskandar: 'iskandar', johan: 'johan', hartono: 'hartono', arief: 'arief', wexley: 'wexley',
    kael_intel: 'kael', varga: 'varga', weaver: 'penenun', penenun: 'penenun', endah_hidup: 'endah', kilatdata: 'yudha'
  };
  var SAGA_COVER = ['', 'pasar-subuh', 'smelter', 'bundaran', 'agung-siang', 'istana', 'laut-malam', 'pleno'];

  var clueOf = {};
  Object.keys(CLUE_PHOTOS).forEach(function (photo) {
    CLUE_PHOTOS[photo].split(' ').forEach(function (id) { clueOf['b_' + id] = photo; });
  });
  function isNight(time) {
    var m = /(\d{1,2})\.(\d{2})/.exec(time || '');
    if (m) return +m[1] < 6 || +m[1] >= 18;
    return /malam|dini hari|subuh/i.test(time || '');
  }
  function scene(bg, place, time) {
    for (var i = 0; i < PLACE.length; i += 1) {
      if (PLACE[i][0].test(place || '')) return (isNight(time) && PLACE[i][2]) || PLACE[i][1];
    }
    return FALLBACK[bg] || 'kantor-siang';
  }
  // when: nomor akta, atau bab lengkap bila pakaian dan jabatannya ikut menentukan.
  // ending: kunci akhir cerita selama epilognya dimainkan.
  // place: tempat adegan sekarang, bila sudah berbeda dari tempat pembuka bab.
  function face(key, when, ending, place) {
    var ch = when && typeof when === 'object' ? when : null;
    var act = ch ? ch.act : when || 1;
    var i;
    if (ending && OUTFIT[key] && OUTFIT[key][ending]) return OUTFIT[key][ending];
    for (i = 0; ch && place && i < SPOT_WEAR.length; i += 1) {
      if (SPOT_WEAR[i][0] === key && SPOT_WEAR[i][1] === ch.id && SPOT_WEAR[i][2].test(place)) return SPOT_WEAR[i][3];
    }
    if (ch && OUTFIT[key] && OUTFIT[key][ch.id]) return OUTFIT[key][ch.id];
    if (key === 'you') {
      for (i = 0; ch && i < RANKS.length; i += 1) {
        if (RANKS[i][0].test(ch.echelon || '')) return RANKS[i][1];
      }
      return 'you';
    }
    var list = AGES[key] || [];
    for (i = 0; i < list.length; i += 1) if (act >= list[i][0]) return list[i][1];
    return key;
  }
  function plate(file) {
    for (var i = 0; i < PLATES.length; i += 1) if (PLATES[i][0].test(file)) return PLATES[i][1];
    return null;
  }

  window.VN_MEDIA = {
    scene: scene,
    face: face,
    plate: plate,
    isNight: isNight,
    ages: AGES,
    nodeFace: NODE_FACE,
    sagaCover: SAGA_COVER,
    places: PLACE,
    fallback: FALLBACK,
    clue: function (id) { return clueOf[id] || ''; },
    sceneUrl: function (k) { return 'img/latar/' + k + '.webp'; },
    faceUrl: function (k) { return 'img/tokoh/' + k + '.webp'; },
    thumbUrl: function (k) { return 'img/tokoh/kecil/' + k + '.webp'; },
    clueUrl: function (k) { return 'img/bukti/' + k + '.webp'; }
  };
}());
