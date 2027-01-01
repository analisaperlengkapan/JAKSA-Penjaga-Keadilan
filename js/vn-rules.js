/* Aturan nilai dan tiga indikator: integritas, kepemimpinan, ancaman.
 * Dipakai bersama oleh mesin (js/vn.js) dan pemeriksa naskah (scripts/check-story.mjs),
 * supaya simulasi dan permainan selalu menghitung dengan cara yang sama. */
(function () {
  'use strict';
  var KEYS = ['integrity', 'leadership', 'threat'];
  // Batas yang memicu dampak. Naskah memakai angka yang sama di syarat opsi dan ending.
  var LIMIT = {
    fired: 20,      // integritas di bawah ini: diberhentikan sebelum berkas berikutnya
    warned: 40,     // integritas di bawah ini: Pengawasan mulai memeriksa
    team: 70,       // kepemimpinan minimal agar tim memberi petunjuk teka-teki tanpa mengurangi nilai
    pressure: 75    // ancaman minimal yang mengikis integritas dan kepemimpinan di setiap berkas baru
  };
  // Tingkat ancaman wajar pada akta pertama dan kenaikannya setiap akta.
  var LEVEL = { base: 12, step: 1.9 };
  function clamp(v) { return Math.max(0, Math.min(100, v)); }
  function tidy(v) { return Math.round(clamp(v) * 10) / 10; }
  // Makin dekat ke ujung skala, makin kecil geraknya, supaya angka tidak mentok di 0 atau 100.
  function move(value, delta) {
    if (!delta) return value;
    return tidy(value + delta * Math.min(1, (delta > 0 ? 100 - value : value) / 50));
  }
  // Terapkan perubahan sebuah pilihan pada status (diubah di tempat).
  function apply(st, opt) {
    KEYS.forEach(function (k) { st[k] = move(st[k], opt[k] || 0); });
  }
  function unit(rank) { return String(rank || '').split(' · ').slice(2).join(' · '); }
  function post(rank) { return String(rank || '').split(' · ')[0]; }
  // Perubahan saat membuka berkas baru. from/to: { act, rank, branch }. Hasilnya daftar { key, delta, why }.
  function enter(st, from, to) {
    var out = [];
    function shift(key, target, why) {
      var next = tidy(target);
      var delta = Math.round(next) - Math.round(st[key]);
      st[key] = next;
      if (delta) out.push({ key: key, delta: delta, why: why });
    }
    if (from.act !== to.act) {
      var moved = unit(from.rank) !== unit(to.rank);
      var promoted = post(from.rank) !== post(to.rank);
      if (st.leadership > 50 && (moved || promoted)) {
        shift('leadership', 50 + (st.leadership - 50) * (moved ? 0.55 : 0.75), moved ? 'Tim baru belum mengenalmu' : 'Jabatan baru, kepercayaan dibangun lagi');
      }
      // Setiap akta punya lawan seukurannya. Ancaman bergerak ke arah itu, naik atau turun.
      var level = LEVEL.base + LEVEL.step * (to.act - 1);
      shift('threat', st.threat + (level - st.threat) * (moved ? 0.4 : 0.25),
        st.threat > level ? (moved ? 'Lawan lama kehilangan jejakmu' : 'Perkara lama selesai') : 'Lawanmu sekarang lebih besar');
    }
    if (st.threat >= LIMIT.pressure) {
      shift('integrity', st.integrity - 2, 'Fitnah mulai beredar');
      shift('leadership', st.leadership - 2, 'Timmu ikut tertekan');
    }
    return out;
  }
  // Ending ketika integritas habis; pejabat tertinggi diberhentikan dengan keputusan Presiden.
  var FIRED = ['majelis_kehormatan', 'keputusan_presiden'];
  function fired(st, act) { return st.integrity < LIMIT.fired ? FIRED[act > 22 ? 1 : 0] : ''; }

  /* ---------- nilai ---------- */
  var GRADES = [
    { min: 85, name: 'Sangat Baik' },
    { min: 70, name: 'Baik' },
    { min: 55, name: 'Butuh Perbaikan' },
    { min: 40, name: 'Kurang' },
    { min: 0, name: 'Sangat Kurang' }
  ];
  var PARTS = [
    { key: 'accuracy', label: 'Ketepatan keputusan', weight: 60 },
    { key: 'integrity', label: 'Integritas', weight: 20 },
    { key: 'leadership', label: 'Kepemimpinan', weight: 10 },
    { key: 'safety', label: 'Keamanan (100 dikurangi ancaman)', weight: 10 }
  ];
  // Nilai 0–100. pct = poin yang diperoleh dibagi poin terbaik yang tersedia.
  function mark(pct, st) {
    var raw = { accuracy: pct * 100, integrity: st.integrity, leadership: st.leadership, safety: 100 - st.threat };
    var parts = PARTS.map(function (p) {
      return { label: p.label, weight: p.weight, raw: Math.round(raw[p.key]), points: Math.round(raw[p.key] * p.weight / 10) / 10 };
    });
    var total = Math.round(PARTS.reduce(function (sum, p) { return sum + raw[p.key] * p.weight / 100; }, 0));
    return { total: total, grade: grade(total), parts: parts };
  }
  function grade(total) {
    for (var i = 0; i < GRADES.length; i += 1) if (total >= GRADES[i].min) return GRADES[i].name;
    return GRADES[GRADES.length - 1].name;
  }

  /* ---------- pilih bukti & debat ---------- */
  // Tingkat hasil pilihan bukti: 0 bila semua kartu relevan, lalu satu tingkat per kartu yang meleset.
  function pickTier(choice, picked) {
    var miss = choice.pick.n - picked.filter(function (i) { return choice.pick.items[i] && choice.pick.items[i].ok; }).length;
    return Math.min(miss, choice.options.length - 1);
  }
  // Keyakinan majelis dalam debat: mulai dari 50, bergerak menurut mutu argumen tiap ronde.
  // Dalam lima ronde, tiga jawaban terbaik tanpa kesalahan besar sudah cukup; dua tidak.
  function debate(points, rounds) {
    return Math.round(clamp(points.reduce(function (v, p) {
      return v + (p >= 10 ? 45 : p >= 7 ? 14 : p >= 4 ? -6 : -38) / rounds;
    }, 50)));
  }
  var DEBATE_WIN = 65;

  /* ---------- syarat ---------- */
  // Apakah syarat (penanda dan nilai) terpenuhi pada status s. Dipakai mesin dan pemulihan
  // simpanan, supaya baris bersyarat yang terlihat selalu dihitung dengan cara yang sama.
  function statValue(key, s) {
    if (key === 'I') return s.integrity;
    if (key === 'L') return s.leadership;
    if (key === 'T') return s.threat;
    if (key === 'P') return s.maxScore > 0 ? s.score / s.maxScore : 0;
    return 0;
  }
  function holds(cond, s) {
    if (!cond) return true;
    var flags = s.flags || [];
    function has(f) { return flags.indexOf(f) !== -1; }
    var i;
    if (cond.all) for (i = 0; i < cond.all.length; i += 1) if (!has(cond.all[i])) return false;
    if (cond.none) for (i = 0; i < cond.none.length; i += 1) if (has(cond.none[i])) return false;
    if (cond.any) for (i = 0; i < cond.any.length; i += 1) if (!cond.any[i].some(has)) return false;
    if (cond.min) for (var k in cond.min) if (Object.prototype.hasOwnProperty.call(cond.min, k) && statValue(k, s) < cond.min[k]) return false;
    if (cond.max) for (var m in cond.max) if (Object.prototype.hasOwnProperty.call(cond.max, m) && statValue(m, s) > cond.max[m]) return false;
    if (cond.count) for (i = 0; i < cond.count.length; i += 1) {
      if (cond.count[i].flags.filter(has).length < cond.count[i].n) return false;
    }
    return true;
  }

  window.VN_RULES = { holds: holds, limit: LIMIT, grades: GRADES, move: move, apply: apply, enter: enter, fired: fired, firedEndings: FIRED, mark: mark, grade: grade, pickTier: pickTier, debate: debate, debateWin: DEBATE_WIN };
}());
