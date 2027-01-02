/* Aturan indikator dan nilai. Dipakai bersama oleh mesin (js/vn.js) dan pemeriksa naskah
 * (scripts/check-story.mjs), supaya simulasi dan permainan selalu menghitung dengan cara yang sama.
 *
 * Tiga indikator mengikuti doktrin Tri Krama Adhyaksa, dan masing-masing mengukur hal yang berbeda:
 *   Satya      kesetiaan yang bersumber pada rasa jujur. Hanya bergerak bila kejujuran sungguh diuji.
 *   Adhi       kesempurnaan dalam bertugas. Ketepatan dua puluh keputusan terakhir, jadi tidak disimpan.
 *   Wicaksana  bijaksana dalam tutur kata dan tingkah laku, khususnya saat memakai kewenangan. Hanya
 *              bergerak bila ada orang yang terkena akibatnya.
 * Ancaman adalah keadaan, bukan nilai: ia mengubah jalan cerita, tetapi tidak pernah mengurangi rapor. */
(function () {
  'use strict';
  var KEYS = ['satya', 'wicaksana', 'threat'];
  // Batas yang memicu dampak. Naskah memakai angka yang sama di syarat opsi dan ending.
  var LIMIT = {
    fired: 20,      // Satya di bawah ini: diberhentikan sebelum berkas berikutnya
    warned: 40,     // Satya di bawah ini: Pengawasan mulai memeriksa, dan perilaku kerja otomatis di bawah ekspektasi
    team: 70,       // Wicaksana minimal agar tim memberi petunjuk teka-teki tanpa mengurangi nilai
    hunted: 75      // Ancaman minimal yang membuat fitnah mendahuluimu ke ruang debat
  };
  // Tingkat ancaman wajar pada akta pertama dan kenaikannya setiap akta.
  var LEVEL = { base: 12, step: 1.64 };
  var DANGER = [
    { min: 75, name: 'Diburu' },
    { min: 50, name: 'Diincar' },
    { min: 25, name: 'Diawasi' },
    { min: 0, name: 'Tenang' }
  ];
  function danger(v) { return DANGER.filter(function (x) { return v >= x.min; })[0].name; }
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
  // Adhi: poin yang diperoleh dari dua puluh keputusan terakhir. Keputusan yang belum ada dihitung 7 dari 10.
  // Jejak menyimpan poin dan poin maksimal tepat sebelum tiap keputusan (kolom 3 dan 4).
  var WINDOW = 20;
  function adhi(s) {
    var trail = s.trail || [];
    var from = trail[Math.max(0, trail.length - WINDOW)];
    var got = from ? s.score - from[3] : 0;
    var max = from ? s.maxScore - from[4] : 0;
    var blank = Math.max(0, WINDOW - trail.length);
    return tidy((got + blank * 7) / (max + blank * 10) * 100);
  }
  function unit(rank) { return String(rank || '').split(' · ').slice(2).join(' · '); }
  // Ancaman bergeser saat membuka akta baru, karena setiap akta punya lawan seukurannya.
  // from/to: { act, rank }. Hasilnya daftar { key, delta, why }.
  function enter(st, from, to) {
    if (from.act === to.act) return [];
    var moved = unit(from.rank) !== unit(to.rank);
    var level = LEVEL.base + LEVEL.step * (to.act - 1);
    var before = st.threat;
    st.threat = tidy(before + (level - before) * (moved ? 0.4 : 0.25));
    var delta = Math.round(st.threat) - Math.round(before);
    return delta ? [{ key: 'threat', delta: delta, why: delta > 0 ? 'Lawanmu sekarang lebih besar' : moved ? 'Lawan lama kehilangan jejakmu' : 'Perkara lama selesai' }] : [];
  }
  // Ending ketika Satya habis; pejabat tertinggi diberhentikan dengan keputusan Presiden.
  var FIRED = ['majelis_kehormatan', 'keputusan_presiden'];
  function fired(st, act) { return st.satya < LIMIT.fired ? FIRED[act > 26 ? 1 : 0] : ''; }

  /* ---------- nilai ---------- */
  // Predikat mengikuti kuadran kinerja pegawai ASN (PermenPANRB 6/2022): hasil kerja bertemu perilaku kerja.
  // Karena itu hasil yang bagus tidak bisa menutupi perilaku yang buruk.
  var GRADES = [
    { min: 85, max: 100, name: 'Sangat Baik' },
    { min: 65, max: 84, name: 'Baik' },
    { min: 50, max: 64, name: 'Butuh Perbaikan' },
    { min: 35, max: 49, name: 'Kurang' },
    { min: 0, max: 34, name: 'Sangat Kurang' }
  ];
  var TIERS = ['Di bawah ekspektasi', 'Sesuai ekspektasi', 'Di atas ekspektasi'];
  // QUADRANT[hasil][perilaku] menunjuk GRADES.
  var QUADRANT = [[4, 2, 2], [3, 1, 1], [3, 1, 0]];
  var CUTS = { work: [60, 85], conduct: [50, 80] };
  function tier(v, cuts) { return v >= cuts[1] ? 2 : v >= cuts[0] ? 1 : 0; }
  var PARTS = [
    { key: 'work', label: 'Hasil kerja: ketepatan sepanjang karier (Adhi)', weight: 60 },
    { key: 'satya', label: 'Perilaku kerja: kejujuran (Satya)', weight: 20 },
    { key: 'wicaksana', label: 'Perilaku kerja: kebijaksanaan (Wicaksana)', weight: 20 }
  ];
  function grade(total) { return GRADES.filter(function (g) { return total >= g.min; })[0].name; }
  // Nilai 0–100. pct = poin yang diperoleh dibagi poin terbaik yang tersedia.
  function mark(pct, st) {
    var raw = { work: pct * 100, satya: st.satya, wicaksana: st.wicaksana };
    var work = tier(raw.work, CUTS.work);
    var conduct = st.satya < LIMIT.warned ? 0 : tier((st.satya + st.wicaksana) / 2, CUTS.conduct);
    var g = GRADES[QUADRANT[work][conduct]];
    var parts = PARTS.map(function (p) {
      return { label: p.label, weight: p.weight, raw: Math.round(raw[p.key]), points: Math.round(raw[p.key] * p.weight / 10) / 10 };
    });
    var sum = Math.round(PARTS.reduce(function (n, p) { return n + raw[p.key] * p.weight / 100; }, 0));
    // Angkanya selalu berada di dalam rentang predikatnya.
    return { total: Math.max(g.min, Math.min(g.max, sum)), sum: sum, grade: g.name, work: work, conduct: conduct, parts: parts };
  }

  /* ---------- pilih bukti & debat ---------- */
  // Tingkat hasil pilihan bukti: 0 bila semua kartu relevan, lalu satu tingkat per kartu yang meleset.
  function pickTier(choice, picked) {
    var miss = choice.pick.n - picked.filter(function (i) { return choice.pick.items[i] && choice.pick.items[i].ok; }).length;
    return Math.min(miss, choice.options.length - 1);
  }
  // Keyakinan awal dalam debat. Jaksa yang dikenal teliti dipercaya lebih dulu; jaksa yang
  // sedang diburu datang sesudah fitnahnya.
  function debateStart(s) {
    var fame = Math.max(-5, Math.min(5, Math.round((adhi(s) - 60) / 8)));
    var slander = s.threat >= LIMIT.hunted ? -5 : 0;
    return { value: 50 + fame + slander, fame: fame, slander: slander };
  }
  // Keyakinan majelis bergerak menurut mutu argumen tiap ronde. Dalam lima ronde,
  // tiga jawaban terbaik tanpa kesalahan besar sudah cukup.
  function debate(points, rounds, start) {
    return Math.round(clamp(points.reduce(function (v, p) {
      return v + (p >= 10 ? 45 : p >= 7 ? 14 : p >= 4 ? -6 : -38) / rounds;
    }, start == null ? 50 : start)));
  }
  var DEBATE_WIN = 65;

  /* ---------- syarat ---------- */
  // Apakah syarat (penanda dan nilai) terpenuhi pada status s. Dipakai mesin dan pemulihan
  // simpanan, supaya baris bersyarat yang terlihat selalu dihitung dengan cara yang sama.
  function statValue(key, s) {
    if (key === 'S') return s.satya;
    if (key === 'A') return adhi(s);
    if (key === 'W') return s.wicaksana;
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

  /* ---------- penghargaan ---------- */
  // Penghargaan dinilai dari satu masa kerja: bab h.from sampai sebelum bab h.at. Semuanya dihitung dari jejak
  // keputusan, jadi tidak ada yang disimpan, dan hasilnya ikut berubah bila pemain kembali ke keputusan lama.
  // pos(id) memberi urutan bab. Cerita yang dimulai sesudah h.from tidak ikut dinilai.
  function honor(h, s, pos) {
    if ((s.visited || []).indexOf(h.from) === -1) return false;
    var flags = s.flags || [];
    function rowAt(id) { return (s.trail || []).filter(function (t) { return pos(t[0]) >= pos(id); })[0]; }
    var first = rowAt(h.from);
    if (!first) return false;
    var last = rowAt(h.at) || [0, 0, 0, s.score, s.maxScore, s.satya, s.wicaksana, s.threat, flags.length];
    var then = { score: last[3] - first[3], maxScore: last[4] - first[4], satya: last[5], wicaksana: last[6], threat: last[7], flags: flags.slice(0, last[8]), trail: [] };
    if (then.maxScore <= 0 || !holds(h['if'], then)) return false;
    return !h.grade || mark(then.score / then.maxScore, then).grade === h.grade;
  }

  window.VN_RULES = { honor: honor, holds: holds, limit: LIMIT, grades: GRADES, grade: grade, tiers: TIERS, quadrant: QUADRANT, cuts: CUTS, danger: danger, adhi: adhi, move: move, apply: apply, enter: enter, fired: fired, firedEndings: FIRED, mark: mark, pickTier: pickTier, debateStart: debateStart, debate: debate, debateWin: DEBATE_WIN };
}());
