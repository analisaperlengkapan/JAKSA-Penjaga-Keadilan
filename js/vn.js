/* Mesin visual novel JAKSA v12. Tanpa framework; semua aset ada di repo ini.
 * Data cerita: window.VN_DATA (dihasilkan scripts/build-story.mjs dari story/*.txt).
 * Ditulis dalam ES5 agar tetap berjalan di WebView Android lama. */
(function () {
  'use strict';

  var D = window.VN_DATA;
  if (!D) return;

  /* ------------------------------------------------------------------ *
   * Indeks data
   * ------------------------------------------------------------------ */
  var byId = {};
  D.chapters.forEach(function (c) { byId[c.id] = c; });
  var main = D.chapters.filter(function (c) { return !c.branch; });
  var mainIdx = {};
  main.forEach(function (c, i) { mainIdx[c.id] = i; });
  var actByNum = {};
  D.acts.forEach(function (a) { actByNum[a.number] = a; });
  var sagaByNum = {};
  D.sagas.forEach(function (s) { sagaByNum[s.number] = s; });
  var endingById = {};
  D.endings.forEach(function (e) { endingById[e.id] = e; });
  var actMain = {};
  var sagaCard = {}; // bab yang menampilkan kartu pembuka saga; prolog mendahuluinya
  var prologs = 0;
  main.forEach(function (c) {
    if (c.prolog) { prologs += 1; return; }
    (actMain[c.act] = actMain[c.act] || []).push(c.id);
    if (!sagaCard[c.saga]) sagaCard[c.saga] = c.id;
  });
  var sagaStartIds = {};
  D.sagas.forEach(function (s) { if (s.start) sagaStartIds[s.start] = s.number; });

  var SAVE_BASE = 'jaksa.vn.v3';
  var META_BASE = 'jaksa.vn.v3.meta';
  var SETTINGS_KEY = 'jaksa.vn.settings';
  function storeKey(base) {
    return window.JaksaProfiles ? window.JaksaProfiles.storageKey(base) : base;
  }

  /* ------------------------------------------------------------------ *
   * Status permainan
   * ------------------------------------------------------------------ */
  function freshState(sagaNum, name) {
    var saga = sagaByNum[sagaNum || 1] || D.sagas[0];
    var stats = saga.stats || { satya: 60, wicaksana: 50, threat: 10 };
    return {
      v: 3,
      chapter: saga.start || D.chapters[0].id,
      beat: 0,
      seg: 'open',
      decision: 0,
      visitStart: 0,
      score: 0,
      maxScore: 0,
      satya: stats.satya,
      wicaksana: stats.wicaksana,
      threat: stats.threat,
      flags: (saga.flags || []).slice(),
      notes: [],
      visited: [],
      seenCast: [],
      log: [],
      logTotal: 0,
      trail: [],
      rewinds: 0,
      phase: 'chapter',
      shift: [],
      optionOrders: {},
      puzzles: {},
      picks: {},
      hints: {},
      build: D.build || '',
      layout: window.VN_SAVE ? window.VN_SAVE.layout : 2,
      outcome: null,
      lastDelta: null,
      pendingEnding: null,
      epi: 0,
      name: name || D.defaultName || 'Arka',
      startSaga: saga.number,
      beatId: '',
      chapterLogic: ''
    };
  }

  var state = freshState(1);
  var settings = loadSettings();
  var typing = false;
  var typeTimer = null;
  var fullText = '';
  var autoEnabled = false;
  var autoTimer = null;
  var resumeAutoAfterPause = false;
  var lastSpeaker = null;
  var spot = '';
  var modalTab = 'notes';
  var logView = 'text';
  var toastTimer = null;
  var pendingNewSaga = 1;

  function $(id) { return document.getElementById(id); }
  function pad(n, w) { var s = String(n); while (s.length < (w || 2)) s = '0' + s; return s; }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(s) { return esc(s).replace(/\{nama\}/g, esc(state.name)); }
  function plain(s) { return String(s == null ? '' : s).replace(/\{nama\}/g, state.name); }
  function castOf(key) {
    if (key === 'you') return { name: state.name, initials: initialsOf(state.name), role: rankParts(currentRank()).jabatan, label: jenjangOf(chapter()) === D.ladder[0].key ? D.ladder[0].title : 'Jaksa', tone: '#d9b45a', look: 'uniform short', intro: '' };
    var c = D.cast[key];
    var t = c && titleOf(key);
    if (t) return { name: c.name, initials: c.initials, role: t.role, label: t.label, tone: c.tone, look: c.look, intro: t.intro || c.intro };
    return c || { name: 'Narasi', initials: '§', role: 'Berkas Perkara', label: 'Narasi', tone: '#8e8578', look: 'narrator', intro: '' };
  }
  // Jabatan tokoh mengikuti waktu cerita: entri terakhir yang babnya sudah tercapai dan syaratnya terpenuhi.
  function titleOf(key) {
    var list = D.titles && D.titles[key] || [];
    for (var i = list.length - 1; i >= 0; i -= 1) if (arrived(list[i].from) && check(list[i].if)) return list[i];
    return null;
  }
  // Cabang hanya terhitung tercapai bila pernah dimasuki.
  function arrived(id) {
    var now = chapter();
    if (typeof id === 'string') return state.pendingEnding === id; // hanya berlaku di epilog akhir itu
    if (id === now.id) return true;
    return byId[id].branch ? state.visited.indexOf(id) !== -1 : storyPos(id) <= storyPos(now.id);
  }
  function initialsOf(name) {
    var parts = String(name || 'A').trim().split(/\s+/);
    return ((parts[0] || 'A').charAt(0) + (parts[1] ? parts[1].charAt(0) : (parts[0] || 'A').charAt(1) || '')).toUpperCase();
  }
  function chapter() { return byId[state.chapter] || D.chapters[0]; }
  function actOf(ch) { return actByNum[ch.act] || D.acts[0]; }
  function sagaOf(ch) { return sagaByNum[ch.saga] || D.sagas[0]; }
  function mainNumber(id) { return (mainIdx[id] != null ? mainIdx[id] : 0) + 1 - prologs; }
  function babLabel(ch) { return ch.branch ? 'Cabang' : 'Bab ' + pad(mainNumber(ch.id), 3); }
  // Letak bab untuk HUD, jeda, catatan, dan tombol Lanjutkan.
  function whereOf(ch, brief) {
    if (ch.prolog) return 'Prolog';
    return 'Saga ' + roman(ch.saga) + (brief ? '' : ' · Akta ' + pad(ch.act)) + ' · ' + babLabel(ch);
  }
  // Cerita yang belum dibuka tidak boleh bocor: istilah, jabatan, dan akta hanya tampil setelah babnya tercapai.
  function storyPos(id) {
    var ch = byId[id];
    var hop = 0;
    while (ch && ch.branch && hop < 9) { ch = byId[ch.after]; hop += 1; }
    return ch && mainIdx[ch.id] != null ? mainIdx[ch.id] : -1;
  }
  function furthestPos() {
    var from = sagaByNum[state.startSaga];
    var before = from && from.number > 1 ? storyPos(from.start) - 1 : -1;
    return state.visited.reduce(function (top, id) { return Math.max(top, storyPos(id)); }, before);
  }
  function reached(id, top) {
    if (state.visited.indexOf(id) !== -1) return true;
    var pos = storyPos(id);
    return byId[id] && byId[id].branch ? pos < top : pos <= top;
  }
  function finishedOnce(meta) {
    return meta.endings.some(function (id) { return endingById[id] && endingById[id].kind === 'final'; });
  }
  function rankOf(ch) { return ch.echelon || actOf(ch).rank; }
  function currentRank() { return rankOf(chapter()); }
  // Tangga jenjang jabatan: bab boleh menimpa jenjang aktanya (mis. menjabat Plt. sementara).
  var ladder = D.ladder || [];
  var ladderIdx = {};
  ladder.forEach(function (l, i) { ladderIdx[l.key] = i; });
  function jenjangOf(ch) { return ch.jenjang || actOf(ch).jenjang || ''; }
  function ladderStep(key) { return ladderIdx[key] != null ? ladder[ladderIdx[key]] : null; }
  function hasFlag(f) { return state.flags.indexOf(f) !== -1; }
  function addFlags(list) {
    (list || []).forEach(function (f) { if (f && state.flags.indexOf(f) === -1) state.flags.push(f); });
  }
  function pct() { return state.maxScore > 0 ? state.score / state.maxScore : 0; }
  function check(cond) { return window.VN_RULES.holds(cond, state); }
  function isClue(f) { return !!(D.clues && D.clues[f]); }
  // Alasan sebuah opsi terkunci: kurang bukti, kejujurannya belum dipercaya (Satya), belum dikenal
  // cakap (Adhi), atau tim belum mau ikut (Wicaksana). Kosong berarti pemain tidak perlu tahu.
  function lockReason(cond) {
    if (!cond) return '';
    var missing = (cond.all || []).filter(function (f) { return !hasFlag(f); });
    if (missing.length && !missing.every(isClue)) return '';
    if (!check({ none: cond.none, any: cond.any, max: cond.max, count: cond.count })) return '';
    if (missing.length) return 'Terkunci — butuh bukti yang belum kamu temukan di bab sebelumnya.';
    var min = cond.min || {};
    if (min.S > state.satya) return 'Terkunci — butuh Satya ' + min.S + ', kamu ' + Math.round(state.satya) + '. Kejujuranmu belum cukup dipercaya untuk langkah ini.';
    if (min.A > R.adhi(state)) return 'Terkunci — butuh Adhi ' + min.A + ', kamu ' + Math.round(R.adhi(state)) + '. Hasil kerjamu belakangan ini belum meyakinkan untuk langkah ini.';
    if (min.W > state.wicaksana) return 'Terkunci — butuh Wicaksana ' + min.W + ', kamu ' + Math.round(state.wicaksana) + '. Timmu belum mau mengikutimu sejauh ini.';
    return '';
  }
  // Adegan bab terbagi menjadi bagian: open (pembuka), react (reaksi atas pilihan),
  // lead (sambungan sebelum keputusan berikutnya), dan tail (penutup).
  function beatsOf(ch, seg) {
    return window.VN_SAVE.beats(ch, state, seg);
  }
  function allBeats(ch) {
    var out = ch.beats.concat(ch.tail || []);
    choicesOf(ch).forEach(function (c) {
      out = out.concat(c.lead || []);
      c.options.forEach(function (o) { out = out.concat(o.react || []); });
    });
    return out;
  }
  function choicesOf(ch) { return ch.choices || []; }

  /* ------------------------------------------------------------------ *
   * Jabatan & lencana
   * ------------------------------------------------------------------ */
  function rankParts(rank) {
    var parts = String(rank || '').split(' · ');
    return { jabatan: parts[0] || 'Jaksa', pangkat: parts[1] || '', satker: parts[2] || parts[1] || '' };
  }
  var SHORT_RANKS = [
    ['Pelaksana Tugas Jaksa Agung Muda Tindak Pidana Khusus', 'Plt. JAM Pidsus'],
    ['Jaksa Agung Muda Tindak Pidana Khusus', 'JAM Pidsus'],
    ['Pelaksana Tugas Jaksa Agung', 'Plt. Jaksa Agung'],
    ['Wakil Jaksa Agung', 'Wakil Jaksa Agung'],
    ['Jaksa Agung', 'Jaksa Agung'],
    ['Direktur Penyidikan', 'Dirdik Pidsus'],
    ['Pelaksana Tugas Kepala Kejaksaan Tinggi', 'Plt. Kajati'],
    ['Wakil Kepala Kejaksaan Tinggi', 'Wakajati'],
    ['Kepala Kejaksaan Tinggi', 'Kajati'],
    ['Asisten Tindak Pidana Khusus', 'Aspidsus'],
    ['Pelaksana Tugas Kepala Kejaksaan Negeri', 'Plt. Kajari'],
    ['Kepala Kejaksaan Negeri', 'Kajari'],
    ['Kepala Seksi Tindak Pidana Khusus', 'Kasi Pidsus'],
    ['Kepala Subseksi Penyidikan', 'Kasubsi Penyidikan'],
    ['Calon Jaksa', 'Calon Jaksa'],
    ['Jaksa Fungsional', 'Jaksa']
  ];
  function shortRank(rank) {
    var j = rankParts(rank).jabatan;
    for (var i = 0; i < SHORT_RANKS.length; i += 1) if (j.indexOf(SHORT_RANKS[i][0]) === 0) return SHORT_RANKS[i][1];
    return j;
  }
  var PANGKAT = [
    ['Adhyaksa Utama', { stars: 4 }],
    ['Nindya Pati Jaksa', { stars: 3 }],
    ['Madya Pati Jaksa', { stars: 2 }],
    ['Muda Pati Jaksa', { stars: 1 }],
    ['Nindya Wira Jaksa', { flowers: 3 }],
    ['Adi Wira Jaksa', { flowers: 2 }],
    ['Sena Wira Jaksa', { flowers: 1 }],
    ['Madya Wira Jaksa', { bars: 3 }],
    ['Muda Wira Jaksa', { bars: 2 }],
    ['Yuana Wira Jaksa', { bars: 1 }],
    ['Penata Muda', { bars: 1, office: true }],
    ['Siswa PPPJ', { cadet: true }]
  ];
  // Nama pangkat menurut Pasal 17 dan 18 PP 46/2026.
  // Tanda pangkat PDH menurut Lampiran II Peraturan Kejaksaan Nomor 4 Tahun 2021 (hlm. 77-96).
  // Calon jaksa belum memakai tulisan JAKSA: tandanya tanda Tata Usaha, KEJAKSAAN RI.
  // Tanda siswa hanya selama diklat, menurut Lampiran Keputusan Jaksa Agung Nomor 151 Tahun 2025 (hlm. 7).
  // Lis merah = tanda pangkat komando: Jaksa Agung, Wakil Jaksa Agung, Kajati, Wakajati, dan Kajari.
  // Pelaksana Tugas tetap memakai tanda pangkat dari jabatan definitifnya.
  var KOMANDO = /^(Kepala Kejaksaan|Wakil Kepala Kejaksaan|Pelaksana Tugas Kepala Kejaksaan Tinggi|Wakil Jaksa Agung|Pelaksana Tugas Jaksa Agung(?! Muda)|Jaksa Agung(?! Muda))/;
  function badgeSpec(rank) {
    var p = rankParts(rank);
    var spec = { bars: 1 };
    for (var i = 0; i < PANGKAT.length; i += 1) if (p.pangkat.indexOf(PANGKAT[i][0]) === 0) { spec = PANGKAT[i][1]; break; }
    return { spec: spec, komando: !spec.cadet && KOMANDO.test(p.jabatan) };
  }
  function badgeLabel(rank) {
    var info = badgeSpec(rank);
    var b = info.spec;
    if (b.cadet) return 'tanda siswa PPPJ, dasar merah bertulisan kuning';
    var t = b.bars ? b.bars + ' balok kuning' : b.flowers ? b.flowers + ' melati kuning' : b.stars + ' bintang emas bersudut tiga';
    return t + (info.komando ? ', lis merah tanda pangkat komando' : ', lis coklat tua') + (b.office ? ', tulisan KEJAKSAAN RI' : '');
  }
  // Dasar tanda pangkat digambar oleh CSS (.pangkat), bukan SVG: mode gelap paksa membalik isian SVG yang gelap.
  function badgeSvg(rank) {
    var info = badgeSpec(rank);
    var s = info.spec;
    var body = '';
    var i, n;
    if (s.cadet) {
      return '<span class="pangkat is-siswa"><svg viewBox="0 0 40 56" aria-hidden="true" focusable="false">' +
        logo(20, 12.4, 6) + '<g text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" fill="#ffcf3f">' +
        '<text x="20" y="27" font-size="5" textLength="15" lengthAdjust="spacingAndGlyphs">BADIKLAT</text>' +
        '<text x="20" y="33" font-size="5" textLength="18" lengthAdjust="spacingAndGlyphs">KEJAKSAAN</text>' +
        '<text x="20" y="48.5" font-size="11" font-style="italic" textLength="21" lengthAdjust="spacingAndGlyphs">PPPJ</text></g></svg></span>';
    }
    if (s.bars) for (i = 0, n = s.bars; i < n; i += 1) body += '<rect x="12" y="' + (29 - (n - 1) * 3.6 + i * 7.2) + '" width="16" height="4.4" rx=".8" fill="#e9bd22" stroke="#fbe38a" stroke-width=".4"/>';
    if (s.flowers) for (i = 0, n = s.flowers; i < n; i += 1) body += flower(20, (n > 2 ? 30.6 : 31) - (n - 1) * 4.7 + i * 9.4, n > 2 ? 4 : 4.7);
    if (s.stars) for (i = 0, n = s.stars; i < n; i += 1) body += star(20, (n === 4 ? 25.4 : 27.5) - (n - 1) * 5.2 + i * 10.4, 6.6);
    return '<span class="pangkat' + (info.komando ? ' is-komando' : '') + '"><svg viewBox="0 0 40 56" aria-hidden="true" focusable="false">' +
      (s.stars ? '' : logo(20, 10.2, 5.4)) + body +
      '<text x="20" y="51" text-anchor="middle" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="' + (s.office ? 5 : 7.4) + '" textLength="' + (s.office ? 30 : 20) + '" lengthAdjust="spacingAndGlyphs" fill="' + (s.stars ? '#f3dfa0' : '#e9bd22') + '">' + (s.office ? 'KEJAKSAAN RI' : 'JAKSA') + '</text></svg></span>';
  }
  // Logo Kejaksaan yang disederhanakan: timbangan dan pedang di dalam padi dan kapas.
  function logo(cx, cy, r) {
    var g = '<g transform="translate(' + cx + ' ' + cy + ') scale(' + (r / 10).toFixed(2) + ')" fill="none" stroke="#e9bd22">';
    return g + '<path d="M-3-8.6C-9-6-10.4 1-7 6c1.8 2.6 4.4 3.6 7 3.6S5.200 8.600 7 6C10.400 1 9-6 3-8.600" stroke-width="2.4" stroke-dasharray="2.200 .7"/>' +
      '<path d="M0-6.600V6.400M-4.800-3.600h9.600M-1.600 4h3.200" stroke-width="1.300"/><path d="M-6.600 1.400h3.600l-1.800-4.600zM3 1.400h3.600L4.800-3.200z" stroke-width=".9"/></g>';
  }
  // Melati: tiga kelopak bulat. Bintang: bersudut tiga dan berfaset, seperti gambar lampiran.
  function flower(cx, cy, r) {
    var p = r * 0.56;
    return '<g fill="#e9bd22" stroke="#b98a10" stroke-width=".4">' +
      '<circle cx="' + (cx - r * 0.55) + '" cy="' + (cy + r * 0.38) + '" r="' + p + '"/>' +
      '<circle cx="' + (cx + r * 0.55) + '" cy="' + (cy + r * 0.38) + '" r="' + p + '"/>' +
      '<circle cx="' + cx + '" cy="' + (cy - r * 0.55) + '" r="' + p + '"/></g>' +
      '<path d="M' + cx + ' ' + cy + 'v' + (-r * 0.6) + 'M' + cx + ' ' + cy + 'l' + (r * 0.55) + ' ' + (r * 0.4) + 'M' + cx + ' ' + cy + 'l' + (-r * 0.55) + ' ' + (r * 0.4) + '" stroke="#fbe38a" stroke-width=".6"/>';
  }
  function star(cx, cy, r) {
    var tip = [];
    var dent = [];
    var i, a;
    for (i = 0; i < 3; i += 1) {
      a = -Math.PI / 2 + i * 2 * Math.PI / 3;
      tip.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.86]);
      a += Math.PI / 3;
      dent.push([cx + Math.cos(a) * r * 0.27, cy + Math.sin(a) * r * 0.27]);
    }
    var side = ['#fbe08a', '#b97d1d', '#8a5a12', '#e8b84a', '#f3cc62', '#a86f18'];
    var out = '';
    function face(p, q, c) { return '<path d="M' + cx + ' ' + cy + 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'L' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'z" fill="' + c + '"/>'; }
    for (i = 0; i < 3; i += 1) out += face(tip[i], dent[i], side[i * 2 + 1]) + face(dent[i], tip[(i + 1) % 3], side[(i * 2 + 2) % 6]);
    return '<g stroke="#5e3b0a" stroke-width=".15">' + out + '</g>';
  }

  /* ------------------------------------------------------------------ *
   * Gambar: latar, potret, dan foto bukti (peta di js/vn-media.js)
   * ------------------------------------------------------------------ */
  var R = window.VN_RULES;
  var M = window.VN_MEDIA;
  var loaded = {};
  var RETRY = [700, 2500, 8000, 20000]; // jeda sebelum gambar yang gagal dimuat dicoba lagi
  function preload(url) {
    if (loaded[url]) return;
    loaded[url] = new Image();
    loaded[url].onerror = function () { delete loaded[url]; }; // boleh dicoba lagi nanti
    loaded[url].src = url;
  }
  // when: bab atau nomor akta; kosong berarti bab yang sedang dimainkan.
  function faceOf(key, when) {
    var beat = !when && key === 'you' && state.phase === 'epilogue' ? epiBeat() : null;
    return beat && beat.wear || M.face(key, when || chapter(), state.pendingEnding, when ? '' : String(spot || '').split('|')[0]);
  }
  // Gambar yang gagal dimuat disembunyikan; cerita tetap terbaca.
  function img(url, cls, lazy) {
    return '<img src="' + esc(url) + '" alt=""' + (cls ? ' class="' + cls + '"' : '') + (lazy ? ' loading="lazy"' : '') + ' decoding="async" draggable="false">';
  }
  // Foto bukti bisa diketuk untuk diperbesar. Di kartu pilihan, tombolnya terpisah supaya kartunya tidak ikut terpilih.
  var LENS = '<span class="lens" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5M10.5 8v5M8 10.5h5"/></svg></span>';
  var zoomFrom = null;
  function zoomable(key, name, lazy) {
    return '<button class="zoom-pic" type="button" data-zoom="' + esc(key) + '" aria-label="Perbesar foto: ' + esc(plain(name)) + '">' + img(M.clueUrl(key), '', lazy) + LENS + '</button>';
  }
  function zoomButton(key, name) {
    return '<button class="zoom-mini" type="button" data-zoom="' + esc(key) + '" aria-label="Perbesar foto: ' + esc(plain(name)) + '">' + LENS + '</button>';
  }
  function openZoom(from) {
    zoomFrom = from;
    var old = els.zoom.querySelector('img'), img = document.createElement('img');
    if (old) old.parentNode.removeChild(old);
    els.zoomName.textContent = from.getAttribute('aria-label').replace(/^Perbesar foto: /, '');
    img.alt = 'Foto ' + els.zoomName.textContent;
    img.draggable = false;
    img.src = M.clueUrl(from.dataset.zoom);
    els.zoomName.parentNode.insertBefore(img, els.zoomName);
    els.zoom.hidden = false;
    try { els.zoomClose.focus(); } catch (e) { /* abaikan */ }
  }
  function closeZoom() {
    els.zoom.hidden = true;
    if (zoomFrom && document.contains(zoomFrom)) { try { zoomFrom.focus({ preventScroll: true }); } catch (e) { /* abaikan */ } }
    zoomFrom = null;
  }
  function sceneOf(ch) { return M.scene(ch.bg, ch.place, ch.time); }
  // Muat dulu potret dan semua latar bab ini serta latar bab berikutnya selagi kartu bab dibaca.
  function preloadChapter(ch) {
    preload(M.sceneUrl(sceneOf(ch)));
    preload(M.faceUrl(faceOf('you', ch)));
    allBeats(ch).concat(choicesOf(ch)).forEach(function (b) {
      var who = b.show || b.who;
      if (D.cast[who]) preload(M.faceUrl(M.face(who, ch, null, b.place)));
      if (b.place) preload(M.faceUrl(M.face('you', ch, null, b.place)));
      if (b.place || b.time) preload(M.sceneUrl(M.scene(ch.bg, b.place || ch.place, b.time || ch.time)));
    });
    if (byId[ch.next]) preload(M.sceneUrl(sceneOf(byId[ch.next])));
  }

  /* ------------------------------------------------------------------ *
   * Elemen DOM
   * ------------------------------------------------------------------ */
  var els = {};
  [
    'screen-title', 'screen-game', 'screen-end', 'title-lede', 'title-stats', 'btn-start', 'btn-resume', 'btn-sagas', 'btn-endings',
    'saga-tree', 'hud-kicker', 'hud-title', 'hud-progress', 'play', 'stage', 'scene-art', 'portrait', 'portrait-you', 'title-cast', 'nameplate', 'speaker-intro',
    'dialogue', 'continue-hint', 'choice', 'outcome', 'chapter', 'card-name', 'card-rank', 'card-badge', 'card-unit', 'card-pangkat',
    'm-satya', 'm-adhi', 'm-wicaksana', 'm-threat', 'v-satya', 'v-adhi', 'v-wicaksana', 'v-threat', 'v-score', 'v-clues', 'v-threads', 'side-tools',
    'btn-save', 'btn-exit', 'btn-auto', 'btn-sound', 'pause-sound', 'pause', 'pause-card', 'pause-title', 'pause-copy', 'pause-exit', 'pause-resume',
    'pause-where', 'speed-group', 'modal', 'modal-title', 'modal-tabs', 'modal-body', 'modal-close', 'sheet', 'sheet-title', 'sheet-body', 'sheet-close',
    'name-modal', 'name-form', 'name-input', 'name-cancel', 'name-saga', 'name-title', 'toast', 'scene-caption',
    'zoom', 'zoom-name', 'zoom-close'
  ].forEach(function (id) { els[id.replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); })] = $(id); });

  function showScreen(id) {
    ['screen-title', 'screen-game', 'screen-end'].forEach(function (sid) {
      var el = $(sid);
      if (el) el.classList.toggle('is-active', sid === id);
    });
    document.body.dataset.screen = id.replace('screen-', '');
  }
  function sound(name) {
    if (!window.Sound) return;
    try { window.Sound.unlock(); if (window.Sound[name]) window.Sound[name](); } catch (e) { /* abaikan */ }
  }

  /* ------------------------------------------------------------------ *
   * Simpan & muat
   * ------------------------------------------------------------------ */
  function activeBeatId() {
    if (state.phase !== 'dialogue') return '';
    var beat = beatsOf(chapter(), state.seg)[state.beat];
    return beat && beat.bid || '';
  }
  function save() {
    try {
      var copy = {};
      for (var k in state) if (Object.prototype.hasOwnProperty.call(state, k)) copy[k] = state[k];
      copy.log = state.log.slice(-80);
      var current = byId[state.chapter];
      copy.chapterFp = current ? current.fp || '' : '';
      copy.chapterLogic = current ? current.logic || '' : '';
      copy.beatId = activeBeatId();
      copy.epiFp = state.pendingEnding && window.VN_SAVE && window.VN_SAVE.epilogueSignature
        ? window.VN_SAVE.epilogueSignature(endingById[state.pendingEnding]) : '';
      localStorage.setItem(storeKey(SAVE_BASE), JSON.stringify(copy));
      return true;
    } catch (e) { return false; }
  }
  function loadSave() {
    try {
      var raw = localStorage.getItem(storeKey(SAVE_BASE));
      if (!raw) return null;
      var s = JSON.parse(raw);
      if (!s || s.v !== 3 || !byId[s.chapter]) return null;
      var originBuild = s.build;
      var sameBuild = s.build === (D.build || '');
      // Migrasi harus membaca build lama sebelum nilai bawaan menimpa penanda susunannya.
      if (window.VN_SAVE) window.VN_SAVE.migrate(s, byId);
      var base = freshState(s.startSaga || 1, s.name);
      for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k) && s[k] == null) s[k] = base[k];
      if (!Array.isArray(s.flags)) s.flags = [];
      if (!Array.isArray(s.notes)) s.notes = [];
      if (!Array.isArray(s.visited)) s.visited = [];
      if (!Array.isArray(s.log)) s.log = [];
      if (!Array.isArray(s.trail)) s.trail = [];
      if (typeof s.optionOrders !== 'object' || !s.optionOrders) s.optionOrders = {};
      if (typeof s.puzzles !== 'object' || !s.puzzles) s.puzzles = {};
      if (typeof s.hints !== 'object' || !s.hints) s.hints = {};
      if (typeof s.picks !== 'object' || !s.picks) s.picks = {};
      if (window.VN_SAVE && window.VN_SAVE.prepareResume) {
        // Bab yang masih cocok melanjutkan kursor; bab yang berubah dipulihkan
        // ke keadaan sebelum keputusan pertamanya agar tidak dihitung dua kali.
        // Bandingkan dengan build asal simpanan, sebelum build aktif menimpanya.
        var _prep = window.VN_SAVE.prepareResume(s, byId, originBuild, D.build || '', endingById[s.pendingEnding]);
        if (_prep) s.optionOrders = {};
      }
      if (!sameBuild) {
        s.build = D.build || '';
      }
      if (s.pendingEnding && !endingById[s.pendingEnding]) s.pendingEnding = null;
      return s;
    } catch (e) { return null; }
  }
  function clearSave() { try { localStorage.removeItem(storeKey(SAVE_BASE)); } catch (e) { /* abaikan */ } }
  function loadMeta() {
    try {
      var m = JSON.parse(localStorage.getItem(storeKey(META_BASE)) || 'null');
      if (m && Array.isArray(m.endings) && Array.isArray(m.sagas)) return m;
    } catch (e) { /* abaikan */ }
    return { endings: [], sagas: [1], best: 0, runs: 0 };
  }
  function saveMeta(m) { try { localStorage.setItem(storeKey(META_BASE), JSON.stringify(m)); } catch (e) { /* abaikan */ } }
  function unlockSaga(n) {
    var m = loadMeta();
    if (m.sagas.indexOf(n) === -1) { m.sagas.push(n); m.sagas.sort(function (a, b) { return a - b; }); saveMeta(m); }
  }
  function loadSettings() {
    try {
      var s = JSON.parse(localStorage.getItem(SETTINGS_KEY) || 'null');
      if (s && typeof s.speed === 'string') return s;
    } catch (e) { /* abaikan */ }
    return { speed: 'normal' };
  }
  function saveSettings() { try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) { /* abaikan */ } }

  /* ------------------------------------------------------------------ *
   * Auto-play & mesin ketik
   * ------------------------------------------------------------------ */
  function clearAuto() { clearTimeout(autoTimer); autoTimer = null; }
  function overlayOpen() {
    return (els.pause && !els.pause.hidden) || (els.modal && !els.modal.hidden) || (els.sheet && !els.sheet.hidden) || (els.nameModal && !els.nameModal.hidden) || (els.zoom && !els.zoom.hidden);
  }
  function scheduleAuto() {
    clearAuto();
    if (!autoEnabled || overlayOpen() || typing || (state.phase !== 'dialogue' && state.phase !== 'epilogue')) return;
    autoTimer = setTimeout(function () {
      if (autoEnabled && !overlayOpen() && (state.phase === 'dialogue' || state.phase === 'epilogue')) advance();
    }, Math.max(1400, Math.min(4200, fullText.length * 28)));
  }
  function setAuto(on) {
    autoEnabled = !!on;
    clearAuto();
    if (els.btnAuto) {
      els.btnAuto.classList.toggle('is-on', autoEnabled);
      els.btnAuto.setAttribute('aria-pressed', autoEnabled ? 'true' : 'false');
    }
    if (autoEnabled && (state.phase === 'dialogue' || state.phase === 'epilogue')) { if (typing) finishTyping(); else scheduleAuto(); }
  }
  function typeText(text) {
    clearInterval(typeTimer);
    fullText = text || '';
    var speed = settings.speed === 'instan' ? 0 : settings.speed === 'cepat' ? 7 : 17;
    if (!fullText || !speed) {
      typing = false;
      els.dialogue.textContent = fullText;
      els.dialogue.classList.remove('is-typing');
      scheduleAuto();
      return;
    }
    typing = true;
    els.dialogue.classList.add('is-typing');
    var i = 0;
    els.dialogue.textContent = '';
    typeTimer = setInterval(function () {
      i += 2;
      els.dialogue.textContent = fullText.slice(0, i);
      if (i >= fullText.length) finishTyping();
    }, speed);
  }
  function finishTyping() {
    clearInterval(typeTimer);
    els.dialogue.textContent = fullText;
    els.dialogue.classList.remove('is-typing');
    typing = false;
    scheduleAuto();
  }
  function pushLog(kind, who, text, via) {
    if (!text) return;
    var item = { k: kind, w: who, t: text };
    var last = state.log[state.log.length - 1];
    if (last && last.k === kind && last.w === who && last.t === text) return; // layar yang sama dibuka lagi
    if (via && who !== 'narrator') item.v = via;
    if (kind === 'outcome') item.c = state.trail.length - 1;
    state.log.push(item);
    state.logTotal += 1;
    if (state.log.length > 160) state.log.shift();
  }

  /* ------------------------------------------------------------------ *
   * HUD
   * ------------------------------------------------------------------ */
  function setMeter(bar, val, value) {
    if (bar) bar.style.setProperty('--v', Math.max(0, Math.min(100, value)) + '%');
    if (val) val.textContent = Math.round(value);
  }
  function visibleLinks() {
    var visibleNode = {};
    (D.nodes || []).forEach(function (n) { if (check(n.if)) visibleNode[n.id] = true; });
    return (D.links || []).filter(function (l) { return visibleNode[l.from] && visibleNode[l.to] && check(l.if); });
  }
  function cluesOwned() { return state.flags.filter(isClue); }
  function updateHud() {
    var ch = chapter();
    var act = actOf(ch);
    var epilogue = state.phase === 'epilogue';
    document.body.dataset.phase = state.phase || '';
    if (els.hudKicker) {
      els.hudKicker.textContent = epilogue ? ['Epilog', (epiBeat() || {}).time].filter(Boolean).join(' · ') :
        whereOf(ch);
    }
    if (els.hudTitle) els.hudTitle.textContent = epilogue ? (endingById[state.pendingEnding] || {}).name || 'Epilog' : ch.title;
    if (els.hudProgress) {
      var ids = ch.prolog ? [ch.id] : actMain[act.number] || [];
      var curMain = ch.branch ? ch.after : ch.id;
      var pos = ids.indexOf(curMain);
      els.hudProgress.innerHTML = ids.map(function (id, i) {
        var cls = epilogue || i < pos ? 'is-done' : i === pos ? 'is-current' : '';
        return '<i class="' + cls + '"></i>';
      }).join('');
      els.hudProgress.title = ch.prolog ? 'Prolog' : 'Akta ' + act.number + ': ' + act.title + ' — bab ' + (pos + 1) + ' dari ' + ids.length;
    }
    var rank = currentRank();
    var rp = rankParts(rank);
    if (els.cardName) els.cardName.textContent = state.name;
    if (els.cardRank) els.cardRank.textContent = rp.jabatan;
    if (els.cardPangkat) els.cardPangkat.textContent = rp.pangkat;
    if (els.cardUnit) els.cardUnit.textContent = rp.satker;
    if (els.cardBadge) { els.cardBadge.innerHTML = badgeSvg(rank); els.cardBadge.title = 'Tanda pangkat PDH: ' + badgeLabel(rank); }
    setMeter(els.mSatya, els.vSatya, state.satya);
    setMeter(els.mAdhi, els.vAdhi, R.adhi(state));
    setMeter(els.mWicaksana, els.vWicaksana, state.wicaksana);
    setMeter(els.mThreat, null, state.threat);
    if (els.vThreat) els.vThreat.textContent = R.danger(state.threat);
    document.body.classList.toggle('is-danger', state.threat >= R.limit.hunted);
    if (els.vScore) els.vScore.textContent = state.score;
    if (els.vClues) els.vClues.textContent = cluesOwned().length;
    if (els.vThreads) els.vThreads.textContent = visibleLinks().length;
  }
  // Jumlah keseluruhan baru dibuka setelah pemain menamatkan cerita sampai akhir final.
  function ofTotal(n, total, meta) { return finishedOnce(meta) ? n + ' / ' + total : String(n); }
  function roman(n) { return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] || String(n); }

  function setScene(key, caption, time) {
    document.body.dataset.time = M.isNight(time) || /malam|subuh|laut|jalan-lintas|akhir-kelam/.test(key) ? 'night' : 'day';
    if (els.sceneArt && els.sceneArt.dataset.key !== key) {
      els.sceneArt.dataset.key = key;
      // Paling banyak dua lapis: gambar yang sedang tampil dan penggantinya.
      var layers = [].slice.call(els.sceneArt.querySelectorAll('img'));
      var shown = layers.filter(function (n) { return n.className === 'is-shown'; }).pop();
      layers.forEach(function (n) { if (n !== shown) els.sceneArt.removeChild(n); });
      var next = document.createElement('img');
      next.alt = '';
      next.decoding = 'async';
      next.onload = function () {
        next.className = 'is-shown';
        setTimeout(function () { while (next.parentNode && next.previousSibling) next.parentNode.removeChild(next.previousSibling); }, 900);
      };
      var tries = 0;
      next.onerror = function () {
        if (next.src.indexOf('judul.webp') !== -1) return;
        if (tries === RETRY.length) { next.src = M.sceneUrl('judul'); return; }
        setTimeout(function () { if (next.parentNode) next.src = M.sceneUrl(key); }, RETRY[tries]);
        tries += 1;
      };
      next.src = M.sceneUrl(key);
      els.sceneArt.appendChild(next);
    }
    if (els.sceneCaption) els.sceneCaption.textContent = caption ? plain(caption) : '';
  }
  // Pindah ke tempat dan waktu sebuah baris atau keputusan. Bab bisa berpindah tempat di tengah jalan;
  // begitu tempat atau waktunya berganti, tokoh dari adegan sebelumnya ditinggalkan.
  function enterSpot(at) {
    var ch = chapter();
    var place = at && at.place || ch.place;
    var time = at && at.time || ch.time;
    moveTo(M.scene(ch.bg, place, time), place, time, at && at.time ? place + ' · ' + time : place);
  }
  function moveTo(key, place, time, caption) {
    var id = place + '|' + time;
    if (spot !== id) { spot = id; clearActors(); }
    setScene(key, caption, time);
  }
  // Nama pemain di papan nama seragam.
  function nameplate(file, who) {
    var p = M.plate(file);
    var name = String(who || state.name || '').toUpperCase();
    if (!p || !name) return '';
    var size = Math.min(p[2] * 0.126, p[2] * 0.87 / (name.length * 0.7));
    return '<svg class="uniform-name" viewBox="0 0 640 800" aria-hidden="true"><text x="' + p[0] + '" y="' + (p[1] + size * 0.36).toFixed(1) + '" font-size="' + size.toFixed(1) + '" fill="#efeee8">' + esc(name) + '</text></svg>';
  }
  // Tokoh yang tidak hadir secara fisik tampil dalam bingkai berlabel, bukan berdiri di ruangan.
  var VIA = { telepon: 'Telepon', pesan: 'Pesan', surat: 'Surat', surel: 'Surel', layar: 'Layar', rekaman: 'Rekaman', radio: 'Radio' };
  function setActor(el, who, via) {
    var file = who ? faceOf(who) : '';
    var mark = file + (via ? '@' + via : '');
    if (el.dataset.face === mark) return;
    el.dataset.face = mark;
    el.dataset.who = who || '';
    el.dataset.via = via ? VIA[via] : '';
    el.classList.toggle('is-via', !!via);
    el.innerHTML = file ? img(M.faceUrl(file)) + (who === 'you' ? nameplate(file) : '') : '';
    var pic = el.querySelector('img');
    el.classList.toggle('is-waiting', !!pic && !(pic.complete && pic.naturalWidth));
    el.classList.remove('is-enter');
    void el.offsetWidth;
    if (file) el.classList.add('is-enter');
  }
  function clearActors() {
    lastSpeaker = null;
    setActor(els.portrait, '');
    setActor(els.portraitYou, '');
  }
  // Narasi hanya menampilkan tokoh yang sedang diceritakannya (beat.show); tanpa itu panggung kosong.
  function renderSpeaker(beat) {
    var who = beat.who;
    var c = castOf(who);
    var narr = who === 'narrator' || !(who === 'you' || D.cast[who]);
    if (who === 'you') setActor(els.portraitYou, 'you');
    else if (!narr) setActor(els.portrait, who, beat.via);
    else if (beat.show) setActor(els.portrait, beat.show, beat.via);
    if (els.speakerIntro) {
      var seen = state.seenCast || (state.seenCast = []);
      var show = who !== lastSpeaker && !narr && who !== 'you' && c.intro && seen.indexOf(who) === -1;
      els.speakerIntro.hidden = !show;
      els.speakerIntro.textContent = show ? plain(c.intro) : '';
      if (show) seen.push(who);
    }
    lastSpeaker = who;
    els.portraitYou.classList.toggle('is-active', who === 'you');
    els.portrait.classList.toggle('is-active', !narr && who !== 'you');
    els.portrait.classList.toggle('is-told', narr && !!beat.show);
    els.nameplate.classList.toggle('is-narration', narr);
    els.nameplate.style.setProperty('--tone', c.tone || '#8e8578');
    els.nameplate.innerHTML = narr ? '<span>Narasi</span>' :
      '<strong>' + esc(who === 'you' ? state.name : c.name) + '</strong>' + (beat.via ? '<em>' + VIA[beat.via] + '</em>' : '') +
      '<span>' + esc(who === 'you' ? shortRank(currentRank()) : (c.label || c.role)) + '</span>';
    document.body.dataset.speaker = narr ? 'narrator' : who === 'you' ? 'you' : 'other';
  }

  /* ------------------------------------------------------------------ *
   * Alur bab
   * ------------------------------------------------------------------ */
  // Apa yang berubah pada indikator ketika berkas ini dibuka, beserta sebabnya.
  var STAT_NAMES = { satya: 'Satya', adhi: 'Adhi', wicaksana: 'Wicaksana', threat: 'Ancaman' };
  function shiftHtml() {
    var list = state.shift || [];
    if (!list.length) return '';
    return '<ul class="dossier-shift">' + list.map(function (x) {
      var good = (x.delta > 0) === (x.key !== 'threat');
      return '<li class="' + (good ? 'is-good' : 'is-bad') + '"><b>' + STAT_NAMES[x.key] + ' ' + signed(x.delta) + '</b>' + esc(x.why) + '</li>';
    }).join('') + '</ul>';
  }
  // Penghargaan diserahkan di antara dua bab, jadi kabarnya ada di kartu bab sesudahnya.
  function honorCard(ch) {
    var list = honorsEarned().filter(function (h) { return h.at === ch.id; });
    return list.length ? '<p class="dossier-honor">Kamu menerima penghargaan</p><ul class="honors">' + list.map(honorItem).join('') + '</ul>' : '';
  }
  function showChapterCard() {
    var ch = chapter();
    var act = actOf(ch);
    var saga = sagaOf(ch);
    state.phase = 'chapter';
    state.beat = 0;
    state.seg = 'open';
    state.decision = 0;
    state.visitStart = 0;
    state.outcome = null;
    clearAuto();
    enterSpot();
    clearActors();
    preloadChapter(ch);
    els.stage.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.chapter.hidden = false;
    els.play.scrollTop = 0;
    var firstOfAct = !ch.branch && actMain[act.number] && actMain[act.number][0] === ch.id;
    var firstOfSaga = sagaCard[saga.number] === ch.id;
    var rank = currentRank();
    var step = ladderStep(jenjangOf(ch));
    els.chapter.innerHTML =
      '<article class="dossier' + (ch.branch ? ' is-branch' : '') + (firstOfSaga ? ' is-saga' : '') + '">' +
        '<figure class="dossier-photo">' + img(M.sceneUrl(sceneOf(ch))) + '<figcaption>' + fmt(ch.place) + '<span>' + fmt(ch.time) + '</span></figcaption></figure>' +
        '<div class="dossier-body">' +
        '<header class="dossier-head">' +
          '<p class="dossier-kicker">' + (ch.prolog ? 'Prolog' : 'Saga ' + roman(saga.number) + ' · ' + esc(saga.title)) + '</p>' +
          '<p class="dossier-no">' + (ch.branch ? 'Cabang · setelah Bab ' + pad(mainNumber(ch.after), 3) : 'Berkas No. ' + pad(ch.id, 4) + (ch.prolog ? '' : ' · ' + babLabel(ch))) + '</p>' +
        '</header>' +
        honorCard(ch) +
        (firstOfSaga ? '<p class="dossier-saga-blurb">' + esc(saga.blurb) + '</p>' : '') +
        (ch.prolog ? '<p class="dossier-act">' + esc(ch.prolog) + '</p>' : firstOfAct || firstOfSaga ? '<p class="dossier-act">Akta ' + pad(act.number) + ' — ' + esc(act.title) + (act.motif ? '<small>' + esc(act.motif) + '</small>' : '') + '</p>' : '<p class="dossier-act is-quiet">Akta ' + pad(act.number) + ' — ' + esc(act.title) + '</p>') +
        (ch.branch ? '<p class="dossier-stamp is-branch">Cabang</p>' : '<p class="dossier-stamp">' + esc(ch.prolog ? 'Prolog' : saga.difficulty || act.difficulty || '') + '</p>') +
        '<h2>' + fmt(ch.title) + '</h2>' +
        shiftHtml() +
        '<dl class="dossier-meta">' +
          (!ch.branch && firstOfAct && act.promote ? '<div><dt>Surat keputusan</dt><dd>' + esc(act.promote) + '</dd></div>' : '') +
          '<div><dt>Jabatan</dt><dd class="with-badge"><i class="mini-badge">' + badgeSvg(rank) + '</i>' + esc(rank) + '</dd></div>' +
          '<div><dt>Fokus hukum</dt><dd>' + fmt(ch.focus) + '</dd></div>' +
          (ch.puzzle ? '<div class="is-puzzle"><dt>Teka-teki</dt><dd>' + fmt(ch.puzzle) + '</dd></div>' : '') +
          (step && (firstOfAct || ch.jenjang) ? '<div class="is-duty"><dt>Tugas jabatan</dt><dd><strong>' + esc(step.title) + '</strong> — ' + esc(step.duty) + (step.basis ? '<small>Dasar: ' + esc(step.basis) + '</small>' : '') + '</dd></div>' : '') +
        '</dl>' +
        (ch.branch ? '<p class="dossier-note">Cabang bisa kembali ke alur utama, bercabang lagi, atau berakhir lebih cepat.</p>' : '') +
        '<div class="dossier-go"><button class="btn btn-gold" id="btn-begin" type="button">Buka ' + (ch.branch ? 'Cabang' : 'Berkas') + '</button></div>' +
        '</div>' +
      '</article>';
    $('btn-begin').onclick = function () { sound('flip'); beginChapter(); };
    updateHud();
    save();
    try { $('btn-begin').focus({ preventScroll: true }); } catch (e) { /* abaikan */ }
  }
  function beginChapter() {
    var ch = chapter();
    if (state.visited.indexOf(ch.id) === -1) state.visited.push(ch.id);
    if (sagaStartIds[ch.id] != null) unlockSaga(sagaStartIds[ch.id]);
    els.chapter.hidden = true;
    els.stage.hidden = false;
    clearActors();
    playSeg('open');
  }
  // Mainkan satu bagian adegan; bagian kosong langsung dilewati.
  function playSeg(seg) {
    state.seg = seg;
    state.beat = 0;
    if (beatsOf(chapter(), seg).length) renderBeat(); else endSeg();
  }
  function endSeg() {
    var ch = chapter();
    var choice = choicesOf(ch)[state.decision];
    if (state.seg === 'react') { renderOutcome(); return; }
    if (state.seg === 'tail' || !choice) { proceed(exitFor(ch, choice && choice.options[state.outcome])); return; }
    showChoice();
  }
  function renderBeat() {
    var ch = chapter();
    var beats = beatsOf(ch, state.seg);
    if (!beats.length) { endSeg(); return; }
    if (state.beat >= beats.length) state.beat = beats.length - 1;
    var beat = beats[state.beat];
    state.phase = 'dialogue';
    clearAuto();
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.continueHint.hidden = false;
    enterSpot(beat);
    renderSpeaker(beat);
    typeText(plain(beat.text));
    pushLog('beat', beat.who, plain(beat.text), beat.via);
    updateHud();
    save();
  }
  function advance() {
    if (overlayOpen()) return;
    clearAuto();
    if (state.phase === 'epilogue') {
      if (typing) { finishTyping(); return; }
      var eb = epilogueBeats();
      if (state.epi < eb.length - 1) { state.epi += 1; renderEpiBeat(); return; }
      showEnd();
      return;
    }
    if (state.phase !== 'dialogue') return;
    if (typing) { finishTyping(); return; }
    if (state.beat < beatsOf(chapter(), state.seg).length - 1) { state.beat += 1; renderBeat(); return; }
    endSeg();
  }

  function optionCondBadges(opt) {
    var out = [];
    var c = opt.if;
    if (!c) return out;
    (c.all || []).forEach(function (f) { if (isClue(f)) out.push('Bukti: ' + D.clues[f].name); });
    if (c.min && c.min.S != null) out.push('Satya ≥ ' + c.min.S);
    if (c.min && c.min.A != null) out.push('Adhi ≥ ' + c.min.A);
    if (c.min && c.min.W != null) out.push('Wicaksana ≥ ' + c.min.W);
    if (c.min && c.min.T != null) out.push('Ancaman ≥ ' + c.min.T);
    return out;
  }
  function exhibitHtml(ex, key) {
    return '<figure class="exhibit">' +
      '<figcaption><b>Lampiran</b>' + fmt(ex.title) + '</figcaption>' +
      '<div class="exhibit-scroll" tabindex="0" role="region" aria-label="' + esc(plain(ex.title)) + '"><table><thead><tr>' +
        ex.head.map(function (h) { return '<th scope="col">' + fmt(h) + '</th>'; }).join('') +
      '</tr></thead><tbody>' +
        ex.rows.map(function (r) {
          return '<tr>' + r.map(function (c, i) { return i ? '<td>' + fmt(c) + '</td>' : '<th scope="row">' + fmt(c) + '</th>'; }).join('') + '</tr>';
        }).join('') +
      '</tbody></table></div>' +
      '<p class="exhibit-swipe" aria-hidden="true">Geser tabel ke samping untuk kolom berikutnya →</p>' +
      (ex.note ? '<p class="exhibit-note">' + fmt(ex.note) + '</p>' : '') +
      hintHtml(ex.hint, key) +
      '</figure>';
  }
  function hintHtml(text, key) {
    return state.hints[key]
      ? '<p class="exhibit-hint"><b>Petunjuk</b> ' + fmt(text) + '</p>'
      : '<button class="exhibit-ask" id="btn-hint" type="button">' + (state.wicaksana >= R.limit.team ? 'Tanya tim (tidak mengurangi nilai)' : 'Buka petunjuk') + '</button>';
  }

  /* ------------------------------------------------------------------ *
   * Pilih bukti: beberapa kartu, hanya sebagian yang membuktikan unsurnya
   * ------------------------------------------------------------------ */
  function titled(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  var chosen = []; // kartu yang sedang ditandai; baru disimpan sesudah diajukan
  function picksOf(ch, d) {
    var choice = choicesOf(ch)[d];
    var list = state.picks[ch.id + ':' + d];
    return choice && choice.pick && Array.isArray(list) ? list.filter(function (i) { return choice.pick.items[i]; }) : [];
  }
  function pickNames(ch, d) {
    return picksOf(ch, d).map(function (i) { return choicesOf(ch)[d].pick.items[i].name; }).join(', ');
  }
  function pickHtml(choice, order, key) {
    var pick = choice.pick;
    return '<div class="brief"><small>' + (pick.noun === 'bukti' ? 'Yang harus dibuktikan' : 'Yang dicari') + '</small><p>' + fmt(pick.title) + '</p>' + hintHtml(pick.hint, key) + '</div>' +
      '<div class="cards">' + order.map(function (i, pos) {
        var x = pick.items[i];
        return '<div class="card-slot"><button class="card" type="button" data-card="' + i + '" aria-pressed="false">' +
          '<span class="card-pic">' + img(M.clueUrl(x.img)) + '<b>' + (pos + 1) + '</b></span>' +
          '<span class="card-text"><strong>' + fmt(x.name) + '</strong><small>' + fmt(x.desc) + '</small></span></button>' + zoomButton(x.img, x.name) + '</div>';
      }).join('') + '</div>' +
      '<button class="btn btn-gold cards-go" id="btn-pick" type="button" disabled></button>';
  }
  function bindPick(choice, shownAt) {
    var go = $('btn-pick');
    var cards = [].slice.call(els.choice.querySelectorAll('[data-card]'));
    function draw() {
      cards.forEach(function (b) {
        var on = chosen.indexOf(+b.dataset.card) !== -1;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var left = choice.pick.n - chosen.length;
      go.disabled = left > 0;
      go.textContent = left > 0 ? 'Pilih ' + left + (chosen.length ? ' lagi' : ' ' + choice.pick.noun) : 'Ajukan ' + choice.pick.n + ' ' + titled(choice.pick.noun) + ' Ini';
    }
    cards.forEach(function (b) {
      b.addEventListener('click', function (e) {
        if (e.isTrusted && Date.now() - shownAt < 400) return;
        var i = +b.dataset.card;
        var at = chosen.indexOf(i);
        if (at !== -1) chosen.splice(at, 1);
        else {
          if (chosen.length === choice.pick.n) chosen.shift(); // kartu pertama dilepas, jadi pemain bisa langsung menukar
          chosen.push(i);
        }
        sound('tick');
        draw();
      });
    });
    go.addEventListener('click', function () {
      if (chosen.length !== choice.pick.n) return;
      state.picks[chapter().id + ':' + state.decision] = chosen.slice();
      choose(R.pickTier(choice, chosen));
    });
    draw();
  }
  // Ulasan tiap kartu sesudah bukti diajukan: yang tepat, yang keliru, dan yang terlewat.
  function pickReviewHtml(ch, d) {
    var pick = choicesOf(ch)[d].pick;
    var mine = picksOf(ch, d);
    if (!mine.length) return '';
    var rows = pick.items.map(function (x, i) { return { x: x, mine: mine.indexOf(i) !== -1 }; })
      .filter(function (r) { return r.mine || r.x.ok; })
      .sort(function (a, b) { return (b.mine - a.mine) || (b.x.ok - a.x.ok); });
    return '<ul class="review">' + rows.map(function (r) {
      var kind = !r.mine ? ['is-missed', 'Terlewat'] : r.x.ok ? ['is-ok', 'Tepat'] : ['is-no', 'Keliru'];
      return '<li class="' + kind[0] + '">' + zoomable(r.x.img, r.x.name) + '<div><strong>' + fmt(r.x.name) + '</strong><em>' + kind[1] + '</em><p>' + fmt(r.x.why) + '</p></div></li>';
    }).join('') + '</ul>';
  }
  function pickTally() {
    var out = { seen: 0, right: 0, full: 0 };
    Object.keys(state.picks).forEach(function (k) {
      var at = k.split(':');
      var ch = byId[at[0]];
      var list = ch ? picksOf(ch, +at[1]) : [];
      if (!list.length) return;
      var pick = choicesOf(ch)[+at[1]].pick;
      var ok = list.filter(function (i) { return pick.items[i].ok; }).length;
      out.seen += pick.n;
      out.right += ok;
      if (ok === pick.n) out.full += 1;
    });
    return out;
  }

  /* ------------------------------------------------------------------ *
   * Debat: beberapa ronde, satu pengukur keyakinan
   * ------------------------------------------------------------------ */
  // Nilai pengukur sesudah ronde yang sudah dijawab, dihitung dari jejak supaya ikut mundur saat diulang.
  // Keyakinan awal dihitung dari keadaan tepat sebelum ronde pertama, supaya tidak berubah di tengah debat.
  function duelStart(ch) {
    var first = -1;
    for (var n = state.trail.length - 1; n >= 0 && state.trail[n][0] === ch.id; n -= 1) {
      var q = choicesOf(ch)[state.trail[n][1]];
      if (q && q.debate) first = n;
    }
    if (first < 0) return R.debateStart(state);
    var t = state.trail[first];
    return R.debateStart({ trail: state.trail.slice(0, first), score: t[3], maxScore: t[4], threat: t[7] });
  }
  function duelAt(ch, until) {
    var points = [];
    for (var n = state.trail.length - 1; n >= 0 && state.trail[n][0] === ch.id; n -= 1) {
      var t = state.trail[n];
      var q = choicesOf(ch)[t[1]];
      if (t[1] <= until && q && q.debate && q.options[t[2]]) points.unshift(q.options[t[2]].points || 0);
    }
    return R.debate(points, duelRounds(ch).length, duelStart(ch).value);
  }
  function duelRounds(ch) {
    return choicesOf(ch).map(function (c, i) { return c.debate ? i : -1; }).filter(function (i) { return i !== -1; });
  }
  // Di layar lebar kedua pihak berdiri berhadapan di kiri dan kanan panel selama ronde berlangsung.
  function faceOff(ch, choice) {
    var on = !!(choice && choice.debate && ch.debate);
    document.body.classList.toggle('is-duel', on);
    if (on) setActor(els.portrait, ch.debate.foe);
  }
  function duelFace(who) {
    var file = faceOf(who);
    return '<span class="duel-face">' + img(M.faceUrl(file)) + (who === 'you' ? nameplate(file) : '') + '</span>';
  }
  // Ronde yang sudah dijawab ditandai menurut mutunya; ronde berjalan berlingkar.
  function duelPips(ch, rounds) {
    var got = {};
    for (var n = state.trail.length - 1; n >= 0 && state.trail[n][0] === ch.id; n -= 1) {
      var q = choicesOf(ch)[state.trail[n][1]];
      if (q && q.options[state.trail[n][2]] && got[state.trail[n][1]] == null) got[state.trail[n][1]] = q.options[state.trail[n][2]].points || 0;
    }
    return '<span class="duel-pips" aria-hidden="true">' + rounds.map(function (r) {
      var done = got[r] != null && (r < state.decision || state.phase === 'outcome');
      return '<i class="' + (done ? duelVerdict(got[r])[0] : '') + (r === state.decision ? ' is-now' : '') + '"></i>';
    }).join('') + '</span>';
  }
  function duelHtml(ch, from, to) {
    var d = ch.debate;
    var rounds = duelRounds(ch);
    var foe = castOf(d.foe);
    var round = choicesOf(ch)[state.decision].round;
    return '<div class="duel" id="duel" data-to="' + to + '" style="--v:' + from + '%">' +
      '<figure>' + duelFace('you') + '<figcaption>' + esc(state.name) + '</figcaption></figure>' +
      '<div class="duel-mid"><p class="duel-round"><small>Ronde ' + (rounds.indexOf(state.decision) + 1) + ' dari ' + rounds.length + '</small>' + (round ? '<strong>' + esc(round) + '</strong>' : '') + '</p>' +
        duelPips(ch, rounds) + '<b id="duel-v">' + from + '%</b>' +
        '<div class="duel-bar" role="meter" aria-label="Keyakinan ' + esc(d.judge) + '" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + to + '"><i></i></div></div>' +
      '<figure class="is-foe">' + duelFace(d.foe) + '<figcaption>' + esc(foe.name.replace(/^(Dr\.|Ny\.|Tn\.|H\.|Haji)\s+/, '').split(' ')[0]) + '</figcaption></figure>' +
      '<p class="duel-goal">Keyakinan ' + esc(d.judge) + ' · menang mulai ' + R.debateWin + '%' + duelEdge(ch, rounds) + '</p></div>';
  }
  // Di ronde pertama, sebutkan mengapa keyakinan awalnya bukan lima puluh.
  function duelEdge(ch, rounds) {
    if (rounds[0] !== state.decision) return '';
    var s = duelStart(ch);
    var why = [];
    if (s.fame > 0) why.push('kamu dikenal teliti +' + s.fame);
    if (s.fame < 0) why.push('kerjamu belakangan ini diragukan −' + -s.fame);
    if (s.slander) why.push('fitnah mendahuluimu −' + -s.slander);
    return why.length ? '<br>Mulai dari ' + s.value + '%: ' + why.join(', ') : '';
  }
  // Kalimat terakhir sebelum giliranmu, supaya yang harus dijawab tetap terbaca di atas pilihan.
  function duelQuote(ch) {
    var said = beatsOf(ch, state.decision ? 'lead' : 'open').filter(function (b) { return b.who !== 'narrator' && b.who !== 'you' && D.cast[b.who]; }).pop();
    if (!said) return '';
    var foe = said.who === ch.debate.foe;
    return '<blockquote class="duel-quote' + (foe ? ' is-foe' : '') + '">' + (foe ? '' : img(M.thumbUrl(faceOf(said.who)))) + '<p><strong>' + esc(castOf(said.who).name) + '</strong>' + esc(plain(said.text).replace(/^\([^)]*\)\s*/, '')) + '</p></blockquote>';
  }
  // Sesudah dijawab, siasat di balik kalimat lawan (atau yang sedang diuji hakim) dibuka namanya.
  function ployHtml(ploy) {
    return ploy ? '<div class="ploy"><small>' + (ploy.test ? 'Yang sedang diuji' : 'Siasat lawan') + '</small><strong>' + fmt(ploy.name) + '</strong><p>' + fmt(ploy.text) + '</p></div>' : '';
  }
  function debateTally() {
    var out = { seen: 0, won: 0 };
    var met = {};
    state.trail.forEach(function (t) {
      var ch = byId[t[0]];
      if (!ch || !ch.debate || met[ch.id] || duelRounds(ch).slice(-1)[0] !== t[1]) return;
      met[ch.id] = true;
      out.seen += 1;
      if (hasFlag(ch.debate.flag)) out.won += 1;
    });
    return out;
  }
  function runDuel() {
    var el = $('duel');
    if (!el || el.style.getPropertyValue('--v') === el.dataset.to + '%') return;
    setTimeout(function () {
      if (!document.body.contains(el)) return;
      el.style.setProperty('--v', el.dataset.to + '%');
      $('duel-v').textContent = el.dataset.to + '%';
    }, 350);
  }
  function duelVerdict(points) { return points >= 10 ? ['is-hit', 'Mengena!'] : points >= 4 ? ['is-held', 'Tertahan'] : ['is-broken', 'Dipatahkan']; }

  function puzzleTally() {
    var out = { solved: 0, seen: 0, clean: 0 };
    Object.keys(state.puzzles).forEach(function (k) {
      out.seen += 1;
      if (state.puzzles[k]) { out.solved += 1; if (state.hints[k] !== 1) out.clean += 1; }
    });
    return out;
  }
  function showChoice() {
    var ch = chapter();
    var choices = choicesOf(ch);
    var choice = choices[state.decision];
    if (!choice) { proceed(exitFor(ch, null)); return; }
    state.phase = 'choice';
    state.outcome = null;
    setAuto(false);
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.outcome.hidden = true;
    els.continueHint.hidden = true;
    enterSpot(choice);
    renderSpeaker({ who: 'you' });
    faceOff(ch, choice);
    els.dialogue.classList.remove('is-typing');
    els.dialogue.innerHTML = '<span class="prompt">' + fmt(choice.prompt) + '</span>';
    var visible = [];
    var locked = [];
    choice.options.forEach(function (opt, i) {
      if (check(opt.if)) visible.push(i);
      else if (lockReason(opt.if)) locked.push(lockReason(opt.if));
    });
    if (choice.pick) visible = choice.pick.items.map(function (x, i) { return i; });
    chosen = [];
    var key = ch.id + ':' + state.decision;
    var order = state.optionOrders[key];
    var valid = order && order.length === visible.length && order.every(function (i) { return visible.indexOf(i) !== -1; });
    if (!valid) {
      order = visible.slice();
      for (var j = order.length - 1; j > 0; j -= 1) { var r = Math.floor(Math.random() * (j + 1)); var t = order[j]; order[j] = order[r]; order[r] = t; }
      state.optionOrders[key] = order;
    }
    els.choice.classList.toggle('has-exhibit', !!choice.exhibit);
    var heading = choice.debate ? 'Debat · ' + (choice.pick ? 'ajukan ' + choice.pick.n + ' ' + choice.pick.noun : choice.crack ? 'temukan celahnya' : 'pilih argumenmu') :
      (choice.exhibit ? 'Teka-teki' : choice.pick ? 'Pilih ' + choice.pick.n + ' ' + titled(choice.pick.noun) : 'Keputusan') +
      (choices.length > 1 ? (choice.exhibit || choice.pick ? ' · keputusan ' : ' ') + (state.decision + 1) + ' dari ' + choices.length : '');
    els.choice.innerHTML =
      (choice.debate ? duelHtml(ch, duelAt(ch, state.decision - 1), duelAt(ch, state.decision - 1)) + duelQuote(ch) : '') +
      '<p class="choice-label">' + heading + '<span>urutan diacak</span></p>' +
      (choice.exhibit ? exhibitHtml(choice.exhibit, key) : '') +
      (choice.pick ? pickHtml(choice, order, key) : '<div class="options">' +
        order.map(function (i, pos) {
          var opt = choice.options[i];
          var badges = optionCondBadges(opt);
          return '<button class="option' + (choice.crack ? ' is-quote' : '') + '" type="button" data-choice="' + i + '"><b>' + (pos + 1) + '</b><span>' + (opt.tactic ? '<i class="tactic">' + esc(opt.tactic) + '</i>' : '') + fmt(opt.label) +
            (badges.length ? '<em class="option-badges">' + badges.map(esc).join(' · ') + '</em>' : '') + '</span></button>';
        }).join('') +
        locked.map(function (why) {
          return '<div class="option is-locked" aria-disabled="true"><b>?</b><span>' + esc(why) + '</span></div>';
        }).join('') +
      '</div>');
    els.choice.hidden = false;
    // Pilihan muncul tepat di bawah jari yang baru mengetuk dialog, jadi ketukan ganda jangan sampai ikut memilih.
    var shownAt = Date.now();
    Array.prototype.forEach.call(els.choice.querySelectorAll('[data-choice]'), function (btn) {
      btn.addEventListener('click', function (e) {
        if (e.isTrusted && Date.now() - shownAt < 400) return;
        choose(parseInt(btn.dataset.choice, 10));
      });
    });
    if (choice.pick) bindPick(choice, shownAt);
    var wide = els.choice.querySelector('.exhibit-scroll');
    if (wide && wide.scrollWidth > wide.clientWidth + 4) wide.parentNode.classList.add('is-wide');
    if ($('btn-hint')) $('btn-hint').onclick = function () {
      state.hints[key] = state.wicaksana >= R.limit.team ? 'tim' : 1;
      sound('flip');
      save();
      var p = document.createElement('p');
      p.className = 'exhibit-hint';
      p.innerHTML = '<b>Petunjuk</b> ' + fmt((choice.exhibit || choice.pick).hint);
      this.parentNode.replaceChild(p, this);
    };
    pushLog('choice', 'you', plain(choice.prompt));
    updateHud();
    save();
    scrollIntoViewSoft(els.choice);
  }
  function scrollIntoViewSoft(el) {
    // Panel baru selalu dibaca dari atas, termasuk pertanyaannya.
    if (el && els.play) els.play.scrollTop = 0;
  }
  function choose(index) {
    if (state.phase !== 'choice') return;
    var ch = chapter();
    var choice = choicesOf(ch)[state.decision];
    var opt = choice && choice.options[index];
    if (!opt || !check(opt.if)) return;
    var best = 0;
    choice.options.forEach(function (o) { if (check(o.if) && (o.points || 0) > best) best = o.points || 0; });
    markDecision(ch, index);
    var before = { s: state.satya, a: R.adhi(state), w: state.wicaksana, t: state.threat, clues: cluesOwned(), links: visibleLinks().length };
    state.score += opt.points || 0;
    state.maxScore += best;
    R.apply(state, opt);
    if (before.s >= R.limit.warned && state.satya < R.limit.warned) toast('Satya-mu kritis. Bidang Pengawasan mulai memeriksamu.');
    if (before.t < R.limit.hunted && state.threat >= R.limit.hunted) toast('Kamu diburu. Fitnah akan mendahuluimu ke setiap ruang debat.');
    addFlags(opt.flags);
    var newClues = cluesOwned().filter(function (f) { return before.clues.indexOf(f) === -1; });
    state.lastDelta = {
      s: tenth(state.satya - before.s),
      a: tenth(R.adhi(state) - before.a),
      w: tenth(state.wicaksana - before.w),
      t: tenth(state.threat - before.t),
      clues: newClues,
      links: visibleLinks().length - before.links,
      best: (opt.points || 0) >= best
    };
    if (choice.exhibit) {
      state.puzzles[ch.id + ':' + state.decision] = state.lastDelta.best ? 1 : 0;
      state.lastDelta.puzzle = state.lastDelta.best ? 'ok' : 'miss';
    }
    if (choice.debate) {
      var rounds = duelRounds(ch);
      state.lastDelta.duel = [duelAt(ch, state.decision - 1), duelAt(ch, state.decision)];
      if (rounds[rounds.length - 1] === state.decision) {
        state.lastDelta.won = state.lastDelta.duel[1] >= R.debateWin;
        if (state.lastDelta.won) addFlags([ch.debate.flag]);
      }
    }
    if (state.notes.indexOf(ch.id) === -1) state.notes.push(ch.id);
    pushLog('outcome', 'you', choice.pick ? 'Mengajukan: ' + plain(pickNames(ch, state.decision)) : plain(opt.label));
    state.outcome = index;
    if (beatsOf(ch, 'react').length) { sound('click'); playSeg('react'); return; }
    renderOutcome();
  }

  /* ------------------------------------------------------------------ *
   * Kembali ke keputusan sebelumnya
   * ------------------------------------------------------------------ */
  // Catat keadaan tepat sebelum memilih. Daftar-daftar di status hanya bertambah, jadi cukup panjangnya yang disimpan.
  function markDecision(ch, index) {
    var choice = choicesOf(ch)[state.decision];
    var opt = choice && choice.options[index];
    state.trail.push([ch.id, state.decision, index, state.score, state.maxScore, state.satya, state.wicaksana, state.threat,
      state.flags.length, state.visited.length, state.notes.length, state.seenCast.length, state.logTotal,
      choice ? choice.qid || '' : '', opt ? opt.oid || '' : '']);
  }
  // Keputusan di jejak ke-n; kosong bila babnya sudah berubah di versi baru.
  function decisionAt(n) {
    var t = state.trail[n];
    if (!t) return null;
    var r = window.VN_SAVE && window.VN_SAVE.resolve(t, byId);
    if (r) {
      t[1] = r.decision;
      t[2] = r.option;
      return { ch: r.ch, choice: r.choice, opt: r.opt };
    }
    var ch = byId[t[0]];
    var choice = ch && choicesOf(ch)[t[1]];
    var opt = choice && choice.options[t[2]];
    return opt ? { ch: ch, choice: choice, opt: opt } : null;
  }
  // Keputusan di cabang yang sekarang tertutup bagi pemain ini tetap tercatat, tetapi tidak
  // bisa diulang: penanda sebelum keputusan itu tidak lagi mengizinkan masuk ke babnya.
  function canRewind(n) {
    var t = state.trail[n];
    if (!decisionAt(n)) return false;
    return !window.VN_SAVE || window.VN_SAVE.canEnter(t[0], state.flags.slice(0, t[8]));
  }
  function lastRewindable() {
    for (var n = state.trail.length - 1; n >= 0; n -= 1) if (canRewind(n)) return n;
    return -1;
  }
  // Kembalikan status ke saat keputusan ke-n belum diambil. Semua yang terjadi sesudahnya dibatalkan.
  function rewind(n) {
    var t = state.trail[n];
    if (!canRewind(n)) return;
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    state.chapter = t[0];
    state.decision = t[1];
    state.score = t[3];
    state.maxScore = t[4];
    state.satya = t[5];
    state.wicaksana = t[6];
    state.threat = t[7];
    state.flags.length = t[8];
    state.visited.length = t[9];
    state.notes.length = t[10];
    state.seenCast.length = t[11];
    state.log.splice(Math.max(0, state.log.length - (state.logTotal - t[12])));
    state.logTotal = t[12] - (state.log.length ? 0 : 1); // riwayat habis: pertanyaannya dicatat ulang
    state.trail.length = n;
    var visitStart = t[1];
    var current = chapter();
    for (var i = state.trail.length - 1; i >= 0; i -= 1) {
      var x = state.trail[i];
      if (!x || x[0] !== current.id) break;
      visitStart = x[1];
    }
    state.visitStart = visitStart;
    state.rewinds += 1;
    var kept = {};
    state.trail.forEach(function (x) { kept[x[0] + ':' + x[1]] = true; });
    [state.puzzles, state.picks].forEach(function (m) { Object.keys(m).forEach(function (k) { if (!kept[k]) delete m[k]; }); });
    state.beat = 0;
    state.seg = t[1] ? 'lead' : 'open';
    state.outcome = null;
    state.lastDelta = null;
    state.pendingEnding = null;
    state.epi = 0;
    closeCodex();
    showScreen('screen-game');
    spot = '';
    preloadChapter(chapter());
    showChoice();
    sound('flip');
    toast('Kamu kembali ke keputusan ini. Silakan pilih lagi.');
  }
  function tenth(v) { return Math.round(v * 10) / 10; }
  // Perubahan kecil ditulis satu angka di belakang koma supaya tidak tampak nol.
  function signed(v) { return (v > 0 ? '+' : '−') + (Math.abs(v) < 1 ? String(Math.abs(v)).replace('.', ',') : Math.round(Math.abs(v))); }

  function targetFromRoutes(routes) {
    if (!routes) return null;
    for (var i = 0; i < routes.length; i += 1) if (check(routes[i].if)) return routes[i];
    return null;
  }
  function exitFor(ch, opt) {
    var last = state.decision >= choicesOf(ch).length - 1;
    if (opt) {
      var r = targetFromRoutes(opt.routes);
      if (r) return r;
      if (opt.next != null) return { next: opt.next };
      if (opt.end) return { end: opt.end };
      if (opt.fin) return { fin: opt.fin };
      if (!last) return { more: true };
    }
    var cr = targetFromRoutes(ch.routes);
    if (cr) return cr;
    if (ch.end) return { end: ch.end };
    if (ch.next != null) return { next: ch.next };
    return { fin: 'final' };
  }
  function renderOutcome() {
    var ch = chapter();
    var choice = choicesOf(ch)[state.decision];
    var opt = choice && choice.options[state.outcome];
    if (!opt) { showChoice(); return; }
    var fresh = state.phase !== 'outcome';
    state.phase = 'outcome';
    clearAuto();
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.continueHint.hidden = true;
    enterSpot(beatsOf(ch, 'react').slice(-1)[0] || choice);
    setActor(els.portraitYou, 'you');
    renderSpeaker({ who: 'narrator' });
    faceOff(ch, choice);
    els.nameplate.innerHTML = '<span>Catatan Berkas</span>';
    els.dialogue.classList.remove('is-typing');
    els.dialogue.textContent = plain(opt.outcome);
    var exit = exitFor(ch, opt);
    var label;
    if (exit.more ? moreScene(ch) : closing(ch, exit)) label = 'Lanjutkan Adegan';
    else if (exit.more) label = 'Lanjut ke Keputusan ' + (state.decision + 2);
    else if (exit.end) label = endingById[exit.end] && endingById[exit.end].kind === 'early' ? 'Akhir Cerita Ini' : 'Baca Epilog';
    else if (exit.fin) label = 'Baca Epilog';
    else {
      var target = byId[exit.next];
      if (!target) label = 'Lanjut';
      else if (target.prolog) label = 'Lanjutkan Prolog';
      else if (target.saga !== ch.saga || (ch.prolog && !target.prolog)) label = 'Masuk Saga ' + roman(target.saga);
      else if (target.branch) label = 'Masuk Cabang';
      else if (ch.branch) label = 'Kembali ke Alur Utama · Bab ' + pad(mainNumber(target.id), 3);
      else label = 'Lanjut ke Bab ' + pad(mainNumber(target.id), 3);
    }
    var d = state.lastDelta || {};
    var chips = [];
    if (choice.pick) {
      var right = picksOf(ch, state.decision).filter(function (i) { return choice.pick.items[i].ok; }).length;
      chips.push('<span class="chip ' + (right === choice.pick.n ? 'up' : 'down') + '">' + right + ' dari ' + choice.pick.n + ' ' + choice.pick.noun + ' tepat</span>');
    }
    if (d.puzzle) chips.push('<span class="chip ' + (d.puzzle === 'ok' ? 'up' : 'down') + '">' + (d.puzzle === 'ok' ? 'Teka-teki terpecahkan' : 'Teka-teki meleset') + '</span>');
    [['s', 'satya'], ['a', 'adhi'], ['w', 'wicaksana']].forEach(function (k) {
      if (d[k[0]]) chips.push('<span class="chip ' + (d[k[0]] > 0 ? 'up' : 'down') + '">' + STAT_NAMES[k[1]] + ' ' + signed(d[k[0]]) + '</span>');
    });
    if (d.t) chips.push('<span class="chip ' + (d.t > 0 ? 'threat-up' : 'threat-down') + '">Ancaman ' + signed(d.t) + '</span>');
    if (d.links > 0) chips.push('<span class="chip thread">Benang merah +' + d.links + '</span>');
    if (d.s || d.a || d.w || d.t) chips.push('<button class="chip-help" type="button" data-open="report">Apa artinya?</button>');
    var verdict = choice.debate && d.duel ? duelVerdict(opt.points || 0) : null;
    els.outcome.innerHTML =
      (verdict ? '<div class="duel-wrap"><p class="duel-stamp ' + verdict[0] + '">' + verdict[1] + '</p>' + duelHtml(ch, fresh ? d.duel[0] : d.duel[1], d.duel[1]) +
        (d.won != null ? '<p class="duel-result ' + (d.won ? 'is-won' : 'is-lost') + '">' + (d.won ? 'Kamu memenangkan adu argumen ini.' : 'Kali ini lawanmu lebih meyakinkan.') + '</p>' : '') + '</div>' : '') +
      (chips.length ? '<div class="chips">' + chips.join('') + '</div>' : '') +
      ((d.clues || []).length ? '<div class="finds">' + d.clues.map(function (f) {
        return '<article class="find">' + zoomable(M.clue(f), D.clues[f].name) + '<div><small>Bukti baru</small><strong>' + esc(D.clues[f].name) + '</strong><p>' + fmt(D.clues[f].desc) + '</p></div></article>';
      }).join('') + '</div>' : '') +
      (choice.pick ? pickReviewHtml(ch, state.decision) : '') +
      (choice.debate ? ployHtml(choice.ploy) : '') +
      '<p class="outcome-label">' + (choice.exhibit ? 'Cara Memecahkannya' : 'Catatan Hukum') + '</p>' +
      '<p class="outcome-why">' + fmt(opt.why) + '</p>' +
      '<button class="btn btn-gold" id="btn-next" type="button">' + esc(label) + '</button>';
    els.outcome.hidden = false;
    runDuel();
    $('btn-next').onclick = function () { sound('click'); proceed(exit); };
    if (fresh) {
      var d0 = state.lastDelta || {};
      pushLog('beat', 'narrator', plain(opt.outcome));
      sound(d0.best ? 'correct' : 'wrong');
      if (d0.links > 0) toast('Benang merah baru di Pohon Perkara');
      save();
    }
    updateHud();
    scrollIntoViewSoft(els.outcome);
    try { $('btn-next').focus({ preventScroll: true }); } catch (e) { /* abaikan */ }
  }
  function moreScene(ch) {
    var next = choicesOf(ch)[state.decision + 1];
    return !!next && (next.lead || []).some(function (b) { return check(b.if); });
  }
  // Penutup bab hanya dimainkan sesudah keputusan terakhir, bila ceritanya berlanjut ke bab lain.
  function closing(ch, exit) {
    return state.seg !== 'tail' && exit.next != null && state.decision >= choicesOf(ch).length - 1 && beatsOf(ch, 'tail').length > 0;
  }
  function proceed(exit) {
    if (exit.more) { state.decision += 1; state.outcome = null; playSeg('lead'); return; }
    if (closing(chapter(), exit)) { playSeg('tail'); return; }
    if (exit.end) { beginEnding(endingById[exit.end]); return; }
    if (exit.fin) { beginEnding(pickEnding(exit.fin)); return; }
    goChapter(exit.next);
  }
  function goChapter(id) {
    if (!byId[id]) { beginEnding(pickEnding('final')); return; }
    var here = chapter();
    var next = byId[id];
    if (next.saga !== here.saga) saveMark(here.saga);
    state.shift = R.enter(state, { act: here.act, rank: rankOf(here) }, { act: next.act, rank: rankOf(next) });
    var out = R.fired(state, here.act);
    if (out) { beginEnding(endingById[out]); return; }
    state.chapter = id;
    state.beat = 0;
    state.decision = 0;
    state.outcome = null;
    showChapterCard();
  }

  /* ------------------------------------------------------------------ *
   * Akhir & epilog
   * ------------------------------------------------------------------ */
  function pickEnding(pool) {
    var list = D.endings.filter(function (e) { return e.pool === pool; });
    for (var i = 0; i < list.length; i += 1) if (check(list[i].if)) return list[i];
    return list[list.length - 1] || D.endings[D.endings.length - 1];
  }
  function epilogueBeats() {
    var e = endingById[state.pendingEnding];
    if (!e) return [];
    var beats = (e.epilogue || []).filter(function (b) { return check(b.if); });
    if (e.kind !== 'early') beats = beats.concat((D.callbacks || []).filter(function (b) { return check(b.if); }));
    return beats;
  }
  function beginEnding(e) {
    if (!e) e = D.endings[D.endings.length - 1];
    state.pendingEnding = e.id;
    addFlags(['end_' + e.id]);
    state.epi = 0;
    if (!epilogueBeats().length) { showEnd(); return; }
    state.phase = 'epilogue';
    clearAuto();
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.stage.hidden = false;
    clearActors();
    renderEpiBeat();
  }
  function epiBeat() {
    var beats = epilogueBeats();
    return beats[Math.min(state.epi || 0, beats.length - 1)];
  }
  // Setiap baris epilog tahu tempat dan waktunya; panggung dikosongkan saat tempatnya berganti.
  function setEpiScene(beat) {
    var place = beat.place || 'Epilog';
    moveTo(beat.place ? M.scene('', beat.place, beat.time) : endScene(endingById[state.pendingEnding]), place, beat.time, place);
  }
  function renderEpiBeat() {
    var beats = epilogueBeats();
    if (!beats.length) { showEnd(); return; }
    if (state.epi >= beats.length) state.epi = beats.length - 1;
    var beat = beats[state.epi];
    state.phase = 'epilogue';
    setEpiScene(beat);
    els.continueHint.hidden = false;
    renderSpeaker(beat);
    typeText(plain(beat.text));
    pushLog('epi', beat.who, plain(beat.text), beat.via);
    updateHud();
    save();
  }
  // Akhir dini berlatar badai; akhir lain mengikuti rapor pemain.
  function endScene(e) {
    if (e && e.kind === 'early') return 'akhir-kelam';
    return pct() >= 0.6 ? 'akhir-terang' : 'judul';
  }
  function rankFor(p) {
    for (var i = 0; i < D.ranks.length; i += 1) if (p >= D.ranks[i].minPct) return D.ranks[i];
    return D.ranks[D.ranks.length - 1];
  }
  function showEnd() {
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    var e = endingById[state.pendingEnding] || pickEnding('final');
    var p = pct();
    var r = rankFor(p);
    var meta = loadMeta();
    var isNew = meta.endings.indexOf(e.id) === -1;
    if (isNew) meta.endings.push(e.id);
    meta.runs = (meta.runs || 0) + 1;
    meta.best = Math.max(meta.best || 0, Math.round(p * 100));
    saveMeta(meta);
    if (e.kind !== 'early') saveMark(chapter().saga);
    var finished = { saga: chapter().saga, startSaga: state.startSaga, name: state.name };
    clearSave();
    state.phase = 'ending';
    setScene(endScene(e), '');
    var kindLabel = e.kind === 'early' ? 'Tamat Lebih Cepat' : e.kind === 'saga' ? 'Akhir Saga ' + roman(e.saga || finished.saga) : 'Akhir Final';
    var totalVisited = state.visited.length;
    var tally = puzzleTally();
    var picked = pickTally();
    var duels = debateTally();
    els.screenEnd.innerHTML =
      '<div class="end-art" aria-hidden="true">' + img(M.sceneUrl(endScene(e))) + '</div>' +
      '<article class="end-card is-' + e.kind + '">' +
        '<p class="end-kicker">' + esc(kindLabel) + (isNew ? ' · <b>akhir baru terbuka</b>' : '') + '</p>' +
        '<h1>' + fmt(e.name) + '</h1>' +
        '<p class="end-desc">' + fmt(e.desc) + '</p>' +
        markHtml(marks(), 'Nilai akhir') +
        '<div class="end-rank"><span>Gelar</span><strong>' + esc(r.name) + '</strong><em>' + esc(r.desc) + '</em></div>' +
        '<div class="end-stats">' +
          '<span>Poin<strong>' + state.score + ' / ' + state.maxScore + '</strong></span>' +
          '<span>Bukti<strong>' + ofTotal(cluesOwned().length, Object.keys(D.clues || {}).length, meta) + '</strong></span>' +
          (tally.seen ? '<span>Teka-teki<strong>' + tally.solved + ' / ' + tally.seen + (tally.clean ? ' · ' + tally.clean + ' tanpa petunjuk' : '') + '</strong></span>' : '') +
          (picked.seen ? '<span>Kartu yang kamu pilih<strong>' + picked.right + ' / ' + picked.seen + ' tepat</strong></span>' : '') +
          (duels.seen ? '<span>Debat dimenangkan<strong>' + duels.won + ' / ' + duels.seen + '</strong></span>' : '') +
          (state.rewinds ? '<span>Keputusan diulang<strong>' + state.rewinds + ' kali</strong></span>' : '') +
          '<span>Berkas dibuka<strong>' + ofTotal(totalVisited, D.chapters.length, meta) + '</strong></span>' +
          '<span>Akhir ditemukan<strong>' + ofTotal(meta.endings.length, D.endings.length, meta) + '</strong></span>' +
        '</div>' +
        honorsHtml() +
        valuesHtml() +
        sagaScoresHtml() +
        '<p class="end-closing">' + fmt(D.closing) + '</p>' +
        '<div class="end-actions">' +
          (lastRewindable() !== -1 ? '<button class="btn btn-gold" id="end-undo" type="button">Kembali ke Keputusan Terakhir</button>' : '') +
          (state.trail.length > 1 ? '<button class="btn" id="end-trail" type="button">Pilih Keputusan Lain</button>' : '') +
          '<button class="btn" id="end-restart" type="button">Mulai dari Awal</button>' +
          (finished.saga > 1 ? '<button class="btn" id="end-saga" type="button">Ulangi Saga ' + roman(finished.saga) + '</button>' : '') +
          '<button class="btn" id="end-collection" type="button">Koleksi Akhir</button>' +
          '<button class="btn btn-ghost" id="end-title" type="button">Layar Judul</button>' +
        '</div>' +
      '</article>';
    showScreen('screen-end');
    sound(e.kind === 'early' ? 'gavel' : 'fanfare');
    if ($('end-trail')) $('end-trail').onclick = function () { logView = 'choices'; openCodex('log'); };
    if ($('end-undo')) $('end-undo').onclick = function () { rewind(lastRewindable()); };
    $('end-restart').onclick = function () { askName(1); };
    if ($('end-saga')) $('end-saga').onclick = function () { askName(finished.saga); };
    $('end-collection').onclick = function () { openSheet('endings'); };
    $('end-title').onclick = function () { goTitle(); };
  }

  /* ------------------------------------------------------------------ *
   * Toast
   * ------------------------------------------------------------------ */
  function hideToast() {
    clearTimeout(toastTimer);
    if (els.toast) { els.toast.classList.remove('is-show'); els.toast.hidden = true; }
  }
  function toast(text) {
    if (!els.toast) return;
    els.toast.textContent = text;
    els.toast.hidden = false;
    els.toast.classList.remove('is-show');
    void els.toast.offsetWidth;
    els.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3600);
  }

  /* ------------------------------------------------------------------ *
   * Codex: berkas, bukti, pohon perkara, karier, tokoh, glosarium, riwayat
   * ------------------------------------------------------------------ */
  var TABS = [
    ['report', 'Rapor'], ['notes', 'Berkas'], ['clues', 'Bukti'], ['tree', 'Pohon Perkara'], ['career', 'Karier'],
    ['cast', 'Tokoh'], ['glossary', 'Glosarium'], ['log', 'Riwayat']
  ];
  function openCodex(tab) {
    clearAuto();
    hideToast();
    modalTab = tab || 'notes';
    els.modalTabs.innerHTML = TABS.map(function (t) {
      return '<button type="button" data-tab="' + t[0] + '" class="' + (t[0] === modalTab ? 'is-active' : '') + '">' + t[1] + '</button>';
    }).join('');
    els.modal.hidden = false;
    renderCodex();
    try { els.modalClose.focus(); } catch (e) { /* abaikan */ }
  }
  function closeCodex() {
    els.modal.hidden = true;
    if (autoEnabled) scheduleAuto();
  }
  function renderCodex() {
    Array.prototype.forEach.call(els.modalTabs.querySelectorAll('[data-tab]'), function (b) {
      b.classList.toggle('is-active', b.dataset.tab === modalTab);
    });
    var body = '';
    if (modalTab === 'report') {
      els.modalTitle.textContent = 'Rapor';
      body = reportHtml();
    } else if (modalTab === 'notes') {
      els.modalTitle.textContent = 'Berkas Perkara';
      var notes = D.chapters.filter(function (c) { return state.notes.indexOf(c.id) !== -1; });
      body = notes.length ? notes.slice().reverse().map(function (c) {
        return '<article class="note"><p class="note-label">' + whereOf(c) + ' · ' + fmt(c.title) + '</p>' +
          '<h3>' + fmt(c.focus) + '</h3><p>' + fmt(c.caseNote) + '</p>' + (c.puzzle ? '<p class="note-puzzle">Teka-teki: ' + fmt(c.puzzle) + '</p>' : '') + '</article>';
      }).join('') : '<p class="empty">Belum ada catatan. Ambil satu keputusan untuk membuka catatan hukum bab itu.</p>';
    } else if (modalTab === 'clues') {
      els.modalTitle.textContent = 'Papan Bukti';
      var owned = cluesOwned();
      body = '<p class="empty">' + (owned.length ? 'Bukti terkumpul: <strong>' + owned.length + '</strong>. Bukti yang tepat membuka pilihan khusus di bab berikutnya.' : 'Papan ini masih kosong. Bukti menempel di sini setiap kali keputusanmu menemukannya.') + '</p>';
      D.sagas.forEach(function (s) {
        if (s.number > chapter().saga) return;
        var ids = Object.keys(D.clues || {}).filter(function (id) { return D.clues[id].saga === s.number; });
        var has = ids.filter(function (id) { return owned.indexOf(id) !== -1; });
        // Yang terlewat hanya disebut untuk saga yang sudah selesai.
        var missed = s.number < chapter().saga ? ids.length - has.length : 0;
        if (!has.length && !missed) return;
        body += '<h3 class="group-title">Saga ' + roman(s.number) + ' · ' + esc(s.title) + (missed ? ' <small>' + missed + ' terlewat</small>' : '') + '</h3>' +
          (has.length ? '<div class="clue-grid">' + has.map(function (id) {
            return '<article class="clue">' + zoomable(M.clue(id), D.clues[id].name, true) + '<strong>' + esc(D.clues[id].name) + '</strong><p>' + fmt(D.clues[id].desc) + '</p></article>';
          }).join('') + '</div>' : '');
      });
    } else if (modalTab === 'tree') {
      els.modalTitle.textContent = 'Pohon Perkara';
      body = treeSvg();
    } else if (modalTab === 'career') {
      els.modalTitle.textContent = 'Jenjang Karier';
      var curKey = jenjangOf(chapter());
      var topIdx = ladderIdx[curKey] != null ? ladderIdx[curKey] : -1;
      var held = {};
      // Bab yang sudah dibuka menurut urutan cerita, termasuk bab yang kartunya sedang tampil.
      var opened = D.chapters.filter(function (c) { return c.id === chapter().id || state.visited.indexOf(c.id) !== -1; });
      opened.forEach(function (c) {
        var k = jenjangOf(c);
        var place = rankParts(c.echelon || actOf(c).rank).satker;
        if (!held[k]) held[k] = [];
        if (place && held[k].indexOf(place) === -1) held[k].push(place);
        if (ladderIdx[k] != null && ladderIdx[k] > topIdx) topIdx = ladderIdx[k];
      });
      body = '<p class="career-intro">Hanya jabatan yang sudah kamu jalani yang tercatat di sini. Kenaikan hampir selalu datang bersama surat pindah, dan setiap jabatan membawa wewenang yang diuji keputusan di bab-babnya.</p>' +
        '<ol class="ladder">' + ladder.slice(0, topIdx + 1).map(function (l, i) {
          var cls = l.key === curKey ? 'is-current' : held[l.key] ? 'is-done' : 'is-passed';
          var status = l.key === curKey ? 'Sedang dijabat' : held[l.key] ? 'Pernah dijabat' : 'Sudah dilalui';
          return '<li class="' + cls + '"><span class="ladder-no">' + pad(i + 1) + '</span><details' + (l.key === curKey ? ' open' : '') + '><summary><strong>' + esc(l.title) + '</strong><small>' + (held[l.key] && held[l.key].length ? 'Dijabat di ' + esc(held[l.key].join(', ')) : esc(l.level)) + (l.pangkat ? ' · ' + esc(l.pangkat) : '') + '</small><em>' + status + '</em></summary>' +
            '<p>' + esc(l.duty) + '</p>' + (l.basis ? '<p class="ladder-basis">Dasar: ' + esc(l.basis) + '</p>' : '') + '</details></li>';
        }).join('') +
        (topIdx + 1 < ladder.length ? '<li class="is-future"><span class="ladder-no">?</span><div class="ladder-next"><strong>Jabatan berikutnya</strong><small>Belum ada surat keputusan. Kamu akan tahu ketika amplopnya tiba.</small></div></li>' : '') +
        '</ol><h3 class="group-title">Lini masa</h3>';
      var lastRank = '';
      var lastAct = '';
      body += '<ol class="career">' + opened.map(function (c) {
        var rank = c.echelon || actOf(c).rank;
        var where = c.prolog ? 'Prolog' : 'Saga ' + roman(c.saga) + ' · Akta ' + pad(c.act) + ' · ' + esc(actOf(c).title);
        if (where === lastAct && (rank === lastRank || c.branch)) return null;
        var row = { act: c.act, rank: rank, where: where, same: rank === lastRank };
        lastRank = rank;
        lastAct = where;
        return row;
      }).filter(Boolean).map(function (row, i, rows) {
        return '<li class="' + (i === rows.length - 1 ? 'is-current' : 'is-done') + '"><i class="mini-badge">' + badgeSvg(row.rank) + '</i><div><small>' + row.where + '</small>' +
          '<strong>' + (row.same ? '<span class="muted">' + esc(rankParts(row.rank).jabatan) + ' (lanjutan)</span>' : esc(row.rank)) + '</strong></div></li>';
      }).join('') + '</ol>';
    } else if (modalTab === 'cast') {
      els.modalTitle.textContent = 'Tokoh';
      var seen = state.seenCast || [];
      body = '<p class="empty">Tokoh muncul di daftar setelah pertama kali bicara.</p><div class="cast-grid">' + Object.keys(D.cast).filter(function (k) { return seen.indexOf(k) !== -1; }).map(function (k) {
        var c = castOf(k);
        return '<article class="cast-item" style="--tone:' + esc(c.tone) + '"><div class="cast-portrait">' + img(M.thumbUrl(faceOf(k, chapter().act)), '', true) + '</div><div><strong>' + esc(c.name) + '</strong><span>' + esc(c.label || c.role) + '</span><p>' + fmt(c.intro) + '</p></div></article>';
      }).join('') + '</div>';
    } else if (modalTab === 'glossary') {
      els.modalTitle.textContent = 'Glosarium & Rujukan';
      var top = furthestPos();
      var open = function (g) { return g.from == null || reached(g.from, top); };
      var terms = D.glossary.filter(open);
      var refs = (D.references || []).filter(open);
      body = '<p class="empty">Istilah dan peraturan tercatat di sini setelah dipakai di cerita.</p>' +
        terms.map(function (g) { return '<div class="gloss"><strong>' + esc(g.term) + '</strong><p>' + esc(g.def) + '</p></div>'; }).join('') +
        (refs.length ? '<h3 class="group-title">Rujukan hukum</h3>' + refs.map(function (r) { return '<div class="gloss"><strong>' + esc(r.source) + ' · <em>' + esc(r.title) + '</em></strong><p>' + esc(r.note) + '</p></div>'; }).join('') : '');
    } else {
      els.modalTitle.textContent = 'Riwayat';
      body = logHtml();
    }
    els.modalBody.innerHTML = body;
    Array.prototype.forEach.call(els.modalBody.querySelectorAll('[data-node]'), function (g) {
      g.addEventListener('click', function () { focusNode(g.getAttribute('data-node')); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); focusNode(g.getAttribute('data-node')); } });
    });
    if (modalTab === 'log' && logView === 'text') els.modalBody.scrollTop = els.modalBody.scrollHeight;
    else els.modalBody.scrollTop = 0;
  }
  /* Rapor: nilai sementara, arti tiap indikator, dan nilai per saga. */
  function marks() { return R.mark(pct(), state); }
  function markHtml(m, label) {
    return '<div class="mark"><div class="mark-total"><small>' + esc(label) + '</small><strong>' + m.total + '</strong><em>' + esc(m.grade) + '</em></div>' +
      '<div class="mark-side">' + quadrantHtml(m) +
      '<table class="mark-parts"><tbody>' + m.parts.map(function (p) {
        return '<tr><th scope="row">' + esc(p.label) + '</th><td>' + p.raw + ' × ' + p.weight + '%</td><td>' + String(p.points).replace('.', ',') + '</td></tr>';
      }).join('') + '</tbody></table>' +
      (m.sum !== m.total ? '<p class="mark-note">Jumlahnya ' + m.sum + ', tetapi predikat ' + esc(m.grade) + ' dibatasi ' + (m.sum > m.total ? 'paling tinggi ' : 'paling rendah ') + m.total + '.' + (m.sum > m.total && !m.conduct ? ' Hasil kerja yang bagus tidak menutupi perilaku kerja yang buruk.' : '') + '</p>' : '') +
      '</div></div>';
  }
  // Kuadran kinerja: baris hasil kerja, kolom perilaku kerja, dan letak pemain di dalamnya.
  function quadrantHtml(m) {
    return '<table class="quadrant"><caption>Kuadran kinerja</caption><thead><tr><td></td>' + R.tiers.map(function (t) { return '<th scope="col">' + t + '</th>'; }).join('') + '</tr></thead><tbody>' +
      [2, 1, 0].map(function (row) {
        return '<tr><th scope="row">' + R.tiers[row] + '</th>' + [0, 1, 2].map(function (col) {
          var g = R.quadrant[row][col];
          var here = row === m.work && col === m.conduct;
          return '<td class="g' + g + (here ? ' is-here' : '') + '"' + (here ? ' aria-current="true"' : '') + '>' + R.grades[g].name + '</td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody><tfoot><tr><td></td><td colspan="3">↑ Hasil kerja · Perilaku kerja →</td></tr></tfoot></table>';
  }
  // Poin tiap saga dihitung dari jejak keputusan, jadi ikut terkoreksi ketika pemain kembali ke keputusan lama.
  function sagaScores() {
    var out = {};
    state.trail.forEach(function (t, n) {
      var after = state.trail[n + 1] || [0, 0, 0, state.score, state.maxScore];
      var ch = byId[t[0]];
      if (!ch) return;
      var row = out[ch.saga] = out[ch.saga] || { got: 0, max: 0, made: 0 };
      row.got += after[3] - t[3];
      row.max += after[4] - t[4];
      row.made += 1;
    });
    return out;
  }
  function sagaScoresHtml() {
    var rows = sagaScores();
    var keys = Object.keys(rows);
    if (!keys.length) return '';
    return '<table class="mark-sagas"><thead><tr><th scope="col">Saga</th><th scope="col">Keputusan</th><th scope="col">Poin</th><th scope="col">Ketepatan</th></tr></thead><tbody>' +
      keys.map(function (k) {
        var x = rows[k];
        return '<tr><th scope="row">' + roman(+k) + ' · ' + esc(sagaByNum[k].title) + '</th><td>' + x.made + '</td><td>' + x.got + ' / ' + x.max + '</td><td>' + (x.max ? Math.round(x.got / x.max * 100) + '%' : '–') + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
  function saveMark(saga) {
    var x = sagaScores()[saga];
    if (!x || !x.max) return;
    var m = loadMeta();
    m.marks = m.marks || {};
    m.marks[saga] = Math.max(m.marks[saga] || 0, R.mark(x.got / x.max, state).total);
    saveMeta(m);
  }
  function statNow(key, v) {
    if (key === 'satya') {
      if (v < R.limit.warned) return ['is-bad', 'Kritis. Bidang Pengawasan memeriksamu. Di bawah ' + R.limit.fired + ', kamu diberhentikan.'];
      if (v < 60) return ['is-mid', 'Goyah. Sebagian saksi belum berani menitipkan rahasianya kepadamu.'];
      return ['is-good', 'Terjaga. Orang mau bersaksi karena kata-katamu bisa dipegang.'];
    }
    if (key === 'adhi') {
      if (v < 55) return ['is-bad', 'Diragukan. Lawan memulai debat selangkah di depanmu.'];
      if (v < 80) return ['is-mid', 'Cukup cakap. Kamu memulai debat kira-kira seimbang.'];
      return ['is-good', 'Disegani. Majelis sudah setengah percaya sebelum kamu bicara.'];
    }
    if (key === 'wicaksana') {
      if (v < 50) return ['is-bad', 'Kaku. Langkah yang membutuhkan kepercayaan orang lain terkunci.'];
      if (v < R.limit.team) return ['is-mid', 'Cukup. Tim bergerak kalau diperintah. Mulai ' + R.limit.team + ', mereka membantu memecahkan teka-teki.'];
      return ['is-good', 'Dipercaya. Timmu memberi petunjuk teka-teki tanpa mengurangi nilaimu.'];
    }
    if (v < 25) return ['is-good', 'Belum ada yang menganggapmu berbahaya.'];
    if (v < 50) return ['is-mid', 'Seseorang mencatat jadwalmu.'];
    if (v < R.limit.hunted) return ['is-mid', 'Kamu sasaran. Beberapa bab bisa berbelok ke jalur berbahaya.'];
    return ['is-bad', 'Fitnah mendahuluimu: setiap debat dimulai dengan keyakinan lebih rendah.'];
  }
  var STAT_INFO = [
    ['satya', 'Kesetiaan yang bersumber pada rasa jujur: terhadap Tuhan Yang Maha Esa, diri pribadi dan keluarga, serta sesama manusia.', 'mengatakan yang sebenarnya, menolak imbalan, dan mengakui kesalahan sendiri', 'berbohong, menjanjikan yang bukan wewenangmu, atau menutupi sesuatu, sekalipun niatnya baik', 'Membuka saksi yang takut, menentukan akhir cerita terbaik, dan menentukan apakah kamu tetap menjadi jaksa.'],
    ['adhi', 'Kesempurnaan dalam bertugas, yang unsur utamanya rasa tanggung jawab. Dihitung dari ketepatan dua puluh keputusan terakhir.', 'keputusan yang tepat, teka-teki yang terpecahkan, bukti yang relevan, dan argumen yang mengena', 'salah langkah, salah baca bukti, atau dipatahkan dalam debat', 'Menentukan seberapa percaya majelis kepadamu ketika debat dimulai.'],
    ['wicaksana', 'Bijaksana dalam tutur kata dan tingkah laku, khususnya dalam menerapkan kekuasaan dan kewenangan.', 'melindungi yang lemah, menghargai lawan, dan berbagi beban dengan tim', 'membiarkan orang lain menanggung akibat keputusanmu, atau bertindak sendirian', 'Membuka langkah yang membutuhkan kepercayaan orang lain, dan bantuan tim untuk teka-teki.']
  ];
  // Ancaman terberat yang pernah ditanggung, dari jejak keputusan.
  function peakThreat() {
    return Math.round(state.trail.reduce(function (n, t) { return Math.max(n, t[7] || 0); }, state.threat));
  }
  function threatHtml() {
    var now = statNow('threat', state.threat);
    var v = Math.round(state.threat);
    return '<article class="stat-card is-threat ' + now[0] + '"><h4>Ancaman<b>' + R.danger(state.threat) + '</b></h4><div class="meter threat"><i style="--v:' + v + '%"></i></div>' +
      '<p class="stat-now">' + now[1] + '</p>' +
      '<p>Naik bila kamu menyentuh orang kuat atau bertindak gegabah. Turun bila saksi terlindungi dan langkahmu resmi. <b>Ancaman tidak pernah mengurangi nilaimu</b>, karena jaksa yang berani memang diincar. Ancaman terberat yang pernah kamu tanggung: ' + peakThreat() + ' dari 100.</p></article>';
  }
  /* Tujuh nilai Trapsila Adhyaksa BerAKHLAK: ketepatan di keputusan yang menguji masing-masing nilai. */
  function valueScores() {
    var out = {};
    state.trail.forEach(function (t, n) {
      var key = (D.tested || {})[t[0] + ':' + t[1]];
      var after = state.trail[n + 1] || [0, 0, 0, state.score, state.maxScore];
      if (!key || after[4] <= t[4]) return;
      var row = out[key] = out[key] || { got: 0, max: 0, made: 0 };
      row.got += after[3] - t[3];
      row.max += after[4] - t[4];
      row.made += 1;
    });
    return out;
  }
  function valuesHtml() {
    var rows = valueScores();
    var known = (D.values || []).filter(function (v) { return rows[v.key]; });
    if (!known.length) return '';
    var rate = function (v) { return rows[v.key].got / rows[v.key].max; };
    var ranked = known.filter(function (v) { return rows[v.key].made >= 3; }).sort(function (a, b) { return rate(b) - rate(a); });
    var gap = ranked.length > 1 && rate(ranked[0]) - rate(ranked[ranked.length - 1]) >= 0.05;
    return '<h3 class="group-title">Trapsila Adhyaksa BerAKHLAK</h3><p class="empty">Setiap keputusan menguji satu dari tujuh nilai dasar. Ini cermin, bukan nilai tambahan.</p><ul class="values">' + (D.values || []).map(function (v) {
      var x = rows[v.key];
      var p = x ? Math.round(rate(v) * 100) : 0;
      return '<li class="k-' + v.krama + '"><div><strong>' + esc(v.name) + '</strong><b>' + (x ? p + '%' : '–') + '</b></div><div class="meter ' + v.krama + '"><i style="--v:' + p + '%"></i></div><small>' + esc(v.desc) + (x ? ' ' + x.made + ' keputusan.' : ' Belum diuji.') + '</small></li>';
    }).join('') + '</ul>' + (gap ? '<p class="values-sum">Terkuat: <b>' + esc(ranked[0].name) + '</b>. Paling perlu diasah: <b>' + esc(ranked[ranked.length - 1].name) + '</b>.</p>' : '');
  }
  // Penghargaan yang sudah diterima. Yang belum diraih tidak disebut, supaya jabatan berikutnya tidak bocor.
  function honorsEarned() {
    return (D.honors || []).filter(function (h) { return arrived(h.at) && R.honor(h, state, storyPos); });
  }
  var MEDAL = '<svg viewBox="0 0 48 60" aria-hidden="true"><path d="M13 2h9l5 20-9 4zM35 2h-9l-5 20 9 4z" fill="#8f2f25"/><path d="M16 2h3l5 20-4 2zM32 2h-3l-5 20 4 2z" fill="#e7bd62"/><circle cx="24" cy="40" r="17" fill="#c9973f"/><circle cx="24" cy="40" r="13" fill="#f0cf82" stroke="#7d5a1d" stroke-width="1.5"/><path d="M24 30l3 6.6 7.2.8-5.4 4.8 1.6 7.1L24 45.7l-6.4 3.6 1.6-7.1-5.4-4.8 7.2-.8z" fill="#7d5a1d"/></svg>';
  function honorItem(h) {
    return '<li>' + MEDAL + '<div><strong>' + esc(h.name) + '</strong><p>' + esc(h.why) + '</p><small>' + esc(h.when) + ' · dari Jaksa Agung</small></div></li>';
  }
  function honorsHtml() {
    var list = honorsEarned();
    return list.length ? '<h3 class="group-title">Penghargaan</h3><ul class="honors">' + list.map(honorItem).join('') + '</ul>' : '';
  }
  function reportHtml() {
    var made = state.maxScore > 0;
    var duels = debateTally();
    var tally = puzzleTally();
    var picked = pickTally();
    var feats = [[tally.seen, 'Teka-teki terpecahkan', tally.solved], [picked.seen, 'Kartu bukti tepat', picked.right], [duels.seen, 'Debat dimenangkan', duels.won]].filter(function (f) { return f[0]; });
    var stats = { satya: state.satya, adhi: R.adhi(state), wicaksana: state.wicaksana };
    return (made ? markHtml(marks(), 'Nilai sementara') : '<p class="empty">Nilaimu muncul setelah keputusan pertama.</p>') +
      honorsHtml() +
      '<h3 class="group-title">Tri Krama Adhyaksa</h3><div class="stat-cards">' + STAT_INFO.map(function (s) {
        var v = Math.round(stats[s[0]]);
        var now = statNow(s[0], stats[s[0]]);
        return '<article class="stat-card ' + now[0] + '"><h4>' + STAT_NAMES[s[0]] + '<b>' + v + '</b></h4><div class="meter ' + s[0] + '"><i style="--v:' + v + '%"></i></div>' +
          '<p>' + s[1] + '</p><p class="stat-now">' + now[1] + '</p>' +
          '<dl><dt>Naik bila</dt><dd>' + s[2] + '</dd><dt>Turun bila</dt><dd>' + s[3] + '</dd><dt>Dampak</dt><dd>' + s[4] + '</dd></dl></article>';
      }).join('') + threatHtml() + '</div>' +
      valuesHtml() +
      (feats.length ? '<h3 class="group-title">Ketajamanmu</h3><div class="end-stats">' + feats.map(function (f) { return '<span>' + f[1] + '<strong>' + f[2] + ' / ' + f[0] + '</strong></span>'; }).join('') + '</div>' : '') +
      (made ? '<h3 class="group-title">Ketepatan per saga</h3>' + sagaScoresHtml() : '') +
      '<p class="empty">Nilai akhir muncul di rapor setiap akhir cerita. Predikatnya mengikuti kuadran kinerja pegawai ASN: hasil kerja di atas ekspektasi mulai ' + R.cuts.work[1] + ', perilaku kerja di atas ekspektasi mulai ' + R.cuts.conduct[1] + '. Satya di bawah ' + R.limit.warned + ' selalu berarti perilaku kerja di bawah ekspektasi.</p>';
  }
  // Riwayat punya dua tampilan: bacaan (urut waktu) dan daftar keputusan (terbaru di atas).
  function logHtml() {
    var made = state.trail.map(function (t, n) { return decisionAt(n); });
    var total = made.filter(Boolean).length;
    var head = '<div class="log-switch" role="group" aria-label="Tampilan riwayat">' +
      [['text', 'Bacaan'], ['choices', 'Keputusan' + (total ? ' (' + total + ')' : '')]].map(function (v) {
        return '<button type="button" data-log="' + v[0] + '" aria-pressed="' + (logView === v[0]) + '">' + v[1] + '</button>';
      }).join('') + '</div>';
    if (logView === 'choices') {
      return head + (total ? '<p class="empty">Salah pilih? Kembali ke salah satu keputusan ini. Semua yang terjadi sesudahnya akan dimainkan ulang.</p>' +
        made.map(function (d, n) {
          return d ? '<article class="log-pick"><small>' + esc(whereOf(d.ch)) + ' · ' + fmt(d.ch.title) + '</small><p>' + fmt(d.choice.prompt) + '</p><p class="log-mine"><b>Pilihanmu</b>' + fmt(mineOf(n, d)) + '</p>' + (canRewind(n) ? againHtml(n) : '<p class="empty">Bab ini sudah tertutup oleh pilihanmu sebelumnya, jadi keputusannya tidak bisa diulang.</p>') + '</article>' : '';
        }).reverse().join('') : '<p class="empty">Belum ada keputusan yang bisa diulang.</p>');
    }
    return head + (state.log.length ? state.log.map(function (it) {
      var who = it.k === 'choice' ? 'Pilihan' : it.k === 'outcome' ? 'Keputusan' : it.w === 'narrator' ? 'Narasi' : it.w === 'you' ? state.name : castOf(it.w).name + (it.v ? ' · ' + VIA[it.v] : '');
      return '<div class="log-item is-' + it.k + '"><strong>' + esc(who) + '</strong>' + esc(it.t) + (it.c != null && canRewind(it.c) ? againHtml(it.c) : '') + '</div>';
    }).join('') : '<p class="empty">Riwayat muncul setelah kamu mulai membaca.</p>');
  }
  // Untuk kartu bukti yang tercatat hanya tingkat hasilnya; nama kartunya dibaca dari state.picks.
  function mineOf(n, d) { return d.choice.pick && pickNames(d.ch, state.trail[n][1]) || d.opt.label; }
  function againHtml(n) { return '<div class="log-again"><button type="button" data-again="' + n + '">Ulangi dari sini</button></div>'; }
  // Kembali membatalkan bacaan sesudahnya, jadi selalu ditanyakan dulu di tempat.
  function askAgain(btn) {
    var n = +btn.dataset.again;
    var after = state.trail.length - 1 - n;
    var box = btn.parentNode;
    box.innerHTML = '<span>' + (after ? 'Keputusan ini dan ' + after + ' keputusan sesudahnya dibatalkan.' : 'Keputusan ini dibatalkan.') + '</span>' +
      '<button type="button" class="is-yes" data-rewind="' + n + '">Ya, kembali</button><button type="button" data-keep="' + n + '">Tidak jadi</button>';
    box.querySelector('.is-yes').focus();
  }
  var TIER_NAMES = ['', 'Tingkat lokal', 'Tingkat kabupaten', 'Tingkat provinsi', 'Tingkat nasional', 'Puncak negeri', 'Lintas negara', 'Meja paling atas'];
  function markOf(name) {
    var w = String(name).replace(/[^A-Za-z0-9 -]/g, '').split(/[ -]+/).filter(function (x) { return x && x !== 'PT' && x !== 'CV'; });
    return ((w[0] || '?').charAt(0) + (w[1] || '').charAt(0)).toUpperCase();
  }
  function wrapName(name, max, rows) {
    var out = [''];
    String(name).split(' ').forEach(function (w) {
      var last = out[out.length - 1];
      if (last && (last + ' ' + w).length > max && out.length < rows) out.push(w);
      else out[out.length - 1] = last ? last + ' ' + w : w;
    });
    var end = out.length - 1;
    if (out[end].length > max + 3) out[end] = out[end].slice(0, max + 2) + '…';
    return out;
  }
  function focusNode(id) {
    var svg = els.modalBody.querySelector('.tree');
    var info = $('tree-info');
    if (!svg || !info) return;
    var near = {};
    near[id] = true;
    var byId = {};
    (D.nodes || []).forEach(function (n) { byId[n.id] = n; });
    var rows = visibleLinks().filter(function (l) { return l.from === id || l.to === id; }).map(function (l) {
      var o = l.from === id ? l.to : l.from;
      near[o] = true;
      return '<li><strong>' + esc(byId[o].name) + '</strong><span>' + esc(l.label) + '</span></li>';
    });
    svg.classList.add('has-focus');
    Array.prototype.forEach.call(svg.querySelectorAll('.node'), function (g) {
      g.classList.toggle('is-near', !!near[g.getAttribute('data-node')]);
      g.classList.toggle('is-focus', g.getAttribute('data-node') === id);
    });
    Array.prototype.forEach.call(svg.querySelectorAll('.thread'), function (l) {
      l.classList.toggle('is-near', l.getAttribute('data-a') === id || l.getAttribute('data-b') === id);
    });
    info.hidden = false;
    info.innerHTML = '<strong>' + esc(byId[id].name) + '</strong><span>' + esc(byId[id].role) + '</span>' +
      (rows.length ? '<ul>' + rows.join('') + '</ul>' : '<p>Belum ada hubungan yang terbukti dengan pelaku lain.</p>');
  }
  function treeSvg() {
    // Pelaku yang tingkatnya di atas perjalananmu dikumpulkan di satu baris tanpa menyebut letaknya.
    var known = chapter().saga;
    var nodes = (D.nodes || []).filter(function (n) { return check(n.if); }).map(function (n) {
      return { id: n.id, name: n.name, role: n.role, tier: Math.min(n.tier, known + 1) };
    });
    if (!nodes.length) return '<p class="empty">Belum ada pelaku yang tercatat. Pohon tumbuh setiap kali kamu membuktikan siapa berbuat apa.</p>';
    var links = visibleLinks();
    var maxTier = 1;
    nodes.forEach(function (n) { if (n.tier > maxTier) maxTier = n.tier; });
    /* Paling banyak enam pelaku per baris; di ponsel susunannya mengikuti lebar layar supaya nama tidak terpotong. */
    var box = window.getComputedStyle(els.modalBody);
    var room = els.modalBody.clientWidth - parseFloat(box.paddingLeft) - parseFloat(box.paddingRight) - 2;
    var narrow = room < 860;
    var W = narrow ? Math.max(280, Math.floor(room)) : 1020;
    var PER = narrow ? Math.min(6, Math.max(2, Math.floor(W / 104))) : 6;
    var LINE = narrow ? 134 : 118;
    var CHARS = narrow ? Math.min(19, Math.floor((W / PER - 6) / 7.6)) : 19;
    var HEAD = 40;
    var pos = {};
    var tiers = [];
    for (var t = 1; t <= maxTier; t += 1) {
      var row = nodes.filter(function (n) { return n.tier === t; }).map(function (n, i) {
        var sum = 0;
        var cnt = 0;
        links.forEach(function (l) {
          var o = l.from === n.id ? l.to : l.to === n.id ? l.from : '';
          if (o && pos[o]) { sum += pos[o].x; cnt += 1; }
        });
        return { n: n, w: cnt ? sum / cnt : W / 2, i: i };
      }).sort(function (x, y) { return x.w - y.w || x.i - y.i; });
      if (!row.length) continue;
      var lines = Math.ceil(row.length / PER);
      tiers.push({ t: t, lines: lines });
      /* Bagikan bergiliran supaya setiap baris tetap mengikuti letak rekannya. */
      var buckets = [];
      row.forEach(function (r, i) { (buckets[i % lines] = buckets[i % lines] || []).push(r.n); });
      buckets.forEach(function (list, li) {
        list.forEach(function (n, i) { pos[n.id] = { x: Math.round((i + 0.5) * (W / list.length)), line: li, t: t }; });
      });
    }
    var y0 = 0;
    var s = '';
    for (var k = tiers.length - 1; k >= 0; k -= 1) {
      var tr = tiers[k];
      tr.y = y0;
      s += '<rect x="0" y="' + y0 + '" width="' + W + '" height="' + (HEAD + tr.lines * LINE) + '" class="tier-band' + (tr.t % 2 ? ' is-odd' : '') + '"/>' +
        '<text x="16" y="' + (y0 + 25) + '" class="tier-label">' + esc(tr.t > known ? 'Belum diketahui letaknya' : TIER_NAMES[tr.t]) + '</text>';
      y0 += HEAD + tr.lines * LINE;
    }
    var rowOf = {};
    tiers.forEach(function (tr) { rowOf[tr.t] = tr; });
    nodes.forEach(function (n) { var q = pos[n.id]; q.y = rowOf[n.tier].y + HEAD + q.line * LINE + 34; });
    /* Nama tidak diberi garis tepi: mode gelap paksa di sebagian peramban membaliknya menjadi putih.
       Sebagai gantinya benang merah dipotong di belakang nama. */
    var gaps = '';
    nodes.forEach(function (n) {
      var q = pos[n.id];
      n.lines = wrapName(n.name, CHARS, narrow ? 3 : 2);
      n.lines.forEach(function (w, i) {
        var half = Math.round(w.length * 3.9 + 5);
        gaps += 'M' + (q.x - half) + ' ' + (q.y + 36 + i * 16) + 'h' + half * 2 + 'v16h' + -half * 2 + 'z';
      });
    });
    s += '<g clip-path="url(#thread-clip)">';
    links.forEach(function (l) {
      var a = pos[l.from];
      var b = pos[l.to];
      if (!a || !b) return;
      var my = a.y === b.y ? a.y - 60 : (a.y + b.y) / 2;
      s += '<path d="M' + a.x + ' ' + a.y + 'C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y + '" class="thread" data-a="' + esc(l.from) + '" data-b="' + esc(l.to) + '"/>';
    });
    s += '</g>';
    nodes.forEach(function (n) {
      var q = pos[n.id];
      var face = M.nodeFace[n.id] || (D.cast[n.id] ? n.id : '');
      s += '<g class="node tier-' + n.tier + '" data-node="' + esc(n.id) + '" role="button" tabindex="0" aria-label="' + esc(n.name + ', ' + n.role) + '" transform="translate(' + q.x + ' ' + q.y + ')"><circle r="31"/>' +
        (face ? '<image xlink:href="' + M.thumbUrl(faceOf(face, chapter().act)) + '" x="-29" y="-29" width="58" height="58" clip-path="url(#node-clip)"/>' : '<text y="7" class="node-mark">' + esc(markOf(n.name)) + '</text>') +
        n.lines.map(function (w, i) { return '<text y="' + (49 + i * 16) + '" class="node-name">' + esc(w) + '</text>'; }).join('') + '</g>';
    });
    s = '<p class="empty">Ketuk seorang pelaku untuk melihat hubungannya.</p><div class="tree-wrap"><svg class="tree' + (narrow ? ' is-narrow' : '') + '" viewBox="0 0 ' + W + ' ' + y0 + '" aria-label="Pohon perkara: ' + nodes.length + ' pelaku, ' + links.length + ' benang merah">' +
      '<defs><clipPath id="node-clip"><circle r="29"/></clipPath><clipPath id="thread-clip"><path clip-rule="evenodd" d="M0 0H' + W + 'V' + y0 + 'H0z' + gaps + '"/></clipPath></defs>' + s + '</svg></div><div class="tree-info" id="tree-info" aria-live="polite" hidden></div>';
    s += '<h3 class="group-title">Benang merah terungkap (' + links.length + ')</h3>' +
      (links.length ? '<ul class="thread-list">' + links.map(function (l) {
        var a = nodes.filter(function (n) { return n.id === l.from; })[0];
        var b = nodes.filter(function (n) { return n.id === l.to; })[0];
        return '<li><strong>' + esc(a.name) + '</strong> → <strong>' + esc(b.name) + '</strong><span>' + esc(l.label) + '</span></li>';
      }).join('') + '</ul>' : '<p class="empty">Pelaku masih tampak berdiri sendiri. Belum ada hubungan yang terbukti.</p>');
    return s;
  }

  /* ------------------------------------------------------------------ *
   * Lembar layar judul: pilih saga & koleksi akhir
   * ------------------------------------------------------------------ */
  function openSagas(meta) { return D.sagas.filter(function (s) { return meta.sagas.indexOf(s.number) !== -1; }); }
  function openSheet(kind) {
    var meta = loadMeta();
    if (kind === 'sagas') {
      els.sheetTitle.textContent = 'Pilih Saga';
      els.sheetBody.innerHTML = '<p class="empty">Saga berikutnya terbuka setelah ceritamu sampai di sana. Memulai dari saga tertentu memakai keadaan awal baku saga itu dan menimpa simpanan yang sedang berjalan.</p>' +
        '<ol class="saga-list">' + openSagas(meta).map(function (s) {
          return '<li class="is-open">' + img(M.sceneUrl(M.sagaCover[s.number]), 'cover', true) + '<div><small>Saga ' + roman(s.number) + ' · ' + esc(s.difficulty) + '</small><strong>' + esc(s.title) + '</strong><p>' + esc(s.blurb) + '</p>' + (meta.marks && meta.marks[s.number] ? '<p class="saga-mark">Nilai terbaik ' + meta.marks[s.number] + ' · ' + esc(R.grade(meta.marks[s.number])) + '</p>' : '') + '</div>' +
            '<button class="btn btn-gold" type="button" data-saga="' + s.number + '">Mulai</button></li>';
        }).join('') +
        (openSagas(meta).length < D.sagas.length ? '<li class="is-locked"><span class="cover" aria-hidden="true">?</span><div><strong>Belum terungkap</strong><p>Kelanjutannya bergantung pada keputusanmu.</p></div></li>' : '') + '</ol>';
      Array.prototype.forEach.call(els.sheetBody.querySelectorAll('[data-saga]'), function (b) {
        b.onclick = function () { closeSheet(); askName(parseInt(b.dataset.saga, 10)); };
      });
    } else {
      els.sheetTitle.textContent = 'Koleksi Akhir';
      var all = finishedOnce(meta);
      var groups = [['final', 'Akhir Final'], ['saga', 'Akhir Saga'], ['early', 'Tamat Lebih Cepat']];
      var found = D.endings.filter(function (e) { return meta.endings.indexOf(e.id) !== -1; });
      els.sheetBody.innerHTML = '<p class="empty">' + (found.length ? 'Ditemukan: <strong>' + ofTotal(found.length, D.endings.length, meta) + '</strong> akhir. Ketepatan terbaik: ' + (meta.best || 0) + '%.' : 'Belum ada akhir yang kamu temukan. Setiap keputusan bisa menjadi yang terakhir.') + '</p>' +
        groups.map(function (g) {
          var list = found.filter(function (e) { return e.kind === g[0]; });
          if (!list.length) return '';
          var total = D.endings.filter(function (e) { return e.kind === g[0]; }).length;
          return '<h3 class="group-title">' + g[1] + ' <small>' + (all ? list.length + '/' + total : list.length) + '</small></h3><div class="ending-grid">' +
            list.map(function (e) {
              return '<article class="ending-tile"><small>' + (e.saga ? 'Saga ' + roman(e.saga) : '') + '</small><strong>' + esc(e.name) + '</strong><p>' + esc(plain(e.desc)) + '</p></article>';
            }).join('') + '</div>';
        }).join('') +
        (found.length && found.length < D.endings.length ? '<p class="empty">Masih ada akhir lain di balik pilihan yang belum pernah kamu ambil.</p>' : '');
    }
    els.sheet.hidden = false;
    try { els.sheetClose.focus(); } catch (e) { /* abaikan */ }
  }
  function closeSheet() { els.sheet.hidden = true; }

  /* ------------------------------------------------------------------ *
   * Nama pemain & mulai
   * ------------------------------------------------------------------ */
  function defaultName() {
    var prof = window.JaksaProfiles && window.JaksaProfiles.active ? window.JaksaProfiles.active() : null;
    if (prof && prof.name && prof.name !== 'Tamu' && prof.name !== 'Pemain') return prof.name.split(' ')[0];
    return D.defaultName || 'Arka';
  }
  function askName(sagaNum) {
    if (loadSave() && !window.confirm('Memulai cerita baru akan menimpa progres yang tersimpan. Lanjutkan?')) return;
    pendingNewSaga = sagaNum || 1;
    els.nameInput.value = defaultName();
    var s = sagaByNum[pendingNewSaga];
    var opening = byId[s && s.start];
    var prolog = opening && opening.prolog;
    if (els.nameSaga) els.nameSaga.textContent = prolog ? 'Prolog · ' + prolog : 'Mulai dari Saga ' + roman(pendingNewSaga) + ' · ' + (s ? s.title : '');
    if (els.nameTitle) els.nameTitle.textContent = prolog ? 'Siapa namamu, calon jaksa?' : 'Siapa namamu, jaksa?';
    els.nameModal.hidden = false;
    try { els.nameInput.focus(); els.nameInput.select(); } catch (e) { /* abaikan */ }
  }
  function startNew(sagaNum, name) {
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    lastSpeaker = null;
    state = freshState(sagaNum, name);
    showScreen('screen-game');
    sound('stamp');
    showChapterCard();
  }
  function resumeGame() {
    var s = loadSave();
    if (!s) { askName(1); return; }
    state = s;
    lastSpeaker = null;
    showScreen('screen-game');
    var ch = chapter();
    state.chapterLogic = ch.logic || '';
    clearActors();
    preloadChapter(ch);
    enterSpot();
    if (state.phase === 'epilogue' && state.pendingEnding) {
      els.chapter.hidden = true; els.choice.hidden = true; els.outcome.hidden = true; els.stage.hidden = false;
      renderEpiBeat();
      return;
    }
    if (state.phase === 'outcome' && typeof state.outcome === 'number') {
      els.chapter.hidden = true;
      renderOutcome();
      return;
    }
    if (state.phase === 'choice') { els.chapter.hidden = true; showChoice(); return; }
    if (state.phase === 'dialogue') {
      els.chapter.hidden = true;
      if (beatsOf(ch, state.seg).length) renderBeat(); else endSeg();
      return;
    }
    showChapterCard();
  }

  /* ------------------------------------------------------------------ *
   * Jeda
   * ------------------------------------------------------------------ */
  function openPause() {
    var stored = save();
    resumeAutoAfterPause = autoEnabled;
    clearAuto();
    var ch = chapter();
    els.pauseTitle.textContent = stored ? 'Progresmu aman' : 'Penyimpanan diblokir';
    els.pauseCopy.textContent = stored ? 'Progres tersimpan otomatis di profil aktif pada perangkat ini.' : 'Browser memblokir penyimpanan lokal. Jangan tutup tab sebelum menyelesaikan bab.';
    if (els.pauseWhere) els.pauseWhere.textContent = state.phase === 'epilogue' ? 'Epilog' : whereOf(ch) + ' — ' + plain(ch.title);
    els.pauseExit.textContent = stored ? 'Simpan & Keluar ke Judul' : 'Keluar tanpa Simpan';
    renderSpeed();
    els.pause.hidden = false;
    try { els.pauseCard.focus(); } catch (e) { /* abaikan */ }
  }
  function closePause() {
    els.pause.hidden = true;
    if (resumeAutoAfterPause) scheduleAuto();
    resumeAutoAfterPause = false;
  }
  function renderSpeed() {
    if (!els.speedGroup) return;
    Array.prototype.forEach.call(els.speedGroup.querySelectorAll('[data-speed]'), function (b) {
      b.classList.toggle('is-active', b.dataset.speed === settings.speed);
      b.setAttribute('aria-pressed', b.dataset.speed === settings.speed ? 'true' : 'false');
    });
  }
  function goTitle() {
    els.pause.hidden = true;
    setAuto(false);
    clearInterval(typeTimer);
    typing = false;
    showScreen('screen-title');
    setupTitle();
  }

  /* ------------------------------------------------------------------ *
   * Layar judul
   * ------------------------------------------------------------------ */
  function setupTitle() {
    var meta = loadMeta();
    var saved = loadSave();
    var sc = saved && byId[saved.chapter];
    if (els.titleLede) els.titleLede.textContent = sc && !sc.prolog ? D.tagline : D.intro;
    if (els.titleStats) {
      els.titleStats.hidden = !meta.runs;
      els.titleStats.innerHTML = meta.runs ? '<span><strong>' + meta.runs + '</strong> kali tamat</span><span>ketepatan terbaik <strong>' + (meta.best || 0) + '%</strong></span>' : '';
    }
    if (sc) {
      els.btnResume.hidden = false;
      els.btnResume.innerHTML = 'Lanjutkan<small>' + (saved.phase === 'epilogue' ? 'Epilog' : whereOf(sc, true) + ' — ' + esc(plain(sc.title))) + '</small>';
    } else {
      els.btnResume.hidden = true;
    }
    if (els.btnEndings) {
      els.btnEndings.hidden = !meta.endings.length;
      els.btnEndings.innerHTML = 'Koleksi Akhir<small>' + ofTotal(meta.endings.length, D.endings.length, meta) + ' ditemukan</small>';
    }
    if (els.btnSagas) {
      els.btnSagas.hidden = openSagas(meta).length < 2;
      els.btnSagas.classList.toggle('is-wide', !meta.endings.length);
      els.btnSagas.innerHTML = 'Pilih Saga<small>' + openSagas(meta).length + ' terbuka</small>';
    }
    // Hanya saga yang sudah dicapai yang memperlihatkan judul dan gambarnya.
    if (els.sagaTree) {
      els.sagaTree.innerHTML = openSagas(meta).length < 2 ? '' : openSagas(meta).map(function (s) {
        return '<li class="is-open"><button type="button" data-saga="' + s.number + '">' + img(M.sceneUrl(M.sagaCover[s.number])) + '<span class="saga-no">' + roman(s.number) + '</span><strong>' + esc(s.title) + '</strong><small>' + esc(s.difficulty) + '</small></button></li>';
      }).join('') + (openSagas(meta).length < D.sagas.length ? '<li class="is-locked"><button type="button" disabled><strong>?</strong><small>Belum terungkap</small></button></li>' : '');
      Array.prototype.forEach.call(els.sagaTree.querySelectorAll('[data-saga]'), function (b) {
        b.onclick = function () { sound('click'); askName(parseInt(b.dataset.saga, 10)); };
      });
    }
    if (els.titleCast) {
      // Tokoh utama tampil sesuai jabatan di simpanan; tokoh lain hanya bila sudah pernah ditemui.
      var met = function (k) { return openSagas(meta).length > 1 || (saved && (saved.seenCast || []).indexOf(k) !== -1); };
      var opening = byId[D.sagas[0].start] || D.chapters[0];
      els.titleCast.innerHTML = ['endah', 'merpati'].filter(met).concat('you').map(function (k) {
        var file = M.face(k, sc || opening);
        return '<figure class="is-' + k + '">' + img(M.faceUrl(file)) + (k === 'you' ? nameplate(file, saved ? saved.name : defaultName()) : '') + '</figure>';
      }).join('');
      els.titleCast.classList.toggle('is-solo', els.titleCast.children.length === 1);
    }
  }

  /* ------------------------------------------------------------------ *
   * Event
   * ------------------------------------------------------------------ */
  els.btnStart.addEventListener('click', function () { sound('click'); askName(1); });
  els.btnResume.addEventListener('click', function () { sound('click'); resumeGame(); });
  if (els.btnSagas) els.btnSagas.addEventListener('click', function () { sound('click'); openSheet('sagas'); });
  if (els.btnEndings) els.btnEndings.addEventListener('click', function () { sound('click'); openSheet('endings'); });
  els.sheetClose.addEventListener('click', closeSheet);
  els.sheet.addEventListener('click', function (e) { if (e.target === els.sheet) closeSheet(); });
  els.nameForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = String(els.nameInput.value || '').replace(/\s+/g, ' ').trim().slice(0, 20) || defaultName();
    els.nameModal.hidden = true;
    startNew(pendingNewSaga, name);
  });
  els.nameCancel.addEventListener('click', function () { els.nameModal.hidden = true; });
  els.stage.addEventListener('click', function (e) {
    if (e.target.closest('button') || overlayOpen()) return;
    if (state.phase === 'dialogue' || state.phase === 'epilogue') { sound('tick'); advance(); }
  });
  els.btnSave.addEventListener('click', function () {
    var ok = save();
    sound('click');
    toast(ok ? 'Progres tersimpan.' : 'Penyimpanan diblokir browser.');
  });
  els.btnExit.addEventListener('click', function () { sound('click'); openPause(); });
  els.pauseExit.addEventListener('click', function () { save(); goTitle(); });
  els.pauseResume.addEventListener('click', function () { closePause(); });
  els.pause.addEventListener('click', function (e) { if (e.target === els.pause) closePause(); });
  if (els.speedGroup) els.speedGroup.addEventListener('click', function (e) {
    var b = e.target.closest('[data-speed]');
    if (!b) return;
    settings.speed = b.dataset.speed;
    saveSettings();
    renderSpeed();
  });
  els.btnAuto.addEventListener('click', function () { sound('click'); setAuto(!autoEnabled); });
  $('screen-game').addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    sound('click');
    openCodex(b.dataset.open);
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-zoom]');
    if (b) { sound('click'); openZoom(b); }
  });
  els.zoom.addEventListener('click', closeZoom);
  els.modalClose.addEventListener('click', closeCodex);
  els.modal.addEventListener('click', function (e) { if (e.target === els.modal) closeCodex(); });
  els.modalTabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (!b) return;
    modalTab = b.dataset.tab;
    renderCodex();
  });
  els.modalBody.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b || modalTab !== 'log') return;
    if (b.dataset.log) { logView = b.dataset.log; renderCodex(); }
    else if (b.dataset.again) askAgain(b);
    else if (b.dataset.keep) b.parentNode.outerHTML = againHtml(b.dataset.keep);
    else if (b.dataset.rewind) rewind(+b.dataset.rewind);
  });
  function updateSoundButton() {
    if (!els.btnSound) return;
    var on = !window.Sound || window.Sound.isEnabled();
    els.btnSound.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.btnSound.setAttribute('aria-label', on ? 'Matikan suara' : 'Nyalakan suara');
    els.btnSound.classList.toggle('is-off', !on);
    els.pauseSound.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.pauseSound.textContent = on ? 'Suara: nyala' : 'Suara: mati';
  }
  if (els.btnSound) {
    if (window.Sound) {
      els.btnSound.addEventListener('click', function () { window.Sound.setEnabled(!window.Sound.isEnabled()); updateSoundButton(); sound('click'); });
      els.pauseSound.addEventListener('click', function () { els.btnSound.click(); });
    } else {
      els.btnSound.hidden = true;
      els.pauseSound.hidden = true;
    }
  }
  /* Gambar yang gagal dimuat disembunyikan supaya tidak tampak ikon rusak, lalu dicoba lagi beberapa kali.
   * Selama itu tokoh yang berbicara diwakili siluet (kelas is-waiting). */
  function ownImage(el) {
    return !!el && !!el.tagName && /^img$/i.test(el.tagName) && !(el.parentNode && el.parentNode.id === 'scene-art');
  }
  function reload(el) { if (document.contains(el)) el.src = el.getAttribute('src'); }
  document.addEventListener('error', function (e) {
    var el = e.target;
    if (!ownImage(el)) return;
    var n = Number(el.dataset.tries || 0);
    el.style.visibility = 'hidden';
    el.dataset.tries = n + 1;
    if (n < RETRY.length) setTimeout(function () { reload(el); }, RETRY[n]);
  }, true);
  document.addEventListener('load', function (e) {
    var el = e.target;
    if (!ownImage(el)) return;
    if (el.dataset.tries) { el.style.visibility = ''; delete el.dataset.tries; }
    if (el.parentNode) el.parentNode.classList.remove('is-waiting');
  }, true);
  window.addEventListener('online', function () { [].slice.call(document.querySelectorAll('img[data-tries]')).forEach(reload); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!els.zoom.hidden) { closeZoom(); return; }
      if (!els.nameModal.hidden) { els.nameModal.hidden = true; return; }
      if (!els.sheet.hidden) { closeSheet(); return; }
      if (!els.modal.hidden) { closeCodex(); return; }
      if (!els.pause.hidden) { closePause(); return; }
      if (document.body.dataset.screen === 'game') { openPause(); return; }
    }
    if (document.body.dataset.screen !== 'game' || overlayOpen()) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    if (state.phase === 'choice' && /^[1-9]$/.test(e.key)) {
      var btn = els.choice.querySelectorAll('[data-choice], [data-card]')[parseInt(e.key, 10) - 1];
      if (btn) { e.preventDefault(); btn.click(); }
      return;
    }
    if (e.key === 'b' || e.key === 'B') { openCodex('clues'); return; }
    if (e.key === 'p' || e.key === 'P') { openCodex('tree'); return; }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target && e.target.closest && e.target.closest('button, a[href]')) return;
    if (state.phase !== 'dialogue' && state.phase !== 'epilogue') return;
    e.preventDefault();
    sound('tick');
    advance();
  });
  // Pohon perkara disusun ulang ketika ponsel diputar atau jendela diubah ukurannya.
  var treeWidth = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth === treeWidth) return;
    treeWidth = window.innerWidth;
    if (modalTab === 'tree' && !els.modal.hidden) renderCodex();
  });
  function persist() {
    if (window.JaksaProfiles && window.JaksaProfiles.isSwitching()) return;
    if (document.body.dataset.screen === 'game') save();
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') persist(); });
  window.addEventListener('jaksa:kabar', function (e) { toast(e.detail); }); // dari js/pwa.js
  window.addEventListener('pagehide', persist);

  /* Tombol kembali (Android, browser, aplikasi terpasang) menutup lapisan teratas dulu, lalu pulang ke layar
   * judul. Baru dari layar judul tombol itu keluar dari game. Setiap lapisan punya satu entri riwayat, dan
   * entrinya dibuat saat pemain mengetuk, karena browser mengabaikan entri yang muncul tanpa ketukan. */
  var layers = [
    [els.zoom, closeZoom],
    [els.nameModal, function () { els.nameModal.hidden = true; }],
    [els.sheet, closeSheet],
    [els.modal, closeCodex],
    [els.pause, closePause]
  ];
  var level = (window.history.state && window.history.state.jaksa) || 0;
  var quiet = false;
  // Dimuat ulang di tengah permainan: browser masih menyimpan langkah lama. Langkah itu dibiarkan, supaya
  // muat ulang berikutnya tidak berlomba dengan history.go() dan melempar pemain keluar dari game.
  var leftover = false;
  function depth() {
    return layers.filter(function (l) { return l[0] && !l[0].hidden; }).length + (document.body.dataset.screen === 'title' ? 0 : 1);
  }
  function stepBack() {
    for (var i = 0; i < layers.length; i += 1) if (layers[i][0] && !layers[i][0].hidden) { layers[i][1](); return; }
    persist();
    goTitle();
  }
  function syncHistory() {
    if (quiet || (leftover && !depth())) return;
    leftover = false;
    try {
      while (level < depth()) { window.history.pushState({ jaksa: level + 1 }, ''); level += 1; }
      if (level > depth()) { quiet = true; var back = depth() - level; level = depth(); window.history.go(back); setTimeout(function () { quiet = false; }, 800); }
    } catch (e) { quiet = false; /* riwayat tidak tersedia: tombol kembali memakai perilaku bawaan */ }
  }
  window.addEventListener('popstate', function (e) {
    if (quiet) { quiet = false; syncHistory(); return; }
    level = (e.state && e.state.jaksa) || 0;
    if (leftover && !depth()) { leftover = false; window.history.go(-1 - level); return; }
    while (depth() > level) stepBack();
  });
  function syncSoon() { setTimeout(syncHistory, 0); }
  document.addEventListener('click', syncSoon);
  document.addEventListener('keydown', syncSoon);

  // API kecil untuk uji otomatis.
  window.JaksaVN = {
    state: function () { return state; },
    data: D,
    check: check,
    choose: choose,
    advance: advance,
    rewind: rewind,
    proceed: function () { var b = $('btn-next'); if (b) b.click(); },
    begin: function () { var b = $('btn-begin'); if (b) b.click(); },
    start: startNew,
    end: function (id) { els.chapter.hidden = true; beginEnding(endingById[id]); }
  };

  // Halaman unduhan tidak ikut dibungkus ke dalam aplikasi Android dan Windows.
  if (window.JaksaAndroid || /Electron/i.test(navigator.userAgent)) $('link-download').hidden = true;

  showScreen('screen-title');
  setupTitle();
  updateSoundButton();
  leftover = level > depth();
  syncHistory();
}());
