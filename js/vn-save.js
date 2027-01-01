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
  // Susunan dan akibat keputusan (ch.rules di js/vn-data.js) yang tidak berubah sejak build-build yang
  // pernah terbit. Bab yang hanya disunting kalimatnya atau ditimbang ulang indikatornya tetap cocok,
  // jadi jawaban di bab aktif tidak dibuang. Bab yang tidak tercantum sudah berubah dan diulang.
  var LEGACY_RULES = {
    1001: '3181de8edd', 1002: '301c828cc0', 1003: '3e4fd836a9', 1100: 'b5868a1f20', 1101: 'b074b1d2e3', 1102: 'f2c82b738a', 1103: '56918f8e40', 1104: '3a7863aa91',
    1105: 'fef5ac227c', 1151: '94d630e7a7', 1152: '34e95c99ba', 1201: '6525c73668', 1202: '973c699ebc', 1203: '3d7682d66b', 1204: 'b67a5cbd13', 1205: '3658d3b008',
    1252: 'f4c430ee04', 1301: '7bbb1d6c51', 1302: '74bb547190', 1303: 'b0bc6abd4b', 1304: '108ba72c8c', 1305: '8a24acd5fc', 1351: 'c9d8b11f54', 1401: 'ae43ee8040',
    1402: '53c1f068b0', 1403: 'a0e10c2865', 1404: 'a9863b95d2', 1406: 'e762c8529e', 1451: '8de37317e0', 1452: '7ca2133fc3', 1501: '49829aa9ec', 1502: '2ba627eb09',
    1503: 'b294974f8a', 1504: '34a889f1ae', 1505: '2dbfd15d9b', 1551: 'dce98d2aaf', 1552: '88a26fca41', 2101: 'f49116dcd9', 2102: 'b1c0b20188', 2103: '00630ba864',
    2105: '5e0eb60b8a', 2151: '3161641863', 2201: '48d1e6250b', 2202: '02be21b176', 2203: 'a14264f2cb', 2204: 'f2f7c1ef2b', 2205: '12f85698b0', 2251: 'c1bcef2e55',
    2301: 'a1bb5cd924', 2302: '48d5032088', 2303: '6d184d6110', 2304: 'd2789d753a', 2305: 'd7e56e1d0c', 2351: '137f9f979e', 2401: '98b0875b5c', 2402: 'aa6c620f53',
    2403: '97d25e0827', 2404: '8ccc713be3', 2405: 'e84223172a', 2406: 'cf7b16c949', 2451: 'ae251fd061', 2452: 'f394b4d8e7', 2501: '8a4c95dece', 2503: 'fc19301e05',
    2504: '257c7e364a', 2505: 'e913db7f2c', 2551: '56a4f5d038', 2552: '72d96c7990', 2553: '01bc075f80', 2554: '383f5f5bf1', 3101: '3fdda564b7', 3102: '8c80752028',
    3103: '4eb82764da', 3104: 'ef8dc3a404', 3105: '1c1365fb09', 3151: '5f22164516', 3201: 'd154c61f8c', 3202: '8a9aad18d1', 3203: 'a3bc4bf7b4', 3205: '8d9b0c84b1',
    3206: '0f48b4e679', 3251: '5193551fc9', 3300: '601b77e528', 3301: '6785b4c14e', 3302: 'd222520019', 3303: '3d0a2c770a', 3304: '0ca42ebbac', 3305: 'dae602727a',
    3351: 'e1997aff29', 3401: '25033979e4', 3402: '2cdd2ba567', 3403: '2d645c9c18', 3405: '5666ec11d1', 3452: 'c8c7266cba', 3501: 'e3cc7dc629', 3502: 'ffaf9be6c2',
    3503: 'b63145a572', 3504: '79dd59ecc6', 3505: '7b66fc4180', 3551: '2917b7efa8', 3552: 'b05d36f3a7', 3601: 'd27e4432f4', 3602: 'd7f3462b08', 3603: '180e50ccf6',
    3604: '5645a1a27a', 3605: '2f0a107b80', 3606: '0bcc003b6c', 3607: 'd1ad6e0633', 3651: '5d15aff75b', 3652: '0f3dbd4851', 3653: '769ca9916b', 4101: 'e395ad230f',
    4102: '6e03296fad', 4103: '5fa5e1f6a6', 4104: '6fe053bd05', 4105: '4bcf9d9d6e', 4151: 'c293154a89', 4201: '65fa7f65b0', 4202: 'ad5ed29545', 4203: '52f2114e44',
    4204: 'aaee1729eb', 4251: '69ecc98b07', 4301: '2edeec8718', 4302: '7e1905b652', 4304: '9070c2f759', 4351: '77142e99ba', 4352: '89dc62a646', 4353: 'bad115fa6f',
    4401: '6b09adbbef', 4402: '7b33834d75', 4403: '6ef5f9d228', 4404: '7b93294911', 4405: '871ba1843a', 4451: '7dad7222c2', 5101: '2d11f186b0', 5102: 'c9014161cc',
    5103: '255bf9f801', 5104: 'f6f8a6164f', 5105: '90e592f5d4', 5151: '7228294821', 5201: '3b6c362235', 5202: '3ee185e427', 5203: 'e3facc89eb', 5204: 'b04ce09e9e',
    5205: '98cc31617e', 5251: '8247fefc9d', 5252: 'c3488057a8', 5253: 'b56187e4bf', 5301: '78e07ac519', 5302: 'c3f32a99e3', 5304: '0694a54d6e', 5305: 'c9a6df5e38',
    5351: 'edf45c9ad9', 5352: 'd41dd1a6c9', 5401: '08fb37404a', 5402: 'b74e19770a', 5404: '9424455823', 5405: '9e2a607db4', 5451: '4c3044327f', 6100: 'cb6cde88e4',
    6101: 'ff495601b0', 6102: 'ec7c423353', 6104: '52618487dd', 6105: 'e725439f8b', 6151: 'bf12a66cda', 6201: '3177ce9ccb', 6202: '2782183dec', 6203: '22ffb912ae',
    6205: 'fe67b1b80a', 6251: 'f7c5100284', 6301: 'd19d40615c', 6302: '8d41ea4be1', 6303: 'aafaa20eee', 6304: 'c0da758775', 6305: '56f9cab458', 6351: '536ec4caa4',
    6352: '5beec4028c', 6353: '2a42e455ef', 6401: '6881711510', 6403: '37e11bc900', 6404: 'eb49db0ecd', 6405: '4a06c9c6f3', 6451: 'e1739c4fb6', 7101: 'e3fede6591',
    7102: '956c8b7c06', 7103: 'e348475ae4', 7104: 'b6c4bb484a', 7105: '4a0db2b8e1', 7106: 'b9cc70f8a1', 7151: '51a0d1574c', 7201: 'dfb2fedfb0', 7202: 'c5ec9d67c6',
    7203: '31723391f6', 7204: '204c1ce1b5', 7251: 'ff4488ffd3', 7301: '29fd3e7afc', 7302: '7af7f277fc', 7303: '9abd89e4bf', 7304: '7b8b10138c', 7306: '78e8f489e3',
    7351: 'be8abe4943', 7352: '099af5b17c', 7353: '783e9d51cc', 7401: '7be5255915', 7402: '6fab3003f2', 7403: '8d91cbaab5', 7404: '792de08298', 7405: 'ba2ded9174',
    7406: '2daa01b612', 7451: '1629d2c70c'
  };
  // Build yang pernah terbit, beserta bab di daftar atas yang pada build itu masih lain. Bab 1100
  // tercantum di empat build pertama karena adegannya ditulis ulang sesudahnya.
  var LEGACY_BUILDS = {
    '7c9ad488d06a': [1001, 1002, 1003, 1100, 2103, 2401, 2404, 2452, 3151, 3251, 3402, 3452, 3502, 4251, 5201, 5202, 5302, 5304, 5402, 6205, 6403, 7201, 7203],
    'e839333e4241': [1001, 1002, 1003, 1100, 2103, 3502, 5201, 5202, 5302, 5304, 6403],
    'defd75fefa91': [1001, 1002, 1003, 1100, 2103, 3502, 5201, 5202, 5302, 5304],
    '1ac498cb0ab7': [1001, 1002, 1003, 1100],
    'babf1c44c7a6': []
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
    var redo = LEGACY_BUILDS[build];
    return !redo || redo.indexOf(ch.id) >= 0 || LEGACY_RULES[ch.id] !== ch.rules;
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

  // Simpanan sebelum 13.0.0 memakai Integritas dan Kepemimpinan. Keduanya dihitung ulang dari jejak
  // keputusan sebagai Satya dan Wicaksana, mulai dari nilai awal permainan itu. Pembaruan tidak boleh
  // membuat pemain langsung diberhentikan, jadi Satya paling rendah 40.
  function renameStats(s, picked) {
    if (s.integrity == null && s.leadership == null) return;
    var move = window.VN_RULES.move;
    var first = s.trail.filter(Array.isArray)[0];
    var satya = first && typeof first[5] === 'number' ? first[5] : s.integrity;
    var wicaksana = first && typeof first[6] === 'number' ? first[6] : s.leadership;
    s.trail.forEach(function (t, n) {
      if (!Array.isArray(t)) return;
      t[5] = satya;
      t[6] = wicaksana;
      var opt = picked[n];
      if (!opt) return;
      satya = move(satya, opt.satya || 0);
      wicaksana = move(wicaksana, opt.wicaksana || 0);
    });
    s.satya = Math.max(40, satya);
    s.wicaksana = wicaksana;
    delete s.integrity;
    delete s.leadership;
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
    var known = legacy || Object.prototype.hasOwnProperty.call(LEGACY_BUILDS, s.build);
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
    renameStats(s, picked);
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
    s.satya = t[5];
    s.wicaksana = t[6];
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
      // hanya bila aturan dan isi pertanyaan/opsi terbukti masih sama.
      else sameChapter = s.stableTrailIds === true && !!s.chapterLogic &&
        (s.chapterLogic === ch.logic || !chapterChanged(originBuild, ch)) && layoutCompatible(s, ch);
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
    resolve: resolve,
    chapterChanged: chapterChanged,
    beats: segBeats,
    epilogueSignature: epilogueSignature,
    canEnter: canEnter,
    migrate: migrate,
    prepareResume: prepareResume
  };
}());
