/* Peta gambar JAKSA: latar, potret, dan foto alat bukti di folder img/.
 * Latar dipilih dari nama tempat dan jam bab, bukan dari naskah, jadi bab baru
 * otomatis mendapat latar. Periksa dengan: node scripts/check-media.mjs */
(function () {
  'use strict';

  // [pola nama tempat, latar siang, latar malam]. Aturan pertama yang cocok dipakai.
  var PLACE = [
    [/Musala|Masjid/, 'masjid'],
    [/TPU|Pemakaman/, 'makam'],
    [/Bekas Gedung/, 'bekas-gedung'],
    [/Gudang|Pergudangan/, 'gudang'],
    [/Kotak Deposit/, 'kotak-deposit'],
    [/Tanpa Jendela/, 'arsip-malam'],
    [/Bundaran/, 'bundaran'],
    [/Posko/, 'posko', 'posko-malam'],
    [/Atap/, 'atap'],
    [/Lobi/, 'lobi'],
    [/Kedai Kopi/, 'kedai-pelabuhan'],
    [/Hotel Tua/, 'den-haag'],
    [/Saint Corvin/, 'ruang-tunggu'],
    [/Hotel Nusa/, 'hotel-malam'],
    [/Hotel Delegasi/, 'hotel-kamar'],
    [/Tepi Danau/, 'vila-danau'],
    [/Bukit Pinus/, 'vila-pinus'],
    [/Kanopi Advisory/, 'menara'],
    [/Istana Perdamaian/, 'arbitrase'],
    [/Mahkamah Konstitusi/, 'mahkamah'],
    [/Hakim Agung/, 'ruang-kepala'],
    [/Pengadilan/, 'sidang'],
    [/Bandara/, 'bandara'],
    [/Terminal Waringin/, 'terminal', 'jalan-malam'],
    [/Jalan Lintas|Pelabuhan Lama/, 'jalan-lintas'],
    [/Aster Grey · Palka/, 'kapal-palka'],
    [/Aster Grey/, 'anjungan'],
    [/Ruang Server|Pusat Data|Menara Kilat/, 'server'],
    [/Laboratorium Forensik|Pusat Laboratorium|Badan Siber|PPATK|Analis|Sentra Gakkumdu · Kantor|Mitra Survei|Demonstrasi/, 'analisis'],
    [/Lorong|Lantai Paviliun/, 'rs-lorong'],
    [/Identifikasi|Pusat Nasional · Laboratorium/, 'rs-lab'],
    [/RSUD|Rumah Sakit/, 'rs-kamar'],
    [/Lapas/, 'blok-sel'],
    [/Rutan|Rumah Tahanan/, 'tahanan'],
    [/Pemeriksaan|Ruang Saksi|Pengawasan/, 'periksa'],
    [/Pasar/, 'pasar-siang', 'pasar-subuh'],
    [/Muara Kampung/, 'muara'],
    [/Koperasi Nelayan|Dermaga Kayu|Dermaga Patroli/, 'dermaga-malam'],
    [/Laut |Selat /, 'laut-malam'],
    [/Pasir Putih/, 'pesisir'],
    [/Pelabuhan|Muara Sagara/, 'pelabuhan', 'pelabuhan-malam'],
    [/Balai/, 'balai-desa'],
    [/^Desa/, 'desa-siang'],
    [/Kawasan Industri/, 'smelter'],
    [/Kos Jaksa|Kamar Kos/, 'kos'],
    [/Fotokopi/, 'jalan-malam'],
    [/Rumah Makan/, 'warung'],
    [/Rumah Dinas Jaksa Agung/, 'agung-malam'],
    [/Rumah Dinas Gubernur|Pendopo/, 'pendopo'],
    [/Rumah Dinas Kajari|Rumah Tono/, 'rumah-malam'],
    [/Rumah Bu Ratih|Rumah Dinas|Kediaman|Apartemen|Rumah Aman/, 'ruang-keluarga'],
    [/DPR/, 'parlemen'],
    [/Istana Wakil|Ruang Kerja (Presiden|Mensesneg)/, 'istana-malam'],
    [/Istana/, 'istana', 'istana-malam'],
    [/Ruang Tunggu Pimpinan|Perundingan/, 'ruang-tunggu'],
    [/Pleno|Konferensi Tingkat|Forum Integritas/, 'pleno'],
    [/Ruang Perang|Ruang Krisis|Tim Simpang Lima/, 'ruang-perang'],
    [/Gedung Bundar.*(Rapat|Tim|Gelar|Video|Kajian)/, 'rapat-agung'],
    [/Aula/, 'aula'],
    [/Gedung Bundar|Kejaksaan Agung/, 'agung-siang', 'agung-malam'],
    [/Barang Bukti|Arsip|Penelitian Berkas|Perlintasan|Yayasan/, 'arsip-siang', 'arsip-malam'],
    [/Kejati|Polda|Bank Karya|Dirjen|Merah Putih|Bupati/, 'tinggi-siang', 'tinggi-malam'],
    [/Halaman/, 'halaman'],
    [/Kepala Kejaksaan Negeri|Ruang Kajari/, 'ruang-kepala'],
    [/Rapat|Gelar|Restoratif|Proyektor|Gakkumdu/, 'ruang-rapat', 'kantor-malam'],
    [/Kejari|Polres|Kantor|Agen/, 'kantor-siang', 'kantor-malam']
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
    'buku-besar': 'buku_rapi buku_kas_tono buku_darsa',
    'timbangan': 'timbangan',
    'buku-tulis': 'buku_utang buku_pakde',
    'kalender': 'tanggal_banjir jadwal_fajar',
    'kesaksian': 'kesaksian_laras pengakuan_dimas rekaman_wibisono jalan_merdeka bagas_jc satu_suara',
    'tes-lab': 'urine_negatif',
    'ponsel': 'chat_jarot johan_pesan ponsel_lapas',
    'rekening': 'va_danakilat kobra_ganda tunas_koperasi rekening_diam jm_aliran meridian_trust garda_corvin',
    'log-layar': 'login_rio log_akses api_skor',
    'identitas': 'paspor_rio',
    'laptop-bukti': 'hash_arisan email_kael deepfake_sumber',
    'tagihan': 'pinjol_palsu daftar_penunggak racun_kanopi',
    'tato': 'kobra_tato',
    'merpati': 'surat_merpati merpati_sebelas',
    'tanda-tangan': 'ttd_tempel',
    'faktur': 'invoice_tunas pkdd_kemuning',
    'akta': 'akta_tunas akta_berkah ajb_mati',
    'resi': 'merpati_jejak',
    'flashdisk': 'flashdisk_sari usb_endah',
    'kapal-nelayan': 'kapal_hantu',
    'utang': 'utang_rusli',
    'tongkang': 'tongkang_snp',
    'sampel-air': 'sampel_independen lab_palsu',
    'autopsi': 'autopsi dvi_ragu',
    'bagan-saham': 'saham_snp yayasan_wiratama halcyon_induk tujuh_perwalian',
    'kartu-akses': 'garda_sarmin',
    'warkah': 'warkah_hilang',
    'papan-jaringan': 'tunas_jaringan peta_tunas papan_faksi',
    'dua-ponsel': 'reza_bocor bw_baskara',
    'uang': 'uang_mesin',
    'kotak-berkas': 'dokumen_baskara pola_baskara',
    'peta-lahan': 'hgu_kemuning',
    'dompet-digital': 'topup_kilatpay sumber_topup',
    'swafoto': 'data_danakilat',
    'server-bukti': 'server_kilat server_cadangan',
    'memo': 'memo_rudy perintah_weaver',
    'foto-lapangan': 'foto_tiara kurir_tempel',
    'gps': 'truk_gps',
    'tenda': 'tenda_dijual',
    'yayasan': 'yayasan_tunas',
    'pelat-kapal': 'kapal_sama pelat_lintang',
    'buku-nakhoda': 'buku_nakhoda',
    'sandi': 'sandi_aswas catatan_makelar',
    'lelang': 'lelang_atur jaminan_tunas',
    'batch': 'bahan_peledak',
    'ransel': 'tas_ditanam',
    'jam': 'jam_galang',
    'target': 'target_kedua',
    'perekam': 'rekaman_gubernur rekaman_paulus rekaman_dewan',
    'paket': 'sipir_kurir',
    'kripto': 'dompet_kripto corvin_custody',
    'manifes': 'mirror_data rekom_hendarto pasir_kuarsa',
    'kapal-kargo': 'kapal_lintang kapal_sewa',
    'audio': 'sadap_teddy utusan_kejaksaan suara_penenun',
    'amplop': 'teddy_pelanggan',
    'kirana': 'kirana_merpati',
    'indeks': 'indeks_am',
    'cermin': 'proyek_cermin lumen_data',
    'arsip-merah': 'arsip_merah arief_diperas',
    'kotak-suara': 'pemilu_lalu kontrak_cakra benih_kemuning',
    'kunci-usb': 'kunci_kanopi',
    'draf': 'draf_medis pasal_sembilan',
    'infus': 'infus_diganti perintah_lukas',
    'nota': 'kanopi_nota dua_bendera',
    'paspor': 'brenner_paspor paspor_elena',
    'peta-dunia': 'pilot_tiga',
    'arbitrase': 'wexley_kanopi suap_perisai',
    'kabel': 'arus_selatan',
    'penyadap': 'penyadap_kabel',
    'dosir': 'kael_intel',
    'diska': 'folder_dewan',
    'satelit': 'dua_tujuan',
    'perwalian': 'weaver_trust agen_t114',
    'kode': 'lumen_kode',
    'dna': 'dna_berbeda',
    'kartu-pegawai': 'korban_sumarni',
    'menara-sinyal': 'ponsel_lokasi',
    'hibah': 'hibah_delegasi',
    'kunci-kuno': 'kunci_penenun',
    'dokumen-niat': 'dokumen_niat',
    'podium': 'kesaksian_pleno'
  };
  // Tokoh yang menua: [mulai akta, berkas potret].
  var AGES = {
    you: [[21, 'you-3'], [11, 'you-2'], [1, 'you']],
    bagas: [[20, 'bagas-2'], [1, 'bagas']]
  };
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
    return /malam/i.test(time || '');
  }
  function scene(bg, place, time) {
    for (var i = 0; i < PLACE.length; i += 1) {
      if (PLACE[i][0].test(place || '')) return (isNight(time) && PLACE[i][2]) || PLACE[i][1];
    }
    return FALLBACK[bg] || 'kantor-siang';
  }
  function face(key, act) {
    var list = AGES[key];
    if (!list) return key;
    for (var i = 0; i < list.length; i += 1) if ((act || 1) >= list[i][0]) return list[i][1];
    return key;
  }

  window.VN_MEDIA = {
    scene: scene,
    face: face,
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
