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
    [/Rumah Ibu/, 'rumah-jahit'],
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
    'putusan-lama': 'putusan_karsono',
    'halaman-agenda': 'halaman_pertama',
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
  // Tokoh yang menua atau naik pangkat: [mulai akta, berkas potret].
  // Seragam, tanda pangkat, dan tanda jabatan Kejaksaan mengikuti Lampiran I dan II Perja 4/2021.
  var AGES = {
    bagas: [[20, 'bagas-2'], [1, 'bagas']],
    dimas: [[14, 'dimas-4'], [6, 'dimas-3'], [3, 'dimas-2'], [1, 'dimas']],
    endah: [[10, 'endah-2'], [1, 'endah']],
    maya: [[19, 'maya-2'], [1, 'maya']]
  };
  // Potret tokoh utama per jabatan: [pola jabatan bab, berkas]. Pola pertama yang cocok dipakai.
  // Pelaksana tugas tetap memakai lambang jabatan definitifnya.
  var RANKS = [
    [/^Calon Jaksa/, 'you-calon'],
    [/^Jaksa Agung Republik/, 'you-3-ja'],
    [/^Wakil Jaksa Agung|^Pelaksana Tugas Jaksa Agung ·/, 'you-3-waja'],
    [/^Jaksa Agung Muda/, 'you-2-jam'],
    [/^(Direktur|Pelaksana Tugas Jaksa Agung Muda).*Jaksa Utama Madya/, 'you-2-dirdik2'],
    [/^Direktur/, 'you-2-dirdik'],
    [/^Pelaksana Tugas Kepala Kejaksaan Tinggi · Jaksa Utama Muda/, 'you-2-plt'],
    [/^Kepala Kejaksaan Tinggi/, 'you-2-kajati'],
    [/Kejaksaan Tinggi.*Kepulauan Sagara/, 'you-2-sagara'],
    [/Kejaksaan Tinggi/, 'you-2-wakajati'],
    [/^Asisten.*Jaksa Utama Pratama/, 'you-2-aspidsus'],
    [/^Asisten/, 'you-2'],
    [/^Kepala Kejaksaan Negeri/, 'you-kajari'],
    [/· Jaksa Muda ·/, 'you-kasi2'],
    [/^Kepala Seksi/, 'you-kasi'],
    [/^Kepala Subseksi/, 'you-kasubsi'],
    [/· Ajun Jaksa ·/, 'you-ajun']
  ];
  // Pakaian khusus per bab, selebihnya PDH.
  // - Sidang pidana: toga untuk penuntut umum dan advokat.
  // - Perkara anak: tanpa toga dan tanpa atribut kedinasan (Pasal 22 UU 11/2012).
  // - Upacara kenegaraan, kunjungan resmi ke luar negeri, dan pertemuan internasional: PSL dengan
  //   lencana Kejaksaan (Pasal 10 dan 35 PER-002/A/JA/04/2018 jo. Perja 13/2020 dan Perja 4/2021).
  // - Nonaktif, di luar dinas, ditahan, atau purnatugas: tanpa seragam.
  var OUTFIT = {
    you: wear({
      'you-toga': [1152, 1405, 2405],
      'you-sipil': [1151, 1201, 1204, 1252, 1552],
      'you-2-sipil': [4402, 4451, 4403, 4404],
      'you-3-sipil': [5101, 5405, 6351, 7101, 7106, 7306, 7405, 7406],
      'you-3-psl-waja': [5102],
      'you-3-psl': [5401, 6151, 6103, 6301, 6303, 6401, 6402, 6404, 7401, 7451, 7402, 7403]
    }),
    yoga: wear({ 'yoga-sipil': [1151, 1201, 1252] }),
    hadi: wear({ 'hadi-toga': [1405, 3404, 5403] }),
    bantuan: wear({ 'bantuan-toga': [1152] }),
    harun: wear({ 'harun-sipil': [1452] }),
    johan: wear({ 'johan-tahanan': [4404] })
  };
  function wear(map) {
    var out = {};
    Object.keys(map).forEach(function (file) { map[file].forEach(function (id) { out[id] = file; }); });
    return out;
  }
  // Papan nama kosong pada potret tokoh utama: [x, y, lebar, kain?] di bidang 640 x 800.
  var PLATES = [[/^you-calon$/, [185.3, 575.7, 94.5, true]], [/^you-(2-|3-)?(sipil|toga)$/, null], [/^you-3-psl/, [162.1, 571.5, 85.4]], [/^you-3/, [183.9, 578.3, 90.5]], [/^you-2/, [178.6, 586.1, 93.7]], [/^you/, [185.3, 575.7, 89.4]]];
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
  // when: nomor akta, atau bab lengkap bila pakaian dan jabatannya ikut menentukan.
  function face(key, when) {
    var ch = when && typeof when === 'object' ? when : null;
    var act = ch ? ch.act : when || 1;
    var i;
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
