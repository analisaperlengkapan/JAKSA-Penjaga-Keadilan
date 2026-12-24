/* Mesin visual novel JAKSA v12. Tanpa framework, tanpa aset eksternal.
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
  main.forEach(function (c) { (actMain[c.act] = actMain[c.act] || []).push(c.id); });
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
    var stats = saga.stats || { integrity: 60, leadership: 50, threat: 10 };
    return {
      v: 3,
      chapter: saga.start || D.chapters[0].id,
      beat: 0,
      decision: 0,
      score: 0,
      maxScore: 0,
      integrity: stats.integrity,
      leadership: stats.leadership,
      threat: stats.threat,
      flags: (saga.flags || []).slice(),
      notes: [],
      visited: [],
      seenCast: [],
      log: [],
      phase: 'chapter',
      optionOrders: {},
      puzzles: {},
      hints: {},
      build: D.build || '',
      outcome: null,
      lastDelta: null,
      pendingEnding: null,
      epi: 0,
      name: name || D.defaultName || 'Arka',
      startSaga: saga.number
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
  var modalTab = 'notes';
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
    if (key === 'you') return { name: state.name, initials: initialsOf(state.name), role: rankParts(currentRank()).jabatan, label: 'Jaksa', tone: '#d9b45a', look: 'uniform short', intro: '' };
    return D.cast[key] || { name: 'Narasi', initials: '§', role: 'Berkas Perkara', label: 'Narasi', tone: '#8e8578', look: 'narrator', intro: '' };
  }
  function initialsOf(name) {
    var parts = String(name || 'A').trim().split(/\s+/);
    return ((parts[0] || 'A').charAt(0) + (parts[1] ? parts[1].charAt(0) : (parts[0] || 'A').charAt(1) || '')).toUpperCase();
  }
  function chapter() { return byId[state.chapter] || D.chapters[0]; }
  function actOf(ch) { return actByNum[ch.act] || D.acts[0]; }
  function sagaOf(ch) { return sagaByNum[ch.saga] || D.sagas[0]; }
  function mainNumber(id) { return (mainIdx[id] != null ? mainIdx[id] : 0) + 1; }
  function currentRank() { var ch = chapter(); return ch.echelon || actOf(ch).rank; }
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
  function statValue(key) {
    if (key === 'I') return state.integrity;
    if (key === 'L') return state.leadership;
    if (key === 'T') return state.threat;
    if (key === 'P') return pct();
    return 0;
  }
  function check(cond) {
    if (!cond) return true;
    var i;
    if (cond.all) for (i = 0; i < cond.all.length; i += 1) if (!hasFlag(cond.all[i])) return false;
    if (cond.none) for (i = 0; i < cond.none.length; i += 1) if (hasFlag(cond.none[i])) return false;
    if (cond.any) for (i = 0; i < cond.any.length; i += 1) if (!cond.any[i].some(hasFlag)) return false;
    if (cond.min) for (var k in cond.min) if (Object.prototype.hasOwnProperty.call(cond.min, k) && statValue(k) < cond.min[k]) return false;
    if (cond.max) for (var m in cond.max) if (Object.prototype.hasOwnProperty.call(cond.max, m) && statValue(m) > cond.max[m]) return false;
    if (cond.count) for (i = 0; i < cond.count.length; i += 1) {
      var g = cond.count[i];
      if (g.flags.filter(hasFlag).length < g.n) return false;
    }
    return true;
  }
  function isClue(f) { return !!(D.clues && D.clues[f]); }
  // Opsi terkunci yang hanya kurang bukti ditampilkan sebagai petunjuk.
  function lockedByClueOnly(cond) {
    if (!cond || !cond.all) return false;
    var missing = cond.all.filter(function (f) { return !hasFlag(f); });
    if (!missing.length || !missing.every(isClue)) return false;
    var rest = { none: cond.none, any: cond.any, min: cond.min, max: cond.max, count: cond.count };
    return check(rest);
  }
  function beatsOf(ch) { return ch.beats.filter(function (b) { return check(b.if); }); }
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
    ['Pelaksana Tugas Jaksa Agung Muda Pidana Khusus', 'Plt. JAM Pidsus'],
    ['Jaksa Agung Muda Tindak Pidana Khusus', 'JAM Pidsus'],
    ['Jaksa Agung Muda Pidana Khusus', 'JAM Pidsus'],
    ['Pelaksana Tugas Jaksa Agung', 'Plt. Jaksa Agung'],
    ['Wakil Jaksa Agung', 'Wakil Jaksa Agung'],
    ['Jaksa Agung', 'Jaksa Agung'],
    ['Direktur Penyidikan', 'Dirdik Pidsus'],
    ['Pelaksana Tugas Kepala Kejaksaan Tinggi', 'Plt. Kajati'],
    ['Wakil Kepala Kejaksaan Tinggi', 'Wakajati'],
    ['Kepala Kejaksaan Tinggi', 'Kajati'],
    ['Asisten Tindak Pidana Khusus', 'Aspidsus'],
    ['Asisten Pidana Khusus', 'Aspidsus'],
    ['Pelaksana Tugas Kepala Kejaksaan Negeri', 'Plt. Kajari'],
    ['Kepala Kejaksaan Negeri', 'Kajari'],
    ['Kepala Seksi Pidana Khusus', 'Kasi Pidsus'],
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
    ['Pejabat Negara', { stars: 4 }],
    ['Jaksa Utama Pratama', { flowers: 3 }],
    ['Jaksa Utama Madya', { stars: 2 }],
    ['Jaksa Utama Muda', { stars: 1 }],
    ['Jaksa Utama', { stars: 3 }],
    ['Jaksa Madya', { flowers: 2 }],
    ['Jaksa Muda', { flowers: 1 }],
    ['Jaksa Pratama', { bars: 3 }],
    ['Ajun Jaksa Madya', { bars: 1 }],
    ['Ajun Jaksa', { bars: 2 }],
    ['CPNS', { cadet: true }]
  ];
  function badgeSpec(rank) {
    var p = rankParts(rank);
    var spec = { bars: 1 };
    for (var i = 0; i < PANGKAT.length; i += 1) if (p.pangkat.indexOf(PANGKAT[i][0]) === 0) { spec = PANGKAT[i][1]; break; }
    var lvl = /Kejaksaan Agung/.test(p.satker) ? 'agung' : /Kejati/.test(p.satker) ? 'tinggi' : 'negeri';
    return { spec: spec, level: lvl, leader: /^(Kepala|Pelaksana Tugas Kepala|Wakil|Jaksa Agung|Pelaksana Tugas Jaksa Agung)/.test(p.jabatan) };
  }
  function badgeLabel(rank) {
    var b = badgeSpec(rank).spec;
    if (b.cadet) return 'belum berpangkat jaksa';
    if (b.bars) return b.bars + ' balok emas';
    if (b.flowers) return b.flowers + ' melati emas';
    return b.stars + ' bintang emas';
  }
  function badgeSvg(rank) {
    var info = badgeSpec(rank);
    var s = info.spec;
    var ribbon = { negeri: '#4f7a5a', tinggi: '#41658f', agung: '#a8863c' }[info.level];
    var body = '';
    var n, i, y;
    if (s.cadet) {
      body = '<rect x="11" y="28" width="18" height="4" rx="1.2" fill="none" stroke="#e2c271" stroke-width=".9" stroke-dasharray="2 1.5"/>';
    } else if (s.bars) {
      n = s.bars;
      for (i = 0; i < n; i += 1) {
        y = 30 - (n - 1) * 4 + i * 8;
        body += '<rect x="11" y="' + y + '" width="18" height="4" rx="1.2" fill="#e2c271" stroke="#f6e3a8" stroke-width=".5"/>';
      }
    } else if (s.flowers) {
      n = s.flowers;
      for (i = 0; i < n; i += 1) body += flower(20, 32 - (n - 1) * 6 + i * 12, n > 2 ? 4.4 : 5.4);
    } else {
      n = s.stars;
      if (n === 4) body += star(14, 25, 4.6) + star(26, 25, 4.6) + star(14, 37, 4.6) + star(26, 37, 4.6);
      else for (i = 0; i < n; i += 1) body += star(20, 32 - (n - 1) * 6 + i * 12, n > 2 ? 4.8 : 6);
    }
    return '<svg viewBox="0 0 40 56" aria-hidden="true" focusable="false">' +
      '<path d="M4 3h32l3 6v38l-3 6H4l-3-6V9z" fill="#14161c" stroke="#c9a24a" stroke-width="1.4"/>' +
      '<rect x="4" y="6" width="32" height="7" fill="' + ribbon + '"/>' +
      (info.leader ? '<path d="M7 48c-3-5-3-12 1-18M33 48c3-5 3-12-1-18" fill="none" stroke="#b8923f" stroke-width="1.3"/>' : '') +
      body + '</svg>';
  }
  function flower(cx, cy, r) {
    var p = r * 0.58;
    return '<g fill="#e2c271" stroke="#f6e3a8" stroke-width=".5">' +
      '<circle cx="' + cx + '" cy="' + (cy - r * 0.62) + '" r="' + p + '"/>' +
      '<circle cx="' + (cx - r * 0.56) + '" cy="' + (cy + r * 0.36) + '" r="' + p + '"/>' +
      '<circle cx="' + (cx + r * 0.56) + '" cy="' + (cy + r * 0.36) + '" r="' + p + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.3) + '" fill="#fff1c4"/></g>';
  }
  function star(cx, cy, r) {
    var pts = [];
    for (var i = 0; i < 10; i += 1) {
      var a = -Math.PI / 2 + i * Math.PI / 5;
      var rr = i % 2 ? r * 0.45 : r;
      pts.push((cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1));
    }
    return '<polygon points="' + pts.join(' ') + '" fill="#e2c271" stroke="#f6e3a8" stroke-width=".55"/>';
  }

  /* ------------------------------------------------------------------ *
   * Ilustrasi adegan (SVG prosedural)
   * ------------------------------------------------------------------ */
  var SCENES = {
    office: { sky: ['#2b3340', '#161a22'], art: function () {
      return blinds(60, 40, 200, 150) + '<rect x="0" y="250" width="800" height="110" fill="#11141a"/>' +
        '<rect x="480" y="150" width="70" height="110" fill="#1a1f28"/><rect x="560" y="120" width="70" height="140" fill="#1d232d"/>' +
        '<rect x="300" y="215" width="260" height="14" fill="#2a2f39"/><rect x="320" y="229" width="10" height="40" fill="#20242c"/><rect x="530" y="229" width="10" height="40" fill="#20242c"/>' +
        '<path d="M360 215l20-40h6l-10 40z" fill="#3a3f49"/><circle cx="386" cy="172" r="10" fill="#f1d08a" opacity=".55"/>' +
        '<rect x="420" y="196" width="60" height="19" fill="#d9c9a3" opacity=".7"/><rect x="426" y="190" width="54" height="6" fill="#bfae86" opacity=".7"/>';
    } },
    archive: { sky: ['#2c2a24', '#15140f'], art: function () {
      var s = '';
      for (var x = 20; x < 800; x += 130) {
        s += '<rect x="' + x + '" y="40" width="110" height="260" fill="#1c1a15" stroke="#3b362a"/>';
        for (var y = 60; y < 290; y += 46) for (var k = 0; k < 9; k += 1) {
          s += '<rect x="' + (x + 8 + k * 11) + '" y="' + y + '" width="9" height="36" fill="' + (k % 3 ? '#8a7650' : '#a8895a') + '" opacity=".55"/>';
        }
      }
      return s + '<rect x="0" y="300" width="800" height="60" fill="#100f0b"/>';
    } },
    market: { sky: ['#3d3226', '#1a140e'], art: function () {
      var s = '';
      var cols = ['#9c4a3a', '#3f6e5a', '#a8833d', '#4b5f8a'];
      for (var i = 0; i < 6; i += 1) {
        var x = i * 140 - 20;
        s += '<path d="M' + x + ' 150h130l-14 40H' + (x + 14) + 'z" fill="' + cols[i % 4] + '" opacity=".75"/>' +
          '<rect x="' + (x + 14) + '" y="190" width="4" height="90" fill="#2a2119"/><rect x="' + (x + 112) + '" y="190" width="4" height="90" fill="#2a2119"/>' +
          '<rect x="' + (x + 10) + '" y="240" width="110" height="40" fill="#2d241a"/>' +
          '<circle cx="' + (x + 40) + '" cy="236" r="9" fill="#b5462e" opacity=".8"/><circle cx="' + (x + 60) + '" cy="236" r="9" fill="#6c8a3a" opacity=".8"/><circle cx="' + (x + 80) + '" cy="236" r="9" fill="#c9952e" opacity=".8"/>';
      }
      return s + '<rect x="0" y="280" width="800" height="80" fill="#15110c"/>' +
        '<circle cx="180" cy="120" r="5" fill="#f3cf7a"/><circle cx="420" cy="118" r="5" fill="#f3cf7a"/><circle cx="660" cy="122" r="5" fill="#f3cf7a"/>';
    } },
    court: { sky: ['#232838', '#10131b'], art: function () {
      return '<circle cx="400" cy="90" r="44" fill="none" stroke="#c9a24a" stroke-width="3" opacity=".6"/>' +
        '<path d="M400 60v50M376 78h48M380 78l-10 18h20zM420 78l-10 18h20z" stroke="#c9a24a" stroke-width="2" fill="none" opacity=".7"/>' +
        '<rect x="180" y="170" width="440" height="80" fill="#2b2219"/><rect x="170" y="160" width="460" height="14" fill="#3a2d20"/>' +
        '<rect x="230" y="130" width="40" height="40" fill="#2a2a33"/><rect x="380" y="122" width="40" height="48" fill="#2a2a33"/><rect x="530" y="130" width="40" height="40" fill="#2a2a33"/>' +
        '<rect x="0" y="250" width="800" height="110" fill="#14110d"/><rect x="60" y="280" width="200" height="30" fill="#241c14"/><rect x="540" y="280" width="200" height="30" fill="#241c14"/>';
    } },
    night: { sky: ['#14203a', '#070a12'], art: function () {
      return '<circle cx="640" cy="70" r="26" fill="#e8e2c6" opacity=".8"/>' + skyline('#0d121d', 200) + skyline('#0a0e16', 240, 1) +
        '<rect x="0" y="300" width="800" height="60" fill="#06080c"/><rect x="120" y="190" width="4" height="110" fill="#1b2130"/><circle cx="122" cy="186" r="8" fill="#f3d58a" opacity=".7"/>';
    } },
    village: { sky: ['#3f5a5a', '#1b2524'], art: function () {
      return '<path d="M0 210q200-80 400-10t400-20v180H0z" fill="#22362c"/><path d="M0 250q200-40 400 0t400-10v120H0z" fill="#2c4636"/>' +
        '<path d="M0 290h800M0 310h800M0 330h800" stroke="#3d5a44" stroke-width="2"/>' +
        '<path d="M520 230l40-34 40 34z" fill="#3b2b1d"/><rect x="528" y="230" width="64" height="34" fill="#4a3725"/>' +
        '<path d="M160 260c0-60 6-110 10-130M170 130c-30 4-46 18-54 30M170 130c26 0 42 14 50 26M170 130c-8-20-24-26-40-26M170 130c12-16 30-20 44-14" stroke="#1f3024" stroke-width="5" fill="none"/>';
    } },
    school: { sky: ['#4a5a6a', '#1e252c'], art: function () {
      return '<rect x="160" y="150" width="480" height="120" fill="#cfc7b2" opacity=".18"/><path d="M140 150l260-60 260 60z" fill="#7a3b2e" opacity=".6"/>' +
        '<rect x="200" y="180" width="60" height="50" fill="#1b2128"/><rect x="300" y="180" width="60" height="50" fill="#1b2128"/><rect x="440" y="180" width="60" height="50" fill="#1b2128"/><rect x="540" y="180" width="60" height="50" fill="#1b2128"/>' +
        '<rect x="380" y="200" width="40" height="70" fill="#2b2016"/><rect x="700" y="70" width="4" height="200" fill="#c9c2b0" opacity=".5"/><rect x="704" y="72" width="40" height="13" fill="#b33a2e"/><rect x="704" y="85" width="40" height="13" fill="#e9e4d6"/>' +
        '<rect x="0" y="270" width="800" height="90" fill="#1d2420"/>';
    } },
    harbor: { sky: ['#2c4258', '#101a24'], art: function () {
      return '<rect x="0" y="220" width="800" height="140" fill="#0f2233"/>' + waves(240) + waves(280) +
        '<path d="M80 230h160l-20 30H100z" fill="#1d2a33"/><rect x="150" y="170" width="4" height="60" fill="#1d2a33"/><path d="M154 172l40 40h-40z" fill="#c9b892" opacity=".45"/>' +
        '<path d="M460 236h220l-24 34H484z" fill="#1a252e"/><rect x="520" y="200" width="80" height="36" fill="#22303a"/>' +
        '<path d="M650 40v180M650 50h110M740 50v40" stroke="#2a3a48" stroke-width="7" fill="none"/>';
    } },
    smelter: { sky: ['#4a2a22', '#1a0f0c'], art: function () {
      return '<rect x="120" y="70" width="34" height="170" fill="#211915"/><rect x="200" y="40" width="40" height="200" fill="#1d1612"/><rect x="290" y="90" width="30" height="150" fill="#241b16"/>' +
        '<path d="M137 70c-10-30 20-40 10-70M220 40c-14-30 24-36 8-70M305 90c-12-26 18-36 6-60" stroke="#6a4c42" stroke-width="16" fill="none" opacity=".45" stroke-linecap="round"/>' +
        '<rect x="80" y="200" width="360" height="60" fill="#1c1411"/>' +
        '<path d="M0 300q200-30 400 0t400 0v60H0z" fill="#8a2a1e" opacity=".75"/><path d="M0 320q200-20 400 0t400 0" stroke="#b5432c" stroke-width="3" fill="none"/>' +
        '<path d="M500 260l60-40 80 30 90-20 70 30v60H500z" fill="#2a1a14"/>';
    } },
    hq: { sky: ['#30261e', '#130f0b'], art: function () {
      var cols = '';
      for (var i = 0; i < 9; i += 1) cols += '<rect x="' + (230 + i * 40) + '" y="140" width="14" height="120" fill="#cbb991" opacity=".35"/>';
      return '<ellipse cx="400" cy="140" rx="200" ry="26" fill="#4a3d2c"/><path d="M200 140v120h400V140" fill="#2a2219"/>' + cols +
        '<ellipse cx="400" cy="120" rx="150" ry="40" fill="#3a3024"/><path d="M290 110q110-70 220 0" fill="#463a2a"/>' +
        '<rect x="0" y="260" width="800" height="100" fill="#120e0a"/><rect x="380" y="200" width="40" height="60" fill="#151109"/>';
    } },
    palace: { sky: ['#e2d6b8', '#2b2a26'], art: function () {
      var cols = '';
      for (var i = 0; i < 8; i += 1) cols += '<rect x="' + (210 + i * 52) + '" y="140" width="18" height="120" fill="#efe7d4" opacity=".75"/>';
      return '<path d="M180 140l220-60 220 60z" fill="#e8dfc9" opacity=".8"/><rect x="180" y="136" width="440" height="10" fill="#d8cdb4"/>' + cols +
        '<rect x="170" y="260" width="460" height="14" fill="#cfc4aa"/><rect x="0" y="274" width="800" height="86" fill="#3b4a36"/>' +
        '<rect x="398" y="20" width="4" height="64" fill="#5a5448"/><rect x="402" y="22" width="34" height="11" fill="#b33a2e"/><rect x="402" y="33" width="34" height="11" fill="#f3efe4"/>';
    } },
    crisis: { sky: ['#5a1e16', '#170807'], art: function () {
      return skyline('#1a0a08', 210) + '<path d="M100 220c20-60 60-40 70-100 20 40 50 50 40 100M480 210c10-50 50-60 50-110 30 40 60 60 40 110" fill="#d0542e" opacity=".55"/>' +
        '<path d="M80 120c80-60 160-30 240-80M420 100c90-50 180-10 300-70" stroke="#4a2a24" stroke-width="30" fill="none" opacity=".5" stroke-linecap="round"/>' +
        '<rect x="0" y="300" width="800" height="60" fill="#0d0605"/>';
    } },
    summit: { sky: ['#1f2b3f', '#0b0f17'], art: function () {
      var flags = '';
      var c = ['#b33a2e', '#3c5f9a', '#3e7a52', '#c9a24a', '#7a4a8a', '#d0d0d0', '#2e6f7a'];
      for (var i = 0; i < 7; i += 1) flags += '<rect x="' + (120 + i * 90) + '" y="70" width="3" height="120" fill="#5b6270"/><rect x="' + (123 + i * 90) + '" y="72" width="34" height="22" fill="' + c[i] + '" opacity=".8"/>';
      return flags + '<ellipse cx="400" cy="270" rx="300" ry="46" fill="#1a2232" stroke="#3a4660"/><ellipse cx="400" cy="264" rx="250" ry="30" fill="#121825"/>' +
        '<circle cx="400" cy="150" r="40" fill="none" stroke="#6f86b0" stroke-width="2" opacity=".6"/><path d="M360 150h80M400 110v80M372 125q28 25 56 0M372 175q28-25 56 0" stroke="#6f86b0" stroke-width="1.5" fill="none" opacity=".6"/>';
    } },
    server: { sky: ['#0f1e26', '#05090c'], art: function () {
      var s = '';
      for (var x = 40; x < 800; x += 120) {
        s += '<rect x="' + x + '" y="60" width="90" height="240" fill="#0c151b" stroke="#1f3440"/>';
        for (var y = 74; y < 290; y += 18) s += '<rect x="' + (x + 8) + '" y="' + y + '" width="74" height="10" fill="#122029"/><circle cx="' + (x + 74) + '" cy="' + (y + 5) + '" r="2" fill="' + ((x + y) % 3 ? '#39d98a' : '#e0a33a') + '"/>';
      }
      return s + '<rect x="0" y="300" width="800" height="60" fill="#04070a"/>';
    } },
    sea: { sky: ['#0d3046', '#03101a'], art: function () {
      return '<path d="M0 60q200-20 400 0t400 0" stroke="#3f7a96" stroke-width="2" fill="none" opacity=".5"/>' +
        '<path d="M0 300q120-30 260-10t280 0 260-20v90H0z" fill="#06141e"/>' +
        '<path d="M-10 262q200 40 420 6t400 16" stroke="#e0a33a" stroke-width="5" fill="none"/><path d="M-10 262q200 40 420 6t400 16" stroke="#000" stroke-width="1" fill="none" opacity=".4" stroke-dasharray="6 10"/>' +
        '<circle cx="200" cy="150" r="3" fill="#9fd3e6" opacity=".5"/><circle cx="560" cy="110" r="2" fill="#9fd3e6" opacity=".5"/><circle cx="640" cy="190" r="3" fill="#9fd3e6" opacity=".4"/>';
    } },
    detention: { sky: ['#2a2d31', '#111214'], art: function () {
      var bars = '';
      for (var x = 120; x < 700; x += 44) bars += '<rect x="' + x + '" y="40" width="8" height="260" fill="#4a4e55"/>';
      return '<rect x="100" y="40" width="600" height="10" fill="#4a4e55"/>' + bars + '<rect x="0" y="300" width="800" height="60" fill="#0d0e10"/>' +
        '<rect x="520" y="80" width="80" height="50" fill="#d9d6cf" opacity=".12"/>';
    } },
    hospital: { sky: ['#2c3b3b', '#121a1a'], art: function () {
      return '<rect x="200" y="120" width="400" height="150" fill="#cfd8d6" opacity=".14"/><rect x="380" y="60" width="40" height="40" fill="#b33a2e" opacity=".8"/>' +
        '<rect x="392" y="66" width="16" height="28" fill="#f2f2f2"/><rect x="386" y="72" width="28" height="16" fill="#f2f2f2"/>' +
        '<rect x="240" y="230" width="160" height="22" fill="#e9eeee" opacity=".3"/><rect x="0" y="270" width="800" height="90" fill="#0f1515"/>';
    } },
    road: { sky: ['#1b2232', '#07090e'], art: function () {
      return '<path d="M0 230h800v130H0z" fill="#0c0f15"/><path d="M400 230L120 360M400 230L680 360" stroke="#2a3140" stroke-width="3"/>' +
        '<path d="M400 236v20M400 270v30M400 316v40" stroke="#d9c06a" stroke-width="4"/>' +
        '<circle cx="360" cy="250" r="5" fill="#f6eec8"/><circle cx="380" cy="250" r="5" fill="#f6eec8"/><path d="M0 230q200-30 400-10t400-10" fill="#121722"/>';
    } },
    foreign: { sky: ['#3b4a63', '#121826'], art: function () {
      return '<path d="M80 300V150l30-40 30 40v150zM190 300V80h50v220zM270 300V180q40-60 80 0v120zM420 300V60l20-30 20 30v240zM520 300V130h70v170zM640 300V170l40-50 40 50v130z" fill="#0f1522"/>' +
        '<path d="M560 70l90-16 6 6-80 22 30 30-10 4-40-26-30 6z" fill="#c9cfd8" opacity=".6"/><rect x="0" y="300" width="800" height="60" fill="#080b12"/>';
    } },
    agung: { sky: ['#3a2c18', '#120d07'], art: function () {
      return '<circle cx="400" cy="120" r="70" fill="none" stroke="#c9a24a" stroke-width="2" opacity=".55"/><circle cx="400" cy="120" r="54" fill="none" stroke="#c9a24a" stroke-width="1" opacity=".4"/>' +
        '<path d="M400 76l8 22h23l-18 14 7 22-20-14-20 14 7-22-18-14h23z" fill="#c9a24a" opacity=".6"/>' +
        '<rect x="150" y="230" width="500" height="20" fill="#2a2014"/><rect x="0" y="250" width="800" height="110" fill="#100c07"/>';
    } }
  };
  function blinds(x, y, w, h) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#d9c58f" opacity=".14"/>';
    for (var i = 0; i < h; i += 12) s += '<rect x="' + x + '" y="' + (y + i) + '" width="' + w + '" height="6" fill="#0f1318" opacity=".55"/>';
    return s;
  }
  function skyline(color, base, alt) {
    var s = '';
    var x = alt ? -20 : 0;
    var seed = alt ? 7 : 3;
    while (x < 800) {
      seed = (seed * 9301 + 49297) % 233280;
      var w = 40 + (seed % 50);
      var h = 50 + (seed % 120);
      s += '<rect x="' + x + '" y="' + (base - h + 100) + '" width="' + w + '" height="' + (h + 100) + '" fill="' + color + '"/>';
      for (var wy = base - h + 112; wy < base + 80; wy += 16) {
        if ((wy + x) % 5 === 0) s += '<rect x="' + (x + 8) + '" y="' + wy + '" width="5" height="6" fill="#f3d58a" opacity=".35"/>';
      }
      x += w + 6;
    }
    return s;
  }
  function waves(y) {
    return '<path d="M0 ' + y + 'q50-8 100 0t100 0 100 0 100 0 100 0 100 0 100 0 100 0" stroke="#3f6e8c" stroke-width="2" fill="none" opacity=".4"/>';
  }
  function sceneSvg(bg) {
    var sc = SCENES[bg] || SCENES.office;
    return '<svg viewBox="0 0 800 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' +
      '<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sc.sky[0] + '"/><stop offset="1" stop-color="' + sc.sky[1] + '"/></linearGradient>' +
      '<radialGradient id="vig" cx=".5" cy=".45" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient></defs>' +
      '<rect width="800" height="360" fill="url(#sky)"/>' + sc.art() + '<rect width="800" height="360" fill="url(#vig)"/></svg>';
  }

  /* ------------------------------------------------------------------ *
   * Potret tokoh (SVG prosedural dari warna & ciri)
   * ------------------------------------------------------------------ */
  function shade(hex, amt) {
    var h = String(hex || '#888888').replace('#', '');
    if (h.length === 3) h = h.replace(/(.)/g, '$1$1');
    var num = parseInt(h, 16);
    var r = Math.max(0, Math.min(255, (num >> 16) + amt));
    var g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amt));
    var b = Math.max(0, Math.min(255, (num & 255) + amt));
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  function portraitSvg(key) {
    var c = castOf(key);
    var look = ' ' + (c.look || '') + ' ';
    var tone = c.tone || '#9aa4b0';
    if (key === 'narrator' || look.indexOf(' narrator ') !== -1) {
      return '<svg viewBox="0 0 120 150" aria-hidden="true"><rect x="22" y="18" width="76" height="100" rx="4" fill="#e9dfc7" opacity=".9"/>' +
        '<path d="M34 40h52M34 52h52M34 64h40M34 76h52M34 88h30" stroke="#6b5f48" stroke-width="3"/><rect x="62" y="92" width="30" height="16" fill="none" stroke="#b33a2e" stroke-width="2.5" transform="rotate(-8 77 100)"/></svg>';
    }
    var skin = look.indexOf(' dark ') !== -1 ? '#8a5f42' : look.indexOf(' pale ') !== -1 ? '#e3c3a2' : '#c08e68';
    var hairCol = look.indexOf(' grey ') !== -1 ? '#9a9a96' : look.indexOf(' blond ') !== -1 ? '#c9a86a' : '#1e1a17';
    var cloth = look.indexOf(' uniform ') !== -1 ? '#58613f' : look.indexOf(' suit ') !== -1 ? '#22262e' : tone;
    var s = '<svg viewBox="0 0 120 150" aria-hidden="true" focusable="false">';
    // bahu & pakaian
    s += '<path d="M10 150c2-30 20-44 50-44s48 14 50 44z" fill="' + cloth + '"/>';
    if (look.indexOf(' suit ') !== -1) s += '<path d="M50 108l10 26 10-26" fill="#f1efe9"/><path d="M58 112h4l2 20h-8z" fill="' + tone + '"/>';
    if (look.indexOf(' uniform ') !== -1) s += '<path d="M44 110l16 18 16-18" fill="none" stroke="#3d4429" stroke-width="3"/><rect x="22" y="118" width="16" height="6" fill="#c9a24a"/><rect x="82" y="118" width="16" height="6" fill="#c9a24a"/>';
    if (look.indexOf(' police ') !== -1) s += '<rect x="10" y="118" width="100" height="32" fill="#5b4632" opacity=".5"/><circle cx="84" cy="126" r="4" fill="#c9a24a"/>';
    // leher
    s += '<rect x="51" y="88" width="18" height="22" fill="' + shade(skin, -14) + '"/>';
    // hijab di belakang kepala
    if (look.indexOf(' hijab ') !== -1) s += '<path d="M28 64c0-26 14-42 32-42s32 16 32 42v26c0 14-14 26-32 30-18-4-32-16-32-30z" fill="' + shade(tone, -30) + '"/>';
    if (look.indexOf(' long ') !== -1) s += '<path d="M33 56c-4 26-2 44 6 56h42c8-12 10-30 6-56z" fill="' + hairCol + '"/>';
    // kepala
    s += '<ellipse cx="60" cy="62" rx="24" ry="28" fill="' + skin + '"/>';
    // rambut / penutup kepala
    if (look.indexOf(' hijab ') !== -1) {
      s += '<path d="M34 58c0-22 12-34 26-34s26 12 26 34c-6-12-16-18-26-18s-20 6-26 18z" fill="' + shade(tone, -30) + '"/>';
    } else if (look.indexOf(' peci ') !== -1) {
      s += '<path d="M38 44h44l-2-14H40z" fill="#1b1b1d"/><path d="M38 44c0 6 2 10 4 12M82 44c0 6-2 10-4 12" stroke="' + hairCol + '" stroke-width="5"/>';
    } else if (look.indexOf(' cap ') !== -1) {
      s += '<path d="M36 46c2-18 14-24 24-24s22 6 24 24z" fill="' + shade(tone, -40) + '"/><path d="M60 46h34c-2 4-6 6-12 6H60z" fill="' + shade(tone, -55) + '"/>';
    } else if (look.indexOf(' bald ') !== -1) {
      s += '<path d="M37 60c0-10 2-16 4-18M83 60c0-10-2-16-4-18" stroke="' + hairCol + '" stroke-width="5" fill="none"/>';
    } else if (look.indexOf(' bun ') !== -1) {
      s += '<circle cx="60" cy="28" r="11" fill="' + hairCol + '"/><path d="M35 60c-2-22 10-34 25-34s27 12 25 34c-4-14-14-20-25-20s-21 6-25 20z" fill="' + hairCol + '"/>';
    } else if (look.indexOf(' long ') !== -1) {
      s += '<path d="M35 62c-2-24 10-38 25-38s27 14 25 38c-6-16-14-24-25-24s-19 8-25 24z" fill="' + hairCol + '"/>';
    } else if (look.indexOf(' curly ') !== -1) {
      s += '<path d="M34 56c-4-20 8-34 26-34s30 14 26 34c-2-4-6-8-10-8 0-6-6-10-16-10s-16 4-16 10c-4 0-8 4-10 8z" fill="' + hairCol + '"/><circle cx="40" cy="40" r="7" fill="' + hairCol + '"/><circle cx="80" cy="40" r="7" fill="' + hairCol + '"/><circle cx="60" cy="30" r="8" fill="' + hairCol + '"/>';
    } else {
      s += '<path d="M36 56c-2-20 10-32 24-32s26 12 24 32c-4-10-12-14-24-14s-20 4-24 14z" fill="' + hairCol + '"/>';
    }
    // wajah
    s += '<circle cx="51" cy="64" r="2.4" fill="#1a1410"/><circle cx="69" cy="64" r="2.4" fill="#1a1410"/>';
    s += '<path d="M53 78q7 4 14 0" stroke="#6b3f2c" stroke-width="2" fill="none" stroke-linecap="round"/>';
    if (look.indexOf(' glasses ') !== -1) s += '<circle cx="51" cy="64" r="7" fill="none" stroke="#24211d" stroke-width="2"/><circle cx="69" cy="64" r="7" fill="none" stroke="#24211d" stroke-width="2"/><path d="M58 64h4" stroke="#24211d" stroke-width="2"/>';
    if (look.indexOf(' beard ') !== -1) s += '<path d="M40 70c2 18 10 26 20 26s18-8 20-26c-4 8-10 12-20 12s-16-4-20-12z" fill="' + hairCol + '" opacity=".85"/>';
    if (look.indexOf(' mustache ') !== -1) s += '<path d="M50 74q10-5 20 0" stroke="' + hairCol + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>';
    if (look.indexOf(' child ') !== -1) s = s.replace('viewBox="0 0 120 150"', 'viewBox="-10 -14 140 170"');
    if (look.indexOf(' shadow ') !== -1) s += '<rect width="120" height="150" fill="#05060a" opacity=".55"/><text x="60" y="70" text-anchor="middle" font-size="30" fill="#d8d0bd" opacity=".75" font-family="Georgia,serif">?</text>';
    return s + '</svg>';
  }

  /* ------------------------------------------------------------------ *
   * Elemen DOM
   * ------------------------------------------------------------------ */
  var els = {};
  [
    'screen-title', 'screen-game', 'screen-end', 'title-lede', 'title-meta', 'title-stats', 'btn-start', 'btn-resume', 'btn-sagas', 'btn-endings',
    'saga-tree', 'hud-kicker', 'hud-title', 'hud-progress', 'stage', 'scene-art', 'portrait', 'portrait-name', 'nameplate', 'speaker-intro',
    'dialogue', 'continue-hint', 'choice', 'outcome', 'chapter', 'card-name', 'card-rank', 'card-badge', 'card-unit', 'card-pangkat',
    'm-integrity', 'm-leadership', 'm-threat', 'v-integrity', 'v-leadership', 'v-threat', 'v-score', 'v-clues', 'v-threads', 'side-tools',
    'btn-save', 'btn-exit', 'btn-auto', 'btn-sound', 'btn-quick-exit', 'pause', 'pause-card', 'pause-title', 'pause-copy', 'pause-exit', 'pause-resume',
    'pause-where', 'speed-group', 'modal', 'modal-title', 'modal-tabs', 'modal-body', 'modal-close', 'sheet', 'sheet-title', 'sheet-body', 'sheet-close',
    'name-modal', 'name-form', 'name-input', 'name-cancel', 'name-saga', 'toast', 'scene-caption'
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
  function save() {
    try {
      var copy = {};
      for (var k in state) if (Object.prototype.hasOwnProperty.call(state, k)) copy[k] = state[k];
      copy.log = state.log.slice(-80);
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
      var sameBuild = s.build === (D.build || '');
      var base = freshState(s.startSaga || 1, s.name);
      for (var k in base) if (Object.prototype.hasOwnProperty.call(base, k) && s[k] == null) s[k] = base[k];
      if (!Array.isArray(s.flags)) s.flags = [];
      if (!Array.isArray(s.notes)) s.notes = [];
      if (!Array.isArray(s.visited)) s.visited = [];
      if (!Array.isArray(s.log)) s.log = [];
      if (typeof s.optionOrders !== 'object' || !s.optionOrders) s.optionOrders = {};
      if (typeof s.puzzles !== 'object' || !s.puzzles) s.puzzles = {};
      if (typeof s.hints !== 'object' || !s.hints) s.hints = {};
      if (!sameBuild) {
        // Susunan bab berubah sejak disimpan: ulangi bab ini dari awal supaya nomor keputusan tetap cocok.
        s.build = D.build || '';
        s.optionOrders = {};
        if (s.phase === 'choice' || s.phase === 'outcome' || s.phase === 'dialogue') {
          s.phase = 'chapter'; s.beat = 0; s.decision = 0; s.outcome = null; s.lastDelta = null;
        }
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
    return (els.pause && !els.pause.hidden) || (els.modal && !els.modal.hidden) || (els.sheet && !els.sheet.hidden) || (els.nameModal && !els.nameModal.hidden);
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
  function pushLog(kind, who, text) {
    if (!text) return;
    state.log.push({ k: kind, w: who, t: text });
    if (state.log.length > 160) state.log.shift();
  }

  /* ------------------------------------------------------------------ *
   * HUD
   * ------------------------------------------------------------------ */
  function setMeter(bar, val, value) {
    if (bar) bar.style.setProperty('--v', Math.max(0, Math.min(100, value)) + '%');
    if (val) val.textContent = value;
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
    var saga = sagaOf(ch);
    var epilogue = state.phase === 'epilogue';
    document.body.dataset.phase = state.phase || '';
    if (els.hudKicker) {
      els.hudKicker.textContent = epilogue ? 'Epilog' :
        'Saga ' + roman(saga.number) + ' · Akta ' + pad(act.number) + ' · ' + (ch.branch ? 'Cabang' : 'Bab ' + pad(mainNumber(ch.id), 3));
    }
    if (els.hudTitle) els.hudTitle.textContent = epilogue ? (endingById[state.pendingEnding] || {}).name || 'Epilog' : ch.title;
    if (els.hudProgress) {
      var ids = actMain[act.number] || [];
      var curMain = ch.branch ? ch.after : ch.id;
      var pos = ids.indexOf(curMain);
      els.hudProgress.innerHTML = ids.map(function (id, i) {
        var cls = epilogue || i < pos ? 'is-done' : i === pos ? 'is-current' : '';
        return '<i class="' + cls + '"></i>';
      }).join('');
      els.hudProgress.title = 'Akta ' + act.number + ': ' + act.title + ' — bab ' + (pos + 1) + ' dari ' + ids.length;
    }
    var rank = currentRank();
    var rp = rankParts(rank);
    if (els.cardName) els.cardName.textContent = state.name;
    if (els.cardRank) els.cardRank.textContent = rp.jabatan;
    if (els.cardPangkat) els.cardPangkat.textContent = rp.pangkat;
    if (els.cardUnit) els.cardUnit.textContent = rp.satker;
    if (els.cardBadge) { els.cardBadge.innerHTML = badgeSvg(rank); els.cardBadge.title = 'Lambang pangkat (disederhanakan): ' + badgeLabel(rank); }
    setMeter(els.mIntegrity, els.vIntegrity, state.integrity);
    setMeter(els.mLeadership, els.vLeadership, state.leadership);
    setMeter(els.mThreat, els.vThreat, state.threat);
    document.body.classList.toggle('is-danger', state.threat >= 70);
    if (els.vScore) els.vScore.textContent = state.score;
    if (els.vClues) els.vClues.textContent = cluesOwned().length;
    if (els.vThreads) els.vThreads.textContent = visibleLinks().length;
  }
  function roman(n) { return ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'][n] || String(n); }

  function setScene(bg, caption) {
    document.body.dataset.bg = bg || 'office';
    if (els.sceneArt && els.sceneArt.dataset.bg !== bg) {
      els.sceneArt.dataset.bg = bg;
      els.sceneArt.innerHTML = sceneSvg(bg);
    }
    if (els.sceneCaption) els.sceneCaption.textContent = caption || '';
  }
  function renderSpeaker(who) {
    var c = castOf(who);
    if (who !== lastSpeaker) {
      lastSpeaker = who;
      els.portrait.dataset.who = who;
      els.portrait.style.setProperty('--tone', c.tone || '#8e8578');
      els.portrait.innerHTML = portraitSvg(who);
      els.portrait.classList.remove('is-enter');
      void els.portrait.offsetWidth;
      els.portrait.classList.add('is-enter');
      if (els.speakerIntro) {
        var seen = state.seenCast || (state.seenCast = []);
        var show = who !== 'narrator' && who !== 'you' && c.intro && seen.indexOf(who) === -1;
        els.speakerIntro.hidden = !show;
        els.speakerIntro.textContent = show ? plain(c.intro) : '';
        if (show) seen.push(who);
      }
    } else if (els.speakerIntro) {
      els.speakerIntro.hidden = true;
    }
    var narr = who === 'narrator';
    els.nameplate.classList.toggle('is-narration', narr);
    els.nameplate.style.setProperty('--tone', c.tone || '#8e8578');
    els.nameplate.innerHTML = narr ? '<span>Narasi</span>' :
      '<strong>' + esc(who === 'you' ? state.name : c.name) + '</strong><span>' + esc(who === 'you' ? shortRank(currentRank()) : (c.label || c.role)) + '</span>';
    if (els.portraitName) els.portraitName.textContent = narr ? '' : (who === 'you' ? state.name : c.name);
    document.body.dataset.speaker = narr ? 'narrator' : who === 'you' ? 'you' : 'other';
  }

  /* ------------------------------------------------------------------ *
   * Alur bab
   * ------------------------------------------------------------------ */
  function showChapterCard() {
    var ch = chapter();
    var act = actOf(ch);
    var saga = sagaOf(ch);
    state.phase = 'chapter';
    state.beat = 0;
    state.decision = 0;
    state.outcome = null;
    clearAuto();
    setScene(ch.bg, ch.place);
    els.stage.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.chapter.hidden = false;
    var firstOfAct = !ch.branch && actMain[act.number] && actMain[act.number][0] === ch.id;
    var firstOfSaga = sagaStartIds[ch.id] != null;
    var rank = currentRank();
    var step = ladderStep(jenjangOf(ch));
    els.chapter.innerHTML =
      '<article class="dossier' + (ch.branch ? ' is-branch' : '') + (firstOfSaga ? ' is-saga' : '') + '">' +
        '<header class="dossier-head">' +
          '<p class="dossier-kicker">Saga ' + roman(saga.number) + ' · ' + esc(saga.title) + '</p>' +
          '<p class="dossier-no">' + (ch.branch ? 'Cabang · setelah Bab ' + pad(mainNumber(ch.after), 3) : 'Berkas No. ' + pad(ch.id, 4) + ' · Bab ' + pad(mainNumber(ch.id), 3) + ' dari ' + pad(main.length, 3)) + '</p>' +
        '</header>' +
        (firstOfSaga ? '<p class="dossier-saga-blurb">' + esc(saga.blurb) + '</p>' : '') +
        (firstOfAct || firstOfSaga ? '<p class="dossier-act">Akta ' + pad(act.number) + ' — ' + esc(act.title) + (act.motif ? '<small>' + esc(act.motif) + '</small>' : '') + '</p>' : '<p class="dossier-act is-quiet">Akta ' + pad(act.number) + ' — ' + esc(act.title) + '</p>') +
        (ch.branch ? '<p class="dossier-stamp is-branch">Cabang</p>' : '<p class="dossier-stamp">' + esc(saga.difficulty || act.difficulty || '') + '</p>') +
        '<h2>' + fmt(ch.title) + '</h2>' +
        '<dl class="dossier-meta">' +
          '<div><dt>Lokasi</dt><dd>' + fmt(ch.place) + '</dd></div>' +
          '<div><dt>Waktu</dt><dd>' + fmt(ch.time) + '</dd></div>' +
          '<div><dt>Jabatan</dt><dd class="with-badge"><i class="mini-badge">' + badgeSvg(rank) + '</i>' + esc(rank) + '</dd></div>' +
          '<div><dt>Fokus hukum</dt><dd>' + fmt(ch.focus) + '</dd></div>' +
          (ch.puzzle ? '<div class="is-puzzle"><dt>Teka-teki</dt><dd>' + fmt(ch.puzzle) + '</dd></div>' : '') +
          (step && (firstOfAct || ch.jenjang) ? '<div class="is-duty"><dt>Tugas jabatan</dt><dd><strong>' + esc(step.title) + '</strong> — ' + esc(step.duty) + (step.basis ? '<small>Dasar: ' + esc(step.basis) + '</small>' : '') + '</dd></div>' : '') +
          (!ch.branch && firstOfAct && act.promote ? '<div><dt>Mutasi &amp; kenaikan</dt><dd>' + esc(act.promote) + '</dd></div>' : '') +
        '</dl>' +
        (ch.branch ? '<p class="dossier-note">Cabang bisa kembali ke alur utama, bercabang lagi, atau berakhir lebih cepat.</p>' : '') +
        '<button class="btn btn-gold" id="btn-begin" type="button">Buka ' + (ch.branch ? 'Cabang' : 'Berkas') + '</button>' +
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
    state.beat = 0;
    lastSpeaker = null;
    renderBeat();
  }
  function renderBeat() {
    var ch = chapter();
    var beats = beatsOf(ch);
    if (!beats.length) { showChoice(); return; }
    if (state.beat >= beats.length) state.beat = beats.length - 1;
    var beat = beats[state.beat];
    state.phase = 'dialogue';
    state.outcome = null;
    clearAuto();
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.continueHint.hidden = false;
    renderSpeaker(beat.who);
    typeText(plain(beat.text));
    pushLog('beat', beat.who, plain(beat.text));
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
    var ch = chapter();
    if (state.beat < beatsOf(ch).length - 1) { state.beat += 1; renderBeat(); return; }
    if (!choicesOf(ch).length) { leaveChapter(null); return; }
    showChoice();
  }

  function optionCondBadges(opt) {
    var out = [];
    var c = opt.if;
    if (!c) return out;
    (c.all || []).forEach(function (f) { if (isClue(f)) out.push('Bukti: ' + D.clues[f].name); });
    if (c.min && c.min.I != null) out.push('Integritas ≥ ' + c.min.I);
    if (c.min && c.min.L != null) out.push('Kepemimpinan ≥ ' + c.min.L);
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
      (state.hints[key]
        ? '<p class="exhibit-hint"><b>Petunjuk</b> ' + fmt(ex.hint) + '</p>'
        : '<button class="exhibit-ask" id="btn-hint" type="button">Buka petunjuk</button>') +
      '</figure>';
  }
  function puzzleTally() {
    var out = { solved: 0, seen: 0, clean: 0 };
    Object.keys(state.puzzles).forEach(function (k) {
      out.seen += 1;
      if (state.puzzles[k]) { out.solved += 1; if (!state.hints[k]) out.clean += 1; }
    });
    return out;
  }
  function showChoice() {
    var ch = chapter();
    var choices = choicesOf(ch);
    var choice = choices[state.decision];
    if (!choice) { leaveChapter(null); return; }
    state.phase = 'choice';
    state.outcome = null;
    setAuto(false);
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.outcome.hidden = true;
    els.continueHint.hidden = true;
    renderSpeaker('you');
    els.dialogue.classList.remove('is-typing');
    els.dialogue.innerHTML = '<span class="prompt">' + fmt(choice.prompt) + '</span>';
    var visible = [];
    var locked = [];
    choice.options.forEach(function (opt, i) {
      if (check(opt.if)) visible.push(i);
      else if (lockedByClueOnly(opt.if)) locked.push(i);
    });
    var key = ch.id + ':' + state.decision;
    var order = state.optionOrders[key];
    var valid = order && order.length === visible.length && order.every(function (i) { return visible.indexOf(i) !== -1; });
    if (!valid) {
      order = visible.slice();
      for (var j = order.length - 1; j > 0; j -= 1) { var r = Math.floor(Math.random() * (j + 1)); var t = order[j]; order[j] = order[r]; order[r] = t; }
      state.optionOrders[key] = order;
    }
    els.choice.classList.toggle('has-exhibit', !!choice.exhibit);
    els.choice.innerHTML =
      '<p class="choice-label">' + (choice.exhibit ? 'Teka-teki' : 'Keputusan') + (choices.length > 1 ? ' ' + (state.decision + 1) + ' dari ' + choices.length : '') + '<span>urutan diacak</span></p>' +
      (choice.exhibit ? exhibitHtml(choice.exhibit, key) : '') +
      '<div class="options">' +
        order.map(function (i, pos) {
          var opt = choice.options[i];
          var badges = optionCondBadges(opt);
          return '<button class="option" type="button" data-choice="' + i + '"><b>' + (pos + 1) + '</b><span>' + fmt(opt.label) +
            (badges.length ? '<em class="option-badges">' + badges.map(esc).join(' · ') + '</em>' : '') + '</span></button>';
        }).join('') +
        locked.map(function () {
          return '<div class="option is-locked" aria-disabled="true"><b>?</b><span>Terkunci — butuh bukti yang belum kamu temukan di bab sebelumnya.</span></div>';
        }).join('') +
      '</div>';
    els.choice.hidden = false;
    Array.prototype.forEach.call(els.choice.querySelectorAll('[data-choice]'), function (btn) {
      btn.addEventListener('click', function () { choose(parseInt(btn.dataset.choice, 10)); });
    });
    var wide = els.choice.querySelector('.exhibit-scroll');
    if (wide && wide.scrollWidth > wide.clientWidth + 4) wide.parentNode.classList.add('is-wide');
    if ($('btn-hint')) $('btn-hint').onclick = function () {
      state.hints[key] = 1;
      sound('flip');
      save();
      var p = document.createElement('p');
      p.className = 'exhibit-hint';
      p.innerHTML = '<b>Petunjuk</b> ' + fmt(choice.exhibit.hint);
      this.parentNode.replaceChild(p, this);
    };
    pushLog('choice', 'you', plain(choice.prompt));
    updateHud();
    save();
    scrollIntoViewSoft(els.choice);
  }
  function scrollIntoViewSoft(el) {
    if (!el || window.innerWidth > 980) return;
    try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); } catch (e) { /* abaikan */ }
  }
  function choose(index) {
    if (state.phase !== 'choice') return;
    var ch = chapter();
    var choice = choicesOf(ch)[state.decision];
    var opt = choice && choice.options[index];
    if (!opt || !check(opt.if)) return;
    var best = 0;
    choice.options.forEach(function (o) { if (check(o.if) && (o.points || 0) > best) best = o.points || 0; });
    var before = { i: state.integrity, l: state.leadership, t: state.threat, clues: cluesOwned(), links: visibleLinks().length };
    state.score += opt.points || 0;
    state.maxScore += best;
    state.integrity = clamp(state.integrity + (opt.integrity || 0));
    state.leadership = clamp(state.leadership + (opt.leadership || 0));
    state.threat = clamp(state.threat + (opt.threat || 0));
    addFlags(opt.flags);
    var newClues = cluesOwned().filter(function (f) { return before.clues.indexOf(f) === -1; });
    state.lastDelta = {
      i: state.integrity - before.i,
      l: state.leadership - before.l,
      t: state.threat - before.t,
      clues: newClues,
      links: visibleLinks().length - before.links,
      best: (opt.points || 0) >= best
    };
    if (choice.exhibit) {
      state.puzzles[ch.id + ':' + state.decision] = state.lastDelta.best ? 1 : 0;
      state.lastDelta.puzzle = state.lastDelta.best ? 'ok' : 'miss';
    }
    if (state.notes.indexOf(ch.id) === -1) state.notes.push(ch.id);
    pushLog('outcome', 'you', plain(opt.label) + ' — ' + plain(opt.outcome));
    state.outcome = index;
    state.phase = 'outcome';
    sound(state.lastDelta.best ? 'correct' : 'wrong');
    save();
    renderOutcome();
    if (newClues.length) toast('Bukti baru: ' + newClues.map(function (f) { return D.clues[f].name; }).join(', '));
    else if (state.lastDelta.links > 0) toast('Benang merah baru terungkap di Pohon Perkara');
  }
  function clamp(v) { return Math.max(0, Math.min(100, v)); }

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
    state.phase = 'outcome';
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.continueHint.hidden = true;
    renderSpeaker('narrator');
    els.nameplate.innerHTML = '<span>Catatan Berkas</span>';
    els.dialogue.classList.remove('is-typing');
    els.dialogue.textContent = plain(opt.outcome);
    var exit = exitFor(ch, opt);
    var label;
    if (exit.more) label = 'Lanjut ke Keputusan ' + (state.decision + 2);
    else if (exit.end) label = endingById[exit.end] && endingById[exit.end].kind === 'early' ? 'Akhir Cerita Ini' : 'Baca Epilog';
    else if (exit.fin) label = 'Baca Epilog';
    else {
      var target = byId[exit.next];
      if (!target) label = 'Lanjut';
      else if (target.saga !== ch.saga) label = 'Masuk Saga ' + roman(target.saga);
      else if (target.branch) label = 'Masuk Cabang · ' + plain(target.title);
      else if (ch.branch) label = 'Kembali ke Alur Utama · Bab ' + pad(mainNumber(target.id), 3);
      else label = 'Lanjut ke Bab ' + pad(mainNumber(target.id), 3);
    }
    var d = state.lastDelta || {};
    var chips = [];
    if (d.puzzle) chips.push('<span class="chip ' + (d.puzzle === 'ok' ? 'up' : 'down') + '">' + (d.puzzle === 'ok' ? 'Teka-teki terpecahkan' : 'Teka-teki meleset') + '</span>');
    if (d.i) chips.push('<span class="chip ' + (d.i > 0 ? 'up' : 'down') + '">Integritas ' + (d.i > 0 ? '+' : '') + d.i + '</span>');
    if (d.l) chips.push('<span class="chip ' + (d.l > 0 ? 'up' : 'down') + '">Kepemimpinan ' + (d.l > 0 ? '+' : '') + d.l + '</span>');
    if (d.t) chips.push('<span class="chip ' + (d.t > 0 ? 'threat-up' : 'threat-down') + '">Ancaman ' + (d.t > 0 ? '+' : '') + d.t + '</span>');
    (d.clues || []).forEach(function (f) { chips.push('<span class="chip clue">Bukti: ' + esc(D.clues[f].name) + '</span>'); });
    if (d.links > 0) chips.push('<span class="chip thread">Benang merah +' + d.links + '</span>');
    els.outcome.innerHTML =
      (chips.length ? '<div class="chips">' + chips.join('') + '</div>' : '') +
      '<p class="outcome-label">' + (choice.exhibit ? 'Cara Memecahkannya' : 'Catatan Hukum') + '</p>' +
      '<p class="outcome-why">' + fmt(opt.why) + '</p>' +
      '<div class="outcome-actions"><button class="btn btn-gold" id="btn-next" type="button">' + esc(label) + '</button></div>';
    els.outcome.hidden = false;
    $('btn-next').onclick = function () { sound('click'); proceed(exit); };
    updateHud();
    scrollIntoViewSoft(els.outcome);
    try { $('btn-next').focus({ preventScroll: true }); } catch (e) { /* abaikan */ }
  }
  function proceed(exit) {
    if (exit.more) { state.decision += 1; state.outcome = null; showChoice(); return; }
    if (exit.end) { beginEnding(endingById[exit.end]); return; }
    if (exit.fin) { beginEnding(pickEnding(exit.fin)); return; }
    goChapter(exit.next);
  }
  function leaveChapter(opt) { proceed(exitFor(chapter(), opt)); }
  function goChapter(id) {
    if (!byId[id]) { beginEnding(pickEnding('final')); return; }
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
    setScene(e.kind === 'final' ? 'agung' : e.kind === 'early' ? 'night' : 'archive', 'Epilog');
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.stage.hidden = false;
    lastSpeaker = null;
    renderEpiBeat();
  }
  function renderEpiBeat() {
    var beats = epilogueBeats();
    if (!beats.length) { showEnd(); return; }
    if (state.epi >= beats.length) state.epi = beats.length - 1;
    var beat = beats[state.epi];
    state.phase = 'epilogue';
    els.continueHint.hidden = false;
    renderSpeaker(beat.who);
    typeText(plain(beat.text));
    pushLog('epi', beat.who, plain(beat.text));
    updateHud();
    save();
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
    var finished = { saga: chapter().saga, startSaga: state.startSaga, name: state.name };
    clearSave();
    state.phase = 'ending';
    setScene(e.kind === 'final' ? 'agung' : e.kind === 'early' ? 'night' : 'archive', '');
    var kindLabel = e.kind === 'early' ? 'Tamat Lebih Cepat' : e.kind === 'saga' ? 'Akhir Saga ' + roman(e.saga || finished.saga) : 'Akhir Final';
    var totalVisited = state.visited.length;
    var tally = puzzleTally();
    els.screenEnd.innerHTML =
      '<article class="end-card is-' + e.kind + '">' +
        '<p class="end-kicker">' + esc(kindLabel) + (isNew ? ' · <b>akhir baru terbuka</b>' : '') + '</p>' +
        '<h1>' + fmt(e.name) + '</h1>' +
        '<p class="end-desc">' + fmt(e.desc) + '</p>' +
        '<div class="end-rank"><span>Rapor Karier</span><strong>' + esc(r.name) + '</strong><em>' + esc(r.desc) + '</em></div>' +
        '<div class="end-stats">' +
          '<span>Ketepatan keputusan<strong>' + Math.round(p * 100) + '%</strong></span>' +
          '<span>Poin<strong>' + state.score + ' / ' + state.maxScore + '</strong></span>' +
          '<span>Integritas<strong>' + state.integrity + '</strong></span>' +
          '<span>Kepemimpinan<strong>' + state.leadership + '</strong></span>' +
          '<span>Ancaman<strong>' + state.threat + '</strong></span>' +
          '<span>Bukti<strong>' + cluesOwned().length + ' / ' + Object.keys(D.clues || {}).length + '</strong></span>' +
          (tally.seen ? '<span>Teka-teki<strong>' + tally.solved + ' / ' + tally.seen + (tally.clean ? ' · ' + tally.clean + ' tanpa petunjuk' : '') + '</strong></span>' : '') +
          '<span>Berkas dibuka<strong>' + totalVisited + ' / ' + D.chapters.length + '</strong></span>' +
          '<span>Koleksi akhir<strong>' + meta.endings.length + ' / ' + D.endings.length + '</strong></span>' +
        '</div>' +
        '<p class="end-closing">' + fmt(D.closing) + '</p>' +
        '<div class="end-actions">' +
          '<button class="btn btn-gold" id="end-restart" type="button">Mulai dari Awal</button>' +
          (finished.saga > 1 ? '<button class="btn" id="end-saga" type="button">Ulangi Saga ' + roman(finished.saga) + '</button>' : '') +
          '<button class="btn" id="end-collection" type="button">Koleksi Akhir</button>' +
          '<button class="btn btn-ghost" id="end-title" type="button">Layar Judul</button>' +
        '</div>' +
      '</article>';
    showScreen('screen-end');
    sound(e.kind === 'early' ? 'gavel' : 'fanfare');
    $('end-restart').onclick = function () { askName(1); };
    if ($('end-saga')) $('end-saga').onclick = function () { askName(finished.saga); };
    $('end-collection').onclick = function () { openSheet('endings'); };
    $('end-title').onclick = function () { goTitle(); };
  }

  /* ------------------------------------------------------------------ *
   * Toast
   * ------------------------------------------------------------------ */
  function toast(text) {
    if (!els.toast) return;
    els.toast.textContent = text;
    els.toast.hidden = false;
    els.toast.classList.remove('is-show');
    void els.toast.offsetWidth;
    els.toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('is-show'); els.toast.hidden = true; }, 3600);
  }

  /* ------------------------------------------------------------------ *
   * Codex: berkas, bukti, pohon perkara, karier, tokoh, glosarium, riwayat
   * ------------------------------------------------------------------ */
  var TABS = [
    ['notes', 'Berkas'], ['clues', 'Bukti'], ['tree', 'Pohon Perkara'], ['career', 'Karier'],
    ['cast', 'Tokoh'], ['glossary', 'Glosarium'], ['log', 'Riwayat']
  ];
  function openCodex(tab) {
    clearAuto();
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
    if (modalTab === 'notes') {
      els.modalTitle.textContent = 'Berkas Perkara';
      var notes = D.chapters.filter(function (c) { return state.notes.indexOf(c.id) !== -1; });
      body = notes.length ? notes.slice().reverse().map(function (c) {
        return '<article class="note"><p class="note-label">Saga ' + roman(c.saga) + ' · Akta ' + pad(c.act) + ' · ' + (c.branch ? 'Cabang' : 'Bab ' + pad(mainNumber(c.id), 3)) + ' · ' + fmt(c.title) + '</p>' +
          '<h3>' + fmt(c.focus) + '</h3><p>' + fmt(c.caseNote) + '</p>' + (c.puzzle ? '<p class="note-puzzle">Teka-teki: ' + fmt(c.puzzle) + '</p>' : '') + '</article>';
      }).join('') : '<p class="empty">Belum ada catatan. Ambil satu keputusan untuk membuka catatan hukum bab itu.</p>';
    } else if (modalTab === 'clues') {
      els.modalTitle.textContent = 'Papan Bukti';
      var owned = cluesOwned();
      var all = Object.keys(D.clues || {});
      body = '<p class="empty">Bukti terkumpul: <strong>' + owned.length + '</strong> dari ' + all.length + '. Bukti membuka opsi khusus di bab berikutnya.</p>';
      D.sagas.forEach(function (s) {
        var ids = all.filter(function (id) { return D.clues[id].saga === s.number; });
        if (!ids.length) return;
        var has = ids.filter(function (id) { return owned.indexOf(id) !== -1; });
        if (!has.length && s.number > chapter().saga) return;
        body += '<h3 class="group-title">Saga ' + roman(s.number) + ' · ' + esc(s.title) + ' <small>' + has.length + '/' + ids.length + '</small></h3><div class="clue-grid">' +
          ids.map(function (id) {
            var got = owned.indexOf(id) !== -1;
            return '<article class="clue' + (got ? '' : ' is-missing') + '"><strong>' + (got ? esc(D.clues[id].name) : 'Belum ditemukan') + '</strong><p>' + (got ? fmt(D.clues[id].desc) : '—') + '</p></article>';
          }).join('') + '</div>';
      });
    } else if (modalTab === 'tree') {
      els.modalTitle.textContent = 'Pohon Perkara — dari akar ke kanopi';
      body = treeSvg();
    } else if (modalTab === 'career') {
      els.modalTitle.textContent = 'Jenjang Karier';
      var curAct = chapter().act;
      var curKey = jenjangOf(chapter());
      var curIdx = ladderIdx[curKey] != null ? ladderIdx[curKey] : -1;
      var visitedActs = {};
      var heldKeys = {};
      var heldWhere = {};
      state.visited.forEach(function (id) {
        var vc = byId[id];
        if (!vc) return;
        visitedActs[vc.act] = true;
        var hk = jenjangOf(vc);
        heldKeys[hk] = true;
        var place = rankParts(vc.echelon || actOf(vc).rank).satker;
        if (!heldWhere[hk]) heldWhere[hk] = [];
        if (place && heldWhere[hk].indexOf(place) === -1) heldWhere[hk].push(place);
      });
      // Jenjang tertinggi yang pernah dijabat menentukan batas "sudah dilalui".
      var topIdx = curIdx;
      Object.keys(heldKeys).forEach(function (k) { if (ladderIdx[k] != null && ladderIdx[k] > topIdx) topIdx = ladderIdx[k]; });
      if (ladder.length) {
        body = '<p class="career-intro">' + ladder.length + ' anak tangga, dari calon jaksa sampai Jaksa Agung. Hampir setiap kenaikan datang bersama surat pindah ke satuan kerja lain, dan setiap jenjang membawa wewenang yang diuji keputusan di bab-babnya.</p>' +
          '<ol class="ladder">' + ladder.map(function (l, i) {
            var cls = l.key === curKey ? 'is-current' : heldKeys[l.key] ? 'is-done' : i < topIdx ? 'is-passed' : 'is-future';
            var status = l.key === curKey ? 'Sedang dijabat' : heldKeys[l.key] ? 'Pernah dijabat' : i < topIdx ? 'Sudah dilalui' : 'Belum';
            return '<li class="' + cls + '"><span class="ladder-no">' + pad(i + 1) + '</span><details' + (l.key === curKey ? ' open' : '') + '><summary><strong>' + esc(l.title) + '</strong><small>' + (heldWhere[l.key] && heldWhere[l.key].length ? 'Dijabat di ' + esc(heldWhere[l.key].join(', ')) : esc(l.level)) + (l.pangkat ? ' · ' + esc(l.pangkat) : '') + '</small><em>' + status + '</em></summary>' +
              '<p>' + esc(l.duty) + '</p>' + (l.basis ? '<p class="ladder-basis">Dasar: ' + esc(l.basis) + '</p>' : '') + '</details></li>';
          }).join('') + '</ol><h3 class="group-title">Lini masa akta</h3>';
      }
      var lastRank = '';
      body += '<ol class="career">' + D.acts.map(function (a) {
        var stateCls = a.number === curAct ? 'is-current' : visitedActs[a.number] ? 'is-done' : a.number < curAct ? 'is-skipped' : 'is-future';
        var showRank = a.rank !== lastRank;
        lastRank = a.rank;
        return '<li class="' + stateCls + '"><i class="mini-badge">' + badgeSvg(a.rank) + '</i><div><small>Saga ' + roman(a.saga) + ' · Akta ' + pad(a.number) + ' · ' + esc(a.title) + '</small>' +
          '<strong>' + (showRank ? esc(a.rank) : '<span class="muted">' + esc(rankParts(a.rank).jabatan) + ' (lanjutan)</span>') + '</strong></div></li>';
      }).join('') + '</ol>';
    } else if (modalTab === 'cast') {
      els.modalTitle.textContent = 'Tokoh';
      var seen = state.seenCast || [];
      body = '<p class="empty">Tokoh muncul di daftar setelah pertama kali bicara.</p><div class="cast-grid">' + Object.keys(D.cast).filter(function (k) { return seen.indexOf(k) !== -1; }).map(function (k) {
        var c = D.cast[k];
        return '<article class="cast-item" style="--tone:' + esc(c.tone) + '"><div class="cast-portrait">' + portraitSvg(k) + '</div><div><strong>' + esc(c.name) + '</strong><span>' + esc(c.label || c.role) + '</span><p>' + fmt(c.intro) + '</p></div></article>';
      }).join('') + '</div>';
    } else if (modalTab === 'glossary') {
      els.modalTitle.textContent = 'Glosarium & Rujukan';
      body = D.glossary.map(function (g) { return '<div class="gloss"><strong>' + esc(g.term) + '</strong><p>' + esc(g.def) + '</p></div>'; }).join('') +
        '<h3 class="group-title">Rujukan hukum</h3>' +
        (D.references || []).map(function (r) { return '<div class="gloss"><strong>' + esc(r.source) + ' · <em>' + esc(r.title) + '</em></strong><p>' + esc(r.note) + '</p></div>'; }).join('');
    } else {
      els.modalTitle.textContent = 'Riwayat';
      body = state.log.length ? state.log.map(function (it) {
        var who = it.k === 'choice' ? 'Pilihan' : it.k === 'outcome' ? 'Keputusan' : it.w === 'narrator' ? 'Narasi' : it.w === 'you' ? state.name : castOf(it.w).name;
        return '<p class="log-item is-' + it.k + '"><strong>' + esc(who) + '</strong>' + esc(it.t) + '</p>';
      }).join('') : '<p class="empty">Riwayat muncul setelah kamu mulai membaca.</p>';
    }
    els.modalBody.innerHTML = body;
    if (modalTab === 'log') els.modalBody.scrollTop = els.modalBody.scrollHeight;
    else els.modalBody.scrollTop = 0;
  }
  var TIER_NAMES = ['', 'Akar Serabut · lokal', 'Akar Tunggang · kabupaten', 'Batang · provinsi', 'Dahan · nasional', 'Mahkota · puncak negeri', 'Kanopi · lintas negara', 'Benih · dewan dunia'];
  function treeSvg() {
    var nodes = (D.nodes || []).filter(function (n) { return check(n.if); });
    if (!nodes.length) return '<p class="empty">Belum ada pelaku yang tercatat. Pohon tumbuh setiap kali kamu membuktikan siapa berbuat apa.</p>';
    var links = visibleLinks();
    var maxTier = 1;
    nodes.forEach(function (n) { if (n.tier > maxTier) maxTier = n.tier; });
    var W = 760;
    var rowH = 92;
    var H = maxTier * rowH + 40;
    var pos = {};
    for (var t = 1; t <= maxTier; t += 1) {
      var row = nodes.filter(function (n) { return n.tier === t; });
      row.forEach(function (n, i) {
        pos[n.id] = { x: Math.round(70 + (i + 0.5) * ((W - 120) / row.length)), y: H - 40 - (t - 1) * rowH - 20 };
      });
    }
    var s = '<div class="tree-wrap"><svg class="tree" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Pohon perkara: ' + nodes.length + ' pelaku, ' + links.length + ' benang merah">';
    for (var tt = 1; tt <= maxTier; tt += 1) {
      var y = H - 40 - (tt - 1) * rowH - 20;
      s += '<line x1="0" x2="' + W + '" y1="' + (y + 46) + '" y2="' + (y + 46) + '" class="tier-line"/>' +
        '<text x="6" y="' + (y - 30) + '" class="tier-label">' + esc(TIER_NAMES[tt] || ('Tingkat ' + tt)) + '</text>';
    }
    s += '<path d="M' + (W / 2) + ' ' + (H - 4) + 'V18" class="trunk"/>';
    links.forEach(function (l) {
      var a = pos[l.from];
      var b = pos[l.to];
      if (!a || !b) return;
      var mx = (a.x + b.x) / 2;
      var my = (a.y + b.y) / 2 - 18;
      s += '<path d="M' + a.x + ' ' + a.y + 'Q' + mx + ' ' + my + ' ' + b.x + ' ' + b.y + '" class="thread"><title>' + esc(l.label) + '</title></path>';
    });
    nodes.forEach(function (n) {
      var p = pos[n.id];
      s += '<g class="node tier-' + n.tier + '" transform="translate(' + p.x + ' ' + p.y + ')"><title>' + esc(n.name + ' — ' + n.role) + '</title>' +
        '<circle r="13"/><text y="30" class="node-name">' + esc(n.name) + '</text><text y="42" class="node-role">' + esc(n.role) + '</text></g>';
    });
    s += '</svg></div>';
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
  function openSheet(kind) {
    var meta = loadMeta();
    if (kind === 'sagas') {
      els.sheetTitle.textContent = 'Pilih Saga';
      els.sheetBody.innerHTML = '<p class="empty">Saga terbuka setelah kamu mencapainya sekali. Memulai dari saga tertentu memakai keadaan awal kanonik saga itu dan menimpa simpanan yang sedang berjalan.</p>' +
        '<ol class="saga-list">' + D.sagas.map(function (s) {
          var open = meta.sagas.indexOf(s.number) !== -1;
          return '<li class="' + (open ? 'is-open' : 'is-locked') + '"><div><small>Saga ' + roman(s.number) + ' · Akta ' + esc(s.acts) + ' · ' + esc(s.difficulty) + '</small><strong>' + esc(s.title) + '</strong><p>' + esc(s.blurb) + '</p></div>' +
            (open ? '<button class="btn btn-gold" type="button" data-saga="' + s.number + '">Mulai</button>' : '<span class="lock">Terkunci</span>') + '</li>';
        }).join('') + '</ol>';
      Array.prototype.forEach.call(els.sheetBody.querySelectorAll('[data-saga]'), function (b) {
        b.onclick = function () { closeSheet(); askName(parseInt(b.dataset.saga, 10)); };
      });
    } else {
      els.sheetTitle.textContent = 'Koleksi Akhir';
      var groups = [['final', 'Akhir Final'], ['saga', 'Akhir Saga'], ['early', 'Tamat Lebih Cepat']];
      els.sheetBody.innerHTML = '<p class="empty">Terbuka <strong>' + meta.endings.length + '</strong> dari ' + D.endings.length + ' akhir. Ketepatan terbaik: ' + (meta.best || 0) + '%.</p>' +
        groups.map(function (g) {
          var list = D.endings.filter(function (e) { return e.kind === g[0]; });
          return '<h3 class="group-title">' + g[1] + ' <small>' + list.filter(function (e) { return meta.endings.indexOf(e.id) !== -1; }).length + '/' + list.length + '</small></h3><div class="ending-grid">' +
            list.map(function (e) {
              var got = meta.endings.indexOf(e.id) !== -1;
              return '<article class="ending-tile' + (got ? '' : ' is-locked') + '"><small>' + (e.saga ? 'Saga ' + roman(e.saga) : '') + '</small><strong>' + (got ? esc(e.name) : '???') + '</strong><p>' + (got ? esc(plain(e.desc)) : 'Belum ditemukan.') + '</p></article>';
            }).join('') + '</div>';
        }).join('');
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
    if (els.nameSaga) els.nameSaga.textContent = 'Mulai dari Saga ' + roman(pendingNewSaga) + ' · ' + (s ? s.title : '');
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
    setScene(ch.bg, ch.place);
    if (state.phase === 'epilogue' && state.pendingEnding) {
      els.chapter.hidden = true; els.choice.hidden = true; els.outcome.hidden = true; els.stage.hidden = false;
      setScene('archive', 'Epilog');
      renderEpiBeat();
      return;
    }
    if (state.phase === 'outcome' && typeof state.outcome === 'number') {
      els.chapter.hidden = true;
      renderOutcome();
      return;
    }
    if (state.phase === 'choice') { els.chapter.hidden = true; showChoice(); return; }
    if (state.phase === 'dialogue') { els.chapter.hidden = true; renderBeat(); return; }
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
    if (els.pauseWhere) els.pauseWhere.textContent = state.phase === 'epilogue' ? 'Epilog' : 'Saga ' + roman(ch.saga) + ' · Akta ' + pad(ch.act) + ' · ' + (ch.branch ? 'Cabang' : 'Bab ' + pad(mainNumber(ch.id), 3)) + ' — ' + plain(ch.title);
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
    setScene('archive', '');
  }

  /* ------------------------------------------------------------------ *
   * Layar judul
   * ------------------------------------------------------------------ */
  function setupTitle() {
    var meta = loadMeta();
    if (els.titleLede) els.titleLede.textContent = D.intro;
    var st = D.stats || {};
    if (els.titleStats) {
      els.titleStats.innerHTML =
        '<span><strong>' + st.sagas + '</strong> saga</span><span><strong>' + st.acts + '</strong> akta</span>' +
        '<span><strong>' + st.main + '</strong> bab utama</span><span><strong>' + st.branches + '</strong> cabang</span>' +
        '<span><strong>' + st.decisions + '</strong> keputusan</span><span><strong>' + st.endings + '</strong> akhir</span>';
    }
    var saved = loadSave();
    if (saved) {
      var sc = byId[saved.chapter];
      els.btnResume.hidden = false;
      els.btnResume.innerHTML = 'Lanjutkan<small>' + (saved.phase === 'epilogue' ? 'Epilog' : 'Saga ' + roman(sc.saga) + ' · ' + (sc.branch ? 'Cabang' : 'Bab ' + pad(mainNumber(sc.id), 3)) + ' — ' + esc(plain(sc.title))) + '</small>';
    } else {
      els.btnResume.hidden = true;
    }
    if (els.btnEndings) els.btnEndings.innerHTML = 'Koleksi Akhir<small>' + meta.endings.length + ' / ' + D.endings.length + '</small>';
    if (els.btnSagas) els.btnSagas.innerHTML = 'Pilih Saga<small>' + meta.sagas.length + ' / ' + D.sagas.length + ' terbuka</small>';
    if (els.sagaTree) {
      els.sagaTree.innerHTML = D.sagas.slice().reverse().map(function (s) {
        var open = meta.sagas.indexOf(s.number) !== -1;
        return '<li class="' + (open ? 'is-open' : 'is-locked') + '" style="--i:' + s.number + '"><span class="saga-no">' + roman(s.number) + '</span><div><strong>' + esc(s.title) + '</strong><small>' + esc(s.difficulty) + ' · Akta ' + esc(s.acts) + '</small></div></li>';
      }).join('');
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
  if (els.btnQuickExit) els.btnQuickExit.addEventListener('click', function () { sound('click'); openPause(); });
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
  els.sideTools.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]');
    if (!b) return;
    sound('click');
    openCodex(b.dataset.open);
  });
  els.modalClose.addEventListener('click', closeCodex);
  els.modal.addEventListener('click', function (e) { if (e.target === els.modal) closeCodex(); });
  els.modalTabs.addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]');
    if (!b) return;
    modalTab = b.dataset.tab;
    renderCodex();
  });
  function updateSoundButton() {
    if (!els.btnSound) return;
    var on = !window.Sound || window.Sound.isEnabled();
    els.btnSound.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.btnSound.setAttribute('aria-label', on ? 'Matikan suara' : 'Nyalakan suara');
    els.btnSound.classList.toggle('is-off', !on);
  }
  if (els.btnSound) {
    if (window.Sound) {
      els.btnSound.addEventListener('click', function () { window.Sound.setEnabled(!window.Sound.isEnabled()); updateSoundButton(); sound('click'); });
    } else {
      els.btnSound.hidden = true;
    }
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!els.nameModal.hidden) { els.nameModal.hidden = true; return; }
      if (!els.sheet.hidden) { closeSheet(); return; }
      if (!els.modal.hidden) { closeCodex(); return; }
      if (!els.pause.hidden) { closePause(); return; }
      if (document.body.dataset.screen === 'game') { openPause(); return; }
    }
    if (document.body.dataset.screen !== 'game' || overlayOpen()) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    if (state.phase === 'choice' && /^[1-9]$/.test(e.key)) {
      var btn = els.choice.querySelectorAll('[data-choice]')[parseInt(e.key, 10) - 1];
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
  function persist() {
    if (window.JaksaProfiles && window.JaksaProfiles.isSwitching()) return;
    if (document.body.dataset.screen === 'game') save();
  }
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') persist(); });
  window.addEventListener('pagehide', persist);

  // API kecil untuk uji otomatis.
  window.JaksaVN = {
    state: function () { return state; },
    data: D,
    check: check,
    choose: choose,
    advance: advance,
    proceed: function () { var b = $('btn-next'); if (b) b.click(); },
    begin: function () { var b = $('btn-begin'); if (b) b.click(); },
    start: startNew
  };

  showScreen('screen-title');
  setupTitle();
  updateSoundButton();
  setScene('archive', '');
}());
