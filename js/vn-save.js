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
  // Build 12.9.1 dan 12.9.0: enam bab di bawah belum punya keputusan pembukanya.
  var LEGACY_BUILD = '7c9ad488d06a';
  var INSERTED = { 5302: 1, 5402: 1, 6205: 1, 6403: 1, 7201: 1, 7203: 1 };

  function choicesOf(ch) { return ch && ch.choices || []; }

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
    var ci = findIndex(choices, t[CHOICE_ID], 'qid', t[1]);
    var choice = choices[ci];
    if (!choice) return null;
    var options = choice.options || [];
    var oi = findIndex(options, t[OPTION_ID], 'oid', t[2]);
    var opt = options[oi];
    if (!opt) return null;
    return { ch: ch, choice: choice, opt: opt, decision: ci, option: oi };
  }

  function migrate(s, byId) {
    if (!Array.isArray(s.trail)) s.trail = [];
    // Build cabang yang sudah memakai susunan baru juga belum punya layout, jadi
    // geseran hanya berlaku untuk build lama yang dikenal.
    var legacy = s.layout == null && (!s.build || s.build === LEGACY_BUILD);
    var activeAnswered = s.decision > 0 || s.outcome != null;
    s.trail.forEach(function (t) {
      if (!Array.isArray(t) || !byId[t[0]]) return;
      // Simpanan 12.9.1: keputusan lama di bab ini sekarang satu langkah lebih belakang.
      if (legacy && t[1] === 0 && INSERTED[t[0]]) t[1] = INSERTED[t[0]];
      if (t[0] === s.chapter) activeAnswered = true;
      var r = resolve(t, byId);
      if (!r) return;
      t[1] = r.decision;
      t[2] = r.option;
      if (r.choice.qid) t[CHOICE_ID] = r.choice.qid;
      if (r.opt.oid) t[OPTION_ID] = r.opt.oid;
    });
    // Kursor aktif juga bergeser bila pemain sudah melewati keputusan baru itu.
    if (legacy && INSERTED[s.chapter] && activeAnswered && s.phase !== 'chapter') {
      s.decision += INSERTED[s.chapter];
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

  // Jejak harus berurutan 0..n-1 dan cocok dengan kursor yang sedang aktif.
  function trailConsistent(s, ch) {
    var rows = chapterTrail(s, ch);
    for (var i = 0; i < rows.length; i += 1) if (rows[i][1] !== i) return false;
    if (s.phase === 'chapter') return rows.length === 0;
    if (s.phase === 'choice') return rows.length === s.decision;
    if (s.phase === 'outcome') return rows.length === s.decision + 1;
    if (s.phase === 'dialogue') {
      var afterChoice = s.seg === 'react' || s.outcome != null;
      return rows.length === s.decision + (afterChoice ? 1 : 0);
    }
    return true;
  }

  function truncate(list, n) {
    if (Array.isArray(list) && typeof n === 'number' && n >= 0 && n <= list.length) list.length = n;
  }

  // Pulihkan keadaan sebelum keputusan pertama bab ini, lalu buang jejaknya.
  function restartChapter(s, ch, first) {
    var t = first >= 0 ? s.trail[first] : null;
    if (t) {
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
    }
    if (s.optionOrders && typeof s.optionOrders === 'object') {
      Object.keys(s.optionOrders).forEach(function (k) {
        if (k.indexOf(ch.id + ':') === 0) delete s.optionOrders[k];
      });
    }
    s.phase = 'chapter';
    s.beat = 0;
    s.seg = 'open';
    s.decision = 0;
    s.outcome = null;
    s.lastDelta = null;
    s.pendingEnding = null;
    s.epi = 0;
    s.chapterFp = ch.fp || '';
  }

  // Siapkan kursor simpanan: pertahankan bila bab dan segmennya masih cocok,
  // selain itu mulai bab dari keadaan sebelum keputusan pertamanya.
  function prepareResume(s, byId) {
    var ch = byId[s.chapter];
    if (!ch) return false;
    s.chapterFp = s.chapterFp || '';
    if (s.phase === 'epilogue' || s.phase === 'ending') {
      s.chapterFp = ch.fp || '';
      return false;
    }
    var sameChapter = s.chapterFp && ch.fp ? s.chapterFp === ch.fp : cursorCompatible(s, ch);
    if (sameChapter && trailConsistent(s, ch)) {
      s.chapterFp = ch.fp || '';
      return false;
    }
    var first = chapterTrailStart(s, ch);
    if (first >= (s.trail || []).length) first = -1;
    restartChapter(s, ch, first);
    return true;
  }

  window.VN_SAVE = {
    layout: LAYOUT,
    legacyBuild: LEGACY_BUILD,
    inserted: INSERTED,
    resolve: resolve,
    migrate: migrate,
    prepareResume: prepareResume
  };
}());
