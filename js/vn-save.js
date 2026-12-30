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
    s.trail.forEach(function (t) {
      if (!Array.isArray(t) || !byId[t[0]]) return;
      // Simpanan 12.9.1: keputusan lama di bab ini sekarang satu langkah lebih belakang.
      if (legacy && t[1] === 0 && INSERTED[t[0]]) t[1] = INSERTED[t[0]];
      var r = resolve(t, byId);
      if (!r) return;
      t[1] = r.decision;
      t[2] = r.option;
      if (r.choice.qid) t[CHOICE_ID] = r.choice.qid;
      if (r.opt.oid) t[OPTION_ID] = r.opt.oid;
    });
    s.layout = LAYOUT;
    return s;
  }

  window.VN_SAVE = {
    layout: LAYOUT,
    legacyBuild: LEGACY_BUILD,
    inserted: INSERTED,
    resolve: resolve,
    migrate: migrate
  };
}());
