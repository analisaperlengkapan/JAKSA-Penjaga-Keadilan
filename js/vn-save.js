/* Migrasi jejak keputusan simpanan JAKSA.
 * Jejak lama menyimpan nomor bab, indeks keputusan, dan indeks opsi. Indeks itu
 * bergeser ketika naskah menyisipkan keputusan di depannya, sehingga riwayat dan
 * tombol Ulangi bisa menunjuk pilihan yang salah. Setiap keputusan dan opsi kini
 * juga dicatat dengan ID isi (qid/oid) yang tidak bergantung pada posisinya. */
(function () {
  'use strict';

  var LAYOUT = 2;
  var CHOICE_ID = 13;
  var OPTION_ID = 14;
  var FLAG_COUNT = 8;
  // Cabang yang dulu bisa dimasuki tanpa syarat ini. Pemain yang sedang berada di
  // dalamnya tanpa penandanya dipindahkan ke bab sesudahnya.
  var CLOSED = { 5352: { needs: 'kirana_saksi', next: 5305 } };
  // Build 12.9.1 dan 12.9.0: enam bab di bawah belum punya keputusan pembukanya.
  var LEGACY_BUILD = '7c9ad488d06a';
  var INSERTED = { 5302: 1, 5402: 1, 6205: 1, 6403: 1, 7201: 1, 7203: 1 };
  // Pertanyaan dan opsi yang kalimatnya ditulis ulang tanpa mengubah maksud, poin, dan
  // penandanya. ID ikut isi, jadi jejak lama diarahkan ke ID yang sekarang.
  // - 1100: pagi pelantikan menjadi pagi keberangkatan ke Badiklat (pelantikan pindah ke 1003).
  // - 4401: penonaktifan menjadi pembebastugasan sementara (PP 46/2026).
  // - Sisanya: jumlah tahun, jabatan, dan jam yang dicocokkan dengan garis waktu cerita.
  var RENAMED = {
    fbbf69e5a7: '301fb3e9a7',
    daea5cf102: 'a82cf19514', d405f50f24: '6c2777c07b', '3f5510d5c3': 'ee72866cba', '243a8048ca': 'd0b56b1b81',
    '97f14bc7cc': '7ae05eba08',
    'e64aad07f7': 'da969c571f', 'def00ae49c': '72e53b92bc', 'e19107ca93': '20c99f083f', 'f0cc675437': '6465e28a55',
    '57125d3cef': '6f839f3203', '0c3097d6aa': '0022b22bd3', '027264e9dc': '0e8ebff5aa', '61ef915c74': '56c5a91f7e',
    '14c6e9a428': '94a523a2ae', '197e0c8365': '8bb6177c13', '8d28bbfe78': '1014e476aa', '158f942f00': '0c5f78e6aa',
    '3b65094ac9': 'd830f1e9c0', '1a5da6f856': '70a8a07487', '5ef06bd3b4': '2ce2fe30cb', '5459f954a2': 'ae23a183ff'
  };
  // Sidik aturan 4401 ikut bergeser karena ID opsinya; akibat setiap pilihannya sama. Bab 1100
  // sengaja tidak ada di sini: adegannya berubah, jadi pemain di dalamnya mengulang bab itu.
  var SAME_LOGIC = { fea2816b93: 'c2f5782b36' };
  // Susunan dan akibat keputusan tiap bab pada build yang simpanannya belum membawa sidik
  // bab (ch.rules di js/vn-data.js). Bab yang hanya disunting kalimatnya tetap cocok, jadi
  // jawaban di bab aktif tidak dibuang. Bab 1100 sengaja tidak ada: adegannya ditulis ulang.
  var LEGACY_RULES = {
    '7c9ad488d06a': {
      1101: '8015b2aede', 1102: '36eabbafa7', 1103: '27b14bd613', 1151: 'f10a73d392', 1152: '89202635e2', 1104: 'dad1fac105',
      1105: '5f7a97dca2', 1201: 'df5a3146a3', 1202: '8a0374cfea', 1203: 'b17b0567c8', 1251: '7e70440338', 1252: '7a4b70ab4d',
      1204: '3cb2c4298f', 1205: '2161f6d2f5', 1301: '10de019898', 1302: '55b542749b', 1303: '06f88ad4e9', 1351: 'ce87419e0b',
      1304: '1840c49f69', 1305: '8a90125ab0', 1401: '27fc127988', 1402: '3c9a0db3f8', 1452: '5a78668d1f', 1403: 'f904f8d7c3',
      1451: '267746d334', 1404: 'd073a54473', 1405: 'd7007896e9', 1406: '4736917783', 1501: 'b0e378ee8f', 1502: '90131f81ff',
      1551: 'f2bee9371c', 1503: 'b4c7176a09', 1552: '2b2fc56177', 1504: '6607310cf8', 1505: '4541ba6fd9', 2101: '6ab6cc2330',
      2102: '80e3813212', 2103: 'b9df3956cb', 2151: '44ded94339', 2104: '8bd1a3aa7b', 2105: 'e6fc22f8bc', 2201: '8e018fe4c3',
      2202: '1b615d9689', 2203: 'd03934416b', 2251: '4503061c93', 2204: '0170a7b402', 2205: '82c00dd384', 2301: '4fb90eec5f',
      2302: '6bf41f3139', 2351: 'daaedb2c25', 2303: '915976ac37', 2304: '3c4176a542', 2305: '2920063138', 2401: 'ba9edfb50e',
      2402: '345982919a', 2451: '783eec684f', 2403: '41360b36b1', 2404: 'ae626a114a', 2452: '44f70dd76f', 2405: '7af3433160',
      2406: 'd4ad2ac99f', 2501: 'c01cef74b2', 2502: 'ee12c61903', 2551: 'a93065dadc', 2503: '3dd57bae10', 2552: '04e30e8151',
      2553: 'c9c7c222dd', 2504: '2c2e2db1c3', 2554: 'fc7bb3b7c3', 2505: '91ad3bd63c', 3101: '7d387fb5db', 3102: 'd119223183',
      3103: 'b1d7b30156', 3151: 'e6407f558b', 3104: 'f786de628e', 3105: '451b2e0641', 3201: '9b84301d71', 3202: '8254da7b92',
      3203: '8686d55b8c', 3251: 'e1ea6e87c8', 3204: 'ab22c3e6df', 3206: '749b0472f3', 3601: 'a10fba1772', 3602: '5bb2834b65',
      3651: '25b5daa312', 3603: 'aa2f5ee13b', 3604: 'dcc8ab0eab', 3652: 'e819156f98', 3653: '60ef83080b', 3605: 'a795c0da47',
      3606: 'a42e571ab0', 3607: 'fefd6a6240', 3205: 'a0a71b3692', 3300: '3f5d9102cc', 3301: 'dbe8e9360c', 3302: 'a20d59d798',
      3351: 'e99a5991f2', 3303: 'ccdeab6ac5', 3304: 'cfd8ff6f5a', 3305: '7d40d74b9c', 3401: 'b0d06c4b49', 3402: '2c1db6c630',
      3452: '4eb47b3298', 3403: '3bc1ee97bb', 3404: '114365b0a0', 3405: '4a66fe667a', 3501: '686318c652', 3502: '6b7fb32f18',
      3551: 'b5931dbb9f', 3552: 'd937b13bd1', 3503: '428cd0659d', 3504: '6fcd5c7055', 3505: '4f355e2dbb', 4101: 'a3e2d2dce3',
      4102: '82d3bdf879', 4151: '9c93d90c01', 4103: 'e4e4a7aad1', 4104: 'c862384eb1', 4105: '076aabc160', 4201: '248b6c9a92',
      4251: '585fac253c', 4202: '5965fa2906', 4203: '59a2a70d81', 4204: 'a03aee7d9e', 4301: '5c9d12b85d', 4302: 'aa3ee71a5f',
      4351: '83c827524f', 4352: 'cf53421c03', 4353: 'e06f474acc', 4303: '83c7d6ef67', 4304: 'f77f585e9d', 4401: 'fe2a48546e',
      4402: '8d3d79358c', 4451: '939f3078a0', 4403: 'be4cf0445a', 4404: 'b34ad86819', 4405: 'daea6e39ce', 5101: 'add308fe70',
      5151: '39794819cf', 5102: 'd79e5f07c2', 5103: '776d51fa6a', 5104: '24ce5fcd6d', 5105: '981b543e99', 5201: '6ac9f292b9',
      5202: '4a829ff77f', 5251: '6c265669fc', 5252: '3b2b973603', 5253: 'c53f1f2978', 5203: '3dcb9aff86', 5204: '0c6142d2ac',
      5205: 'b6029ba20d', 5301: '6a8eb78266', 5302: '7bc70ad1e2', 5351: 'bf9f684cbb', 5303: '2c1b8c6c87', 5304: '9869335018',
      5352: '1bdc248d49', 5305: '89a651a9e1', 5401: 'bef0f16e58', 5402: 'c33acf3b76', 5451: '3807d45895', 5403: 'f8c48644b0',
      5404: '4da22631fc', 5405: 'baa32f35c7', 6100: 'c41308a749', 6101: 'cef47fda59', 6102: '6b84a92edf', 6151: 'e87529e143',
      6103: '3cb47d318c', 6104: 'bc700ac08f', 6105: 'ec3980a205', 6201: 'dc5e756a6a', 6202: 'e597d3bea3', 6251: '8476c55d79',
      6203: 'fa292b9dd7', 6204: '02e747b574', 6205: 'c519685984', 6301: '2652360a45', 6302: 'a338d52b58', 6303: 'fdbbe72055',
      6351: 'abe9c1c560', 6304: '3c8509fec9', 6352: 'b0dc51dce6', 6353: '326392ca01', 6305: '0e5f7b0b90', 6401: 'e21ba9d961',
      6402: 'd1bf4a0dbc', 6403: '13ee2aefb6', 6451: '8f833e1ce1', 6404: 'a0ed107845', 6405: '5bbdf2204d', 7101: '579f3128cd',
      7102: '263e59f9cf', 7103: '7143d6c075', 7104: '728fb8d517', 7151: '2de3902367', 7105: '5b102ffbe4', 7106: 'e30c674a60',
      7201: '844cb538b3', 7202: '603ad95328', 7203: '260c18459a', 7251: '49a933377d', 7204: '9e374718c4', 7301: '9957815220',
      7352: 'b9560cee48', 7302: '91666d9c99', 7351: 'f83792ffc0', 7303: 'a03781f114', 7304: '0ea9d54c3d', 7353: '45f88810be',
      7305: '14c3c9139a', 7306: '846e9f2c00', 7401: 'b5d83113f2', 7451: '64482a39ab', 7402: '036197e2ec', 7403: '3cf6bf70fb',
      7404: 'a529853ad2', 7405: '732187ff7f', 7406: '4408899ce2'
    },
    'e839333e4241': {
      1101: '8015b2aede', 1102: '36eabbafa7', 1103: '27b14bd613', 1151: 'f10a73d392', 1152: '89202635e2', 1104: 'dad1fac105',
      1105: '5f7a97dca2', 1201: 'df5a3146a3', 1202: '8a0374cfea', 1203: 'b17b0567c8', 1251: '7e70440338', 1252: '7a4b70ab4d',
      1204: '3cb2c4298f', 1205: '2161f6d2f5', 1301: '10de019898', 1302: '55b542749b', 1303: '06f88ad4e9', 1351: 'ce87419e0b',
      1304: '1840c49f69', 1305: '8a90125ab0', 1401: '27fc127988', 1402: '3c9a0db3f8', 1452: '5a78668d1f', 1403: 'f904f8d7c3',
      1451: '267746d334', 1404: 'd073a54473', 1405: 'd7007896e9', 1406: '4736917783', 1501: 'b0e378ee8f', 1502: '90131f81ff',
      1551: 'f2bee9371c', 1503: 'b4c7176a09', 1552: '2b2fc56177', 1504: '6607310cf8', 1505: '4541ba6fd9', 2101: '6ab6cc2330',
      2102: '80e3813212', 2103: 'b9df3956cb', 2151: '44ded94339', 2104: '8bd1a3aa7b', 2105: 'e6fc22f8bc', 2201: '8e018fe4c3',
      2202: '1b615d9689', 2203: 'd03934416b', 2251: '4503061c93', 2204: '0170a7b402', 2205: '82c00dd384', 2301: '4fb90eec5f',
      2302: '6bf41f3139', 2351: 'daaedb2c25', 2303: '915976ac37', 2304: '3c4176a542', 2305: '2920063138', 2401: '26a1e4c6d5',
      2402: '345982919a', 2451: '783eec684f', 2403: '41360b36b1', 2404: 'aab90e3826', 2452: '643931ebba', 2405: '7af3433160',
      2406: 'd4ad2ac99f', 2501: 'c01cef74b2', 2502: 'ee12c61903', 2551: 'a93065dadc', 2503: '3dd57bae10', 2552: '04e30e8151',
      2553: 'c9c7c222dd', 2504: '2c2e2db1c3', 2554: 'fc7bb3b7c3', 2505: '91ad3bd63c', 3101: '7d387fb5db', 3102: 'd119223183',
      3103: 'b1d7b30156', 3151: '7857bff2ac', 3104: 'f786de628e', 3105: '451b2e0641', 3201: '9b84301d71', 3202: '8254da7b92',
      3203: '8686d55b8c', 3251: '81193b2a97', 3204: 'ab22c3e6df', 3206: '749b0472f3', 3601: 'a10fba1772', 3602: '5bb2834b65',
      3651: '25b5daa312', 3603: 'aa2f5ee13b', 3604: 'dcc8ab0eab', 3652: 'e819156f98', 3653: '60ef83080b', 3605: 'a795c0da47',
      3606: 'a42e571ab0', 3607: 'fefd6a6240', 3205: 'a0a71b3692', 3300: '3f5d9102cc', 3301: 'dbe8e9360c', 3302: 'a20d59d798',
      3351: 'e99a5991f2', 3303: 'ccdeab6ac5', 3304: 'cfd8ff6f5a', 3305: '7d40d74b9c', 3401: 'b0d06c4b49', 3402: '867ee90887',
      3452: '0f8b613be2', 3403: '3bc1ee97bb', 3404: '114365b0a0', 3405: '4a66fe667a', 3501: '686318c652', 3502: '6b7fb32f18',
      3551: 'b5931dbb9f', 3552: 'd937b13bd1', 3503: '428cd0659d', 3504: '6fcd5c7055', 3505: '4f355e2dbb', 4101: 'a3e2d2dce3',
      4102: '82d3bdf879', 4151: '9c93d90c01', 4103: 'e4e4a7aad1', 4104: 'c862384eb1', 4105: '076aabc160', 4201: '248b6c9a92',
      4251: '441d43f4b0', 4202: '5965fa2906', 4203: '59a2a70d81', 4204: 'a03aee7d9e', 4301: '5c9d12b85d', 4302: 'aa3ee71a5f',
      4351: '83c827524f', 4352: 'cf53421c03', 4353: 'e06f474acc', 4303: '83c7d6ef67', 4304: 'f77f585e9d', 4401: 'fe2a48546e',
      4402: '8d3d79358c', 4451: '939f3078a0', 4403: 'be4cf0445a', 4404: 'b34ad86819', 4405: 'daea6e39ce', 5101: 'add308fe70',
      5151: '39794819cf', 5102: 'd79e5f07c2', 5103: '776d51fa6a', 5104: '24ce5fcd6d', 5105: '981b543e99', 5201: '6ac9f292b9',
      5202: '4a829ff77f', 5251: '6c265669fc', 5252: '3b2b973603', 5253: 'c53f1f2978', 5203: '3dcb9aff86', 5204: '0c6142d2ac',
      5205: 'b6029ba20d', 5301: '6a8eb78266', 5302: '88c27da606', 5351: 'bf9f684cbb', 5303: '2c1b8c6c87', 5304: '9869335018',
      5352: '1bdc248d49', 5305: '89a651a9e1', 5401: 'bef0f16e58', 5402: '28330dab13', 5451: '3807d45895', 5403: 'f8c48644b0',
      5404: '4da22631fc', 5405: 'baa32f35c7', 6100: 'c41308a749', 6101: 'cef47fda59', 6102: '6b84a92edf', 6151: 'e87529e143',
      6103: '3cb47d318c', 6104: 'bc700ac08f', 6105: 'ec3980a205', 6201: 'dc5e756a6a', 6202: 'e597d3bea3', 6251: '8476c55d79',
      6203: 'fa292b9dd7', 6204: '02e747b574', 6205: 'e34d9f9a56', 6301: '2652360a45', 6302: 'a338d52b58', 6303: 'fdbbe72055',
      6351: 'abe9c1c560', 6304: '3c8509fec9', 6352: 'b0dc51dce6', 6353: '326392ca01', 6305: '0e5f7b0b90', 6401: 'e21ba9d961',
      6402: 'd1bf4a0dbc', 6403: '9a68bfdc15', 6451: '8f833e1ce1', 6404: 'a0ed107845', 6405: '5bbdf2204d', 7101: '579f3128cd',
      7102: '263e59f9cf', 7103: '7143d6c075', 7104: '728fb8d517', 7151: '2de3902367', 7105: '5b102ffbe4', 7106: 'e30c674a60',
      7201: '0f8f329715', 7202: '603ad95328', 7203: '0982f4e1b5', 7251: '49a933377d', 7204: '9e374718c4', 7301: '9957815220',
      7352: 'b9560cee48', 7302: '91666d9c99', 7351: 'f83792ffc0', 7303: 'a03781f114', 7304: '0ea9d54c3d', 7353: '45f88810be',
      7305: '14c3c9139a', 7306: '846e9f2c00', 7401: 'b5d83113f2', 7451: '64482a39ab', 7402: '036197e2ec', 7403: '3cf6bf70fb',
      7404: 'a529853ad2', 7405: '732187ff7f', 7406: '4408899ce2'
    },
    'defd75fefa91': {
      1101: '8015b2aede', 1102: '36eabbafa7', 1103: '27b14bd613', 1151: 'f10a73d392', 1152: '89202635e2', 1104: 'dad1fac105',
      1105: '5f7a97dca2', 1201: 'df5a3146a3', 1202: '8a0374cfea', 1203: 'b17b0567c8', 1251: '7e70440338', 1252: '7a4b70ab4d',
      1204: '3cb2c4298f', 1205: '2161f6d2f5', 1301: '10de019898', 1302: '55b542749b', 1303: '06f88ad4e9', 1351: 'ce87419e0b',
      1304: '1840c49f69', 1305: '8a90125ab0', 1401: '27fc127988', 1402: '3c9a0db3f8', 1452: '5a78668d1f', 1403: 'f904f8d7c3',
      1451: '267746d334', 1404: 'd073a54473', 1405: 'd7007896e9', 1406: '4736917783', 1501: 'b0e378ee8f', 1502: '90131f81ff',
      1551: 'f2bee9371c', 1503: 'b4c7176a09', 1552: '2b2fc56177', 1504: '6607310cf8', 1505: '4541ba6fd9', 2101: '6ab6cc2330',
      2102: '80e3813212', 2103: 'b9df3956cb', 2151: '44ded94339', 2104: '8bd1a3aa7b', 2105: 'e6fc22f8bc', 2201: '8e018fe4c3',
      2202: '1b615d9689', 2203: 'd03934416b', 2251: '4503061c93', 2204: '0170a7b402', 2205: '82c00dd384', 2301: '4fb90eec5f',
      2302: '6bf41f3139', 2351: 'daaedb2c25', 2303: '915976ac37', 2304: '3c4176a542', 2305: '2920063138', 2401: '26a1e4c6d5',
      2402: '345982919a', 2451: '783eec684f', 2403: '41360b36b1', 2404: 'aab90e3826', 2452: '643931ebba', 2405: '7af3433160',
      2406: 'd4ad2ac99f', 2501: 'c01cef74b2', 2502: 'ee12c61903', 2551: 'a93065dadc', 2503: '3dd57bae10', 2552: '04e30e8151',
      2553: 'c9c7c222dd', 2504: '2c2e2db1c3', 2554: 'fc7bb3b7c3', 2505: '91ad3bd63c', 3101: '7d387fb5db', 3102: 'd119223183',
      3103: 'b1d7b30156', 3151: '7857bff2ac', 3104: 'f786de628e', 3105: '451b2e0641', 3201: '9b84301d71', 3202: '8254da7b92',
      3203: '8686d55b8c', 3251: '81193b2a97', 3204: 'ab22c3e6df', 3206: '749b0472f3', 3601: 'a10fba1772', 3602: '5bb2834b65',
      3651: '25b5daa312', 3603: 'aa2f5ee13b', 3604: 'dcc8ab0eab', 3652: 'e819156f98', 3653: '60ef83080b', 3605: 'a795c0da47',
      3606: 'a42e571ab0', 3607: 'fefd6a6240', 3205: 'a0a71b3692', 3300: '3f5d9102cc', 3301: 'dbe8e9360c', 3302: 'a20d59d798',
      3351: 'e99a5991f2', 3303: 'ccdeab6ac5', 3304: 'cfd8ff6f5a', 3305: '7d40d74b9c', 3401: 'b0d06c4b49', 3402: '867ee90887',
      3452: '0f8b613be2', 3403: '3bc1ee97bb', 3404: '114365b0a0', 3405: '4a66fe667a', 3501: '686318c652', 3502: '6b7fb32f18',
      3551: 'b5931dbb9f', 3552: 'd937b13bd1', 3503: '428cd0659d', 3504: '6fcd5c7055', 3505: '4f355e2dbb', 4101: 'a3e2d2dce3',
      4102: '82d3bdf879', 4151: '9c93d90c01', 4103: 'e4e4a7aad1', 4104: 'c862384eb1', 4105: '076aabc160', 4201: '248b6c9a92',
      4251: '441d43f4b0', 4202: '5965fa2906', 4203: '59a2a70d81', 4204: 'a03aee7d9e', 4301: '5c9d12b85d', 4302: 'aa3ee71a5f',
      4351: '83c827524f', 4352: 'cf53421c03', 4353: 'e06f474acc', 4303: '83c7d6ef67', 4304: 'f77f585e9d', 4401: 'fe2a48546e',
      4402: '8d3d79358c', 4451: '939f3078a0', 4403: 'be4cf0445a', 4404: 'b34ad86819', 4405: 'daea6e39ce', 5101: 'add308fe70',
      5151: '39794819cf', 5102: 'd79e5f07c2', 5103: '776d51fa6a', 5104: '24ce5fcd6d', 5105: '981b543e99', 5201: '6ac9f292b9',
      5202: '4a829ff77f', 5251: '6c265669fc', 5252: '3b2b973603', 5253: 'c53f1f2978', 5203: '3dcb9aff86', 5204: '0c6142d2ac',
      5205: 'b6029ba20d', 5301: '6a8eb78266', 5302: '88c27da606', 5351: 'bf9f684cbb', 5303: '2c1b8c6c87', 5304: '9869335018',
      5352: '1bdc248d49', 5305: '89a651a9e1', 5401: 'bef0f16e58', 5402: '28330dab13', 5451: '3807d45895', 5403: 'f8c48644b0',
      5404: '4da22631fc', 5405: 'baa32f35c7', 6100: 'c41308a749', 6101: 'cef47fda59', 6102: '6b84a92edf', 6151: 'e87529e143',
      6103: '3cb47d318c', 6104: 'bc700ac08f', 6105: 'ec3980a205', 6201: 'dc5e756a6a', 6202: 'e597d3bea3', 6251: '8476c55d79',
      6203: 'fa292b9dd7', 6204: '02e747b574', 6205: 'e34d9f9a56', 6301: '2652360a45', 6302: 'a338d52b58', 6303: 'fdbbe72055',
      6351: 'abe9c1c560', 6304: '3c8509fec9', 6352: 'b0dc51dce6', 6353: '326392ca01', 6305: '0e5f7b0b90', 6401: 'e21ba9d961',
      6402: 'd1bf4a0dbc', 6403: 'bc9fcbac7b', 6451: '8f833e1ce1', 6404: 'a0ed107845', 6405: '5bbdf2204d', 7101: '579f3128cd',
      7102: '263e59f9cf', 7103: '7143d6c075', 7104: '728fb8d517', 7151: '2de3902367', 7105: '5b102ffbe4', 7106: 'e30c674a60',
      7201: '0f8f329715', 7202: '603ad95328', 7203: '0982f4e1b5', 7251: '49a933377d', 7204: '9e374718c4', 7301: '9957815220',
      7352: 'b9560cee48', 7302: '91666d9c99', 7351: 'f83792ffc0', 7303: 'a03781f114', 7304: '0ea9d54c3d', 7353: '45f88810be',
      7305: '14c3c9139a', 7306: '846e9f2c00', 7401: 'b5d83113f2', 7451: '64482a39ab', 7402: '036197e2ec', 7403: '3cf6bf70fb',
      7404: 'a529853ad2', 7405: '732187ff7f', 7406: '4408899ce2'
    }
  };

  function choicesOf(ch) { return ch && ch.choices || []; }

  // Sidik isi epilog, terpisah dari sidik bab. Dipakai untuk memastikan
  // penambahan atau penulisan ulang dialog tidak melewati baris baru.
  function epilogueSignature(ending) {
    var beats = ending && ending.epilogue || [];
    var text = (ending && ending.id || '') + '\u0000';
    for (var i = 0; i < beats.length; i += 1) {
      var b = beats[i] || {};
      text += [b.who || '', b.text || '', b.place || '', b.time || '', b.show || '', b.via || ''].join('\u0001') + '\u0002';
    }
    var h = 2166136261;
    for (var j = 0; j < text.length; j += 1) {
      h ^= text.charCodeAt(j);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  // Saat epilog diulang, catatan dialog epilog yang sudah dibaca juga harus
  // dibuang supaya Riwayat Bacaan tidak menampilkan dialog yang sama dua kali.
  function trimEpilogueLog(s) {
    var log = s.log;
    if (!Array.isArray(log)) return;
    var cut = log.length;
    while (cut > 0 && log[cut - 1] && log[cut - 1].k === 'epi') cut -= 1;
    var removed = log.length - cut;
    if (!removed) return;
    log.length = cut;
    s.logTotal = Math.max(0, (typeof s.logTotal === 'number' ? s.logTotal : 0) - removed);
  }

  // Build yang tidak dikenal belum terbukti tidak berubah, jadi bab aktifnya
  // lebih aman dipulihkan daripada melanjutkan dengan penanda yang mungkin hilang.
  function chapterChanged(build, ch) {
    if (!build || !ch || !ch.rules) return true;
    var map = LEGACY_RULES[build];
    return !map || map[ch.id] !== ch.rules;
  }

  function findIndex(list, key, field, fallback) {
    if (!key) return fallback;
    for (var i = 0; i < list.length; i += 1) if (list[i][field] === key) return i;
    return fallback;
  }

  // Keputusan dan opsi yang dirujuk satu entri jejak, dicari lewat ID lebih dulu.
  function resolve(t, byId) {
    var ch = t && byId[t[0]];
    if (!ch) return null;
    var choices = choicesOf(ch);
    var ci;
    if (t[CHOICE_ID]) {
      ci = findIndex(choices, t[CHOICE_ID], 'qid', -1);
      if (ci < 0) return null;
    } else ci = t[1];
    var choice = choices[ci];
    if (!choice) return null;
    var options = choice.options || [];
    var oi;
    if (t[OPTION_ID]) {
      oi = findIndex(options, t[OPTION_ID], 'oid', -1);
      if (oi < 0) return null;
    } else oi = t[2];
    var opt = options[oi];
    if (!opt) return null;
    return { ch: ch, choice: choice, opt: opt, decision: ci, option: oi };
  }

  // Jejak baru punya qid/oid; jejak lama hanya indeks, jadi tidak boleh dipakai
  // untuk mempertahankan kursor saat sidik bab berubah.
  function hasStableTrailIds(s) {
    var trail = Array.isArray(s.trail) ? s.trail : [];
    for (var i = 0; i < trail.length; i += 1) {
      if (!Array.isArray(trail[i]) || !trail[i][CHOICE_ID] || !trail[i][OPTION_ID]) return false;
    }
    return true;
  }

  function flagsEnd(s, n) {
    for (var i = n + 1; i < s.trail.length; i += 1) {
      var t = s.trail[i];
      if (Array.isArray(t) && typeof t[FLAG_COUNT] === 'number') return Math.min(t[FLAG_COUNT], s.flags.length);
    }
    return s.flags.length;
  }

  // Versi baru bisa menambah penanda pada opsi yang sudah pernah dipilih. Penanda itu
  // dipasang tepat di batas keputusannya, dan batas keputusan sesudahnya ikut digeser,
  // supaya Ulangi dan pemulihan bab membuangnya di titik yang benar. Simpanan yang
  // sudah lengkap tidak berubah.
  function backfillFlags(s, picked) {
    if (!Array.isArray(s.flags)) return;
    picked.forEach(function (opt, n) {
      (opt && opt.flags || []).forEach(function (flag) {
        var end = flagsEnd(s, n);
        var at = s.flags.indexOf(flag);
        if (at !== -1 && at < end) return;
        if (at !== -1) s.flags.splice(at, 1);
        s.flags.splice(end, 0, flag);
        for (var i = n + 1; i < s.trail.length; i += 1) {
          var t = s.trail[i];
          if (Array.isArray(t) && typeof t[FLAG_COUNT] === 'number' && (at === -1 || t[FLAG_COUNT] <= at)) t[FLAG_COUNT] += 1;
        }
      });
    });
  }

  function migrate(s, byId) {
    if (!Array.isArray(s.trail)) s.trail = [];
    s.trail.forEach(function (t) {
      if (!Array.isArray(t)) return;
      if (RENAMED[t[CHOICE_ID]]) t[CHOICE_ID] = RENAMED[t[CHOICE_ID]];
      if (RENAMED[t[OPTION_ID]]) t[OPTION_ID] = RENAMED[t[OPTION_ID]];
    });
    s.stableTrailIds = hasStableTrailIds(s);
    // Build cabang yang sudah memakai susunan baru juga belum punya layout, jadi
    // geseran hanya berlaku untuk build lama yang dikenal.
    var legacy = s.layout == null && (!s.build || s.build === LEGACY_BUILD);
    var activeAnswered = s.decision > 0 || s.outcome != null;
    // Jejak tanpa ID hanya dipercaya bila build asalnya dikenal.
    var known = legacy || Object.prototype.hasOwnProperty.call(LEGACY_RULES, s.build);
    var picked = [];
    s.trail.forEach(function (t, n) {
      if (!Array.isArray(t) || !byId[t[0]]) return;
      // Simpanan 12.9.1: keputusan lama di bab ini sekarang satu langkah lebih belakang.
      if (legacy && t[1] === 0 && INSERTED[t[0]]) t[1] = INSERTED[t[0]];
      if (t[0] === s.chapter) activeAnswered = true;
      var r = resolve(t, byId);
      if (!r) return;
      if (known || t[OPTION_ID]) picked[n] = r.opt;
      t[1] = r.decision;
      t[2] = r.option;
      // ID asli dipertahankan saat tidak ditemukan, supaya perubahan susunan
      // tidak tersamar sebagai kecocokan setelah cadangan indeks dipakai.
      if (!t[CHOICE_ID] && r.choice.qid) t[CHOICE_ID] = r.choice.qid;
      if (!t[OPTION_ID] && r.opt.oid) t[OPTION_ID] = r.opt.oid;
    });
    backfillFlags(s, picked);
    // Kursor aktif juga bergeser bila pemain sudah melewati keputusan baru itu.
    if (legacy && INSERTED[s.chapter] && activeAnswered && s.phase !== 'chapter') {
      s.decision += INSERTED[s.chapter];
    }
    // Kunjungan yang dimulai dari keputusan lama (mis. sesudah Ulangi) tidak
    // punya entri untuk keputusan pembuka yang baru. Catat titik mulainya.
    if (typeof s.visitStart !== 'number') {
      var ch = byId[s.chapter];
      var rows = ch ? chapterTrail(s, ch) : [];
      s.visitStart = rows.length ? rows[0][1]
        : s.phase === 'chapter' ? 0
          : s.phase === 'choice' ? Math.max(0, s.decision || 0) : 0;
    }
    s.layout = LAYOUT;
    return s;
  }

  // Baris yang terlihat di satu segmen, menurut penanda dan nilai pemain. Mesin (js/vn.js) dan
  // pemulihan simpanan memakai daftar yang sama, karena posisi baris dihitung dari daftar ini.
  function segBeats(ch, s, seg) {
    var choice = choicesOf(ch)[s.decision];
    var opt = choice && choice.options && choice.options[s.outcome];
    var list = seg === 'react' ? opt && opt.react
      : seg === 'lead' ? choice && choice.lead
        : seg === 'tail' ? ch.tail
          : ch.beats;
    return (list || []).filter(function (b) { return window.VN_RULES.holds(b.if, s); });
  }

  // Kursor lama masih bisa dipakai bila segmennya ada di susunan bab sekarang.
  function cursorCompatible(s, ch) {
    var choices = choicesOf(ch);
    var d = s.decision;
    if (typeof d !== 'number' || d < 0) return false;
    if (s.phase === 'chapter') return d === 0;
    if (choices.length && d >= choices.length) return false;
    if (s.phase === 'choice' || s.phase === 'outcome') {
      var choice = choices[d];
      if (!choice) return false;
      return s.phase !== 'outcome' || (typeof s.outcome === 'number' && !!choice.options[s.outcome]);
    }
    if (s.phase === 'dialogue') {
      var seg = s.seg || 'open';
      if (['open', 'lead', 'react', 'tail'].indexOf(seg) === -1) return false;
      var beats = segBeats(ch, s, seg);
      // Segmen yang semua barisnya tersembunyi dilewati oleh mesin.
      return typeof s.beat === 'number' && s.beat >= 0 && s.beat < Math.max(1, beats.length);
    }
    return false;
  }

  // Hanya kunjungan aktif: deretan jejak terakhir untuk bab ini.
  function chapterTrailStart(s, ch) {
    var trail = s.trail || [];
    var i = trail.length - 1;
    while (i >= 0 && trail[i] && trail[i][0] === ch.id) i -= 1;
    return i + 1;
  }

  function chapterTrail(s, ch) {
    var trail = s.trail || [];
    return trail.slice(chapterTrailStart(s, ch));
  }

  // Jejak harus berurutan dari titik mulai kunjungan dan cocok dengan kursor aktif.
  function trailConsistent(s, ch) {
    var rows = chapterTrail(s, ch);
    var start = typeof s.visitStart === 'number' ? s.visitStart : 0;
    if (s.decision < start) return false;
    for (var i = 0; i < rows.length; i += 1) if (rows[i][1] !== start + i) return false;
    if (s.phase === 'chapter') return start === 0 && rows.length === 0;
    if (s.phase === 'choice') return rows.length === s.decision - start;
    if (s.phase === 'outcome') return rows.length === s.decision - start + 1;
    if (s.phase === 'dialogue') {
      var afterChoice = s.seg === 'react' || s.outcome != null;
      return rows.length === s.decision - start + (afterChoice ? 1 : 0);
    }
    return true;
  }

  // Setiap jawaban lama harus masih menunjuk pertanyaan dan opsi yang sama.
  // Jejak tanpa ID (simpanan lama) hanya boleh diuji lewat indeksnya.
  function trailResolves(s, ch) {
    var rows = chapterTrail(s, ch);
    var choices = choicesOf(ch);
    for (var i = 0; i < rows.length; i += 1) {
      var t = rows[i];
      if (!Array.isArray(t)) return false;
      var ci = t[CHOICE_ID] ? findIndex(choices, t[CHOICE_ID], 'qid', -1) : t[1];
      var choice = choices[ci];
      if (!choice) return false;
      var options = choice.options || [];
      var oi = t[OPTION_ID] ? findIndex(options, t[OPTION_ID], 'oid', -1) : t[2];
      if (!options[oi]) return false;
    }
    return true;
  }

  // Kursor dan seluruh jawaban bab ini masih cocok dengan susunan sekarang.
  function layoutCompatible(s, ch) {
    return alignOutcome(s, ch) && alignBeat(s, ch) &&
      cursorCompatible(s, ch) && trailConsistent(s, ch) && trailResolves(s, ch);
  }

  function answerRow(s, ch, decision) {
    var rows = chapterTrail(s, ch);
    for (var i = rows.length - 1; i >= 0; i -= 1) if (rows[i][1] === decision) return rows[i];
    return null;
  }

  // Indeks hasil mudah bergeser saat opsi diurutkan ulang. Pakai oid dari
  // jawaban yang tersimpan supaya teks hasil dan tujuan berikutnya tetap sama.
  function alignOutcome(s, ch) {
    var afterChoice = s.phase === 'outcome' ||
      (s.phase === 'dialogue' && (s.seg === 'react' || s.outcome != null));
    if (!afterChoice) return true;
    var choice = choicesOf(ch)[s.decision];
    if (!choice) return false;
    var row = answerRow(s, ch, s.decision);
    if (!row) return false;
    if (row[OPTION_ID]) {
      var oi = findIndex(choice.options || [], row[OPTION_ID], 'oid', -1);
      if (oi < 0) return false;
      s.outcome = oi;
      return true;
    }
    return !s.stableTrailIds && typeof s.outcome === 'number' && !!choice.options[s.outcome];
  }

  // Baris dialog dicari lewat bid. Bila baris aktif hilang, mulai lagi dari awal
  // segmen agar dialog yang belum dibaca tidak terlewat.
  function alignBeat(s, ch) {
    if (s.phase !== 'dialogue') return true;
    var beats = segBeats(ch, s, s.seg || 'open');
    if (!beats.length) { s.beat = 0; s.beatId = ''; return true; }
    var at = beats[s.beat];
    if (s.beatId && at && at.bid === s.beatId) return true;
    var idx = s.beatId ? findIndex(beats, s.beatId, 'bid', -1) : -1;
    if (idx >= 0) {
      // Baris yang bergeser ke belakang aman diikuti. Jika bergeser ke depan,
      // ada baris baru di depannya; mulai dari awal segmen agar tidak terlewat.
      s.beat = typeof s.beat === 'number' && idx > s.beat ? 0 : idx;
    } else {
      var trusted = !!(s.chapterFp && ch.fp && s.chapterFp === ch.fp);
      if (!trusted || !s.beatId || typeof s.beat !== 'number' || s.beat < 0 || s.beat >= beats.length) s.beat = 0;
    }
    s.beatId = beats[s.beat] && beats[s.beat].bid || '';
    return true;
  }

  function truncate(list, n) {
    if (Array.isArray(list) && typeof n === 'number' && n >= 0 && n <= list.length) list.length = n;
  }

  // Baris jejak lama belum tentu menyimpan keadaan sebelum memilih.
  function hasSnapshot(t) {
    return Array.isArray(t) && t.length > 11 &&
      typeof t[3] === 'number' && typeof t[4] === 'number' &&
      typeof t[5] === 'number' && typeof t[6] === 'number' &&
      typeof t[7] === 'number';
  }

  function resetCursor(s, ch) {
    if (s.optionOrders && typeof s.optionOrders === 'object') {
      Object.keys(s.optionOrders).forEach(function (k) {
        if (k.indexOf(ch.id + ':') === 0) delete s.optionOrders[k];
      });
    }
    s.phase = 'chapter';
    s.beat = 0;
    s.beatId = '';
    s.seg = 'open';
    s.decision = 0;
    s.visitStart = 0;
    s.outcome = null;
    s.lastDelta = null;
    s.pendingEnding = null;
    s.epi = 0;
    s.chapterFp = ch.fp || '';
    s.chapterLogic = ch.logic || '';
  }

  // Pulihkan keadaan sebelum keputusan pertama bab ini, lalu buang jejaknya.
  // Tanpa snapshot, jangan ubah apa pun; pemanggil mempertahankan kursor.
  function restartChapter(s, ch, first) {
    var t = first >= 0 ? s.trail[first] : null;
    if (!hasSnapshot(t)) return false;
    s.score = t[3];
    s.maxScore = t[4];
    s.integrity = t[5];
    s.leadership = t[6];
    s.threat = t[7];
    truncate(s.flags, t[8]);
    truncate(s.visited, t[9]);
    truncate(s.notes, t[10]);
    truncate(s.seenCast, t[11]);
    if (Array.isArray(s.log) && typeof s.logTotal === 'number' && typeof t[12] === 'number') {
      s.log.splice(Math.max(0, s.log.length - (s.logTotal - t[12])));
      s.logTotal = t[12] - (s.log.length ? 0 : 1);
    }
    s.trail.length = first;
    var kept = {};
    s.trail.forEach(function (x) { kept[x[0] + ':' + x[1]] = true; });
    [s.puzzles, s.picks].forEach(function (m) { Object.keys(m || {}).forEach(function (k) { if (!kept[k]) delete m[k]; }); });
    resetCursor(s, ch);
    return true;
  }

  // Bolehkah bab ini dimasuki dengan penanda sebanyak itu? Dipakai juga oleh Ulangi.
  function canEnter(id, flags) {
    var rule = CLOSED[id];
    return !rule || (flags || []).indexOf(rule.needs) !== -1;
  }

  // Keluar dari cabang yang sekarang tertutup: jawaban di cabang itu dibatalkan, lalu
  // cerita dilanjutkan dari bab sesudahnya.
  function leaveClosedBranch(s, byId) {
    var rule = CLOSED[s.chapter];
    if (!rule || !byId[rule.next] || !Array.isArray(s.flags) || canEnter(s.chapter, s.flags)) return false;
    if (['chapter', 'dialogue', 'choice', 'outcome'].indexOf(s.phase) === -1) return false;
    var ch = byId[s.chapter];
    var first = chapterTrailStart(s, ch);
    if (first < (s.trail || []).length && !restartChapter(s, ch, first)) return false;
    if (Array.isArray(s.visited) && s.visited[s.visited.length - 1] === ch.id) s.visited.pop();
    s.chapter = rule.next;
    resetCursor(s, byId[rule.next]);
    return true;
  }

  // Siapkan kursor simpanan: pertahankan bila bab dan segmennya masih cocok,
  // selain itu mulai bab dari keadaan sebelum keputusan pertamanya.
  // originBuild adalah build asal simpanan; currentBuild hanya dicap setelah
  // keputusan resume diambil supaya build aktif tidak menyamarkan perubahan bab.
  function prepareResume(s, byId, originBuild, currentBuild, ending) {
    var ch = byId[s.chapter];
    if (!ch) return false;
    if (originBuild == null) originBuild = s.build;
    if (typeof s.stableTrailIds !== 'boolean') s.stableTrailIds = hasStableTrailIds(s);
    function stamp() { if (currentBuild) s.build = currentBuild; }
    function finishResume() {
      s.chapterFp = ch.fp || '';
      s.chapterLogic = ch.logic || '';
      stamp();
    }
    if (leaveClosedBranch(s, byId)) {
      stamp();
      return true;
    }
    s.chapterFp = s.chapterFp || '';
    if (s.phase === 'epilogue' || s.phase === 'ending') {
      var epiFp = epilogueSignature(ending);
      // Build cerita tidak menghitung isi epilog, jadi sidik tersimpan adalah
      // satu-satunya bukti bahwa baris yang sudah dilewati masih sama. Simpanan
      // lama tanpa sidik harus mulai dari awal epilog.
      if (s.phase === 'epilogue' && (!s.epiFp || !epiFp || s.epiFp !== epiFp)) {
        s.epi = 0;
        trimEpilogueLog(s);
      }
      s.epiFp = epiFp;
      finishResume();
      return false;
    }
    var sameChapter;
    if (s.chapterFp && ch.fp) {
      if (s.chapterFp === ch.fp) sameChapter = layoutCompatible(s, ch);
      // Dialog yang berubah menggeser sidik seluruh bab. Pertahankan kursor
      // hanya bila aturan/efek dan isi pertanyaan/opsi terbukti masih sama.
      else sameChapter = s.stableTrailIds === true && !!s.chapterLogic &&
        (SAME_LOGIC[s.chapterLogic] || s.chapterLogic) === ch.logic && layoutCompatible(s, ch);
    } else if (s.chapterFp) {
      sameChapter = false;
    } else {
      sameChapter = !chapterChanged(originBuild, ch) && layoutCompatible(s, ch);
    }
    if (sameChapter) {
      finishResume();
      return false;
    }
    var first = chapterTrailStart(s, ch);
    if (first >= (s.trail || []).length) first = -1;
    if (first === -1) {
      resetCursor(s, ch);
      stamp();
      return true;
    }
    if (!restartChapter(s, ch, first)) {
      // Jawaban lama ada, tetapi build itu tidak menyimpan snapshot. Jangan
      // memindahkan kursor; cap sidik baru supaya pertanyaan tidak diulang.
      finishResume();
      return false;
    }
    stamp();
    return true;
  }

  window.VN_SAVE = {
    layout: LAYOUT,
    legacyBuild: LEGACY_BUILD,
    inserted: INSERTED,
    renamed: RENAMED,
    sameLogic: SAME_LOGIC,
    resolve: resolve,
    chapterChanged: chapterChanged,
    beats: segBeats,
    epilogueSignature: epilogueSignature,
    canEnter: canEnter,
    migrate: migrate,
    prepareResume: prepareResume
  };
}());
