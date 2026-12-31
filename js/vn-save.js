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
  var RENAMED = {
    fbbf69e5a7: '301fb3e9a7',
    daea5cf102: 'a82cf19514', d405f50f24: '6c2777c07b', '3f5510d5c3': 'ee72866cba', '243a8048ca': 'd0b56b1b81',
    '97f14bc7cc': '7ae05eba08'
  };
  // Sidik aturan 4401 ikut bergeser karena ID opsinya; akibat setiap pilihannya sama. Bab 1100
  // sengaja tidak ada di sini: adegannya berubah, jadi pemain di dalamnya mengulang bab itu.
  var SAME_LOGIC = { fea2816b93: 'c2f5782b36' };
  // Sidik isi tiap bab pada build sebelum sidik disimpan di berkas simpanan.
  // Simpanan baru membawa chapterFp; peta ini hanya untuk simpanan lama.
  var LEGACY_SIG = {
    '7c9ad488d06a': {
      1100: 'a0ee14d338', 1101: '96d25267ef', 1102: '3f481088d5', 1103: '7678fca41b', 1151: '5b3383a93d', 1152: 'e243598110',
      1104: '9b7e25e8f1', 1105: '8cd66121d3', 1201: '51b23b9d4e', 1202: '9f503c15bb', 1203: '08a7f1291a', 1251: '98c1987601',
      1252: '8f308a105b', 1204: 'a3c047780a', 1205: 'fb2ddbc0dc', 1301: 'd80060401a', 1302: '4bbba31889', 1303: 'b329974445',
      1351: '5cd74ee284', 1304: '15ec5d518c', 1305: 'a24f462af6', 1401: 'f660e983c0', 1402: '4f95581603', 1452: 'c5a72c175e',
      1403: 'a6d55229a6', 1451: '3f17822cfb', 1404: '6cba5fdce2', 1405: '158f6f4111', 1406: 'd231996a2b', 1501: 'f35b983fe4',
      1502: 'e9d87af911', 1551: '7da843910e', 1503: 'ba82cba99d', 1552: '1010782151', 1504: 'ccac7acd6a', 1505: 'e196abf453',
      2101: 'fe2cd54940', 2102: '247c412145', 2103: 'ca984c6f06', 2151: '3e9b028e63', 2104: '9fb5772546', 2105: '5315ad6a6d',
      2201: '56aacdcfac', 2202: 'f399fadc3b', 2203: 'ffad8d68df', 2251: 'b50c61da03', 2204: 'b4d1426734', 2205: '6b8323c8f5',
      2301: 'ecef25ab72', 2302: '41d5e29644', 2351: 'ed2dabe21e', 2303: '305f97b121', 2304: 'ca144969ea', 2305: 'c9de7105c9',
      2401: 'e241a70477', 2402: '1dc11e234c', 2451: '82b685edda', 2403: '1e4bdfe016', 2404: 'b16e1bc841', 2452: 'b61d132f1b',
      2405: '289fe558d9', 2406: 'b86b221690', 2501: '26355c9cb9', 2502: 'a1afbf8b9f', 2551: 'b3ccbf2af6', 2503: '5110f2ce6d',
      2552: 'f3b04e5a99', 2553: 'bb72388bb5', 2504: '702a995a3b', 2554: 'd08e50ba37', 2505: 'aae99fd3e5', 3101: 'c2161c6a7c',
      3102: 'cadb5559d4', 3103: 'f9930d7170', 3151: '1baf4d39f1', 3104: '2ebc47cbeb', 3105: '55d939d3d7', 3201: 'c5a0c68749',
      3202: '99e1683044', 3203: '91edd924c8', 3251: 'b25f98e1ae', 3204: '4ecb4d2f9c', 3206: 'e30cc210e0', 3601: 'c43215dc22',
      3602: 'f1ff760487', 3651: 'e924b1c42a', 3603: 'a9d8355c4e', 3604: 'bca41d1e20', 3652: '1b329735c5', 3653: '39f0981285',
      3605: '7bb4e7b3b5', 3606: 'bde8a56ae9', 3607: '39d20a9a72', 3205: 'f6abd26041', 3300: '26f144dd38', 3301: '56e6bbab3c',
      3302: '6a005a1013', 3351: 'd93938e576', 3303: 'dbdf2f1ecd', 3304: '18f85bbb6a', 3305: 'dbf5c75d5c', 3401: '9337f0111b',
      3402: '9a5a607698', 3452: '3150cd7988', 3403: '03d10d2d6b', 3404: '1077b269fe', 3405: 'e5ae1350ac', 3501: 'b47cb6bbbf',
      3502: 'bda1e37d11', 3551: '99364b403f', 3552: 'd7f07fff89', 3503: '0ac404f904', 3504: '9009fc520a', 3505: 'ee349fde01',
      4101: 'b6fbea1111', 4102: 'b56b079da1', 4151: '107c7696c1', 4103: '7780d450f0', 4104: '8d658a5b36', 4105: '853d04fc45',
      4201: 'afdfa812e5', 4251: '5c2a1b8cad', 4202: '611fe6a113', 4203: 'd046f4f1ac', 4204: '5ce502eac7', 4301: '743d46008e',
      4302: 'bb2f09b543', 4351: '96e2a8a20d', 4352: '184dfa7497', 4353: '84c86ceb3d', 4303: '8df4d6a1f9', 4304: '8344c528e5',
      4401: 'd3942d8ae9', 4402: 'd74af36f7b', 4451: '85a20e4af4', 4403: '55f13fc8ee', 4404: '94fbce550a', 4405: 'ee1bd9a4ab',
      5101: '0d295cc9a8', 5151: 'f574611cf4', 5102: '683b06ffa5', 5103: 'ecfa9ed373', 5104: '65c0664d5b', 5105: '9550f48631',
      5201: '6c3a551488', 5202: 'e17d02e5c4', 5251: '9637f0a8de', 5252: '743f4d2016', 5253: '0b2314b0e5', 5203: '8a2898d187',
      5204: 'fbff351ffd', 5205: '8e46cba52f', 5301: 'd720cbfcab', 5302: 'f443fba2f5', 5351: 'c1ba84ff3f', 5303: '07b6d34dcc',
      5304: '8dd6625137', 5352: '2d7f767e40', 5305: '62f024fe58', 5401: '29533eb5e7', 5402: 'c6bf62e9fb', 5451: '31d023c80d',
      5403: '792c530ee3', 5404: 'd22761df85', 5405: 'a10f53a9f5', 6100: '10ad1f5a20', 6101: 'e584b53e43', 6102: 'd46930cfc9',
      6151: '0d9bce17f9', 6103: 'cd3e05e94d', 6104: '4e750c4075', 6105: '40749e6056', 6201: '9ee2bc1636', 6202: '07c99836c6',
      6251: 'ff0c4ba4f5', 6203: '1ecdac4ad2', 6204: 'da408b7cf7', 6205: 'a03bdfdaaa', 6301: '4e8811adc0', 6302: 'eb7a880052',
      6303: '63949436ec', 6351: 'de8c6bd2de', 6304: '0e3dfcd083', 6352: 'b166353a98', 6353: 'f3ff0dd9c7', 6305: '6addc61de9',
      6401: '4932e19f87', 6402: 'a459df2533', 6403: '69ba627ee6', 6451: 'e180bc9dc9', 6404: '751240bf1c', 6405: '8273ae2e6e',
      7101: '30a5a43ee8', 7102: '4626b67322', 7103: 'a6e7fc54a4', 7104: '3d9bf296de', 7151: '7dbcc9af6a', 7105: '3bd75c5a46',
      7106: 'e7c352e8a9', 7201: 'e5e6b23226', 7202: 'c5b2a0d9d4', 7203: 'abf0a0b31c', 7251: 'b9e3c12fce', 7204: '5369e3e8be',
      7301: '8588a00c8c', 7352: 'dc58b8e127', 7302: 'b7207689aa', 7351: 'd815bd9bef', 7303: '7ea02d7359', 7304: '68015bf01e',
      7353: 'd859fe8b4d', 7305: '529d1ec3b4', 7306: 'a2c56b4263', 7401: '15dc125492', 7451: '6153a15988', 7402: 'd45a70f7fc',
      7403: '2018f7bed0', 7404: '63bc139baa', 7405: 'dd37f4451a', 7406: '12af1d2a37'
    },
    'e839333e4241': {
      1100: 'a0ee14d338', 1101: '96d25267ef', 1102: '3f481088d5', 1103: '7678fca41b', 1151: '5b3383a93d', 1152: 'e243598110',
      1104: '9b7e25e8f1', 1105: 'c4526e45aa', 1201: '51b23b9d4e', 1202: '9f503c15bb', 1203: '08a7f1291a', 1251: '98c1987601',
      1252: '8f308a105b', 1204: 'a3c047780a', 1205: 'a429f7f16e', 1301: 'd80060401a', 1302: '4bbba31889', 1303: 'b329974445',
      1351: '5cd74ee284', 1304: '15ec5d518c', 1305: '4c1227e56e', 1401: 'f660e983c0', 1402: '4f95581603', 1452: 'c5a72c175e',
      1403: 'a6d55229a6', 1451: 'e03c7a49a4', 1404: '6cba5fdce2', 1405: '70f0b562f4', 1406: 'cb725e4ab0', 1501: 'f35b983fe4',
      1502: 'e9d87af911', 1551: '7da843910e', 1503: 'ba82cba99d', 1552: '1010782151', 1504: '54c922defd', 1505: 'e196abf453',
      2101: '6128a185fb', 2102: '247c412145', 2103: 'ca984c6f06', 2151: '3e9b028e63', 2104: 'c3e700c591', 2105: 'd6e7e0a994',
      2201: 'b30ef21366', 2202: '3cb41e5ac9', 2203: '235f614bbc', 2251: 'b50c61da03', 2204: '7e8683889c', 2205: 'd56883fe84',
      2301: '836a4aef2c', 2302: 'c790c6f321', 2351: 'ed2dabe21e', 2303: '76731d1df0', 2304: 'ca144969ea', 2305: '41d7bb7022',
      2401: '2d31847051', 2402: '24ccff3692', 2451: '7f67697e41', 2403: 'a32143e4d7', 2404: 'aba445915d', 2452: '1f0319d241',
      2405: '289fe558d9', 2406: 'd9fa9be952', 2501: '26355c9cb9', 2502: '92a0fc1ffe', 2551: 'b3ccbf2af6', 2503: '5110f2ce6d',
      2552: '79d4ee46e5', 2553: '7c21b22969', 2504: '702a995a3b', 2554: 'ff613fcf78', 2505: 'aae99fd3e5', 3101: 'c2161c6a7c',
      3102: 'cadb5559d4', 3103: 'f9930d7170', 3151: 'ea6b953e96', 3104: '2ebc47cbeb', 3105: 'd18194c4c9', 3201: 'c5a0c68749',
      3202: 'fa4dc953ec', 3203: '91edd924c8', 3251: 'da5947d65a', 3204: '4ecb4d2f9c', 3206: 'e30cc210e0', 3601: 'c43215dc22',
      3602: 'f1ff760487', 3651: 'e924b1c42a', 3603: 'a9d8355c4e', 3604: 'bca41d1e20', 3652: 'e8eecbff8a', 3653: 'ced363b367',
      3605: 'f075f44621', 3606: 'bde8a56ae9', 3607: '39d20a9a72', 3205: 'f6abd26041', 3300: '26f144dd38', 3301: '56e6bbab3c',
      3302: '6a005a1013', 3351: '03bddb777a', 3303: 'dbdf2f1ecd', 3304: '18f85bbb6a', 3305: '901c5d8420', 3401: '34de6eab67',
      3402: '82a84ce004', 3452: '45046a1af9', 3403: '67dea09412', 3404: '1077b269fe', 3405: 'e5ae1350ac', 3501: '52b383dc88',
      3502: 'bda1e37d11', 3551: '010e5cd1c0', 3552: '090e285ff5', 3503: '0ac404f904', 3504: '008202062e', 3505: 'ee349fde01',
      4101: '6104fcee84', 4102: '15193eb391', 4151: 'f7d2dafae3', 4103: '7780d450f0', 4104: 'f00a6c911c', 4105: '742216063f',
      4201: 'afdfa812e5', 4251: '00fef64109', 4202: '8a20d3c5d1', 4203: 'e2c2be9761', 4204: '5ce502eac7', 4301: '743d46008e',
      4302: '1f7fba381a', 4351: '96e2a8a20d', 4352: '2647872e91', 4353: '84c86ceb3d', 4303: '8df4d6a1f9', 4304: '8344c528e5',
      4401: 'd3942d8ae9', 4402: 'd74af36f7b', 4451: '85a20e4af4', 4403: '55f13fc8ee', 4404: '94fbce550a', 4405: 'ee1bd9a4ab',
      5101: '0d295cc9a8', 5151: '21d9dbd867', 5102: '683b06ffa5', 5103: 'ecfa9ed373', 5104: '65c0664d5b', 5105: '0240b15067',
      5201: 'ed925b6ae5', 5202: 'bb5928e0ff', 5251: '7eefb2f60e', 5252: '6a2b62deed', 5253: 'dd554a8978', 5203: '8a2898d187',
      5204: 'fbff351ffd', 5205: '8e46cba52f', 5301: 'd720cbfcab', 5302: 'ff7040c3d6', 5351: 'ea89640f8a', 5303: '07b6d34dcc',
      5304: '8dd6625137', 5352: '75c52fe224', 5305: '62f024fe58', 5401: '29533eb5e7', 5402: '8fb79578aa', 5451: '1b5a3257ca',
      5403: 'd38ef0c2f8', 5404: '2fd6dc54ac', 5405: 'a10f53a9f5', 6100: '10ad1f5a20', 6101: 'e584b53e43', 6102: '92627eb441',
      6151: '0d9bce17f9', 6103: 'cd3e05e94d', 6104: '4e750c4075', 6105: '9c4be492e0', 6201: '487272e361', 6202: '3ec983cac5',
      6251: 'd036eea9ba', 6203: '1682f24255', 6204: 'da408b7cf7', 6205: '2d379ff7d1', 6301: '4e8811adc0', 6302: 'eb7a880052',
      6303: '63949436ec', 6351: 'de8c6bd2de', 6304: '0e3dfcd083', 6352: 'b166353a98', 6353: 'f3ff0dd9c7', 6305: '6addc61de9',
      6401: '4932e19f87', 6402: 'a459df2533', 6403: '4fdf67c4ef', 6451: 'fc5c497012', 6404: '751240bf1c', 6405: '8273ae2e6e',
      7101: '30a5a43ee8', 7102: '9c6881d19d', 7103: 'a6e7fc54a4', 7104: '3d9bf296de', 7151: '584f5709cc', 7105: '3bd75c5a46',
      7106: 'e7c352e8a9', 7201: '46b0266bc4', 7202: 'c5b2a0d9d4', 7203: 'ad5b912a16', 7251: 'c8124f81aa', 7204: '5369e3e8be',
      7301: '8588a00c8c', 7352: 'dc58b8e127', 7302: 'b7559d544a', 7351: 'd815bd9bef', 7303: '43fa185977', 7304: '68015bf01e',
      7353: 'ebba1185c2', 7305: '529d1ec3b4', 7306: '1125ad189f', 7401: '15dc125492', 7451: '6153a15988', 7402: 'd45a70f7fc',
      7403: '2018f7bed0', 7404: '63bc139baa', 7405: 'dd37f4451a', 7406: '12af1d2a37'
    },
    'defd75fefa91': {
      1100: 'a0ee14d338', 1101: '96d25267ef', 1102: '3f481088d5', 1103: '7678fca41b', 1151: '5b3383a93d', 1152: 'e243598110',
      1104: '9b7e25e8f1', 1105: 'c4526e45aa', 1201: '51b23b9d4e', 1202: '9f503c15bb', 1203: '08a7f1291a', 1251: '98c1987601',
      1252: '8f308a105b', 1204: 'a3c047780a', 1205: 'a429f7f16e', 1301: 'd80060401a', 1302: '4bbba31889', 1303: 'b329974445',
      1351: '5cd74ee284', 1304: '15ec5d518c', 1305: '4c1227e56e', 1401: 'f660e983c0', 1402: '4f95581603', 1452: 'c5a72c175e',
      1403: 'a6d55229a6', 1451: 'e03c7a49a4', 1404: '6cba5fdce2', 1405: '70f0b562f4', 1406: 'cb725e4ab0', 1501: 'f35b983fe4',
      1502: 'e9d87af911', 1551: '7da843910e', 1503: 'ba82cba99d', 1552: '1010782151', 1504: '54c922defd', 1505: 'e196abf453',
      2101: '6128a185fb', 2102: '247c412145', 2103: 'ca984c6f06', 2151: '3e9b028e63', 2104: 'c3e700c591', 2105: 'd6e7e0a994',
      2201: 'b30ef21366', 2202: '3cb41e5ac9', 2203: '235f614bbc', 2251: 'b50c61da03', 2204: '7e8683889c', 2205: 'd56883fe84',
      2301: '836a4aef2c', 2302: 'c790c6f321', 2351: 'ed2dabe21e', 2303: '76731d1df0', 2304: 'ca144969ea', 2305: '41d7bb7022',
      2401: '2d31847051', 2402: '24ccff3692', 2451: '7f67697e41', 2403: 'a32143e4d7', 2404: 'aba445915d', 2452: '1f0319d241',
      2405: '289fe558d9', 2406: 'd9fa9be952', 2501: '26355c9cb9', 2502: '92a0fc1ffe', 2551: 'b3ccbf2af6', 2503: '5110f2ce6d',
      2552: '79d4ee46e5', 2553: '7c21b22969', 2504: '702a995a3b', 2554: 'ff613fcf78', 2505: 'aae99fd3e5', 3101: 'c2161c6a7c',
      3102: 'cadb5559d4', 3103: 'f9930d7170', 3151: 'ea6b953e96', 3104: '2ebc47cbeb', 3105: 'd18194c4c9', 3201: 'c5a0c68749',
      3202: 'fa4dc953ec', 3203: '91edd924c8', 3251: 'da5947d65a', 3204: '4ecb4d2f9c', 3206: 'e30cc210e0', 3601: 'c43215dc22',
      3602: 'f1ff760487', 3651: 'e924b1c42a', 3603: 'a9d8355c4e', 3604: 'bca41d1e20', 3652: 'e8eecbff8a', 3653: 'ced363b367',
      3605: 'f075f44621', 3606: 'bde8a56ae9', 3607: '39d20a9a72', 3205: 'f6abd26041', 3300: '26f144dd38', 3301: '56e6bbab3c',
      3302: '6a005a1013', 3351: '03bddb777a', 3303: 'dbdf2f1ecd', 3304: '18f85bbb6a', 3305: '901c5d8420', 3401: '34de6eab67',
      3402: '82a84ce004', 3452: '45046a1af9', 3403: '67dea09412', 3404: '1077b269fe', 3405: 'e5ae1350ac', 3501: '52b383dc88',
      3502: 'bda1e37d11', 3551: '010e5cd1c0', 3552: '090e285ff5', 3503: '0ac404f904', 3504: '008202062e', 3505: 'ee349fde01',
      4101: '6104fcee84', 4102: '15193eb391', 4151: 'f7d2dafae3', 4103: '7780d450f0', 4104: 'f00a6c911c', 4105: '742216063f',
      4201: 'afdfa812e5', 4251: '00fef64109', 4202: '8a20d3c5d1', 4203: 'e2c2be9761', 4204: '5ce502eac7', 4301: '743d46008e',
      4302: '1f7fba381a', 4351: '96e2a8a20d', 4352: '2647872e91', 4353: '84c86ceb3d', 4303: '8df4d6a1f9', 4304: '8344c528e5',
      4401: 'd3942d8ae9', 4402: 'd74af36f7b', 4451: '85a20e4af4', 4403: '55f13fc8ee', 4404: '94fbce550a', 4405: 'ee1bd9a4ab',
      5101: '0d295cc9a8', 5151: '21d9dbd867', 5102: '683b06ffa5', 5103: 'ecfa9ed373', 5104: '65c0664d5b', 5105: '0240b15067',
      5201: 'ed925b6ae5', 5202: 'bb5928e0ff', 5251: '7eefb2f60e', 5252: '6a2b62deed', 5253: 'dd554a8978', 5203: '8a2898d187',
      5204: 'fbff351ffd', 5205: '8e46cba52f', 5301: 'd720cbfcab', 5302: 'ff7040c3d6', 5351: 'ea89640f8a', 5303: '07b6d34dcc',
      5304: '8dd6625137', 5352: '75c52fe224', 5305: '62f024fe58', 5401: '29533eb5e7', 5402: '8fb79578aa', 5451: '1b5a3257ca',
      5403: 'd38ef0c2f8', 5404: '2fd6dc54ac', 5405: 'a10f53a9f5', 6100: '10ad1f5a20', 6101: 'e584b53e43', 6102: '92627eb441',
      6151: '0d9bce17f9', 6103: 'cd3e05e94d', 6104: '4e750c4075', 6105: '9c4be492e0', 6201: '487272e361', 6202: '3ec983cac5',
      6251: 'd036eea9ba', 6203: '1682f24255', 6204: 'da408b7cf7', 6205: '2d379ff7d1', 6301: '4e8811adc0', 6302: 'eb7a880052',
      6303: '63949436ec', 6351: 'de8c6bd2de', 6304: '0e3dfcd083', 6352: 'b166353a98', 6353: 'f3ff0dd9c7', 6305: '6addc61de9',
      6401: '4932e19f87', 6402: 'a459df2533', 6403: '17ff1353d1', 6451: 'fc5c497012', 6404: '751240bf1c', 6405: '8273ae2e6e',
      7101: '30a5a43ee8', 7102: '9c6881d19d', 7103: 'a6e7fc54a4', 7104: '3d9bf296de', 7151: '584f5709cc', 7105: '3bd75c5a46',
      7106: 'e7c352e8a9', 7201: '46b0266bc4', 7202: 'c5b2a0d9d4', 7203: 'ad5b912a16', 7251: 'c8124f81aa', 7204: '5369e3e8be',
      7301: '8588a00c8c', 7352: 'dc58b8e127', 7302: 'b7559d544a', 7351: 'd815bd9bef', 7303: '43fa185977', 7304: '68015bf01e',
      7353: 'ebba1185c2', 7305: '529d1ec3b4', 7306: '1125ad189f', 7401: '15dc125492', 7451: '6153a15988', 7402: 'd45a70f7fc',
      7403: '2018f7bed0', 7404: '63bc139baa', 7405: 'dd37f4451a', 7406: '12af1d2a37'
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
    if (!build || !ch || !ch.sig) return true;
    var map = LEGACY_SIG[build];
    return !map || map[ch.id] !== ch.sig;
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
    var known = legacy || Object.prototype.hasOwnProperty.call(LEGACY_SIG, s.build);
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

  function segBeats(ch, s, seg) {
    var choice = choicesOf(ch)[s.decision];
    var opt = choice && choice.options && choice.options[s.outcome];
    var list = seg === 'react' ? opt && opt.react
      : seg === 'lead' ? choice && choice.lead
        : seg === 'tail' ? ch.tail
          : ch.beats;
    return list || [];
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
      return typeof s.beat === 'number' && s.beat >= 0 && s.beat < beats.length;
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
    if (!beats.length) return false;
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
    Object.keys(s.puzzles || {}).forEach(function (k) { if (!kept[k]) delete s.puzzles[k]; });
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
    epilogueSignature: epilogueSignature,
    canEnter: canEnter,
    migrate: migrate,
    prepareResume: prepareResume
  };
}());
