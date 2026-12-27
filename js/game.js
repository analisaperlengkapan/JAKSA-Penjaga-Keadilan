(function () {
  'use strict';

  var D = window.GAME_DATA;
  var Sound = window.Sound;
  var BASE_STORE_KEY = 'jaksa.v1';
  var STORE_KEY = window.JaksaProfiles ? window.JaksaProfiles.storageKey(BASE_STORE_KEY) : BASE_STORE_KEY;

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------------- ikon ---------------- */
  var ICONS = {
    folder: '<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5h3.6l2 2.2h7.4A2.5 2.5 0 0 1 21 9.7v7.8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/>',
    doc: '<path d="M6.5 3.5h7l4.5 4.5v12.5h-11.5z"/><path d="M13.5 3.5V8H18"/><path d="M9.5 12h5M9.5 15.5h5"/>',
    scale: '<path d="M12 3.5v17M7 20.5h10M5 7.5h14"/><path d="M7.5 7.5L4.5 14a3 3 0 0 0 6 0z"/><path d="M16.5 7.5L13.5 14a3 3 0 0 0 6 0z"/>',
    gavel: '<path d="M14.5 3.5l6 6-3 3-6-6z"/><path d="M11.5 6.5l6 6"/><path d="M4 20.5l6.5-6.5"/><path d="M3 19l2 2"/>',
    shield: '<path d="M12 3l7.5 2.8v5.7c0 4.6-3.1 7.6-7.5 9-4.4-1.4-7.5-4.4-7.5-9V5.8z"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>',
    bank: '<path d="M3 9.5L12 4l9 5.5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 21h18"/>',
    check: '<path d="M4.5 12.5l5 5 10-11"/>',
    coins: '<ellipse cx="9" cy="6.5" rx="5" ry="2.5"/><path d="M4 6.5v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5v-4"/><path d="M4 10.5v4c0 1.4 2.2 2.5 5 2.5 1.1 0 2.1-.2 2.9-.5"/><path d="M14 13.5c2.8.1 5 1.2 5 2.5 0 1.4-2.2 2.5-5 2.5s-5-1.1-5-2.5c0-.9.8-1.7 2-2.1"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M4.5 20.5c0-3.6 3.3-5.6 7.5-5.6s7.5 2 7.5 5.6"/>',
    box: '<path d="M3.5 8L12 4l8.5 4L12 12z"/><path d="M3.5 8v8L12 20l8.5-4V8"/><path d="M12 12v8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.2"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    star: '<path d="M12 3.6l2.6 5.3 5.9.8-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.8z"/>',
    foot: '<path d="M8 3.5c2.2 0 3.5 1.8 3.5 4.4 0 2.2-.7 3.3-1.4 4.7-.5 1-.9 2-.9 3.4 0 2-1.2 3.5-3.1 3.5-2.1 0-3.1-1.6-3.1-3.7 0-2.7 1.7-4.1 2.8-6 .8-1.4 1.1-2.8 1.1-4.3z"/><path d="M14.5 15.5c1.9.2 3.2 1.4 3.2 3.1 0 1.4-1 2.4-2.4 2.4-1.5 0-2.4-1-2.4-2.4 0-1 .5-1.8 1.6-3.1z"/>',
    medal: '<circle cx="12" cy="14" r="5"/><path d="M8.5 3.5l2 5M15.5 3.5l-2 5M12 11.5v5M10 13.5h4"/>',
    crown: '<path d="M4 8l4 3 4-6 4 6 4-3-2 11H6z"/><path d="M6 19h12"/>',
    chart: '<path d="M4 4v16h16"/><path d="M7 16l4-5 3 2 5-7"/>',
    flame: '<path d="M12 3c3 4 5 6 5 9a5 5 0 0 1-10 0c0-2 1-3.5 2.5-5 .3 1.4 1 2.2 2 2.7C11.2 7.8 11.3 5.4 12 3z"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="15" rx="2"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/><path d="M8 14h2M12 14h2M16 14h.1M8 17.5h2M12 17.5h2"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v18H6.5A2.5 2.5 0 0 1 4 18.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v18h5.5a2.5 2.5 0 0 0 2.5-2.5z"/>',
    eye: '<path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7S2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    alert: '<path d="M12 3.5L21 20H3z"/><path d="M12 9v5M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>'
  };

  function icon(name, cls) {
    var fill = name === 'star' ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="1.6"';
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" ' + fill +
      ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';
  }

  /* ---------------- util ---------------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }
  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  function modalOpen() { return !!(modalEl && (modalEl.open || modalEl.hasAttribute('open'))); }

  /* ---------------- state ---------------- */
  function defaultStats() {
    return { plays: 0, dailyCount: 0, lastDaily: null, streak: 0, bestDaily: 0, glossaryOpened: false, opsPlays: 0 };
  }

  function normalizeStats(raw) {
    var stats = defaultStats();
    if (!raw || typeof raw !== 'object') return stats;
    ['plays', 'dailyCount', 'streak', 'bestDaily', 'opsPlays'].forEach(function (key) {
      var n = Number(raw[key]);
      if (isFinite(n) && n >= 0) stats[key] = Math.floor(n);
    });
    if (typeof raw.lastDaily === 'string') stats.lastDaily = raw.lastDaily;
    stats.glossaryOpened = !!raw.glossaryOpened;
    return stats;
  }

  function normalizeSpecial(raw) {
    var out = [null, null, null];
    var stopped = false;
    for (var i = 0; i < out.length; i++) {
      var v = Array.isArray(raw) ? raw[i] : null;
      if (!stopped && typeof v === 'number' && isFinite(v)) out[i] = clamp(Math.round(v), 0, 100);
      else stopped = true;
    }
    return out;
  }

  function normalizeSceneChoices(scenes, raw) {
    var out = {};
    var stopped = false;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    scenes.forEach(function (scene) {
      if (stopped) return;
      var id = raw[scene.id];
      if (typeof id === 'string' && scene.options.some(function (o) { return o.id === id; })) out[scene.id] = id;
      else stopped = true;
    });
    return out;
  }

  function normalizeReview(raw) {
    var out = {};
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    Object.keys(raw).slice(0, 200).forEach(function (key) {
      var r = raw[key];
      if (!r || typeof r !== 'object') return;
      var wrong = Number(r.wrong), right = Number(r.right);
      wrong = isFinite(wrong) && wrong >= 0 ? Math.min(Math.floor(wrong), 99) : 0;
      right = isFinite(right) && right >= 0 ? Math.min(Math.floor(right), 99) : 0;
      if (!wrong && !right) return;
      out[key] = {
        wrong: wrong,
        right: right,
        lastCorrect: r.lastCorrect === true,
        area: typeof r.area === 'string' ? r.area.slice(0, 60) : 'Evaluasi',
        last: typeof r.last === 'number' && isFinite(r.last) ? r.last : 0
      };
    });
    return out;
  }

  function normalizeDilemmas(raw) {
    var out = {};
    var stopped = false;
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return out;
    D.story.dilemmas.forEach(function (d, i) {
      if (stopped) return;
      var id = raw[i];
      if (typeof id === 'string' && d.options.some(function (o) { return o.id === id; })) out[i] = id;
      else stopped = true;
    });
    return out;
  }

  function normalizeShadow(raw) {
    return { choices: normalizeSceneChoices(D.story.shadow.scenes, raw && raw.choices) };
  }

  function normalizeBlack(raw) {
    return { choices: normalizeSceneChoices(D.story.black.scenes, raw && raw.choices) };
  }

  function normalizeRed(raw) {
    return { choices: normalizeSceneChoices(D.story.red.scenes, raw && raw.choices) };
  }

  function normalizeYellow(raw) {
    var out = { choices: {}, route: '' };
    if (!raw || typeof raw !== 'object') return out;
    var data = D.story.yellow;
    var rawChoices = raw.choices && typeof raw.choices === 'object' && !Array.isArray(raw.choices) ? raw.choices : {};
    var branch = data.start.filter(function (s) { return s.id === 'jalur'; })[0];
    var branchChoice = branch && typeof rawChoices.jalur === 'string'
      ? branch.options.filter(function (o) { return o.id === rawChoices.jalur; })[0]
      : null;
    var route = typeof raw.route === 'string' && data.routes[raw.route]
      ? raw.route
      : branchChoice && branchChoice.route && data.routes[branchChoice.route] ? branchChoice.route : '';
    out.route = route;
    var scenes = data.start.slice();
    if (route) scenes = scenes.concat(data.routes[route].scenes, [data.final]);
    var source = {};
    Object.keys(rawChoices).forEach(function (key) { source[key] = rawChoices[key]; });
    if (route && branch) {
      var routeOpt = branch.options.filter(function (o) { return o.route === route; })[0];
      if (routeOpt) source.jalur = routeOpt.id;
    }
    out.choices = normalizeSceneChoices(scenes, source);
    return out;
  }

  function normalizeColorArcs(raw) {
    var out = {};
    D.story.colorArcs.forEach(function (arc) {
      var source = raw && raw[arc.id] && raw[arc.id].choices;
      out[arc.id] = { choices: normalizeSceneChoices(arc.scenes, source) };
    });
    return out;
  }

  var state = (function () {
    var fallback = {
      scores: D.stages.map(function () { return null; }),
      sound: true,
      best: 0,
      badges: [],
      stats: defaultStats(),
      special: [null, null, null],
      specialBest: 0,
      special1Done: false,
      special2: [null, null, null],
      special2Best: 0,
      special2Done: false,
      special2Unlocked: false,
      gauntletBest: 0,
      gauntletRuns: 0,
      gauntletWins: 0,
      gauntletStreak: 0,
      review: {},
      bandingRuns: 0,
      bandingDone: 0,
      bandingClears: 0,
      practiceRuns: 0,
      practiceDone: 0,
      practiceBest: 0,
      communityBest: 0,
      communityRuns: 0,
      communityClears: 0,
      communityAdvancedBest: 0,
      communityAdvancedRuns: 0,
      communityAdvancedClears: 0,
      trialBest: 0,
      trialRuns: 0,
      trialClears: 0,
      integrity: 60,
      dilemmas: {},
      prestige: 0,
      route: '',
      strategy: '',
      shadow: { choices: {} },
      black: { choices: {} },
      red: { choices: {} },
      yellow: { choices: {}, route: '' },
      colorArcs: { blue: { choices: {} }, green: { choices: {} }, asset: { choices: {} }, redtua: { choices: {} }, putih: { choices: {} }, buronan: { choices: {} }, tikus: { choices: {} }, audit: { choices: {} }, jaringan: { choices: {} }, banding: { choices: {} }, hukum: { choices: {} }, dpa: { choices: {} }, saksi: { choices: {} }, tertunda: { choices: {} }, lingkungan: { choices: {} }, protokol: { choices: {} }, rantai: { choices: {} }, gelap: { choices: {} }, laut: { choices: {} }, kristal: { choices: {} }, jendela: { choices: {} }, keputusan: { choices: {} }, rantai_keputusan: { choices: {} }, puncak_krisis: { choices: {} }, eselon4: { choices: {} }, eselon3: { choices: {} }, eselon2: { choices: {} }, eselon1: { choices: {} }, eselon_agung: { choices: {} } }
    };
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        var saved = Array.isArray(s.scores) ? s.scores : [];
        var scores = D.stages.map(function (_, i) {
          var v = saved[i];
          return typeof v === 'number' ? clamp(Math.round(v), 0, 100) : null;
        });
        var known = {};
        D.badges.forEach(function (b) { known[b.id] = true; });
        var badges = Array.isArray(s.badges) ? s.badges.filter(function (id) {
          return typeof id === 'string' && known[id];
        }) : [];
        badges = badges.filter(function (id, i) { return badges.indexOf(id) === i; });
        var total = scores.reduce(function (a, b) { return a + (b || 0); }, 0);
        var savedBest = typeof s.best === 'number' && isFinite(s.best) ? clamp(Math.round(s.best), 0, D.stages.length * 100) : 0;
        var specialBest = typeof s.specialBest === 'number' && isFinite(s.specialBest) ? clamp(Math.round(s.specialBest), 0, 300) : 0;
        var special2Best = typeof s.special2Best === 'number' && isFinite(s.special2Best) ? clamp(Math.round(s.special2Best), 0, 300) : 0;
        var special2 = normalizeSpecial(s.special2);
        var special1 = normalizeSpecial(s.special);
        var special1Done = s.special1Done === true || special1.every(function (v) { return typeof v === 'number'; });
        var special2Done = s.special2Done === true || special2.every(function (v) { return typeof v === 'number'; });
        if (special1Done) specialBest = Math.max(specialBest, special1.reduce(function (a, v) { return a + v; }, 0));
        if (special2Done) special2Best = Math.max(special2Best, special2.reduce(function (a, v) { return a + v; }, 0));
        var special2Unlocked = s.special2Unlocked === true || special2Best > 0 || special2Done || special2.some(function (v) { return typeof v === 'number'; }) || special1Done;
        var gauntletBest = typeof s.gauntletBest === 'number' && isFinite(s.gauntletBest) ? clamp(Math.round(s.gauntletBest), 0, 4000) : 0;
        var gauntletRuns = typeof s.gauntletRuns === 'number' && isFinite(s.gauntletRuns) && s.gauntletRuns >= 0 ? Math.floor(s.gauntletRuns) : 0;
        var gauntletWins = typeof s.gauntletWins === 'number' && isFinite(s.gauntletWins) && s.gauntletWins >= 0 ? Math.floor(s.gauntletWins) : 0;
        var gauntletStreak = typeof s.gauntletStreak === 'number' && isFinite(s.gauntletStreak) ? clamp(Math.floor(s.gauntletStreak), 0, 20) : 0;
        var review = normalizeReview(s.review);
        var bandingRuns = typeof s.bandingRuns === 'number' && isFinite(s.bandingRuns) && s.bandingRuns >= 0 ? Math.floor(s.bandingRuns) : 0;
        var bandingDone = typeof s.bandingDone === 'number' && isFinite(s.bandingDone) && s.bandingDone >= 0 ? Math.floor(s.bandingDone) : 0;
        var bandingClears = typeof s.bandingClears === 'number' && isFinite(s.bandingClears) && s.bandingClears >= 0 ? Math.floor(s.bandingClears) : 0;
        var practiceRuns = typeof s.practiceRuns === 'number' && isFinite(s.practiceRuns) && s.practiceRuns >= 0 ? Math.floor(s.practiceRuns) : 0;
        var practiceDone = typeof s.practiceDone === 'number' && isFinite(s.practiceDone) && s.practiceDone >= 0 ? Math.floor(s.practiceDone) : 0;
        var practiceBest = typeof s.practiceBest === 'number' && isFinite(s.practiceBest) ? clamp(Math.floor(s.practiceBest), 0, 100) : 0;
        var communityBest = typeof s.communityBest === 'number' && isFinite(s.communityBest) ? clamp(Math.floor(s.communityBest), 0, 100) : 0;
        var communityRuns = typeof s.communityRuns === 'number' && isFinite(s.communityRuns) && s.communityRuns >= 0 ? Math.floor(s.communityRuns) : 0;
        var communityClears = typeof s.communityClears === 'number' && isFinite(s.communityClears) && s.communityClears >= 0 ? Math.floor(s.communityClears) : 0;
        var communityAdvancedBest = typeof s.communityAdvancedBest === 'number' && isFinite(s.communityAdvancedBest) ? clamp(Math.floor(s.communityAdvancedBest), 0, 100) : 0;
        var communityAdvancedRuns = typeof s.communityAdvancedRuns === 'number' && isFinite(s.communityAdvancedRuns) && s.communityAdvancedRuns >= 0 ? Math.floor(s.communityAdvancedRuns) : 0;
        var communityAdvancedClears = typeof s.communityAdvancedClears === 'number' && isFinite(s.communityAdvancedClears) && s.communityAdvancedClears >= 0 ? Math.floor(s.communityAdvancedClears) : 0;
        var trialBest = typeof s.trialBest === 'number' && isFinite(s.trialBest) ? clamp(Math.floor(s.trialBest), 0, 300) : 0;
        var trialRuns = typeof s.trialRuns === 'number' && isFinite(s.trialRuns) && s.trialRuns >= 0 ? Math.floor(s.trialRuns) : 0;
        var trialClears = typeof s.trialClears === 'number' && isFinite(s.trialClears) && s.trialClears >= 0 ? Math.floor(s.trialClears) : 0;
        var integrity = typeof s.integrity === 'number' && isFinite(s.integrity) ? clamp(Math.round(s.integrity), 0, 100) : 60;
        var dilemmas = normalizeDilemmas(s.dilemmas);
        var prestige = typeof s.prestige === 'number' && isFinite(s.prestige) && s.prestige >= 0 ? Math.floor(s.prestige) : 0;
        var route = typeof s.route === 'string' && D.story.routes.some(function (r) { return r.id === s.route; }) ? s.route : '';
        var strategy = typeof s.strategy === 'string' && D.story.strategies.some(function (r) { return r.id === s.strategy; }) ? s.strategy : '';
        var shadow = normalizeShadow(s.shadow);
        var black = normalizeBlack(s.black);
        var red = normalizeRed(s.red);
        var yellow = normalizeYellow(s.yellow);
        var colorArcs = normalizeColorArcs(s.colorArcs);
        return {
          scores: scores,
          sound: s.sound !== false,
          best: Math.max(savedBest, total),
          badges: badges,
          stats: normalizeStats(s.stats),
          special: special1,
          specialBest: specialBest,
          special1Done: special1Done,
          special2: special2,
          special2Best: special2Best,
          special2Done: special2Done,
          special2Unlocked: special2Unlocked,
          gauntletBest: gauntletBest,
          gauntletRuns: gauntletRuns,
          gauntletWins: gauntletWins,
          gauntletStreak: gauntletStreak,
          review: review,
          bandingRuns: bandingRuns,
          bandingDone: bandingDone,
          bandingClears: bandingClears,
          practiceRuns: practiceRuns,
          practiceDone: practiceDone,
          practiceBest: practiceBest,
          communityBest: communityBest,
          communityRuns: communityRuns,
          communityClears: communityClears,
          communityAdvancedBest: communityAdvancedBest,
          communityAdvancedRuns: communityAdvancedRuns,
          communityAdvancedClears: communityAdvancedClears,
          trialBest: trialBest,
          trialRuns: trialRuns,
          trialClears: trialClears,
          integrity: integrity,
          dilemmas: dilemmas,
          prestige: prestige,
          route: route,
          strategy: strategy,
          shadow: shadow,
          black: black,
          red: red,
          yellow: yellow,
          colorArcs: colorArcs
        };
      }
    } catch (e) { /* penyimpanan tidak tersedia */ }
    return fallback;
  })();

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* abaikan */ }
  }

  function totalScore() {
    return state.scores.reduce(function (a, b) { return a + (b || 0); }, 0);
  }
  function completedCount() {
    return state.scores.filter(function (s) { return s !== null; }).length;
  }
  function nextStageToPlay() {
    for (var i = 0; i < state.scores.length; i++) {
      if (state.scores[i] === null) return i + 1;
    }
    return 0;
  }
  function careerRank() {
    return D.ranks[Math.min(completedCount(), D.ranks.length - 1)];
  }
  function averageScore() {
    var done = completedCount();
    return done ? totalScore() / done : 0;
  }
  function predikatFor() {
    if (!completedCount()) return { name: 'Belum dinilai', desc: 'Selesaikan tahap pertama untuk mendapatkan predikat kinerja.' };
    var avg = averageScore();
    for (var i = 0; i < D.predikat.length; i++) {
      if (avg >= D.predikat[i].min) return D.predikat[i];
    }
    return D.predikat[D.predikat.length - 1];
  }

  function starCount() {
    var thresholds = [40, 65, 85];
    return state.scores.reduce(function (sum, score) {
      if (score === null) return sum;
      return sum + thresholds.filter(function (t) { return score >= t; }).length;
    }, 0);
  }
  function perfectCount() {
    return state.scores.filter(function (s) { return s === 100; }).length;
  }
  function checkBadge(id) {
    var s = state.scores;
    switch (id) {
      case 'first_step': return completedCount() >= 1;
      case 'stage1_expert': return (s[0] || 0) >= 85;
      case 'stage2_expert': return (s[1] || 0) >= 85;
      case 'stage3_expert': return (s[2] || 0) >= 85;
      case 'stage4_expert': return (s[3] || 0) >= 85;
      case 'stage5_expert': return (s[4] || 0) >= 85;
      case 'stage6_expert': return (s[5] || 0) >= 85;
      case 'stage7_expert': return (s[6] || 0) >= 85;
      case 'stage8_expert': return (s[7] || 0) >= 85;
      case 'perfect_stage': return perfectCount() >= 1;
      case 'three_perfect': return perfectCount() >= 3;
      case 'all_perfect': return completedCount() === D.stages.length && perfectCount() === D.stages.length;
      case 'jaksa_agung': return completedCount() === D.stages.length;
      case 'star_collector': return starCount() >= 18;
      case 'star_full': return starCount() >= 24;
      case 'record_700': return totalScore() >= 700;
      case 'daily_first': return state.stats.dailyCount >= 1;
      case 'daily_streak3': return currentStreak() >= 3;
      case 'ops_first': return specialDone(0);
      case 'ops_perfect': return specialDone(0) && specialBestFor(0) === 300;
      case 'ops2_first': return specialDone(1);
      case 'ops2_perfect': return specialDone(1) && specialBestFor(1) === 300;
      case 'agung_first': return state.gauntletWins >= 1;
      case 'agung_streak10': return state.gauntletStreak >= 10;
      case 'agung_3500': return state.gauntletBest >= 3500;
      case 'banding_first': return state.bandingDone >= 1;
      case 'banding_clear': return state.bandingClears >= 1 || reviewCleared();
      case 'practice_first': return state.practiceDone >= 1;
      case 'practice_perfect': return state.practiceBest >= 100;
      case 'community_expert': return state.communityBest >= 85;
      case 'community_utama': return state.communityAdvancedBest >= 90;
      case 'trial_handal': return state.trialBest >= 270;
      case 'dilemma_first': return Object.keys(state.dilemmas).length >= 1;
      case 'dilemma_all': return Object.keys(state.dilemmas).length >= D.story.dilemmas.length;
      case 'integrity_80': return state.integrity >= 80;
      case 'prestige_1': return state.prestige >= 1;
      case 'prestige_3': return state.prestige >= 3;
      case 'prestige_5': return state.prestige >= 5;
      case 'route_dana': return state.route === 'dana';
      case 'route_saksi': return state.route === 'saksi';
      case 'route_politik': return state.route === 'politik';
      case 'strategy_terbuka': return state.strategy === 'terbuka';
      case 'strategy_terukur': return state.strategy === 'terukur';
      case 'strategy_terlindung': return state.strategy === 'terlindung';
      case 'shadow_done': return shadowDoneCount() === D.story.shadow.scenes.length;
      case 'shadow_terang': return !!shadowEnding() && shadowEnding().id === 'terang';
      case 'shadow_hati': return !!shadowEnding() && shadowEnding().id === 'hati';
      case 'shadow_taat': return !!shadowEnding() && shadowEnding().id === 'taat';
      case 'black_done': return blackDoneCount() === D.story.black.scenes.length;
      case 'black_utuh': return !!blackEnding() && blackEnding().id === 'utuh';
      case 'black_suara': return !!blackEnding() && blackEnding().id === 'suara';
      case 'black_lindung': return !!blackEnding() && blackEnding().id === 'lindung';
      case 'red_done': return redDoneCount() === D.story.red.scenes.length;
      case 'red_utuh': return !!redEnding() && redEnding().id === 'utuh';
      case 'red_hukum': return !!redEnding() && redEnding().id === 'hukum';
      case 'red_manusia': return !!redEnding() && redEnding().id === 'manusia';
      case 'red_institusi': return !!redEnding() && redEnding().id === 'institusi';
      case 'red_tertutup': return !!redEnding() && redEnding().id === 'tertutup';
      case 'yellow_done': return yellowComplete();
      case 'yellow_kembali': return !!yellowEnding() && yellowEnding().id === 'kembali';
      case 'yellow_damai': return !!yellowEnding() && yellowEnding().id === 'damai';
      case 'yellow_kertas': return !!yellowEnding() && yellowEnding().id === 'kertas';
      case 'yellow_menunggu': return !!yellowEnding() && yellowEnding().id === 'menunggu';
      case 'blue_done': return arcDone('blue') === 4;
      case 'blue_bersih': return !!arcEnding('blue') && arcEnding('blue').id === 'bersih';
      case 'blue_diam': return !!arcEnding('blue') && arcEnding('blue').id === 'diam';
      case 'blue_seremonial': return !!arcEnding('blue') && arcEnding('blue').id === 'seremonial';
      case 'green_done': return arcDone('green') === 4;
      case 'green_cerdas': return !!arcEnding('green') && arcEnding('green').id === 'cerdas';
      case 'green_buta': return !!arcEnding('green') && arcEnding('green').id === 'buta';
      case 'green_terbuka': return !!arcEnding('green') && arcEnding('green').id === 'terbuka';
      case 'asset_done': return arcDone('asset') === 4;
      case 'asset_pulih': return !!arcEnding('asset') && arcEnding('asset').id === 'pulih';
      case 'asset_negara': return !!arcEnding('asset') && arcEnding('asset').id === 'negara';
      case 'asset_hilang': return !!arcEnding('asset') && arcEnding('asset').id === 'hilang';
      case 'redtua_done': return arcDone('redtua') === 4;
      case 'redtua_adil': return !!arcEnding('redtua') && arcEnding('redtua').id === 'adil';
      case 'redtua_cepat': return !!arcEnding('redtua') && arcEnding('redtua').id === 'cepat';
      case 'redtua_luka': return !!arcEnding('redtua') && arcEnding('redtua').id === 'luka';
      case 'putih_done': return arcDone('putih') === 5;
      case 'putih_warisan': return !!arcEnding('putih') && arcEnding('putih').id === 'warisan';
      case 'putih_seremonial': return !!arcEnding('putih') && arcEnding('putih').id === 'seremonial';
      case 'putih_rapuh': return !!arcEnding('putih') && arcEnding('putih').id === 'rapuh';
      case 'buronan_done': return arcDone('buronan') === 6;
      case 'buronan_pulang': return !!arcEnding('buronan') && arcEnding('buronan').id === 'pulang';
      case 'buronan_lambat': return !!arcEnding('buronan') && arcEnding('buronan').id === 'lambat';
      case 'buronan_lepas': return !!arcEnding('buronan') && arcEnding('buronan').id === 'lepas';
      case 'tikus_done': return arcDone('tikus') === 6;
      case 'tikus_bersih': return !!arcEnding('tikus') && arcEnding('tikus').id === 'bersih';
      case 'tikus_paranoia': return !!arcEnding('tikus') && arcEnding('tikus').id === 'paranoia';
      case 'tikus_bocor': return !!arcEnding('tikus') && arcEnding('tikus').id === 'bocor';
      case 'audit_done': return arcDone('audit') === 6;
      case 'audit_sehat': return !!arcEnding('audit') && arcEnding('audit').id === 'sehat';
      case 'audit_dingin': return !!arcEnding('audit') && arcEnding('audit').id === 'dingin';
      case 'audit_lunak': return !!arcEnding('audit') && arcEnding('audit').id === 'lunak';
      case 'jaringan_done': return arcDone('jaringan') === 7;
      case 'jaringan_terbongkar': return !!arcEnding('jaringan') && arcEnding('jaringan').id === 'terbongkar';
      case 'jaringan_akar': return !!arcEnding('jaringan') && arcEnding('jaringan').id === 'akar';
      case 'jaringan_simbolik': return !!arcEnding('jaringan') && arcEnding('jaringan').id === 'simbolik';
      case 'banding_done': return arcDone('banding') === 6;
      case 'banding_kuat': return !!arcEnding('banding') && arcEnding('banding').id === 'kuat';
      case 'banding_teknis': return !!arcEnding('banding') && arcEnding('banding').id === 'teknis';
      case 'banding_batal': return !!arcEnding('banding') && arcEnding('banding').id === 'batal';
      case 'hukum_done': return arcDone('hukum') === 7;
      case 'hukum_preseden': return !!arcEnding('hukum') && arcEnding('hukum').id === 'preseden';
      case 'hukum_formal': return !!arcEnding('hukum') && arcEnding('hukum').id === 'formal';
      case 'hukum_kosong': return !!arcEnding('hukum') && arcEnding('hukum').id === 'kosong';
      case 'dpa_done': return arcDone('dpa') === 9;
      case 'dpa_integratif': return !!arcEnding('dpa') && arcEnding('dpa').id === 'integratif';
      case 'dpa_formal': return !!arcEnding('dpa') && arcEnding('dpa').id === 'formal';
      case 'dpa_moral': return !!arcEnding('dpa') && arcEnding('dpa').id === 'moral';
      case 'saksi_done': return arcDone('saksi') === 10;
      case 'saksi_terlindungi': return !!arcEnding('saksi') && arcEnding('saksi').id === 'terlindungi';
      case 'saksi_sunyi': return !!arcEnding('saksi') && arcEnding('saksi').id === 'sunyi';
      case 'saksi_terbuka': return !!arcEnding('saksi') && arcEnding('saksi').id === 'terbuka';
      case 'tertunda_done': return arcDone('tertunda') === 12;
      case 'tertunda_pulih': return !!arcEnding('tertunda') && arcEnding('tertunda').id === 'pulih';
      case 'tertunda_setengah': return !!arcEnding('tertunda') && arcEnding('tertunda').id === 'setengah';
      case 'tertunda_terlambat': return !!arcEnding('tertunda') && arcEnding('tertunda').id === 'terlambat';
      case 'lingkungan_done': return arcDone('lingkungan') === 13;
      case 'lingkungan_pulih': return !!arcEnding('lingkungan') && arcEnding('lingkungan').id === 'pulih';
      case 'lingkungan_hukum': return !!arcEnding('lingkungan') && arcEnding('lingkungan').id === 'hukum';
      case 'lingkungan_diam': return !!arcEnding('lingkungan') && arcEnding('lingkungan').id === 'diam';
      case 'protokol_done': return arcDone('protokol') === 14;
      case 'protokol_autentik': return !!arcEnding('protokol') && arcEnding('protokol').id === 'autentik';
      case 'protokol_ragu': return !!arcEnding('protokol') && arcEnding('protokol').id === 'ragu';
      case 'protokol_bayangan': return !!arcEnding('protokol') && arcEnding('protokol').id === 'bayangan';
      case 'korupsi_done': return arcDone('rantai') === 15;
      case 'korupsi_terbukti': return !!arcEnding('rantai') && arcEnding('rantai').id === 'terbukti';
      case 'korupsi_kertas': return !!arcEnding('rantai') && arcEnding('rantai').id === 'kertas';
      case 'korupsi_yakin': return !!arcEnding('rantai') && arcEnding('rantai').id === 'yakin';
      case 'gelap_done': return arcDone('gelap') === 16;
      case 'gelap_bersih': return !!arcEnding('gelap') && arcEnding('gelap').id === 'bersih';
      case 'gelap_kertas': return !!arcEnding('gelap') && arcEnding('gelap').id === 'kertas';
      case 'gelap_kompromi': return !!arcEnding('gelap') && arcEnding('gelap').id === 'kompromi';
      case 'laut_done': return arcDone('laut') === 17;
      case 'laut_kembali': return !!arcEnding('laut') && arcEnding('laut').id === 'kembali';
      case 'laut_pelabuhan': return !!arcEnding('laut') && arcEnding('laut').id === 'pelabuhan';
      case 'laut_hilang': return !!arcEnding('laut') && arcEnding('laut').id === 'hilang';
      case 'kristal_done': return arcDone('kristal') === 18;
      case 'kristal_terang': return !!arcEnding('kristal') && arcEnding('kristal').id === 'terang';
      case 'kristal_kertas': return !!arcEnding('kristal') && arcEnding('kristal').id === 'kertas';
      case 'kristal_pecah': return !!arcEnding('kristal') && arcEnding('kristal').id === 'pecah';
      case 'jendela_done': return arcDone('jendela') === 19;
      case 'jendela_bebas': return !!arcEnding('jendela') && arcEnding('jendela').id === 'bebas';
      case 'jendela_kertas': return !!arcEnding('jendela') && arcEnding('jendela').id === 'kertas';
      case 'jendela_hilang': return !!arcEnding('jendela') && arcEnding('jendela').id === 'hilang';
      case 'keputusan_done': return arcDone('keputusan') === 20;
      case 'keputusan_negarawan': return !!arcEnding('keputusan') && arcEnding('keputusan').id === 'negarawan';
      case 'keputusan_teknokrat': return !!arcEnding('keputusan') && arcEnding('keputusan').id === 'teknokrat';
      case 'keputusan_populis': return !!arcEnding('keputusan') && arcEnding('keputusan').id === 'populis';
      case 'rantai_done': return arcDone('rantai_keputusan') === 21;
      case 'rantai_utuh': return !!arcEnding('rantai_keputusan') && arcEnding('rantai_keputusan').id === 'utuh';
      case 'rantai_efisien': return !!arcEnding('rantai_keputusan') && arcEnding('rantai_keputusan').id === 'efisien';
      case 'rantai_rapuh': return !!arcEnding('rantai_keputusan') && arcEnding('rantai_keputusan').id === 'rapuh';
      case 'puncak_done': return arcDone('puncak_krisis') === 22;
      case 'puncak_pulih': return !!arcEnding('puncak_krisis') && arcEnding('puncak_krisis').id === 'pulih';
      case 'puncak_kendali': return !!arcEnding('puncak_krisis') && arcEnding('puncak_krisis').id === 'kendali';
      case 'puncak_lumpuh': return !!arcEnding('puncak_krisis') && arcEnding('puncak_krisis').id === 'lumpuh';
      case 'eselon4_done': return arcDone('eselon4') === 5;
      case 'eselon4_tuntas': return !!arcEnding('eselon4') && arcEnding('eselon4').id === 'tuntas';
      case 'eselon4_kaku': return !!arcEnding('eselon4') && arcEnding('eselon4').id === 'kaku';
      case 'eselon4_longgar': return !!arcEnding('eselon4') && arcEnding('eselon4').id === 'longgar';
      case 'eselon3_done': return arcDone('eselon3') === 6;
      case 'eselon3_sinergi': return !!arcEnding('eselon3') && arcEnding('eselon3').id === 'sinergi';
      case 'eselon3_komando': return !!arcEnding('eselon3') && arcEnding('eselon3').id === 'komando';
      case 'eselon3_pecah': return !!arcEnding('eselon3') && arcEnding('eselon3').id === 'pecah';
      case 'eselon2_done': return arcDone('eselon2') === 7;
      case 'eselon2_utuh': return !!arcEnding('eselon2') && arcEnding('eselon2').id === 'utuh';
      case 'eselon2_kendali': return !!arcEnding('eselon2') && arcEnding('eselon2').id === 'kendali';
      case 'eselon2_lepas': return !!arcEnding('eselon2') && arcEnding('eselon2').id === 'lepas';
      case 'eselon1_done': return arcDone('eselon1') === 8;
      case 'eselon1_nasional': return !!arcEnding('eselon1') && arcEnding('eselon1').id === 'nasional';
      case 'eselon1_teknokrat': return !!arcEnding('eselon1') && arcEnding('eselon1').id === 'teknokrat';
      case 'eselon1_populis': return !!arcEnding('eselon1') && arcEnding('eselon1').id === 'populis';
      case 'eselon_agung_done': return arcDone('eselon_agung') === 9;
      case 'eselon_agung_negarawan': return !!arcEnding('eselon_agung') && arcEnding('eselon_agung').id === 'negarawan';
      case 'eselon_agung_kendali': return !!arcEnding('eselon_agung') && arcEnding('eselon_agung').id === 'kendali';
      case 'eselon_agung_lumpuh': return !!arcEnding('eselon_agung') && arcEnding('eselon_agung').id === 'lumpuh';
      case 'glossary_reader': return !!state.stats.glossaryOpened;
      default: return false;
    }
  }
  function awardBadges() {
    var fresh = [];
    D.badges.forEach(function (b) {
      if (state.badges.indexOf(b.id) === -1 && checkBadge(b.id)) {
        state.badges.push(b.id);
        fresh.push(b);
      }
    });
    if (fresh.length) save();
    return fresh;
  }
  function dateKey(date) {
    date = date || new Date();
    return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
  }
  function yesterdayKey() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return dateKey(d);
  }
  function dailyDone() {
    return state.stats.lastDaily === dateKey();
  }
  function currentStreak() {
    if (!state.stats.lastDaily) return 0;
    if (state.stats.lastDaily === dateKey() || state.stats.lastDaily === yesterdayKey()) {
      return state.stats.streak || 0;
    }
    return 0;
  }
  function recordDaily(score) {
    var today = dateKey();
    if (state.stats.lastDaily === today) return;
    state.stats.streak = state.stats.lastDaily === yesterdayKey() ? (state.stats.streak || 0) + 1 : 1;
    state.stats.dailyCount = (state.stats.dailyCount || 0) + 1;
    state.stats.lastDaily = today;
    state.stats.bestDaily = Math.max(state.stats.bestDaily || 0, score);
    save();
  }
  function specialCaseData(caseIdx) {
    return caseIdx === 1 ? D.special2 : D.special;
  }
  function specialRun(caseIdx) {
    return caseIdx === 1 ? state.special2 : state.special;
  }
  function specialBestFor(caseIdx) {
    return caseIdx === 1 ? (state.special2Best || 0) : (state.specialBest || 0);
  }
  function specialCaseLabel(caseIdx) {
    return caseIdx === 1 ? 'Operasi Khusus II' : 'Operasi Khusus I';
  }
  function specialUnlocked(caseIdx) {
    if (caseIdx === 1) return !!state.special2Unlocked || specialDone(0);
    return completedCount() === D.stages.length;
  }
  function specialDone(caseIdx) {
    var done = caseIdx === 1 ? state.special2Done : state.special1Done;
    return !!done || specialRun(caseIdx || 0).every(function (s) { return typeof s === 'number'; });
  }
  function specialTotal(caseIdx) {
    return specialRun(caseIdx || 0).reduce(function (a, b) { return a + (b || 0); }, 0);
  }

  function specialPhaseText(caseIdx) {
    var run = specialRun(caseIdx || 0);
    var count = run.filter(function (v) { return typeof v === 'number'; }).length;
    var record = specialDone(caseIdx || 0);
    return (record && (count === 0 || count === run.length)) ? run.length + '/' + run.length : count + '/' + run.length;
  }
  function nextSpecialPhase(caseIdx) {
    var run = specialRun(caseIdx || 0);
    for (var i = 0; i < run.length; i++) {
      if (typeof run[i] !== 'number') return i;
    }
    return -1;
  }
  function agungUnlocked() {
    return specialDone(0) && specialDone(1);
  }

  var reviewCatalogCache = null;
  function reviewCatalog() {
    if (reviewCatalogCache) return reviewCatalogCache;
    var seen = {}, items = [];
    function add(list, area) {
      list.forEach(function (q) {
        if (!q || !q.q || seen[q.q]) return;
        seen[q.q] = true;
        items.push({ q: q.q, opts: q.opts, why: q.why, area: area });
      });
    }
    add(D.quiz, 'Tugas & Fungsi');
    add(D.exam, 'Ujian Karier');
    add(D.special.quiz, 'Operasi Khusus I');
    add(D.special2.quiz, 'Operasi Khusus II');
    reviewCatalogCache = items;
    return items;
  }

  function reviewAreaFor(text, fallback) {
    var items = reviewCatalog();
    for (var i = 0; i < items.length; i++) {
      if (items[i].q === text) return items[i].area;
    }
    return fallback || 'Evaluasi';
  }

  function recordAnswer(q, fallbackArea, isCorrect) {
    if (!q || !q.q) return;
    var area = reviewAreaFor(q.q, fallbackArea);
    var rec = state.review[q.q] || { wrong: 0, right: 0, lastCorrect: false, area: area, last: 0 };
    rec.area = area;
    if (isCorrect) rec.right++; else rec.wrong++;
    rec.lastCorrect = !!isCorrect;
    rec.last = Date.now();
    state.review[q.q] = rec;
    save();
  }

  function reviewSummary() {
    var items = reviewCatalog(), attempted = 0, weak = 0, wrong = 0, right = 0;
    items.forEach(function (item) {
      var r = state.review[item.q];
      if (!r) return;
      attempted++;
      wrong += r.wrong;
      right += r.right;
      if (r.wrong > 0 && !r.lastCorrect) weak++;
    });
    return {
      attempted: attempted,
      weak: weak,
      wrong: wrong,
      right: right,
      total: items.length,
      accuracy: wrong + right ? Math.round(right / (wrong + right) * 100) : 0
    };
  }

  function weakReviewItems() {
    return reviewCatalog().filter(function (item) {
      var r = state.review[item.q];
      return r && r.wrong > 0 && !r.lastCorrect;
    }).sort(function (a, b) {
      return state.review[b.q].wrong - state.review[a.q].wrong;
    });
  }

  function reviewCleared() {
    var summary = reviewSummary();
    return summary.wrong > 0 && summary.weak === 0;
  }

  function areaQuestions(areaId) {
    return reviewCatalog().filter(function (item) { return item.area === areaId; });
  }

  function areaStats(areaId) {
    var questions = areaQuestions(areaId);
    var attempted = 0, weak = 0, wrong = 0, right = 0;
    questions.forEach(function (item) {
      var r = state.review[item.q];
      if (!r) return;
      attempted++;
      wrong += r.wrong;
      right += r.right;
      if (r.wrong > 0 && !r.lastCorrect) weak++;
    });
    var total = questions.length;
    var accuracy = wrong + right ? Math.round(right / (wrong + right) * 100) : 0;
    var coverage = total ? Math.round(attempted / total * 100) : 0;
    var level = 'Belum Teruji', levelClass = 'is-empty';
    if (attempted) {
      if (weak === 0 && coverage >= 80 && accuracy >= 85) { level = 'Mahir'; levelClass = 'is-strong'; }
      else if (weak === 0 && accuracy >= 70 && coverage >= 40) { level = 'Baik'; levelClass = 'is-good'; }
      else if (weak === 0 || accuracy >= 70) { level = 'Cukup'; levelClass = 'is-good'; }
      else { level = 'Perlu Latihan'; levelClass = 'is-warn'; }
    }
    return {
      attempted: attempted,
      total: total,
      weak: weak,
      wrong: wrong,
      right: right,
      accuracy: accuracy,
      coverage: coverage,
      level: level,
      levelClass: levelClass,
      bar: attempted ? Math.round(accuracy * 0.75 + coverage * 0.25) : 0
    };
  }

  function competencyHtml() {
    var touched = 0;
    var areas = D.areas.filter(function (a) {
      return a.id === 'Operasi Khusus I' ? specialUnlocked(0) : a.id === 'Operasi Khusus II' ? specialUnlocked(1) : true;
    });
    var cards = areas.map(function (area) {
      var s = areaStats(area.id);
      if (s.attempted) touched++;
      return '<article class="competency-card">' +
        '<div class="competency-top">' +
          '<span class="competency-icon">' + icon(area.icon) + '</span>' +
          '<div class="competency-copy"><h4>' + area.name + '</h4><p>' + area.desc + '</p></div>' +
          '<strong>' + (s.attempted ? s.accuracy + '%' : '—') + '</strong>' +
        '</div>' +
        '<div class="competency-bar"><span style="width:' + s.bar + '%"></span></div>' +
        '<div class="competency-meta"><span>' + s.attempted + '/' + s.total + ' soal · ' + s.weak + ' belum tuntas</span>' +
          '<em class="' + s.levelClass + '">' + s.level + '</em></div>' +
        '<button class="btn btn-ghost btn-small" data-practice-area="' + area.id + '" type="button">Latih ' + Math.min(6, s.total) + ' Soal</button>' +
      '</article>';
    }).join('');
    return '<h3>Peta Kompetensi <span class="count-chip">' + touched + '/' + areas.length + '</span></h3>' +
      '<p class="competency-lede">Akurasi dihitung dari jawaban kuis yang tercatat. Pilih area lalu asah soal area itu lewat Latihan Terarah.</p>' +
      '<div class="competency-grid">' + cards + '</div>';
  }

  /* ---------------- cerita ---------------- */
  function storyDoneCount() {
    return Math.min(completedCount(), D.story.chapters.length);
  }

  function storyExcerpt(text, max) {
    text = String(text || '');
    if (text.length <= max) return text;
    return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
  }

  function storyBriefHtml(stageId) {
    var n = Number(stageId);
    if (!isFinite(n) || !D.story || !D.story.chapters[n - 1]) return '';
    var ch = D.story.chapters[n - 1];
    var echo = storyReactionFor(n - 1);
    var routeEcho = branchTextFor('route', n - 1);
    var strategyEcho = branchTextFor('strategy', n - 1);
    var route = branchInfo('route', state.route);
    var strategy = branchInfo('strategy', state.strategy);
    return '<div class="stage-story">' +
      '<div class="stage-story-head"><span class="story-chapter-label">Bab ' + pad2(n) + ' · ' + ch.tier + ' · ' + ch.place + '</span><span class="story-time">' + ch.time + '</span></div>' +
      '<p class="stage-story-text"><strong>' + ch.title + '</strong> — ' + ch.brief + '</p>' +
      (echo ? '<p class="stage-story-echo"><span>Gema keputusan</span>' + echo + '</p>' : '') +
      (routeEcho && route ? '<p class="stage-story-route"><span>Jalur ' + route.title + '</span>' + routeEcho + '</p>' : '') +
      (strategyEcho && strategy ? '<p class="stage-story-route"><span>Strategi ' + strategy.title + '</span>' + strategyEcho + '</p>' : '') +
      '<p class="stage-story-clue"><span>Petunjuk</span>' + ch.clue + '</p>' +
    '</div>';
  }

  function storyBeatHtml(index, score) {
    var ch = D.story && D.story.chapters[index];
    if (!ch || !ch.after) return '';
    var next = D.story.chapters[index + 1];
    var note = score < 65
      ? '<p class="story-beat-note">Hasil ini belum final. Ulangi tahap untuk memperkuat berkas sebelum melanjutkan.</p>'
      : '';
    return '<div class="story-beat">' +
      '<p class="story-beat-label">Jejak Berkas</p>' +
      '<p>' + ch.after + '</p>' +
      note +
      '<p class="story-beat-next">' + (next
        ? 'Bab berikutnya: <strong>' + next.title + '</strong>'
        : 'Berkas utama selesai. Baca epilog di rapor karier.') + '</p>' +
    '</div>';
  }

  function storyStripHtml() {
    var done = storyDoneCount();
    var complete = done >= D.story.chapters.length;
    var ch = complete ? storyEnding() : D.story.chapters[done];
    var route = branchInfo('route', state.route);
    var strategy = branchInfo('strategy', state.strategy);
    var label = complete ? 'Epilog' : 'Bab ' + pad2(done + 1) + '/08';
    var text = complete ? ch.short : ch.brief;
    return '<div class="story-strip">' +
      '<div class="story-strip-seal">' + icon('book') + '</div>' +
      '<div class="story-strip-copy">' +
        '<p class="eyebrow">Jejak Keadilan · ' + label + (route ? ' · Jalur ' + route.title : '') + (strategy ? ' · Strategi ' + strategy.title : '') + '</p>' +
        '<h2>' + ch.title + (complete ? '' : '<span class="story-tier-chip">' + ch.tier + '</span>') + '</h2>' +
        '<p>' + storyExcerpt(text, 190) + '</p>' +
      '</div>' +
      '<button class="btn btn-ghost btn-small" id="map-story" type="button">' + (complete ? 'Baca Epilog' : 'Baca Berkas') + '</button>' +
    '</div>';
  }

  function storyChapterHtml(ch, index, done) {
    var status = index < done ? 'done' : index === done && done < D.story.chapters.length ? 'current' : 'locked';
    var labels = { done: 'Selesai', current: 'Sedang Dibuka', locked: 'Terkunci' };
    var body = status === 'locked'
      ? '<p class="story-locked">Selesaikan bab sebelumnya untuk membuka lembar ini.</p>'
      : '<p class="story-text">' + storyText(ch, index) + '</p>' +
        '<p class="story-clue"><span>Petunjuk berkas</span>' + ch.clue + '</p>' +
        (ch.interlude ? '<div class="story-interlude"><span>' + ch.interlude.label + '</span><p>' + ch.interlude.text + '</p></div>' : '');
    return '<article class="story-chapter ' + status + '">' +
      '<div class="story-chapter-head">' +
        '<span class="story-num">' + pad2(ch.stage) + '</span>' +
        '<div class="story-chapter-title">' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + ch.tier + ' · ' + ch.time + ' · ' + ch.place + '</span><h4>' + ch.title + '</h4>') + '</div>' +
        '<span class="story-status">' + labels[status] + '</span>' +
      '</div>' +
      body +
      branchInlineHtml('route', ch, index, status) +
      branchInlineHtml('strategy', ch, index, status) +
      dilemmaInlineHtml(ch, index, status) +
    '</article>';
  }

  function endingLabel(ending) {
    var bits = [ending.title];
    var route = branchInfo('route', state.route);
    var strategy = branchInfo('strategy', state.strategy);
    if (route) bits.push('Jalur ' + route.title);
    if (strategy) bits.push('Strategi ' + strategy.title);
    return bits.join(' · ');
  }

  function shadowDoneCount() {
    var choices = state.shadow && state.shadow.choices ? state.shadow.choices : {};
    return D.story.shadow.scenes.filter(function (scene) { return !!choices[scene.id]; }).length;
  }

  function shadowTraitScores() {
    var scores = { terang: 0, hati: 0, taat: 0 };
    D.story.shadow.scenes.forEach(function (scene) {
      var id = state.shadow.choices[scene.id];
      var opt = id ? scene.options.filter(function (o) { return o.id === id; })[0] : null;
      if (opt && scores[opt.trait] !== undefined) scores[opt.trait] += 1;
    });
    return scores;
  }

  function shadowEnding() {
    if (shadowDoneCount() < D.story.shadow.scenes.length) return null;
    var scores = shadowTraitScores();
    var order = ['terang', 'hati', 'taat'];
    var best = order[0];
    order.forEach(function (id) { if (scores[id] > scores[best]) best = id; });
    return D.story.shadow.endings.filter(function (e) { return e.id === best; })[0] || null;
  }

  function shadowHtml() {
    var data = D.story.shadow;
    if (storyDoneCount() < D.story.chapters.length) {
      return '<p class="shadow-locked">' + data.locked + '</p>';
    }
    var done = shadowDoneCount();
    var cards = data.scenes.map(function (scene, i) {
      var chosenId = state.shadow.choices[scene.id];
      var chosen = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      var status = i < done ? 'done' : i === done ? 'current' : 'locked';
      var body;
      if (status === 'locked') {
        body = '<p class="shadow-locked-line">Selesaikan adegan sebelumnya untuk membuka ruangan ini.</p>';
      } else {
        body = '<p class="shadow-text">' + scene.text + '</p>';
        if (status === 'done' && chosen) {
          body += '<div class="shadow-result"><span>Pilihanmu</span><strong>' + chosen.label + '</strong><p>' + chosen.result + '</p></div>';
        }
        if (status === 'current') {
          body += '<p class="shadow-question">' + scene.question + '</p>' +
            '<div class="shadow-options">' + scene.options.map(function (opt) {
              return '<button class="shadow-option" data-shadow-choice="' + scene.id + ':' + opt.id + '" type="button">' +
                '<strong>' + opt.label + '</strong>' +
                '<span class="shadow-trait">' + opt.trait + '</span>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
      return '<article class="shadow-scene ' + status + '">' +
        '<div class="shadow-scene-head">' +
          '<span class="shadow-num">' + scene.label + '</span>' +
          '<div>' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + scene.place + ' · ' + scene.time + '</span><h4>' + scene.title + '</h4>') + '</div>' +
          '<span class="story-status">' + (status === 'done' ? 'Selesai' : status === 'current' ? 'Sedang Dibuka' : 'Terkunci') + '</span>' +
        '</div>' +
        body +
      '</article>';
    }).join('');
    var ending = shadowEnding();
    var scores = shadowTraitScores();
    var endingHtml = ending
      ? '<div class="shadow-ending"><p class="story-beat-label">Akhir Berkas Bayangan · ' + ending.title + '</p><p>' + ending.text + '</p><p class="shadow-traits">Keterbukaan ' + scores.terang + ' · Perlindungan ' + scores.hati + ' · Prosedur ' + scores.taat + '</p></div>'
      : '<p class="shadow-progress">' + done + '/4 adegan selesai. Setiap pilihan menambah satu arah pada akhir Berkas Bayangan.</p>';
    return '<div class="shadow-intro"><p>' + data.intro + '</p></div>' +
      '<div class="shadow-scenes">' + cards + '</div>' +
      endingHtml +
      '<p class="shadow-disclaimer">' + data.disclaimer + '</p>';
  }

  function chooseShadow(sceneId, optionId) {
    var scenes = D.story.shadow.scenes;
    var index = -1;
    scenes.forEach(function (scene, i) { if (scene.id === sceneId) index = i; });
    if (index < 0) return;
    if (storyDoneCount() < D.story.chapters.length) {
      toast('Selesaikan delapan tahap karier dulu.', 'bad');
      return;
    }
    if (index !== shadowDoneCount()) {
      toast('Selesaikan adegan sebelumnya dulu.', 'bad');
      return;
    }
    var opt = scenes[index].options.filter(function (o) { return o.id === optionId; })[0];
    if (!opt) return;
    state.shadow.choices[sceneId] = opt.id;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    Sound.click();
    openStory('shadow');
  }

  function blackDoneCount() {
    var choices = state.black && state.black.choices ? state.black.choices : {};
    return D.story.black.scenes.filter(function (scene) { return !!choices[scene.id]; }).length;
  }

  function blackScores() {
    var scores = { bukti: 0, trust: 0 };
    D.story.black.scenes.forEach(function (scene) {
      var id = state.black.choices[scene.id];
      var opt = id ? scene.options.filter(function (o) { return o.id === id; })[0] : null;
      if (opt) {
        scores.bukti += Number(opt.bukti) || 0;
        scores.trust += Number(opt.trust) || 0;
      }
    });
    return scores;
  }

  function blackEnding() {
    if (blackDoneCount() < D.story.black.scenes.length) return null;
    var scores = blackScores();
    var id = scores.bukti >= 7 && scores.trust >= 7 ? 'utuh' : scores.bukti >= 7 ? 'suara' : scores.trust >= 7 ? 'lindung' : 'sisa';
    return D.story.black.endings.filter(function (e) { return e.id === id; })[0] || null;
  }

  function blackHtml() {
    var data = D.story.black;
    if (shadowDoneCount() < D.story.shadow.scenes.length) {
      return '<p class="shadow-locked">' + data.locked + '</p>';
    }
    var done = blackDoneCount();
    var cards = data.scenes.map(function (scene, i) {
      var chosenId = state.black.choices[scene.id];
      var chosen = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      var status = i < done ? 'done' : i === done ? 'current' : 'locked';
      var body;
      if (status === 'locked') {
        body = '<p class="shadow-locked-line">Selesaikan adegan sebelumnya untuk membuka ruangan ini.</p>';
      } else {
        body = '<p class="shadow-text">' + scene.text + '</p>';
        if (status === 'done' && chosen) {
          body += '<div class="shadow-result"><span>Pilihanmu</span><strong>' + chosen.label + '</strong><p>' + chosen.result + '</p></div>';
        }
        if (status === 'current') {
          body += '<p class="shadow-question">' + scene.question + '</p>' +
            '<div class="shadow-options">' + scene.options.map(function (opt) {
              return '<button class="shadow-option" data-black-choice="' + scene.id + ':' + opt.id + '" type="button">' +
                '<strong>' + opt.label + '</strong>' +
                '<span class="shadow-trait">Bukti +' + opt.bukti + ' · Kepercayaan +' + opt.trust + '</span>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
      return '<article class="shadow-scene ' + status + '">' +
        '<div class="shadow-scene-head">' +
          '<span class="shadow-num">' + scene.label + '</span>' +
          '<div>' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + scene.place + ' · ' + scene.time + '</span><h4>' + scene.title + '</h4>') + '</div>' +
          '<span class="story-status">' + (status === 'done' ? 'Selesai' : status === 'current' ? 'Sedang Dibuka' : 'Terkunci') + '</span>' +
        '</div>' +
        body +
      '</article>';
    }).join('');
    var ending = blackEnding();
    var scores = blackScores();
    var endingHtml = ending
      ? '<div class="shadow-ending"><p class="story-beat-label">Akhir Berkas Hitam · ' + ending.title + '</p><p>' + ending.text + '</p><p class="shadow-traits">Bukti ' + scores.bukti + ' · Kepercayaan ' + scores.trust + '</p></div>'
      : '<p class="shadow-progress">' + done + '/5 adegan selesai. Bukti dan kepercayaan akan menentukan akhir Berkas Hitam.</p>';
    var shadowRoute = shadowEnding();
    var intro = data.introByEnding && shadowRoute && data.introByEnding[shadowRoute.id] ? data.introByEnding[shadowRoute.id] : data.intro;
    return '<div class="shadow-intro"><p>' + intro + '</p></div>' +
      '<div class="shadow-scenes">' + cards + '</div>' +
      endingHtml +
      '<p class="shadow-disclaimer">' + data.disclaimer + '</p>';
  }

  function chooseBlack(sceneId, optionId) {
    var scenes = D.story.black.scenes;
    var index = -1;
    scenes.forEach(function (scene, i) { if (scene.id === sceneId) index = i; });
    if (index < 0) return;
    if (shadowDoneCount() < D.story.shadow.scenes.length) {
      toast('Selesaikan Berkas Bayangan dulu.', 'bad');
      return;
    }
    if (index !== blackDoneCount()) {
      toast('Selesaikan adegan sebelumnya dulu.', 'bad');
      return;
    }
    var opt = scenes[index].options.filter(function (o) { return o.id === optionId; })[0];
    if (!opt) return;
    state.black.choices[sceneId] = opt.id;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    Sound.click();
    openStory('black');
  }

  function redDoneCount() {
    var choices = state.red && state.red.choices ? state.red.choices : {};
    return D.story.red.scenes.filter(function (scene) { return !!choices[scene.id]; }).length;
  }

  function redScores() {
    var scores = { hukum: 0, manusia: 0, institusi: 0 };
    D.story.red.scenes.forEach(function (scene) {
      var id = state.red.choices[scene.id];
      var opt = id ? scene.options.filter(function (o) { return o.id === id; })[0] : null;
      if (opt) {
        scores.hukum += Number(opt.hukum) || 0;
        scores.manusia += Number(opt.manusia) || 0;
        scores.institusi += Number(opt.institusi) || 0;
      }
    });
    return scores;
  }

  function redEnding() {
    if (redDoneCount() < D.story.red.scenes.length) return null;
    var s = redScores();
    var choices = state.red.choices || {};
    var id;
    if (choices.etik === 'mundur' && choices.palu === 'reformasi') id = 'tertutup';
    else if (s.hukum >= 7 && s.manusia >= 7 && s.institusi >= 7) id = 'utuh';
    else if (s.hukum < 3 && s.manusia < 3 && s.institusi < 3) id = 'tertutup';
    else if (s.hukum >= s.manusia && s.hukum >= s.institusi) id = 'hukum';
    else if (s.manusia >= s.institusi) id = 'manusia';
    else id = 'institusi';
    return D.story.red.endings.filter(function (e) { return e.id === id; })[0] || null;
  }

  function redHtml() {
    var data = D.story.red;
    if (blackDoneCount() < D.story.black.scenes.length) {
      return '<p class="shadow-locked">' + data.locked + '</p>';
    }
    var done = redDoneCount();
    var cards = data.scenes.map(function (scene, i) {
      var chosenId = state.red.choices[scene.id];
      var chosen = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      var status = i < done ? 'done' : i === done ? 'current' : 'locked';
      var body;
      if (status === 'locked') {
        body = '<p class="shadow-locked-line">Selesaikan adegan sebelumnya untuk membuka ruangan ini.</p>';
      } else {
        body = '<p class="shadow-text">' + scene.text + '</p>';
        if (status === 'done' && chosen) {
          body += '<div class="shadow-result"><span>Pilihanmu</span><strong>' + chosen.label + '</strong><p>' + chosen.result + '</p></div>';
        }
        if (status === 'current') {
          body += '<p class="shadow-question">' + scene.question + '</p>' +
            '<div class="shadow-options">' + scene.options.map(function (opt) {
              return '<button class="shadow-option" data-red-choice="' + scene.id + ':' + opt.id + '" type="button">' +
                '<strong>' + opt.label + '</strong>' +
                '<span class="shadow-trait">H +' + opt.hukum + ' · M +' + opt.manusia + ' · I +' + opt.institusi + '</span>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
      return '<article class="shadow-scene ' + status + '">' +
        '<div class="shadow-scene-head">' +
          '<span class="shadow-num">' + scene.label + '</span>' +
          '<div>' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + scene.place + ' · ' + scene.time + '</span><h4>' + scene.title + '</h4>') + '</div>' +
          '<span class="story-status">' + (status === 'done' ? 'Selesai' : status === 'current' ? 'Sedang Dibuka' : 'Terkunci') + '</span>' +
        '</div>' +
        body +
      '</article>';
    }).join('');
    var ending = redEnding();
    var scores = redScores();
    var endingHtml = ending
      ? '<div class="shadow-ending"><p class="story-beat-label">Akhir Berkas Merah · ' + ending.title + '</p><p>' + ending.text + '</p><p class="shadow-traits">Hukum ' + scores.hukum + ' · Kemanusiaan ' + scores.manusia + ' · Institusi ' + scores.institusi + '</p></div>'
      : '<p class="shadow-progress">' + done + '/6 adegan selesai. Hukum, kemanusiaan, dan institusi akan menentukan akhir Berkas Merah.</p>';
    var blackRoute = blackEnding();
    var intro = data.introByEnding && blackRoute && data.introByEnding[blackRoute.id] ? data.introByEnding[blackRoute.id] : data.intro;
    return '<div class="shadow-intro"><p>' + intro + '</p><p class="shadow-legend">H = Hukum · M = Kemanusiaan · I = Institusi</p></div>' +
      '<div class="shadow-scenes">' + cards + '</div>' +
      endingHtml +
      '<p class="shadow-disclaimer">' + data.disclaimer + '</p>';
  }

  function chooseRed(sceneId, optionId) {
    var scenes = D.story.red.scenes;
    var index = -1;
    scenes.forEach(function (scene, i) { if (scene.id === sceneId) index = i; });
    if (index < 0) return;
    if (blackDoneCount() < D.story.black.scenes.length) {
      toast('Selesaikan Berkas Hitam dulu.', 'bad');
      return;
    }
    if (index !== redDoneCount()) {
      toast('Selesaikan adegan sebelumnya dulu.', 'bad');
      return;
    }
    var opt = scenes[index].options.filter(function (o) { return o.id === optionId; })[0];
    if (!opt) return;
    state.red.choices[sceneId] = opt.id;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    Sound.click();
    openStory('red');
  }

  function yellowSequence() {
    var data = D.story.yellow;
    var seq = data.start.slice();
    if (state.yellow.route && data.routes[state.yellow.route]) {
      seq = seq.concat(data.routes[state.yellow.route].scenes, [data.final]);
    }
    return seq;
  }

  function yellowDoneCount() {
    var choices = state.yellow && state.yellow.choices ? state.yellow.choices : {};
    return yellowSequence().filter(function (scene) { return !!choices[scene.id]; }).length;
  }

  function yellowTotalCount() {
    var data = D.story.yellow;
    if (state.yellow && state.yellow.route && data.routes[state.yellow.route]) return yellowSequence().length;
    var maxRoute = 0;
    Object.keys(data.routes).forEach(function (key) {
      maxRoute = Math.max(maxRoute, data.routes[key].scenes.length);
    });
    return data.start.length + maxRoute + 1;
  }

  function yellowComplete() {
    return !!yellowEnding();
  }

  function yellowScores() {
    var scores = { mandat: 0, komunitas: 0 };
    yellowSequence().forEach(function (scene) {
      var id = state.yellow.choices[scene.id];
      var opt = id ? scene.options.filter(function (o) { return o.id === id; })[0] : null;
      if (opt) {
        scores.mandat += Number(opt.mandat) || 0;
        scores.komunitas += Number(opt.komunitas) || 0;
      }
    });
    return scores;
  }

  function yellowEnding() {
    var seq = yellowSequence();
    if (!state.yellow.route || !state.yellow.choices[D.story.yellow.final.id]) return null;
    if (yellowDoneCount() < seq.length) return null;
    var final = state.yellow.choices[D.story.yellow.final.id];
    var scores = yellowScores();
    var id;
    if (final === 'tunda') id = 'menunggu';
    else if (final === 'damai') id = 'damai';
    else if (scores.mandat >= 5 && scores.komunitas >= 5) id = 'kembali';
    else id = 'kertas';
    return D.story.yellow.endings.filter(function (e) { return e.id === id; })[0] || null;
  }

  function yellowHtml() {
    var data = D.story.yellow;
    if (redDoneCount() < D.story.red.scenes.length) {
      return '<p class="shadow-locked">' + data.locked + '</p>';
    }
    var seq = yellowSequence();
    var done = yellowDoneCount();
    var cards = seq.map(function (scene, i) {
      var chosenId = state.yellow.choices[scene.id];
      var chosen = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      var status = i < done ? 'done' : i === done ? 'current' : 'locked';
      var isBranch = scene.id === 'jalur';
      var body;
      if (status === 'locked') {
        body = '<p class="shadow-locked-line">Selesaikan adegan sebelumnya untuk membuka ruangan ini.</p>';
      } else {
        body = '<p class="shadow-text">' + scene.text + '</p>';
        if (status === 'done' && chosen) {
          body += '<div class="shadow-result"><span>Pilihanmu</span><strong>' + chosen.label + '</strong><p>' + chosen.result + '</p></div>';
        }
        if (status === 'current') {
          body += '<p class="shadow-question">' + scene.question + '</p>' +
            '<div class="shadow-options">' + scene.options.map(function (opt) {
              var attr = isBranch ? 'data-yellow-route' : 'data-yellow-choice';
              var tag = isBranch ? 'Jalur' : 'Mandat +' + opt.mandat + ' · Warga +' + opt.komunitas;
              return '<button class="shadow-option" ' + attr + '="' + scene.id + ':' + opt.id + '" type="button">' +
                '<strong>' + opt.label + '</strong>' +
                '<span class="shadow-trait">' + tag + '</span>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
      return '<article class="shadow-scene ' + status + '">' +
        '<div class="shadow-scene-head">' +
          '<span class="shadow-num">' + scene.label + '</span>' +
          '<div>' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + scene.place + ' · ' + scene.time + '</span><h4>' + scene.title + '</h4>') + '</div>' +
          '<span class="story-status">' + (status === 'done' ? 'Selesai' : status === 'current' ? 'Sedang Dibuka' : 'Terkunci') + '</span>' +
        '</div>' +
        body +
      '</article>';
    }).join('');
    var ending = yellowEnding();
    var scores = yellowScores();
    var endingHtml = ending
      ? '<div class="shadow-ending"><p class="story-beat-label">Akhir Berkas Kuning · ' + ending.title + '</p><p>' + ending.text + '</p><p class="shadow-traits">Mandat ' + scores.mandat + ' · Warga ' + scores.komunitas + '</p></div>'
      : '<p class="shadow-progress">' + done + '/' + yellowTotalCount() + ' adegan aktif selesai. ' +
        (state.yellow.route ? 'Lanjutkan adegan berikutnya untuk membuka akhir berkas.' : 'Pilih jalur untuk membuka dua adegan berikutnya.') + '</p>';
    var redRoute = redEnding();
    var intro = data.introByEnding && redRoute && data.introByEnding[redRoute.id] ? data.introByEnding[redRoute.id] : data.intro;
    return '<div class="shadow-intro"><p>' + intro + '</p><p class="shadow-legend">Jalur: Litigasi · Negosiasi · Mediasi</p></div>' +
      '<div class="shadow-scenes">' + cards + '</div>' +
      endingHtml +
      '<p class="shadow-disclaimer">' + data.disclaimer + '</p>';
  }

  function chooseYellow(sceneId, optionId) {
    var data = D.story.yellow;
    if (redDoneCount() < D.story.red.scenes.length) {
      toast('Selesaikan Berkas Merah dulu.', 'bad');
      return;
    }
    if (sceneId === 'jalur') {
      var branch = data.start.filter(function (s) { return s.id === 'jalur'; })[0];
      var branchIndex = -1;
      data.start.forEach(function (s, i) { if (s.id === 'jalur') branchIndex = i; });
      var routeOpt = branch ? branch.options.filter(function (o) { return o.id === optionId; })[0] : null;
      if (!routeOpt || !routeOpt.route || !data.routes[routeOpt.route]) return;
      if (yellowDoneCount() < branchIndex) {
        toast('Selesaikan adegan sebelumnya dulu.', 'bad');
        return;
      }
      if (state.yellow.route && state.yellow.route !== routeOpt.route) {
        toast('Jalur sudah dipilih.', 'bad');
        return;
      }
      if (state.yellow.route && state.yellow.choices.jalur) return;
      if (!state.yellow.route) state.yellow.route = routeOpt.route;
      state.yellow.choices.jalur = routeOpt.id;
      save();
      var fresh = awardBadges();
      if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
      Sound.click();
      openStory('yellow');
      return;
    }
    var seq = yellowSequence();
    var index = -1;
    seq.forEach(function (scene, i) { if (scene.id === sceneId) index = i; });
    if (index < 0) return;
    if (index !== yellowDoneCount()) {
      toast('Selesaikan adegan sebelumnya dulu.', 'bad');
      return;
    }
    var opt = seq[index].options.filter(function (o) { return o.id === optionId; })[0];
    if (!opt) return;
    state.yellow.choices[sceneId] = opt.id;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    Sound.click();
    openStory('yellow');
  }

  function arcById(id) {
    return D.story.colorArcs.filter(function (arc) { return arc.id === id; })[0] || null;
  }

  function arcDone(id) {
    var arc = arcById(id);
    var choices = state.colorArcs && state.colorArcs[id] ? state.colorArcs[id].choices : {};
    return arc ? arc.scenes.filter(function (scene) { return !!choices[scene.id]; }).length : 0;
  }

  function arcUnlocked(id) {
    var arcs = D.story.colorArcs;
    var index = -1;
    arcs.forEach(function (arc, i) { if (arc.id === id) index = i; });
    if (index < 0) return false;
    if (index === 0) return yellowComplete();
    var prev = arcs[index - 1];
    return arcDone(prev.id) === prev.scenes.length;
  }

  function arcScores(id) {
    var arc = arcById(id);
    var scores = {};
    if (!arc) return scores;
    arc.axes.forEach(function (axis) { scores[axis] = 0; });
    var choices = state.colorArcs[id] ? state.colorArcs[id].choices : {};
    arc.scenes.forEach(function (scene) {
      var chosenId = choices[scene.id];
      var opt = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      if (opt) arc.axes.forEach(function (axis) { scores[axis] += Number(opt[axis]) || 0; });
    });
    return scores;
  }

  function arcEnding(id) {
    var arc = arcById(id);
    if (!arc || arcDone(id) < arc.scenes.length) return null;
    var scores = arcScores(id);
    var first = arc.axes[0];
    var second = arc.axes[1];
    var max = Math.max(scores[first], scores[second]);
    var min = Math.min(scores[first], scores[second]);
    var ending;
    if (max === 0 || min >= max * 0.8) ending = arc.endings[0];
    else if (scores[first] > scores[second]) ending = arc.endings[1];
    else ending = arc.endings[2];
    return ending || null;
  }

  function arcHtml(id) {
    var arc = arcById(id);
    if (!arc) return '';
    if (!arcUnlocked(id)) return '<p class="shadow-locked">' + arc.locked + '</p>';
    var choices = state.colorArcs[id].choices;
    var done = arcDone(id);
    var cards = arc.scenes.map(function (scene, i) {
      var chosenId = choices[scene.id];
      var chosen = chosenId ? scene.options.filter(function (o) { return o.id === chosenId; })[0] : null;
      var status = i < done ? 'done' : i === done ? 'current' : 'locked';
      var body;
      if (status === 'locked') {
        body = '<p class="shadow-locked-line">Selesaikan adegan sebelumnya untuk membuka ruangan ini.</p>';
      } else {
        body = '<p class="shadow-text">' + scene.text + '</p>';
        if (status === 'done' && chosen) {
          body += '<div class="shadow-result"><span>Pilihanmu</span><strong>' + chosen.label + '</strong><p>' + chosen.result + '</p></div>';
        }
        if (status === 'current') {
          body += '<p class="shadow-question">' + scene.question + '</p>' +
            '<div class="shadow-options">' + scene.options.map(function (opt) {
              return '<button class="shadow-option" data-arc-choice="' + arc.id + ':' + scene.id + ':' + opt.id + '" type="button">' +
                '<strong>' + opt.label + '</strong>' +
                '<span class="shadow-trait">' + arc.axisLabels[0] + ' +' + opt[arc.axes[0]] + ' · ' + arc.axisLabels[1] + ' +' + opt[arc.axes[1]] + '</span>' +
              '</button>';
            }).join('') + '</div>';
        }
      }
      return '<article class="shadow-scene ' + status + '">' +
        '<div class="shadow-scene-head">' +
          '<span class="shadow-num">' + scene.label + '</span>' +
          '<div>' + (status === 'locked' ? '<h4>Belum terungkap</h4>' : '<span class="story-chapter-meta">' + scene.place + ' · ' + scene.time + '</span><h4>' + scene.title + '</h4>') + '</div>' +
          '<span class="story-status">' + (status === 'done' ? 'Selesai' : status === 'current' ? 'Sedang Dibuka' : 'Terkunci') + '</span>' +
        '</div>' +
        body +
      '</article>';
    }).join('');
    var ending = arcEnding(id);
    var scores = arcScores(id);
    var endingHtml = ending
      ? '<div class="shadow-ending"><p class="story-beat-label">Akhir ' + arc.title + ' · ' + ending.title + '</p><p>' + ending.text + '</p><p class="shadow-traits">' + arc.axisLabels[0] + ' ' + scores[arc.axes[0]] + ' · ' + arc.axisLabels[1] + ' ' + scores[arc.axes[1]] + '</p></div>'
      : '<p class="shadow-progress">' + done + '/' + arc.scenes.length + ' adegan selesai. ' + arc.axisLabels[0] + ' dan ' + arc.axisLabels[1] + ' akan menentukan akhir berkas.</p>';
    return '<div class="shadow-intro"><p>' + arc.intro + '</p><p class="shadow-legend">' + arc.jenjang + ' · ' + arc.color + ' · ' + arc.bidang + '</p></div>' +
      '<div class="shadow-scenes">' + cards + '</div>' +
      endingHtml +
      '<p class="shadow-disclaimer">' + arc.disclaimer + '</p>';
  }

  function chooseArc(arcId, sceneId, optionId) {
    var arc = arcById(arcId);
    if (!arc || !arcUnlocked(arcId)) {
      toast('Selesaikan berkas sebelumnya dulu.', 'bad');
      return;
    }
    var index = -1;
    arc.scenes.forEach(function (scene, i) { if (scene.id === sceneId) index = i; });
    if (index < 0 || index !== arcDone(arcId)) {
      toast('Selesaikan adegan sebelumnya dulu.', 'bad');
      return;
    }
    var opt = arc.scenes[index].options.filter(function (o) { return o.id === optionId; })[0];
    if (!opt) return;
    state.colorArcs[arcId].choices[sceneId] = opt.id;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    Sound.click();
    openStory(arcId);
  }

  function fileColorsHtml() {
    if (!D.material.fileColors) return '';
    return '<details class="file-colors" open>' +
      '<summary>Kode Warna Berkas Kejaksaan</summary>' +
      '<div class="file-color-grid">' + D.material.fileColors.map(function (item) {
        return '<div class="file-color-item"><i style="background:' + item.hex + '"></i><div><strong>' + item.color + '</strong><span>' + item.bidang + '</span><p>' + item.note + '</p></div></div>';
      }).join('') + '</div>' +
      '<p class="file-color-source">' + D.material.fileColorSource.split('. ')[0].replace(/\.$/, '') + '.' + (openFiles().length > 1 ? ' Warna lain di cerita ini fiktif, bukan warna bidang resmi.' : '') + '</p>' +
    '</details>';
  }

  // Berkas lanjutan yang sudah terbuka, berurutan. Yang belum terbuka tidak disebut namanya.
  function openFiles() {
    var list = [
      { id: 'shadow', open: storyDoneCount() === D.story.chapters.length, title: 'Berkas Bayangan', note: 'Merah Tua · Pidana Umum', done: shadowDoneCount(), total: D.story.shadow.scenes.length, html: shadowHtml },
      { id: 'black', open: shadowDoneCount() === D.story.shadow.scenes.length, title: 'Berkas Hitam', note: 'Hitam · arsip internal fiktif', done: blackDoneCount(), total: D.story.black.scenes.length, html: blackHtml },
      { id: 'red', open: blackDoneCount() === D.story.black.scenes.length, title: 'Berkas Merah', note: 'Merah Muda · Pidsus', done: redDoneCount(), total: D.story.red.scenes.length, html: redHtml },
      { id: 'yellow', open: redDoneCount() === D.story.red.scenes.length, title: 'Berkas Kuning', note: 'Kuning Muda · Datun', done: yellowDoneCount(), total: yellowTotalCount(), html: yellowHtml }
    ].concat(D.story.colorArcs.map(function (arc) {
      return { id: arc.id, open: arcUnlocked(arc.id), title: arc.title, note: arc.jenjang + ' · ' + arc.color + ' · ' + arc.bidang, jenjang: arc.jenjang, done: arcDone(arc.id), total: arc.scenes.length, html: function () { return arcHtml(arc.id); } };
    }));
    return list.filter(function (f) { return f.open; });
  }

  function storyHtml() {
    var done = storyDoneCount();
    var complete = done >= D.story.chapters.length;
    var colorComplete = D.story.colorArcs.filter(function (arc) { return arcDone(arc.id) === arc.scenes.length; }).length;
    var pct = Math.round(done / D.story.chapters.length * 100);
    var ending = storyEnding();
    var chapters = D.story.chapters.map(function (ch, i) {
      return storyChapterHtml(ch, i, done);
    }).join('');
    // Tokoh dan berkas lanjutan baru tampil setelah ceritanya sampai di sana.
    var read = JSON.stringify(D.story.prologue) + JSON.stringify(D.story.chapters.slice(0, done + 1));
    var cast = D.story.cast.filter(function (p) { return read.indexOf(p.name.split(' ')[0]) !== -1; }).map(function (p) {
      return '<article class="story-person">' +
        '<span class="cast-avatar">' + p.initials + '</span>' +
        '<div><strong>' + p.name + '</strong><em>' + p.role + '</em><p>' + p.desc + '</p></div>' +
      '</article>';
    }).join('');
    var after = D.story.after.filter(function (a, i) { return i < 2 ? specialUnlocked(i) : agungUnlocked(); }).map(function (a) {
      return '<article class="story-after-card"><span>' + a.label + '</span><strong>' + a.title + '</strong><p>' + a.text + '</p></article>';
    }).join('');
    var epilogue = complete
      ? '<div class="story-epilogue"><p class="story-beat-label">Epilog · ' + endingLabel(ending) + '</p><p>' + ending.text + (branchEndText('route') ? ' ' + branchEndText('route') : '') + (branchEndText('strategy') ? ' ' + branchEndText('strategy') : '') + '</p></div>'
      : '<p class="story-epilogue-locked">Epilog terbuka setelah Bab 08 selesai. Pilihan pada setiap dilema akan menentukan akhir perjalanan.</p>';

    return '<div class="story-modal">' +
      '<p class="story-kicker">Berkas Cerita · Fiksi Edukasi</p>' +
      '<h2 class="story-title">' + D.story.title + '</h2>' +
      '<p class="story-subtitle">' + D.story.subtitle + '</p>' +
      '<p class="story-tagline">' + D.story.tagline + '</p>' +
      fileColorsHtml() +
      '<div class="story-meter"><span style="width:' + pct + '%"></span></div>' +
      '<div class="story-meter-meta"><span>' + (complete ? 'Epilog' : 'Bab ' + pad2(done + 1) + ' · ' + D.story.chapters[done].tier) + '</span><span>' + done + ' bab tuntas</span></div>' +
      '<div class="story-integrity">' +
        '<div class="story-integrity-head"><span>Jejak Integritas</span><strong>' + state.integrity + '/100</strong></div>' +
        '<div class="story-meter"><span style="width:' + state.integrity + '%"></span></div>' +
        '<p>' + (state.prestige ? 'Prestise ' + state.prestige + ' · ' : '') + dilemmaDoneCount() + ' dilema diputuskan' + openFiles().map(function (f) { return ' · ' + f.title + ' <strong>' + f.done + '/' + f.total + '</strong>'; }).join('') + '</p>' +
        '<p class="story-route-status">Cabang: <strong>' + (branchInfo('route', state.route) ? branchInfo('route', state.route).title : 'Belum dipilih') + '</strong> · Strategi: <strong>' + (branchInfo('strategy', state.strategy) ? branchInfo('strategy', state.strategy).title : 'Belum dipilih') + '</strong></p>' +
      '</div>' +
      '<div class="story-prologue">' +
        '<p class="story-chapter-meta">' + D.story.prologue.label + '</p>' +
        '<h3>' + D.story.prologue.title + '</h3>' +
        '<p>' + D.story.prologue.text + '</p>' +
        '<blockquote>' + D.story.prologue.quote + '</blockquote>' +
      '</div>' +
      '<h3>Berkas Perkara <span class="count-chip">' + done + '/08</span></h3>' +
      '<div class="story-chapters">' + chapters + '</div>' +
      '<h3>Jejak Keputusan</h3>' + decisionLogHtml() +
      (after ? '<h3>Lanjutan Berkas</h3><div class="story-after">' + after + '</div>' : '') +
      '<h3>Tokoh Berkas</h3>' +
      '<div class="story-cast">' + cast + '</div>' +
      epilogue +
      openFiles().map(function (f) {
        return '<h3 id="story-' + f.id + '">' + f.title + ' <span class="count-chip">' + f.done + '/' + f.total + '</span><span class="file-color-note">' + f.note + '</span></h3><div>' + f.html() + '</div>';
      }).join('') +
      (openFiles().length < 4 + D.story.colorArcs.length ? '<p class="story-epilogue-locked">Berkas berikutnya belum terungkap.</p>' : '') +
      '<p class="story-disclaimer">' + D.story.disclaimer + '</p>' +
      '<div class="progress-actions"><button class="btn btn-ghost btn-small" id="story-close" type="button">Tutup Berkas</button></div>' +
    '</div>';
  }

  function openStory(anchor) {
    openModal(storyHtml());
    if (anchor) {
      var anchorEl = document.getElementById('story-' + anchor);
      if (anchorEl) setTimeout(function () {
        if (anchorEl.isConnected) anchorEl.scrollIntoView({ block: 'start' });
      }, 30);
    }
    var close = document.getElementById('story-close');
    if (close) close.onclick = closeModal;
    $$('[data-dilemma]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click();
        openDilemma(+btn.dataset.dilemma);
      };
    });
    $$('[data-branch-choice]').forEach(function (btn) {
      var kind = btn.dataset.branchChoice.split(':')[0];
      btn.onclick = function () {
        Sound.click();
        openBranch(kind);
      };
    });
    $$('[data-shadow-choice]').forEach(function (btn) {
      var parts = btn.dataset.shadowChoice.split(':');
      btn.onclick = function () {
        chooseShadow(parts[0], parts[1]);
      };
    });
    $$('[data-black-choice]').forEach(function (btn) {
      var parts = btn.dataset.blackChoice.split(':');
      btn.onclick = function () {
        chooseBlack(parts[0], parts[1]);
      };
    });
    $$('[data-red-choice]').forEach(function (btn) {
      var parts = btn.dataset.redChoice.split(':');
      btn.onclick = function () {
        chooseRed(parts[0], parts[1]);
      };
    });
    $$('[data-yellow-route]').forEach(function (btn) {
      var parts = btn.dataset.yellowRoute.split(':');
      btn.onclick = function () {
        chooseYellow(parts[0], parts[1]);
      };
    });
    $$('[data-yellow-choice]').forEach(function (btn) {
      var parts = btn.dataset.yellowChoice.split(':');
      btn.onclick = function () {
        chooseYellow(parts[0], parts[1]);
      };
    });
    $$('[data-arc-choice]').forEach(function (btn) {
      var parts = btn.dataset.arcChoice.split(':');
      btn.onclick = function () {
        chooseArc(parts[0], parts[1], parts[2]);
      };
    });
  }

  function prestigeStartIntegrity(prestige) {
    return Math.min(90, 60 + Math.max(0, prestige || 0) * 5);
  }

  function storyEnding() {
    var list = D.story.endings || [];
    for (var i = 0; i < list.length; i++) {
      if (state.integrity >= list[i].min) return list[i];
    }
    return list[list.length - 1] || D.story.epilogue;
  }

  function dilemmaDoneCount() {
    return Object.keys(state.dilemmas).length;
  }

  function dilemmaAvailable(index) {
    return index >= 0 && index < D.story.dilemmas.length && index <= storyDoneCount();
  }

  function nextDilemmaIndex() {
    var max = Math.min(storyDoneCount(), D.story.dilemmas.length - 1);
    for (var i = 0; i <= max; i++) {
      if (!state.dilemmas[i]) return i;
    }
    return -1;
  }

  function impactText(n) {
    return (n > 0 ? '+' : '') + n + ' integritas';
  }

  function branchMeta(kind) {
    if (kind === 'strategy') {
      return {
        key: 'strategy', label: 'Strategi Akhir', kicker: 'Strategi Akhir · Bab 06', chapter: 6,
        options: D.story.strategies || [], end: D.story.strategyEnd || {},
        modalTitle: 'Pilih Strategi Akhir', subtitle: 'Tiga sikap · satu putusan',
        prompt: 'Berkas sudah cukup kuat, tetapi cara membawanya ke ruang sidang akan menentukan harga yang dibayar publik dan saksi.',
        cardKicker: 'Strategi Akhir · Bab 07', cardTitle: 'Tiga sikap, satu putusan',
        cardText: 'Setelah audit, pilih cara menutup berkas: buka ke publik, pulihkan aset secara terukur, atau lindungi saksi sampai putusan. Pilihan ini mengubah Bab 07–08 dan epilog.',
        chooseLabel: 'Pilih Strategi', inlineTitle: 'Tiga sikap, satu putusan.',
        inlineDesc: 'Cara kamu membawa perkara ke ruang sidang akan menentukan siapa yang terlindungi dan apa yang dianggap berhasil.',
        resultNote: 'Bab 07–08 akan mengikuti strategi ini. Epilogmu juga akan menyebutnya.'
      };
    }
    return {
      key: 'route', label: 'Cabang Investigasi', kicker: 'Cabang Investigasi · Bab 04', chapter: 4,
      options: D.story.routes || [], end: D.story.routeEnd || {},
      modalTitle: 'Pilih Jalur Investigasi', subtitle: 'Tiga arah · satu berkas',
      prompt: 'Tidak semua petunjuk bisa dikejar sekaligus. Pilih satu jalur; jalur lain akan tetap ada, tetapi tidak semua pintunya terbuka untukmu.',
      cardKicker: 'Cabang Investigasi · Bab 05', cardTitle: 'Tiga jalur, satu kebenaran',
      cardText: 'Aset Baron menghilang. Pilih arah yang paling kamu percaya: ikuti uang, lindungi saksi, atau bongkar jalur politik. Pilihan ini mengubah Bab 05–08 dan epilog.',
      chooseLabel: 'Pilih Jalur', inlineTitle: 'Satu berkas, tiga arah.',
      inlineDesc: 'Setelah aset Baron menghilang, kamu harus memilih jalur yang paling kamu percaya. Pilihan ini mengubah cara Bab 05–08 dibaca dan menambah jejak pada epilog.',
      resultNote: 'Bab 05–08 akan mengikuti jalur ini. Epilogmu juga akan menyebutnya.'
    };
  }

  function branchInfo(kind, id) {
    return branchMeta(kind).options.filter(function (r) { return r.id === id; })[0] || null;
  }

  function branchAvailable(kind) {
    return storyDoneCount() >= branchMeta(kind).chapter;
  }

  function branchTextFor(kind, index) {
    var meta = branchMeta(kind);
    var ch = D.story.chapters[index];
    var id = state[kind];
    return ch && index >= meta.chapter && id && ch[kind] && ch[kind][id] ? ch[kind][id] : '';
  }

  function branchEndText(kind) {
    var meta = branchMeta(kind);
    var id = state[kind];
    return id && meta.end[id] ? meta.end[id] : '';
  }

  function storyReactionFor(index) {
    if (index <= 0) return '';
    var ch = D.story.chapters[index];
    var answer = state.dilemmas[index - 1];
    return ch && ch.reactions && answer && ch.reactions[answer] ? ch.reactions[answer] : '';
  }

  function storyText(ch, index) {
    return ch.text +
      (storyReactionFor(index) ? ' ' + storyReactionFor(index) : '') +
      (branchTextFor('route', index) ? ' ' + branchTextFor('route', index) : '') +
      (branchTextFor('strategy', index) ? ' ' + branchTextFor('strategy', index) : '');
  }

  function branchInlineHtml(kind, ch, index, status) {
    var meta = branchMeta(kind);
    if (index !== meta.chapter - 1) return '';
    var chosen = branchInfo(kind, state[kind]);
    if (chosen) {
      return '<div class="story-route is-done">' +
        '<p class="story-route-label">' + meta.kicker + '</p>' +
        '<p class="story-route-title">' + (kind === 'route' ? 'Jalur' : 'Strategi') + ' yang kamu pilih: <strong>' + chosen.title + '</strong></p>' +
        '<p class="story-route-desc">' + chosen.desc + '</p>' +
      '</div>';
    }
    if (!branchAvailable(kind) || status === 'locked') return '';
    return '<div class="story-route">' +
      '<p class="story-route-label">' + meta.kicker + '</p>' +
      '<p class="story-route-title">' + meta.inlineTitle + '</p>' +
      '<p class="story-route-desc">' + meta.inlineDesc + '</p>' +
      '<button class="btn btn-ghost btn-small" data-branch-choice="' + kind + ':open" type="button">' + meta.chooseLabel + '</button>' +
    '</div>';
  }

  function branchCardHtml(kind) {
    var meta = branchMeta(kind);
    if (state[kind] || !branchAvailable(kind)) return '';
    return '<div class="route-card">' +
      '<div class="route-seal">' + icon(kind === 'route' ? 'search' : 'scale') + '</div>' +
      '<div class="route-copy">' +
        '<p class="eyebrow">' + meta.cardKicker + '</p>' +
        '<h2>' + meta.cardTitle + '</h2>' +
        '<p>' + meta.cardText + '</p>' +
      '</div>' +
      '<div class="route-side">' +
        '<span class="integrity-pill">Pilih satu</span>' +
        '<button class="btn btn-gold btn-small" id="map-' + kind + '" type="button">' + meta.chooseLabel + '</button>' +
      '</div>' +
    '</div>';
  }

  function branchOptionsHtml(kind) {
    return branchMeta(kind).options.map(function (r) {
      return '<button class="route-option" data-branch-choice="' + kind + ':' + r.id + '" type="button">' +
        '<strong>' + r.title + '</strong>' +
        '<span>' + r.short + '</span>' +
        '<em>' + r.desc + '</em>' +
      '</button>';
    }).join('');
  }

  function branchHtml(kind) {
    var meta = branchMeta(kind);
    return '<div class="route-modal">' +
      '<p class="story-kicker">' + meta.kicker + '</p>' +
      '<h2 class="story-title">' + meta.modalTitle + '</h2>' +
      '<p class="story-subtitle">' + meta.subtitle + '</p>' +
      '<p class="dilemma-question">' + meta.prompt + '</p>' +
      '<div class="route-options">' + branchOptionsHtml(kind) + '</div>' +
      '<div class="progress-actions"><button class="btn btn-ghost btn-small" id="branch-close" type="button">Batal</button></div>' +
    '</div>';
  }

  function branchChosenHtml(kind) {
    var meta = branchMeta(kind);
    var r = branchInfo(kind, state[kind]);
    if (!r) return branchHtml(kind);
    return '<div class="route-modal">' +
      '<p class="story-kicker">' + meta.kicker + '</p>' +
      '<h2 class="story-title">' + r.title + '</h2>' +
      '<p class="story-subtitle">' + meta.label + ' dipilih</p>' +
      '<div class="route-result">' +
        '<p class="story-beat-label">Arah yang kamu ambil</p>' +
        '<p>' + r.desc + '</p>' +
        '<p class="route-result-note">' + meta.resultNote + '</p>' +
      '</div>' +
      '<div class="progress-actions">' +
        '<button class="btn btn-ghost btn-small" id="branch-story" type="button">Buka Berkas Cerita</button>' +
        '<button class="btn btn-ghost btn-small" id="branch-close" type="button">Tutup</button>' +
      '</div>' +
    '</div>';
  }

  function closeBranch() {
    closeModal();
    var map = document.getElementById('screen-map');
    if (map && map.classList.contains('is-active')) renderMap();
  }

  function bindBranch(kind) {
    $$('[data-branch-choice]').forEach(function (btn) {
      var parts = btn.dataset.branchChoice.split(':');
      if (parts[0] !== kind) return;
      btn.onclick = function () {
        var id = parts[1];
        if (id === 'open') {
          Sound.click();
          openBranch(kind);
          return;
        }
        if (!branchInfo(kind, id) || state[kind]) return;
        state[kind] = id;
        save();
        var fresh = awardBadges();
        if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
        Sound.click();
        openModal(branchChosenHtml(kind));
        bindBranch(kind);
      };
    });
    var close = document.getElementById('branch-close');
    if (close) close.onclick = closeBranch;
    var story = document.getElementById('branch-story');
    if (story) story.onclick = function () { Sound.click(); openStory(); };
  }

  function openBranch(kind) {
    if (state[kind]) {
      toast(branchMeta(kind).label + ' sudah dipilih.', 'bad');
      return;
    }
    if (!branchAvailable(kind)) {
      toast(branchMeta(kind).label + ' terbuka setelah Bab ' + pad2(branchMeta(kind).chapter) + ' selesai.', 'bad');
      return;
    }
    openModal(branchHtml(kind));
    bindBranch(kind);
  }

  function decisionLogHtml() {
    var rows = D.story.dilemmas.map(function (d, i) {
      var opt = d.options.filter(function (o) { return o.id === state.dilemmas[i]; })[0];
      if (!opt) return '';
      return '<div class="story-log-item is-done">' +
        '<span>Bab ' + pad2(d.stage) + '</span>' +
        '<strong>' + d.title + '</strong>' +
        '<em class="story-log-impact ' + (opt.impact > 0 ? 'good' : opt.impact < 0 ? 'bad' : '') + '">' + impactText(opt.impact) + '</em><p>' + opt.label + '</p>' +
      '</div>';
    }).join('') || '<p class="story-log-open">Belum ada dilema yang kamu putuskan.</p>';
    var route = branchInfo('route', state.route);
    var strategy = branchInfo('strategy', state.strategy);
    return '<div class="story-log">' + rows +
      '<div class="story-log-route">Cabang: <strong>' + (route ? route.title : 'Belum dipilih') + '</strong> · Strategi: <strong>' + (strategy ? strategy.title : 'Belum dipilih') + '</strong></div>' +
    '</div>';
  }

  function dilemmaInlineHtml(ch, index, status) {
    if (status === 'locked' || !dilemmaAvailable(index)) return '';
    var d = D.story.dilemmas[index];
    if (!d) return '';
    var chosen = state.dilemmas[index];
    if (chosen) {
      var opt = d.options.filter(function (o) { return o.id === chosen; })[0];
      if (!opt) return '';
      return '<div class="story-dilemma is-done">' +
        '<p class="story-dilemma-label">Dilema · ' + d.title + '</p>' +
        '<p class="story-dilemma-choice">Keputusanmu: <strong>' + opt.label + '</strong> <em>' + impactText(opt.impact) + '</em></p>' +
        '<p class="story-dilemma-why">' + opt.why + '</p>' +
      '</div>';
    }
    return '<div class="story-dilemma">' +
      '<p class="story-dilemma-label">Dilema · ' + d.title + '</p>' +
      '<p class="story-dilemma-question">' + d.question + '</p>' +
      '<button class="btn btn-ghost btn-small" data-dilemma="' + index + '" type="button">Hadapi Dilema</button>' +
    '</div>';
  }

  function dilemmaCardHtml() {
    var index = nextDilemmaIndex();
    if (index < 0) return '';
    var d = D.story.dilemmas[index];
    return '<div class="dilemma-card">' +
      '<div class="dilemma-seal">' + icon('gavel') + '</div>' +
      '<div class="dilemma-copy">' +
        '<p class="eyebrow">Dilema Adhyaksa · Bab ' + pad2(d.stage) + '</p>' +
        '<h2>' + d.title + '</h2>' +
        '<p>' + storyExcerpt(d.question, 175) + '</p>' +
      '</div>' +
      '<div class="dilemma-side">' +
        '<span class="integrity-pill">Integritas <strong>' + state.integrity + '</strong></span>' +
        '<button class="btn btn-gold btn-small" id="map-dilemma" type="button">Hadapi Dilema</button>' +
      '</div>' +
    '</div>';
  }

  function dilemmaHtml(index) {
    var d = D.story.dilemmas[index];
    var chosen = state.dilemmas[index];
    var picked = chosen ? d.options.filter(function (o) { return o.id === chosen; })[0] : null;
    var options = d.options.map(function (o, i) {
      return '<button class="dilemma-option ' + (picked && picked.id === o.id ? 'is-picked' : '') + '" type="button" data-dilemma-opt="' + o.id + '"' + (picked ? ' disabled' : '') + '>' +
        '<span class="dilemma-letter">' + 'ABC'.charAt(i) + '</span>' +
        '<span>' + o.label + '</span>' +
      '</button>';
    }).join('');
    var result = picked
      ? '<div class="dilemma-result ' + (picked.impact > 0 ? 'good' : picked.impact < 0 ? 'bad' : 'neutral') + '">' +
          '<p class="dilemma-impact">' + impactText(picked.impact) + '</p>' +
          '<p>' + picked.why + '</p>' +
          '<div class="dilemma-integrity"><span>Jejak Integritas</span><strong>' + state.integrity + '/100</strong></div>' +
          '<div class="story-meter"><span style="width:' + state.integrity + '%"></span></div>' +
        '</div>'
      : '<div class="dilemma-integrity"><span>Jejak Integritas</span><strong>' + state.integrity + '/100</strong></div>' +
        '<div class="story-meter"><span style="width:' + state.integrity + '%"></span></div>';

    return '<div class="dilemma-modal">' +
      '<p class="story-kicker">Dilema Adhyaksa · Bab ' + pad2(d.stage) + '</p>' +
      '<h2 class="story-title">' + d.title + '</h2>' +
      '<p class="story-subtitle">' + d.place + '</p>' +
      '<p class="dilemma-question">' + d.question + '</p>' +
      '<div class="dilemma-options">' + options + '</div>' +
      result +
      '<div class="progress-actions">' +
        (picked ? '<button class="btn btn-ghost btn-small" id="dilemma-story" type="button">Buka Berkas Cerita</button>' : '') +
        '<button class="btn btn-ghost btn-small" id="dilemma-close" type="button">' + (picked ? 'Tutup' : 'Batal') + '</button>' +
      '</div>' +
    '</div>';
  }

  function closeDilemma() {
    closeModal();
    var map = document.getElementById('screen-map');
    if (map && map.classList.contains('is-active')) renderMap();
  }

  function bindDilemma(index) {
    $$('[data-dilemma-opt]').forEach(function (btn) {
      btn.onclick = function () {
        if (state.dilemmas[index]) return;
        var opt = D.story.dilemmas[index].options.filter(function (o) { return o.id === btn.dataset.dilemmaOpt; })[0];
        if (!opt) return;
        state.dilemmas[index] = opt.id;
        state.integrity = clamp((typeof state.integrity === 'number' ? state.integrity : 60) + opt.impact, 0, 100);
        save();
        var fresh = awardBadges();
        if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
        Sound.click();
        openModal(dilemmaHtml(index));
        bindDilemma(index);
      };
    });
    var close = document.getElementById('dilemma-close');
    if (close) close.onclick = closeDilemma;
    var story = document.getElementById('dilemma-story');
    if (story) story.onclick = function () { Sound.click(); openStory(); };
  }

  function openDilemma(index) {
    if (!dilemmaAvailable(index)) {
      toast('Dilema ini belum terbuka. Selesaikan bab sebelumnya terlebih dahulu.', 'bad');
      return;
    }
    openModal(dilemmaHtml(index));
    bindDilemma(index);
  }

  function resultBadgesHtml(list) {
    if (!list || !list.length) return '';
    return '<div class="new-badges"><p class="eyebrow">Lencana Baru</p><div class="badge-mini-row">' +
      list.map(function (b) {
        return '<span class="badge-mini">' + icon(b.icon) + '<span>' + b.name + '</span></span>';
      }).join('') + '</div></div>';
  }

  /* ---------------- elemen global ---------------- */
  var stageRoot, mapRoot, finalRoot, toastEl, modalEl;
  var currentCleanup = null;
  var currentKeyHandler = null;
  var toastTimer = null;

  function showScreen(id) {
    $$('.confetti').forEach(function (c) { c.remove(); });
    $$('.screen').forEach(function (s) { s.classList.toggle('is-active', s.id === id); });
    window.scrollTo(0, 0);
    if (id === 'screen-intro') updateIntroStart();
  }

  function updateIntroStart() {
    var label = document.getElementById('btn-start-label');
    if (!label) return;
    var n = nextStageToPlay();
    label.textContent = n ? 'Mulai Tahap ' + n : 'Buka Peta Karier';
  }

  function toast(msg, cls) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.className = 'toast show ' + (cls || '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 3400);
  }

  function cleanupStage() {
    if (currentCleanup) {
      try { currentCleanup(); } catch (e) { /* abaikan */ }
      currentCleanup = null;
    }
    currentKeyHandler = null;
    clearTimeout(toastTimer);
    if (toastEl) toastEl.classList.remove('show');
  }

  function openModal(html) {
    $('#modal-content').innerHTML = html;
    var inner = modalEl.querySelector('.modal-inner');
    if (inner) inner.scrollTop = 0;
    if (modalEl.open) return;
    if (typeof modalEl.showModal === 'function') modalEl.showModal();
    else modalEl.setAttribute('open', '');
  }
  function refreshActiveScreen() {
    var mapScreen = document.getElementById('screen-map');
    if (mapScreen && mapScreen.classList.contains('is-active')) { renderMap(); return; }
    var finalScreen = document.getElementById('screen-final');
    if (finalScreen && finalScreen.classList.contains('is-active')) renderFinal();
  }

  function closeModal() {
    var wasOpen = !!(modalEl && (modalEl.open || modalEl.hasAttribute('open')));
    if (typeof modalEl.close === 'function') modalEl.close();
    else modalEl.removeAttribute('open');
    if (wasOpen) refreshActiveScreen();
  }

  /* ---------------- kerangka tahap ---------------- */
  function stageShell(meta, headHtml, bodyHtml) {
    stageRoot.innerHTML =
      '<div class="stage-topbar">' +
        '<button class="back-btn" id="btn-back" type="button">' + icon('back') + 'Peta Karier</button>' +
        '<div class="stage-progress"><span class="progress-role">' + meta.role + '</span><span>' + (meta.progress || ('Tahap <strong>' + meta.id + '</strong> dari ' + D.stages.length)) + '</span></div>' +
      '</div>' + storyBriefHtml(meta.id) + headHtml + bodyHtml;
    var back = document.getElementById('btn-back');
    if (back) {
      back.addEventListener('click', function () {
        cleanupStage();
        renderMap();
        showScreen('screen-map');
      });
    }
  }

  function hudItem(label, value, id) {
    return '<div class="hud-item"><span class="hud-label">' + label + '</span><strong' +
      (id ? ' id="' + id + '"' : '') + '>' + value + '</strong></div>';
  }

  /* ---------------- hasil tahap ---------------- */
  function animateScoreRing(score, max) {
    var ring = document.getElementById('score-ring');
    var num = document.getElementById('ring-num');
    if (!ring || !num) return;
    max = max || 100;
    var pct = Math.min(100, score / max * 100);
    var start = Date.now();
    function step() {
      var t = Math.min(1, (Date.now() - start) / 700);
      var eased = 1 - Math.pow(1 - t, 3);
      num.textContent = Math.round(score * eased);
      ring.style.setProperty('--p', (pct * eased).toFixed(1));
      if (t < 1) setTimeout(step, 16);
    }
    step();
  }

  function finishStage(index, rawScore, stats, message, extraHtml) {
    cleanupStage();
    var score = clamp(Math.round(rawScore), 0, 100);
    state.scores[index] = score;
    state.best = Math.max(state.best || 0, totalScore());
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var bestEl = document.getElementById('best-score');
    if (bestEl) bestEl.textContent = state.best || '—';

    var meta = D.stages[index];
    var next = index < D.stages.length - 1;
    var verdict = score >= 85 ? 'Luar biasa' : score >= 65 ? 'Baik' : score >= 40 ? 'Cukup' : 'Perlu belajar lagi';

    stageRoot.innerHTML =
      '<div class="result-panel">' +
        '<p class="result-kicker">Tahap ' + meta.id + ' · ' + meta.kicker + '</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">' + message + '</p>' +
        '<div class="result-stats">' + stats.map(function (s) {
          return '<span class="stat-pill ' + (s.cls || '') + '">' + s.label + ' <strong>' + s.value + '</strong></span>';
        }).join('') + '</div>' +
        storyBeatHtml(index, score) +
        resultBadgesHtml(fresh) +
        (extraHtml || '') +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="res-retry" type="button">Ulangi</button>' +
          '<button class="btn btn-gold btn-small" id="res-next" type="button">' + (next ? 'Tahap Berikutnya' : 'Lihat Rapor') + '</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(score);
    if (score >= 65) Sound.correct(); else Sound.stamp();

    document.getElementById('res-map').onclick = function () {
      Sound.click(); renderMap(); showScreen('screen-map');
    };
    document.getElementById('res-retry').onclick = function () {
      Sound.click(); startStage(meta.id);
    };
    document.getElementById('res-next').onclick = function () {
      Sound.click();
      if (next) startStage(meta.id + 1);
      else renderFinal();
    };
  }

  /* ================================================================
     TAHAP 1 — VERIFIKASI LAPORAN
     ================================================================ */
  function startStage1() {
    var meta = D.stages[0];
    var reports = shuffle(D.reports);
    var total = reports.length;
    var duration = 80;
    var idx = 0, correct = 0, wrong = 0, remaining = duration;
    var locked = false, finished = false;
    var timer = null, advanceTimer = null;

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 1 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Seret kartu laporan ke bidang yang berwenang, atau ketuk salah satu bidang. Setiap laporan hanya dapat diklasifikasikan satu kali.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Waktu', duration + 's', 's1-time') +
          hudItem('Benar', '0', 's1-correct') +
          hudItem('Laporan', '1/' + total, 's1-count') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="s1-timebar"><span id="s1-bar"></span></div>';

    var body =
      '<div class="report-zone">' +
        '<article class="report-card" id="s1-card" draggable="true"></article>' +
        '<p class="hint">Seret kartu ke bidang tujuan, atau ketuk bidang di bawah. Bisa juga tekan angka 1–5.</p>' +
      '</div>' +
      '<div class="bins" id="s1-bins">' + D.zones.map(function (z) {
        return '<button class="bin" type="button" data-cat="' + z.id + '" aria-label="Klasifikasikan ke ' + z.full + '">' +
          icon(z.icon, 'ic') +
          '<span class="bin-name">' + z.name + '</span>' +
          '<span class="bin-full">' + z.full + '</span>' +
          '<span class="bin-desc">' + z.desc + '</span>' +
        '</button>';
      }).join('') + '</div>';

    stageShell(meta, head, body);

    var bins = $$('#s1-bins .bin');

    bins.forEach(function (bin) {
      bin.addEventListener('click', function () { classify(bin.dataset.cat, bin); });
      bin.addEventListener('dragover', function (ev) { ev.preventDefault(); bin.classList.add('is-hot'); });
      bin.addEventListener('dragleave', function () { bin.classList.remove('is-hot'); });
      bin.addEventListener('drop', function (ev) {
        ev.preventDefault();
        bin.classList.remove('is-hot');
        classify(bin.dataset.cat, bin);
      });
    });

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= bins.length) {
        ev.preventDefault();
        classify(D.zones[n - 1].id, bins[n - 1]);
      }
    };

    function renderReport() {
      var r = reports[idx];
      var card = document.getElementById('s1-card');
      card.className = 'report-card';
      card.innerHTML =
        '<div class="report-head"><span>Laporan Masyarakat</span><span>' + r.id + '</span></div>' +
        '<h2 class="report-title">' + r.title + '</h2>' +
        '<p class="report-text">' + r.text + '</p>' +
        '<div class="report-foot"><span>Status: Baru</span><span>Sumber: Masyarakat</span></div>' +
        '<div class="stamp" id="s1-stamp"></div>';
      card.setAttribute('draggable', 'true');
      card.ondragstart = function (ev) {
        ev.dataTransfer.setData('text/plain', 'report');
        ev.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
      };
      card.ondragend = function () { card.classList.remove('dragging'); };
      document.getElementById('s1-count').textContent = (idx + 1) + '/' + total;
    }

    function classify(cat, bin) {
      if (locked || finished) return;
      locked = true;
      var r = reports[idx];
      var ok = cat === r.cat;
      var card = document.getElementById('s1-card');
      var stamp = document.getElementById('s1-stamp');

      if (ok) {
        correct++;
        card.classList.add('ok');
        stamp.className = 'stamp good show';
        stamp.textContent = 'Terverifikasi';
        Sound.correct();
        toast('Tepat. ' + r.why, 'good');
      } else {
        wrong++;
        card.classList.add('bad');
        stamp.className = 'stamp show';
        stamp.textContent = 'Salah Bidang';
        Sound.wrong();
        var z = D.zones.filter(function (x) { return x.id === r.cat; })[0];
        toast('Kurang tepat — seharusnya ' + z.name + '. ' + r.why, 'bad');
      }
      if (bin) bin.classList.add(ok ? 'flash-ok' : 'flash-bad');
      document.getElementById('s1-correct').textContent = correct;
      advanceTimer = setTimeout(nextReport, 1050);
    }

    function nextReport() {
      if (finished) return;
      if (modalOpen()) { advanceTimer = setTimeout(nextReport, 300); return; }
      idx++;
      locked = false;
      if (idx >= total) { finish(); return; }
      renderReport();
    }

    function tick() {
      if (finished || locked || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var timeEl = document.getElementById('s1-time');
      var bar = document.getElementById('s1-bar');
      var wrap = document.getElementById('s1-timebar');
      if (timeEl) timeEl.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 15);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(advanceTimer);
      var missed = Math.max(0, total - (idx + (locked ? 1 : 0)));
      var score = 100 * (correct - 0.5 * wrong) / total;
      finishStage(0, score, [
        { label: 'Benar', value: correct, cls: 'good' },
        { label: 'Salah', value: wrong, cls: wrong ? 'bad' : '' },
        { label: 'Terlewat', value: missed },
        { label: 'Sisa waktu', value: Math.ceil(remaining) + 's' }
      ], 'Kamu memverifikasi ' + correct + ' dari ' + total + ' laporan dengan benar. Setiap laporan yang salah bidang dapat memperlambat penanganan perkara.');
    }

    timer = setInterval(tick, 100);
    updateTimer();
    renderReport();

    currentCleanup = function () {
      clearInterval(timer);
      clearTimeout(advanceTimer);
    };
  }

  /* ================================================================
     BERKAS PENGABDIAN — JAKSA DI TENGAH MASYARAKAT
     ================================================================ */
  function startCommunity() {
    var zones = D.communityZones;
    var items = shuffle(D.community);
    var total = items.length;
    var duration = 100;
    var idx = 0, correct = 0, wrong = 0, remaining = duration;
    var locked = false, finished = false;
    var timer = null, advanceTimer = null;

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Berkas Pengabdian · Pembinaan Masyarakat</p>' +
          '<h1>Jaksa di Tengah Masyarakat</h1>' +
          '<p class="lede">Tidak semua persoalan warga berakhir di pengadilan. Pilih program atau bidang yang paling tepat: penerangan hukum, keadilan restoratif, Datun, Intelijen, atau Pengawasan.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Waktu', duration + 's', 'pc-time') +
          hudItem('Benar', '0', 'pc-correct') +
          hudItem('Situasi', '1/' + total, 'pc-count') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="pc-timebar"><span id="pc-bar"></span></div>';

    var body =
      '<div class="report-zone">' +
        '<article class="report-card" id="pc-card" draggable="true"></article>' +
        '<p class="hint">Seret kartu ke program tujuan, atau ketuk program di bawah. Bisa juga tekan angka 1–5.</p>' +
      '</div>' +
      '<div class="bins" id="pc-bins">' + zones.map(function (z) {
        return '<button class="bin" type="button" data-cat="' + z.id + '" aria-label="Klasifikasikan ke ' + z.full + '">' +
          icon(z.icon, 'ic') +
          '<span class="bin-name">' + z.name + '</span>' +
          '<span class="bin-full">' + z.full + '</span>' +
          '<span class="bin-desc">' + z.desc + '</span>' +
        '</button>';
      }).join('') + '</div>';

    stageShell({ id: 'P', role: 'Jaksa Pembina', progress: 'Berkas Pengabdian' }, head, body);
    showScreen('screen-stage');

    var bins = $$('#pc-bins .bin');
    bins.forEach(function (bin) {
      bin.addEventListener('click', function () { classify(bin.dataset.cat, bin); });
      bin.addEventListener('dragover', function (ev) { ev.preventDefault(); bin.classList.add('is-hot'); });
      bin.addEventListener('dragleave', function () { bin.classList.remove('is-hot'); });
      bin.addEventListener('drop', function (ev) {
        ev.preventDefault();
        bin.classList.remove('is-hot');
        classify(bin.dataset.cat, bin);
      });
    });

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= bins.length) {
        ev.preventDefault();
        classify(zones[n - 1].id, bins[n - 1]);
      }
    };

    function renderSituation() {
      var r = items[idx];
      var card = document.getElementById('pc-card');
      card.className = 'report-card';
      card.innerHTML =
        '<div class="report-head"><span>Situasi Masyarakat</span><span>' + r.id + '</span></div>' +
        '<h2 class="report-title">' + r.title + '</h2>' +
        '<p class="report-text">' + r.text + '</p>' +
        '<div class="report-foot"><span>Konteks: pembinaan</span><span>Sumber: Warga</span></div>' +
        '<div class="stamp" id="pc-stamp"></div>';
      card.setAttribute('draggable', 'true');
      card.ondragstart = function (ev) {
        ev.dataTransfer.setData('text/plain', 'community');
        ev.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
      };
      card.ondragend = function () { card.classList.remove('dragging'); };
      document.getElementById('pc-count').textContent = (idx + 1) + '/' + total;
    }

    function classify(cat, bin) {
      if (locked || finished) return;
      locked = true;
      var r = items[idx];
      var ok = cat === r.cat;
      var card = document.getElementById('pc-card');
      var stamp = document.getElementById('pc-stamp');

      if (ok) {
        correct++;
        card.classList.add('ok');
        stamp.className = 'stamp good show';
        stamp.textContent = 'Tepat Program';
        Sound.correct();
        toast('Tepat. ' + r.why, 'good');
      } else {
        wrong++;
        card.classList.add('bad');
        stamp.className = 'stamp show';
        stamp.textContent = 'Kurang Tepat';
        Sound.wrong();
        var z = zones.filter(function (x) { return x.id === r.cat; })[0];
        toast('Kurang tepat — seharusnya ' + z.name + '. ' + r.why, 'bad');
      }
      if (bin) bin.classList.add(ok ? 'flash-ok' : 'flash-bad');
      document.getElementById('pc-correct').textContent = correct;
      advanceTimer = setTimeout(nextSituation, 1100);
    }

    function nextSituation() {
      if (finished) return;
      if (modalOpen()) { advanceTimer = setTimeout(nextSituation, 300); return; }
      idx++;
      locked = false;
      if (idx >= total) { finish(); return; }
      renderSituation();
    }

    function tick() {
      if (finished || locked || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var timeEl = document.getElementById('pc-time');
      var bar = document.getElementById('pc-bar');
      var wrap = document.getElementById('pc-timebar');
      if (timeEl) timeEl.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 15);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(advanceTimer);
      var missed = Math.max(0, total - (idx + (locked ? 1 : 0)));
      var score = 100 * (correct - 0.5 * wrong) / total;
      finishCommunity(score, {
        correct: correct,
        wrong: wrong,
        missed: missed,
        remaining: remaining
      });
    }

    timer = setInterval(tick, 100);
    updateTimer();
    renderSituation();

    currentCleanup = function () {
      clearInterval(timer);
      clearTimeout(advanceTimer);
    };
  }

  function finishCommunity(rawScore, stats) {
    cleanupStage();
    var score = clamp(Math.round(rawScore), 0, 100);
    state.communityRuns++;
    state.communityBest = Math.max(state.communityBest || 0, score);
    if (score >= 65) state.communityClears++;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');

    var verdict = score >= 85 ? 'Jaksa Pembina' : score >= 65 ? 'Program Tepat' : score >= 40 ? 'Cukup' : 'Perlu belajar lagi';
    stageRoot.innerHTML =
      '<div class="result-panel">' +
        '<p class="result-kicker">Berkas Pengabdian · Pembinaan Masyarakat</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">Kamu menempatkan ' + stats.correct + ' dari ' + D.community.length + ' situasi pada program yang tepat. ' +
          (score >= 85
            ? 'Pembinaan hukum yang baik mencegah perkara sebelum masuk ke meja penuntutan.'
            : 'Pelajari kembali fungsi penerangan hukum, keadilan restoratif, Datun, Intelijen, dan Pengawasan.') + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill good">Benar <strong>' + stats.correct + '</strong></span>' +
          '<span class="stat-pill ' + (stats.wrong ? 'bad' : '') + '">Salah <strong>' + stats.wrong + '</strong></span>' +
          '<span class="stat-pill">Terlewat <strong>' + stats.missed + '</strong></span>' +
          '<span class="stat-pill">Rekor <strong>' + state.communityBest + '/100</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="pc-res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="pc-res-retry" type="button">Ulangi</button>' +
          '<button class="btn btn-gold btn-small" id="pc-res-progress" type="button">Lencana &amp; Statistik</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(score);
    if (score >= 65) Sound.correct(); else Sound.stamp();
    if (score >= 85) confetti();

    document.getElementById('pc-res-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('pc-res-retry').onclick = function () { Sound.click(); startCommunity(); };
    document.getElementById('pc-res-progress').onclick = function () { Sound.click(); openProgress(); };
  }

  /* ================================================================
     BERKAS PENGABDIAN II — JAKSA PEMBINA UTAMA
     ================================================================ */
  function startCommunityAdvanced() {
    if ((state.communityBest || 0) < 85) {
      toast('Selesaikan Berkas Pengabdian dengan skor 85+ untuk membuka tingkat lanjutan.', 'bad');
      return;
    }

    var zones = D.communityZones;
    var items = shuffle(D.communityAdvanced);
    var total = items.length;
    var duration = 140;
    var idx = 0, programCorrect = 0, programWrong = 0, followCorrect = 0, followWrong = 0;
    var remaining = duration;
    var phase = 'program';
    var finished = false;
    var timer = null, advanceTimer = null;

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Berkas Pengabdian II · Pembinaan Lanjutan</p>' +
          '<h1>Jaksa Pembina Utama</h1>' +
          '<p class="lede">Kasus warga makin berlapis. Tentukan program yang tepat, lalu pilih langkah penanganan yang menjaga korban, prosedur, dan integritas.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Waktu', duration + 's', 'pa-time') +
          hudItem('Program', '0/' + total, 'pa-program') +
          hudItem('Langkah', '0/' + total, 'pa-follow-count') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="pa-timebar"><span id="pa-bar"></span></div>';

    var body =
      '<div class="report-zone">' +
        '<article class="report-card" id="pa-card" draggable="true"></article>' +
        '<p class="hint">Pilih program tujuan terlebih dahulu. Setelah itu tentukan langkah penanganannya.</p>' +
      '</div>' +
      '<div class="follow-zone" id="pa-follow" hidden></div>' +
      '<div class="bins" id="pa-bins">' + zones.map(function (z) {
        return '<button class="bin" type="button" data-cat="' + z.id + '" aria-label="Klasifikasikan ke ' + z.full + '">' +
          icon(z.icon, 'ic') +
          '<span class="bin-name">' + z.name + '</span>' +
          '<span class="bin-full">' + z.full + '</span>' +
          '<span class="bin-desc">' + z.desc + '</span>' +
        '</button>';
      }).join('') + '</div>';

    stageShell({ id: 'PA', role: 'Jaksa Pembina Utama', progress: 'Berkas Pengabdian II' }, head, body);
    showScreen('screen-stage');

    var bins = $$('#pa-bins .bin');
    bins.forEach(function (bin) {
      bin.addEventListener('click', function () { classify(bin.dataset.cat, bin); });
      bin.addEventListener('dragover', function (ev) { ev.preventDefault(); bin.classList.add('is-hot'); });
      bin.addEventListener('dragleave', function () { bin.classList.remove('is-hot'); });
      bin.addEventListener('drop', function (ev) {
        ev.preventDefault();
        bin.classList.remove('is-hot');
        classify(bin.dataset.cat, bin);
      });
    });

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (phase === 'program' && n >= 1 && n <= bins.length) {
        ev.preventDefault();
        classify(zones[n - 1].id, bins[n - 1]);
      } else if (phase === 'follow' && n >= 1 && n <= 3) {
        ev.preventDefault();
        var opt = $$('#pa-follow .follow-option')[n - 1];
        if (opt) chooseFollow(parseInt(opt.dataset.opt, 10), opt);
      }
    };

    function resetBins() {
      bins.forEach(function (bin) {
        bin.disabled = false;
        bin.classList.remove('is-picked', 'flash-ok', 'flash-bad', 'is-hot');
      });
    }

    function renderSituation() {
      var r = items[idx];
      phase = 'program';
      var card = document.getElementById('pa-card');
      var follow = document.getElementById('pa-follow');
      follow.hidden = true;
      follow.innerHTML = '';
      card.className = 'report-card';
      card.innerHTML =
        '<div class="report-head"><span>Situasi Masyarakat</span><span>' + r.id + '</span></div>' +
        '<h2 class="report-title">' + r.title + '</h2>' +
        '<p class="report-text">' + r.text + '</p>' +
        '<div class="report-foot"><span>Konteks: pembinaan lanjutan</span><span>Sumber: Warga</span></div>' +
        '<div class="stamp" id="pa-stamp"></div>';
      card.setAttribute('draggable', 'true');
      card.ondragstart = function (ev) {
        ev.dataTransfer.setData('text/plain', 'community-advanced');
        ev.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
      };
      card.ondragend = function () { card.classList.remove('dragging'); };
      resetBins();
      document.getElementById('pa-program').textContent = programCorrect + '/' + total;
      document.getElementById('pa-follow-count').textContent = followCorrect + '/' + total;
    }

    function classify(cat, bin) {
      if (phase !== 'program' || finished) return;
      var r = items[idx];
      var ok = cat === r.cat;
      var card = document.getElementById('pa-card');
      var stamp = document.getElementById('pa-stamp');
      phase = 'follow';

      if (ok) {
        programCorrect++;
        card.classList.add('ok');
        stamp.className = 'stamp good show';
        stamp.textContent = 'Program Tepat';
        Sound.correct();
        toast('Program tepat. ' + r.why, 'good');
      } else {
        programWrong++;
        card.classList.add('bad');
        stamp.className = 'stamp show';
        stamp.textContent = 'Program Kurang Tepat';
        Sound.wrong();
        var z = zones.filter(function (x) { return x.id === r.cat; })[0];
        toast('Kurang tepat — seharusnya ' + z.name + '. ' + r.why, 'bad');
      }
      bins.forEach(function (b) { b.disabled = true; });
      if (bin) bin.classList.add('is-picked', ok ? 'flash-ok' : 'flash-bad');
      if (!ok) {
        var correctBin = bins.filter(function (b) { return b.dataset.cat === r.cat; })[0];
        if (correctBin) correctBin.classList.add('flash-ok');
      }
      document.getElementById('pa-program').textContent = programCorrect + '/' + total;
      renderFollow(r);
    }

    function renderFollow(r) {
      var follow = document.getElementById('pa-follow');
      follow.hidden = false;
      var ordered = shuffle(r.options.map(function (o, i) { return { o: o, i: i }; }));
      follow.innerHTML =
        '<div class="follow-panel">' +
          '<p class="follow-kicker">Langkah Penanganan</p>' +
          '<p class="follow-prompt">' + r.prompt + '</p>' +
          '<div class="follow-options">' + ordered.map(function (entry, pos) {
            return '<button class="follow-option" type="button" data-opt="' + entry.i + '" data-ok="' + (entry.o.ok ? '1' : '0') + '">' +
              '<span class="follow-num">' + (pos + 1) + '</span>' +
              '<span>' + entry.o.text + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<p class="follow-hint">Pilih satu langkah. Tekan angka 1–3 bila memakai keyboard.</p>' +
        '</div>';
      $$('#pa-follow .follow-option').forEach(function (btn) {
        btn.addEventListener('click', function () { chooseFollow(parseInt(btn.dataset.opt, 10), btn); });
      });
    }

    function chooseFollow(index, btn) {
      if (phase !== 'follow' || finished) return;
      var r = items[idx];
      var opt = r.options[index];
      if (!opt) return;
      phase = 'feedback';
      var card = document.getElementById('pa-card');
      var stamp = document.getElementById('pa-stamp');
      var opts = $$('#pa-follow .follow-option');
      opts.forEach(function (o) { o.disabled = true; });

      if (opt.ok) {
        followCorrect++;
        btn.classList.add('is-ok');
        card.className = 'report-card ok';
        stamp.className = 'stamp good show';
        stamp.textContent = 'Langkah Tepat';
        Sound.correct();
        toast('Langkah tepat. ' + opt.why, 'good');
      } else {
        followWrong++;
        btn.classList.add('is-bad');
        opts.forEach(function (o) {
          if (o.dataset.ok === '1') o.classList.add('is-ok');
        });
        card.className = 'report-card bad';
        stamp.className = 'stamp show';
        stamp.textContent = 'Langkah Kurang Tepat';
        Sound.wrong();
        var good = r.options.filter(function (o) { return o.ok; })[0];
        toast('Kurang tepat — ' + good.why, 'bad');
      }
      document.getElementById('pa-follow-count').textContent = followCorrect + '/' + total;
      advanceTimer = setTimeout(nextSituation, 1500);
    }

    function nextSituation() {
      if (finished) return;
      if (modalOpen()) { advanceTimer = setTimeout(nextSituation, 300); return; }
      idx++;
      if (idx >= total) { finish(); return; }
      renderSituation();
    }

    function tick() {
      if (finished || phase === 'feedback' || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var timeEl = document.getElementById('pa-time');
      var bar = document.getElementById('pa-bar');
      var wrap = document.getElementById('pa-timebar');
      if (timeEl) timeEl.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(advanceTimer);
      var missed = Math.max(0, total - idx - (phase === 'program' ? 0 : 1));
      var score = 100 * (programCorrect + followCorrect) / (total * 2);
      finishCommunityAdvanced(score, {
        programCorrect: programCorrect,
        followCorrect: followCorrect,
        programWrong: programWrong,
        followWrong: followWrong,
        missed: missed,
        remaining: remaining
      });
    }

    timer = setInterval(tick, 100);
    updateTimer();
    renderSituation();

    currentCleanup = function () {
      clearInterval(timer);
      clearTimeout(advanceTimer);
    };
  }

  function finishCommunityAdvanced(rawScore, stats) {
    cleanupStage();
    var score = clamp(Math.round(rawScore), 0, 100);
    state.communityAdvancedRuns++;
    state.communityAdvancedBest = Math.max(state.communityAdvancedBest || 0, score);
    if (score >= 65) state.communityAdvancedClears++;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');

    var verdict = score >= 90 ? 'Jaksa Pembina Utama' : score >= 75 ? 'Pembina Handal' : score >= 55 ? 'Cukup' : 'Perlu Pendampingan';
    stageRoot.innerHTML =
      '<div class="result-panel">' +
        '<p class="result-kicker">Berkas Pengabdian II · Pembinaan Lanjutan</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">Kamu memilih program tepat pada ' + stats.programCorrect + ' dari ' + D.communityAdvanced.length + ' situasi dan langkah penanganan tepat pada ' + stats.followCorrect + ' dari ' + D.communityAdvanced.length + '. ' +
          (score >= 90
            ? 'Program yang tepat harus diikuti langkah yang menjaga korban dan prosedur.'
            : 'Tinjau kembali hubungan antara program bidang dan langkah penanganannya.') + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill good">Program <strong>' + stats.programCorrect + '</strong></span>' +
          '<span class="stat-pill good">Langkah <strong>' + stats.followCorrect + '</strong></span>' +
          '<span class="stat-pill ' + ((stats.programWrong + stats.followWrong) ? 'bad' : '') + '">Kurang tepat <strong>' + (stats.programWrong + stats.followWrong) + '</strong></span>' +
          '<span class="stat-pill">Rekor <strong>' + state.communityAdvancedBest + '/100</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="pa-res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="pa-res-retry" type="button">Ulangi</button>' +
          '<button class="btn btn-gold btn-small" id="pa-res-progress" type="button">Lencana &amp; Statistik</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(score);
    if (score >= 65) Sound.correct(); else Sound.stamp();
    if (score >= 90) confetti();

    document.getElementById('pa-res-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('pa-res-retry').onclick = function () { Sound.click(); startCommunityAdvanced(); };
    document.getElementById('pa-res-progress').onclick = function () { Sound.click(); openProgress(); };
  }

  /* ================================================================
     BERKAS DAKWAAN — RUANG SIDANG PENUNTUTAN
     ================================================================ */
  function trialUnlocked() {
    return state.scores[1] !== null;
  }

  function startTrial() {
    if (!trialUnlocked()) {
      toast('Selesaikan Tahap 2 untuk membukanya.', 'bad');
      return;
    }

    var items = shuffle(D.trials);
    var total = items.length;
    var duration = 210;
    var idx = 0, phase = 'charge';
    var totalPoints = 0, chargePoints = 0, evidencePoints = 0, rebuttalPoints = 0;
    var chargeCorrect = 0, evidenceCorrect = 0, evidenceWrong = 0, rebuttalCorrect = 0;
    var picked = {};
    var finished = false;
    var remaining = duration;
    var timer = null, advanceTimer = null;

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Berkas Dakwaan · Ruang Sidang Penuntutan</p>' +
          '<h1>Meja Penuntut</h1>' +
          '<p class="lede">Tiga berkas menanti. Pilih dakwaan yang tepat, ajukan empat alat bukti yang sah, lalu jawab eksepsi penasihat hukum.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Waktu', duration + 's', 'trial-time') +
          hudItem('Berkas', '1/' + total, 'trial-count') +
          hudItem('Skor', '0/300', 'trial-score') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="trial-timebar"><span id="trial-bar"></span></div>';

    var body =
      '<div class="trial-progress" id="trial-progress"></div>' +
      '<div class="report-zone">' +
        '<article class="report-card trial-case" id="trial-card"></article>' +
      '</div>' +
      '<div class="trial-zone" id="trial-zone"></div>';

    stageShell({ id: 'TD', role: 'Jaksa Penuntut', progress: 'Berkas Dakwaan' }, head, body);
    showScreen('screen-stage');

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (!(n >= 1 && n <= 3)) return;
      if (phase === 'charge' || phase === 'rebuttal') {
        ev.preventDefault();
        var btn = $$('#trial-zone .trial-option')[n - 1];
        if (btn) btn.click();
      }
    };

    function setStamp(text, good) {
      var stamp = document.getElementById('trial-stamp');
      if (!stamp) return;
      stamp.className = 'stamp ' + (good ? 'good ' : '') + 'show';
      stamp.textContent = text;
    }

    function updateScore() {
      var el = document.getElementById('trial-score');
      if (el) el.textContent = totalPoints + '/300';
    }

    function renderProgress() {
      var el = document.getElementById('trial-progress');
      if (!el) return;
      el.innerHTML = items.map(function (r, i) {
        var cls = i < idx ? 'is-done' : i === idx ? 'is-current' : '';
        return '<span class="trial-dot ' + cls + '" title="' + r.id + '">' + (i + 1) + '</span>';
      }).join('');
    }

    function renderCase() {
      var r = items[idx];
      phase = 'charge';
      picked = {};
      renderProgress();
      var card = document.getElementById('trial-card');
      card.className = 'report-card trial-case';
      card.innerHTML =
        '<div class="report-head"><span>Berkas Dakwaan</span><span>' + r.no + '</span></div>' +
        '<h2 class="report-title">' + r.title + '</h2>' +
        '<p class="report-text">' + r.facts + '</p>' +
        '<div class="report-foot"><span>' + r.unit + '</span><span>Berkas ' + (idx + 1) + ' dari ' + total + '</span></div>' +
        '<div class="stamp" id="trial-stamp"></div>';
      var countEl = document.getElementById('trial-count');
      if (countEl) countEl.textContent = (idx + 1) + '/' + total;
      updateScore();
      renderCharge(r);
    }

    function renderCharge(r) {
      var zone = document.getElementById('trial-zone');
      var ordered = shuffle(r.charges.map(function (o, i) { return { o: o, i: i }; }));
      zone.innerHTML =
        '<div class="trial-panel">' +
          '<p class="trial-kicker">Fase 1 · Dakwaan</p>' +
          '<p class="trial-prompt">' + r.chargePrompt + '</p>' +
          '<div class="trial-options">' + ordered.map(function (entry, pos) {
            return '<button class="trial-option" type="button" data-charge="' + entry.i + '">' +
              '<span class="trial-num">' + (pos + 1) + '</span>' +
              '<span>' + entry.o.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="trial-feedback" id="trial-feedback"></div>' +
          '<p class="trial-hint">Pilih satu dakwaan utama. Bisa juga tekan angka 1–3.</p>' +
        '</div>';
      $$('#trial-zone .trial-option').forEach(function (btn) {
        btn.addEventListener('click', function () { chooseCharge(r, parseInt(btn.dataset.charge, 10), btn); });
      });
    }

    function chooseCharge(r, index, btn) {
      if (phase !== 'charge' || finished) return;
      var opt = r.charges[index];
      if (!opt) return;
      phase = 'feedback';
      $$('#trial-zone .trial-option').forEach(function (o) { o.disabled = true; });
      if (opt.ok) {
        chargeCorrect++;
        chargePoints += 30;
        totalPoints += 30;
        btn.classList.add('is-ok');
        setStamp('Dakwaan Tepat', true);
        Sound.correct();
      } else {
        btn.classList.add('is-bad');
        $$('#trial-zone .trial-option').forEach(function (o) {
          if (r.charges[parseInt(o.dataset.charge, 10)].ok) o.classList.add('is-ok');
        });
        setStamp('Dakwaan Kurang Tepat', false);
        Sound.wrong();
      }
      document.getElementById('trial-feedback').innerHTML =
        '<p class="' + (opt.ok ? 'feedback-good' : 'feedback-bad') + '">' +
          (opt.ok ? 'Tepat. ' : 'Kurang tepat. ') + opt.why +
        '</p>';
      updateScore();
      advanceTimer = setTimeout(function () {
        phase = 'evidence';
        renderEvidence(r);
      }, 1600);
    }

    function renderEvidence(r) {
      phase = 'evidence';
      picked = {};
      var zone = document.getElementById('trial-zone');
      zone.innerHTML =
        '<div class="trial-panel">' +
          '<p class="trial-kicker">Fase 2 · Pembuktian</p>' +
          '<p class="trial-prompt">' + r.evidencePrompt + '</p>' +
          '<div class="evidence-grid">' + r.evidence.map(function (e, i) {
            return '<button class="evidence-option" type="button" data-ev="' + i + '">' +
              '<span class="evidence-box" aria-hidden="true"></span>' +
              '<span>' + e.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="evidence-foot">' +
            '<span id="evidence-count">0/' + r.evidenceNeed + ' dipilih</span>' +
            '<button class="btn btn-gold btn-small" id="trial-submit" type="button" disabled>Ajukan Bukti</button>' +
          '</div>' +
          '<div class="trial-feedback" id="trial-feedback"></div>' +
          '<p class="trial-hint">Pilih tepat ' + r.evidenceNeed + ' alat bukti. Bukti yang tidak sah akan mengurangi poin.</p>' +
        '</div>';
      $$('#trial-zone .evidence-option').forEach(function (btn) {
        btn.addEventListener('click', function () { toggleEvidence(r, parseInt(btn.dataset.ev, 10), btn); });
      });
      document.getElementById('trial-submit').onclick = function () { submitEvidence(r); };
    }

    function updateEvidenceUI(r) {
      var count = Object.keys(picked).length;
      var countEl = document.getElementById('evidence-count');
      var submit = document.getElementById('trial-submit');
      if (countEl) countEl.textContent = count + '/' + r.evidenceNeed + ' dipilih';
      if (submit) submit.disabled = count !== r.evidenceNeed;
    }

    function toggleEvidence(r, index, btn) {
      if (phase !== 'evidence' || finished) return;
      if (picked[index]) {
        delete picked[index];
        btn.classList.remove('is-picked');
      } else {
        if (Object.keys(picked).length >= r.evidenceNeed) {
          toast('Pilih tepat ' + r.evidenceNeed + ' alat bukti. Lepas satu pilihan terlebih dahulu.', 'bad');
          return;
        }
        picked[index] = true;
        btn.classList.add('is-picked');
      }
      updateEvidenceUI(r);
    }

    function submitEvidence(r) {
      if (phase !== 'evidence' || finished) return;
      if (Object.keys(picked).length !== r.evidenceNeed) {
        toast('Pilih tepat ' + r.evidenceNeed + ' alat bukti terlebih dahulu.', 'bad');
        return;
      }
      phase = 'feedback';
      var valid = 0, invalid = 0;
      $$('#trial-zone .evidence-option').forEach(function (btn, i) {
        btn.disabled = true;
        var e = r.evidence[i];
        if (picked[i]) {
          if (e.valid) { valid++; btn.classList.add('is-valid'); }
          else { invalid++; btn.classList.add('is-invalid'); }
        } else if (e.valid) {
          btn.classList.add('is-missing');
        }
      });
      evidenceCorrect += valid;
      evidenceWrong += invalid;
      var points = Math.max(0, valid * 10 - invalid * 5);
      evidencePoints += points;
      totalPoints += points;
      var good = valid >= r.evidenceNeed;
      setStamp(good ? 'Bukti Kuat' : 'Bukti Perlu Diuji', good);
      if (good) Sound.correct(); else Sound.wrong();
      document.getElementById('trial-feedback').innerHTML =
        '<p class="' + (good ? 'feedback-good' : 'feedback-bad') + '">' +
          valid + ' dari ' + r.evidenceNeed + ' bukti sah terpilih. ' +
          (invalid ? invalid + ' bukti tidak sah mengurangi poin. ' : '') +
          'Poin pembuktian: ' + points + '/40.' +
        '</p>';
      updateScore();
      advanceTimer = setTimeout(function () {
        phase = 'rebuttal';
        renderRebuttal(r);
      }, 1800);
    }

    function renderRebuttal(r) {
      phase = 'rebuttal';
      var zone = document.getElementById('trial-zone');
      var ordered = shuffle(r.rebuttals.map(function (o, i) { return { o: o, i: i }; }));
      zone.innerHTML =
        '<div class="trial-panel">' +
          '<p class="trial-kicker">Fase 3 · Replik</p>' +
          '<p class="trial-prompt">Eksepsi penasihat hukum: <em>' + r.objection + '</em></p>' +
          '<div class="trial-options">' + ordered.map(function (entry, pos) {
            return '<button class="trial-option" type="button" data-rebuttal="' + entry.i + '">' +
              '<span class="trial-num">' + (pos + 1) + '</span>' +
              '<span>' + entry.o.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="trial-feedback" id="trial-feedback"></div>' +
          '<p class="trial-hint">Pilih jawaban yang paling tepat secara hukum dan prosedur.</p>' +
        '</div>';
      $$('#trial-zone .trial-option').forEach(function (btn) {
        btn.addEventListener('click', function () { chooseRebuttal(r, parseInt(btn.dataset.rebuttal, 10), btn); });
      });
    }

    function chooseRebuttal(r, index, btn) {
      if (phase !== 'rebuttal' || finished) return;
      var opt = r.rebuttals[index];
      if (!opt) return;
      phase = 'feedback';
      $$('#trial-zone .trial-option').forEach(function (o) { o.disabled = true; });
      if (opt.ok) {
        rebuttalCorrect++;
        rebuttalPoints += 30;
        totalPoints += 30;
        btn.classList.add('is-ok');
        setStamp('Replik Tepat', true);
        Sound.correct();
      } else {
        btn.classList.add('is-bad');
        $$('#trial-zone .trial-option').forEach(function (o) {
          if (r.rebuttals[parseInt(o.dataset.rebuttal, 10)].ok) o.classList.add('is-ok');
        });
        setStamp('Replik Kurang Tepat', false);
        Sound.wrong();
      }
      document.getElementById('trial-feedback').innerHTML =
        '<p class="' + (opt.ok ? 'feedback-good' : 'feedback-bad') + '">' +
          (opt.ok ? 'Tepat. ' : 'Kurang tepat. ') + opt.why +
        '</p>';
      updateScore();
      advanceTimer = setTimeout(function () {
        if (idx + 1 >= total) { finish(); return; }
        idx++;
        renderCase();
      }, 1600);
    }

    function tick() {
      if (finished || phase === 'feedback' || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var timeEl = document.getElementById('trial-time');
      var bar = document.getElementById('trial-bar');
      var wrap = document.getElementById('trial-timebar');
      if (timeEl) timeEl.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(advanceTimer);
      finishTrial(totalPoints, {
        chargeCorrect: chargeCorrect,
        evidenceCorrect: evidenceCorrect,
        evidenceWrong: evidenceWrong,
        rebuttalCorrect: rebuttalCorrect,
        chargePoints: chargePoints,
        evidencePoints: evidencePoints,
        rebuttalPoints: rebuttalPoints,
        remaining: remaining
      });
    }

    timer = setInterval(tick, 100);
    updateTimer();
    renderCase();

    currentCleanup = function () {
      clearInterval(timer);
      clearTimeout(advanceTimer);
    };
  }

  function finishTrial(points, stats) {
    cleanupStage();
    var score = clamp(Math.round(points), 0, 300);
    state.trialRuns++;
    state.trialBest = Math.max(state.trialBest || 0, score);
    if (score >= 210) state.trialClears++;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');

    var verdict = score >= 270 ? 'Jaksa Penuntut Handal' : score >= 210 ? 'Penuntut Siap' : score >= 150 ? 'Cukup' : 'Perlu Latihan';
    stageRoot.innerHTML =
      '<div class="result-panel">' +
        '<p class="result-kicker">Berkas Dakwaan · Ruang Sidang Penuntutan</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 300</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">Kamu memenangkan dakwaan pada ' + stats.chargeCorrect + ' dari ' + D.trials.length + ' berkas, memilih ' + stats.evidenceCorrect + ' alat bukti sah, dan menjawab ' + stats.rebuttalCorrect + ' eksepsi dengan tepat. ' +
          (score >= 270
            ? 'Dakwaan yang rapi, bukti yang sah, dan replik yang terukur membuat penuntutan berdiri di atas prosedur.'
            : 'Periksa kembali hubungan antara pasal, alat bukti, dan jawaban atas eksepsi.') + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill good">Dakwaan <strong>' + stats.chargeCorrect + '/' + D.trials.length + '</strong></span>' +
          '<span class="stat-pill ' + (stats.evidenceWrong ? 'bad' : 'good') + '">Bukti <strong>' + stats.evidenceCorrect + '</strong></span>' +
          '<span class="stat-pill good">Replik <strong>' + stats.rebuttalCorrect + '/' + D.trials.length + '</strong></span>' +
          '<span class="stat-pill">Rekor <strong>' + state.trialBest + '/300</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="td-res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="td-res-retry" type="button">Ulangi</button>' +
          '<button class="btn btn-gold btn-small" id="td-res-progress" type="button">Lencana &amp; Statistik</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(score, 300);
    if (score >= 210) Sound.correct(); else Sound.stamp();
    if (score >= 270) confetti();

    document.getElementById('td-res-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('td-res-retry').onclick = function () { Sound.click(); startTrial(); };
    document.getElementById('td-res-progress').onclick = function () { Sound.click(); openProgress(); };
  }

  /* ================================================================
     TAHAP 2 — BERKAS PENUNTUTAN
     ================================================================ */
  function startStage2() {
    var meta = D.stages[1];
    var caseIndex = 0;
    var phase = 'evidence';
    var selected = {};
    var perCase = 100 / D.cases.length;
    var evMax = perCase / 2;
    var artMax = perCase / 2;
    var evScore = 0, artScore = 0;
    var locked = false;

    function dotsHtml() {
      var step = caseIndex * 2 + (phase === 'article' ? 1 : 0);
      var out = '';
      for (var i = 0; i < D.cases.length * 2; i++) {
        out += '<span class="' + (i < step ? 'done' : i === step ? 'on' : '') + '"></span>';
      }
      return out;
    }

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 2 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Pilih alat bukti yang sah, lalu tentukan pasal yang paling tepat untuk ' + D.cases.length + ' berkas. Berkas yang lemah bisa gugur di persidangan.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Berkas', (caseIndex + 1) + '/' + D.cases.length) +
          hudItem('Skor', Math.round(evScore + artScore), 's2-score') +
          hudItem('Langkah', (caseIndex * 2 + (phase === 'article' ? 2 : 1)) + '/' + (D.cases.length * 2)) +
        '</div>' +
      '</div>';
    }

    function render() {
      var c = D.cases[caseIndex];
      var body =
        '<div class="case-grid">' +
          '<aside class="panel brief">' +
            '<div class="brief-label"><span>Berkas Perkara</span><span class="brief-no">' + c.no + '</span></div>' +
            '<h2 class="brief-title">' + c.title + '</h2>' +
            '<p class="brief-facts">' + c.facts + '</p>' +
            '<span class="brief-tag">' + c.unit + '</span>' +
          '</aside>' +
          '<section class="panel">' +
            '<div class="step-dots">' + dotsHtml() + '</div>' +
            '<p class="section-label">' + (phase === 'evidence' ? 'Langkah 1 — Pilih alat bukti yang sah' : 'Langkah 2 — Tentukan pasal penuntutan') + '</p>' +
            '<div id="s2-body">' + (phase === 'evidence' ? evidenceHtml(c) : articleHtml(c)) + '</div>' +
            '<div id="s2-feedback" role="status" aria-live="polite"></div>' +
            '<div class="stage-actions" id="s2-actions"></div>' +
          '</section>' +
        '</div>';
      stageShell(meta, headHtml(), body);
      if (phase === 'evidence') bindEvidence();
      else bindArticle();
    }

    function evidenceHtml(c) {
      return '<div class="ev-list">' + c.evidence.map(function (e, i) {
        return '<button class="ev-item" type="button" data-i="' + i + '" aria-pressed="false">' +
          '<span class="ev-check">' + icon('check') + '</span>' +
          '<span class="ev-main">' + e.t + '</span>' +
        '</button>';
      }).join('') + '</div>';
    }

    function articleHtml(c) {
      return '<div class="article-list">' + c.articles.map(function (a, i) {
        return '<button class="article-opt" type="button" data-i="' + i + '" aria-pressed="false">' +
          '<span class="mark">' + 'ABC'.charAt(i) + '</span>' +
          '<span>' + a.t + '</span>' +
        '</button>';
      }).join('') + '</div>';
    }

    function bindEvidence() {
      $$('#s2-body .ev-item').forEach(function (el) {
        el.addEventListener('click', function () {
          if (locked) return;
          var i = el.dataset.i;
          if (selected[i]) delete selected[i]; else selected[i] = true;
          el.classList.toggle('selected');
          el.setAttribute('aria-pressed', selected[i] ? 'true' : 'false');
          Sound.click();
        });
      });
      var actions = document.getElementById('s2-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s2-submit" type="button">Periksa Berkas</button>';
      document.getElementById('s2-submit').onclick = evaluateEvidence;
    }

    function evaluateEvidence() {
      if (locked) return;
      locked = true;
      var c = D.cases[caseIndex];
      var validTotal = c.evidence.filter(function (e) { return e.valid; }).length;
      var pickedValid = 0, pickedInvalid = 0, missedValid = 0;

      $$('#s2-body .ev-item').forEach(function (el) {
        var i = +el.dataset.i;
        var e = c.evidence[i];
        var pick = !!selected[i];
        el.classList.add('locked');
        if (pick && e.valid) {
          pickedValid++;
          el.classList.add('correct');
          markEvidence(el, 'Sah', false);
        } else if (pick && !e.valid) {
          pickedInvalid++;
          el.classList.add('incorrect');
          markEvidence(el, 'Tidak sah', true);
        } else if (!pick && e.valid) {
          missedValid++;
          el.classList.add('missed');
          markEvidence(el, 'Terlewat', true);
        }
        if (pick || e.valid) appendWhy(el, e.why);
      });

      var pts = clamp(evMax * (pickedValid - pickedInvalid) / validTotal, 0, evMax);
      evScore += pts;
      var scoreEl = document.getElementById('s2-score');
      if (scoreEl) scoreEl.textContent = Math.round(evScore + artScore);
      var tone = pts >= evMax * 0.8 ? 'ok' : pts >= evMax * 0.4 ? '' : 'bad';
      var note = pickedInvalid > 0
        ? 'Ada alat bukti tidak sah yang ikut dimasukkan.'
        : missedValid > 0
          ? 'Masih ada alat bukti sah yang terlewat.'
          : 'Semua alat bukti sah berhasil dikumpulkan.';
      document.getElementById('s2-feedback').innerHTML =
        '<div class="feedback ' + tone + '"><strong>' + Math.round(pts) + ' / ' + Math.round(evMax) + ' poin.</strong> ' + note + '</div>';

      var actions = document.getElementById('s2-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s2-next" type="button">Lanjut ke Pasal</button>';
      document.getElementById('s2-next').onclick = function () {
        Sound.click();
        phase = 'article';
        selected = {};
        locked = false;
        render();
      };
      if (pts >= evMax * 0.8) Sound.correct(); else Sound.wrong();
    }

    function bindArticle() {
      $$('#s2-body .article-opt').forEach(function (el) {
        el.addEventListener('click', function () {
          if (locked) return;
          evaluateArticle(+el.dataset.i);
        });
      });
    }

    function evaluateArticle(pick) {
      if (locked) return;
      locked = true;
      var c = D.cases[caseIndex];
      var chosen = c.articles[pick];
      var ok = chosen.correct;
      var right = c.articles.filter(function (a) { return a.correct; })[0];

      $$('#s2-body .article-opt').forEach(function (el) {
        var i = +el.dataset.i;
        el.classList.add('locked');
        el.setAttribute('aria-pressed', i === pick ? 'true' : 'false');
        el.setAttribute('aria-disabled', 'true');
        if (c.articles[i].correct) el.classList.add('correct');
        if (i === pick && !c.articles[i].correct) el.classList.add('incorrect');
      });

      if (ok) { artScore += artMax; Sound.correct(); } else Sound.wrong();
      var scoreEl = document.getElementById('s2-score');
      if (scoreEl) scoreEl.textContent = Math.round(evScore + artScore);
      document.getElementById('s2-feedback').innerHTML =
        '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><strong>' +
        (ok ? 'Pasal tepat. +' + Math.round(artMax) + ' poin.' : 'Pasal kurang tepat.') + '</strong> ' + chosen.why +
        (ok ? '' : ' Pasal yang tepat: <strong>' + right.t + '</strong>.') + '</div>';

      var actions = document.getElementById('s2-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s2-next" type="button">' +
        (caseIndex < D.cases.length - 1 ? 'Berkas Berikutnya' : 'Selesaikan Tahap') + '</button>';
      document.getElementById('s2-next').onclick = function () {
        Sound.click();
        if (caseIndex < D.cases.length - 1) {
          caseIndex++;
          phase = 'evidence';
          selected = {};
          locked = false;
          render();
        } else {
          finish();
        }
      };
    }

    function finish() {
      cleanupStage();
      finishStage(1, evScore + artScore, [
        { label: 'Alat bukti', value: Math.round(evScore) + '/' + Math.round(evMax * D.cases.length), cls: evScore >= evMax * D.cases.length * 0.7 ? 'good' : evScore < evMax * D.cases.length * 0.4 ? 'bad' : '' },
        { label: 'Pasal', value: Math.round(artScore) + '/' + Math.round(artMax * D.cases.length), cls: artScore >= artMax * D.cases.length * 0.8 ? 'good' : artScore < artMax * D.cases.length * 0.5 ? 'bad' : '' },
        { label: 'Berkas', value: D.cases.length + '/' + D.cases.length }
      ], 'Berkas yang kuat dibangun dari alat bukti yang sah dan pasal yang tepat. Penuntut umum harus mampu membuktikan unsur pasal satu per satu di persidangan.');
    }

    render();
  }

  function markEvidence(el, text, bad) {
    var b = document.createElement('span');
    b.className = 'ev-badge' + (bad ? ' bad' : '');
    b.textContent = text;
    el.appendChild(b);
  }
  function appendWhy(el, why) {
    var main = el.querySelector('.ev-main');
    if (!main) return;
    var w = document.createElement('div');
    w.className = 'ev-why';
    w.textContent = why;
    main.appendChild(w);
  }

  /* ================================================================
     TAHAP 3 — RUANG SIDANG
     ================================================================ */
  function startQuizStage(cfg) {
    var meta = cfg.meta || D.stages[cfg.index];
    var questions = cfg.questions;
    var seconds = cfg.seconds;
    var p = cfg.prefix;
    var qIndex = 0, correctCount = 0;
    var answers = [];
    var remaining = seconds, timer = null;
    var locked = false, finished = false;
    var startedAt = Date.now();
    var gauntlet = !!cfg.lives;
    var maxLives = cfg.lives || 0;
    var lives = maxLives;
    var points = 0, streak = 0, maxStreak = 0;

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">' + (meta.eyebrow || ('Tahap ' + meta.id + ' · ' + meta.kicker)) + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">' + cfg.lede + '</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Soal', (qIndex + 1) + '/' + questions.length, p + '-count') +
          (gauntlet
            ? hudItem('Nyawa', lives + '/' + maxLives, p + '-lives')
            : hudItem('Benar', correctCount, p + '-correct')) +
          hudItem('Skor', gauntlet ? points : Math.round(correctCount / questions.length * 100), p + '-score') +
        '</div>' +
      '</div>';
    }

    function renderQuestion() {
      var q = questions[qIndex];
      var dots = questions.map(function (_, i) {
        var cls = answers[i] === true ? 'ok' : answers[i] === false ? 'no' : i === qIndex ? 'on' : '';
        return '<span class="' + cls + '"></span>';
      }).join('');

      var body =
        '<div class="q-meta">' +
          '<div class="q-dots" id="' + p + '-dots">' + dots + '</div>' +
          '<div class="q-timer" id="' + p + '-timer">' + seconds + 's</div>' +
        '</div>' +
        '<div class="court">' +
          '<div class="court-side"><div class="avatar">' + cfg.leftAvatar + '</div><span>' + cfg.leftLabel + '</span></div>' +
          '<div class="speech">' +
            '<span class="speaker">' + cfg.speaker + '</span>' +
            '<p>' + q.q + '</p>' +
            '<div class="verdict-stamp" id="' + p + '-stamp"></div>' +
          '</div>' +
          '<div class="court-side ' + (cfg.rightClass || 'ph') + '"><div class="avatar">' + cfg.rightAvatar + '</div><span>' + cfg.rightLabel + '</span></div>' +
        '</div>' +
        '<div class="quiz-options" id="' + p + '-opts">' + q.opts.map(function (o, i) {
          return '<button class="q-opt" type="button" data-i="' + i + '" aria-pressed="false">' +
            '<span class="key">' + (i + 1) + '</span><span>' + o.t + '</span>' +
          '</button>';
        }).join('') + '</div>' +
        '<div id="' + p + '-feedback" role="status" aria-live="polite"></div>' +
        '<div class="stage-actions" id="' + p + '-actions"></div>';

      stageShell(meta, headHtml(), body);
      $$('#' + p + '-opts .q-opt').forEach(function (el) {
        el.addEventListener('click', function () { answer(+el.dataset.i); });
      });
      remaining = seconds;
      updateTimer();
      startTimer();
    }

    function startTimer() {
      clearInterval(timer);
      timer = setInterval(function () {
        if (locked || finished || modalOpen()) return;
        remaining -= 0.1;
        if (remaining <= 0) {
          remaining = 0;
          updateTimer();
          answer(-1);
          return;
        }
        updateTimer();
      }, 100);
    }

    function updateTimer() {
      var el = document.getElementById(p + '-timer');
      if (!el) return;
      el.textContent = Math.ceil(remaining) + 's';
      el.classList.toggle('low', remaining <= Math.max(5, seconds * 0.35));
    }

    function answer(pick) {
      if (locked || finished) return;
      locked = true;
      clearInterval(timer);
      var q = questions[qIndex];
      var isCorrect = pick >= 0 && q.opts[pick].correct;
      answers[qIndex] = isCorrect;
      recordAnswer(q, cfg.area || (cfg.meta && cfg.meta.kicker) || 'Latihan', isCorrect);
      var earned = 0;
      if (isCorrect) {
        correctCount++;
        if (gauntlet) {
          streak++;
          maxStreak = Math.max(maxStreak, streak);
          earned = 100 + Math.round(remaining / seconds * 50) + Math.min(streak, 10) * 5;
          points += earned;
        }
        Sound.correct();
      } else {
        if (gauntlet) {
          lives--;
          streak = 0;
        }
        Sound.wrong();
      }

      $$('#' + p + '-opts .q-opt').forEach(function (el) {
        var i = +el.dataset.i;
        el.classList.add('locked');
        el.setAttribute('aria-pressed', i === pick ? 'true' : 'false');
        el.setAttribute('aria-disabled', 'true');
        if (q.opts[i].correct) el.classList.add('correct');
        else if (i === pick) el.classList.add('incorrect');
        else el.classList.add('dim');
      });

      var stamp = document.getElementById(p + '-stamp');
      var dot = document.querySelectorAll('#' + p + '-dots span')[qIndex];
      if (dot) dot.className = isCorrect ? 'ok' : 'no';
      if (isCorrect) {
        stamp.className = 'verdict-stamp show';
        stamp.textContent = cfg.stampOk;
      } else {
        stamp.className = 'verdict-stamp show bad';
        stamp.textContent = pick < 0 ? 'Waktu Habis' : cfg.stampBad;
      }
      if (stamp.parentNode) stamp.parentNode.classList.add('has-stamp');

      document.getElementById(p + '-feedback').innerHTML =
        '<div class="feedback ' + (isCorrect ? 'ok' : 'bad') + '"><strong>' +
        (isCorrect ? 'Tepat.' : pick < 0 ? 'Waktu habis.' : 'Belum tepat.') + '</strong> ' + q.why +
        (gauntlet && isCorrect ? ' <strong>+' + earned + ' poin.</strong>' : '') + '</div>';

      var livesEl = document.getElementById(p + '-lives');
      if (livesEl) livesEl.textContent = lives + '/' + maxLives;
      var correctEl = document.getElementById(p + '-correct');
      if (correctEl) correctEl.textContent = correctCount;
      document.getElementById(p + '-score').textContent = gauntlet ? points : Math.round(correctCount / questions.length * 100);

      var outOfLives = gauntlet && lives <= 0;
      var actions = document.getElementById(p + '-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="' + p + '-next" type="button">' +
        (outOfLives ? 'Lihat Hasil' : qIndex < questions.length - 1 ? 'Soal Berikutnya' : (cfg.finishLabel || (gauntlet ? 'Selesaikan Sidang' : 'Selesaikan Tahap'))) + '</button>';
      document.getElementById(p + '-next').onclick = function () {
        Sound.click();
        if (outOfLives) { finish(); return; }
        qIndex++;
        if (qIndex >= questions.length) { finish(); return; }
        locked = false;
        renderQuestion();
      };
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      var finalScore = gauntlet ? points : correctCount / questions.length * 100;
      var answered = qIndex + (locked ? 1 : 0);
      var elapsed = Math.min(seconds * questions.length, Math.round((Date.now() - startedAt) / 1000));
      if (cfg.onComplete) {
        cfg.onComplete({
          score: Math.round(finalScore),
          correct: correctCount,
          total: questions.length,
          elapsed: elapsed,
          lives: lives,
          maxLives: maxLives,
          maxStreak: maxStreak,
          completed: answered >= questions.length
        });
        return;
      }
      var good = correctCount >= Math.ceil(questions.length * 0.8);
      var bad = correctCount < Math.ceil(questions.length * 0.5);
      finishStage(cfg.index, finalScore, [
        { label: 'Jawaban benar', value: correctCount + '/' + questions.length, cls: good ? 'good' : bad ? 'bad' : '' },
        { label: 'Salah', value: (questions.length - correctCount), cls: correctCount < questions.length ? 'bad' : '' },
        { label: 'Skor', value: Math.round(finalScore) + '/100' }
      ], cfg.resultMessage);
    }

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= 4 && !locked) {
        ev.preventDefault();
        answer(n - 1);
      }
    };

    renderQuestion();

    currentCleanup = function () { clearInterval(timer); };
  }

  function startStage3() {
    startQuizStage({
      index: 2,
      area: 'Tugas & Fungsi',
      questions: D.quiz,
      seconds: 20,
      prefix: 's3',
      speaker: 'Penasihat Hukum',
      leftAvatar: 'JPU',
      leftLabel: 'Jaksa Penuntut Umum',
      rightAvatar: 'PH',
      rightLabel: 'Penasihat Hukum',
      stampOk: 'Bantahan Ditolak',
      stampBad: 'Bantahan Diterima',
      lede: 'Penasihat hukum menguji penguasaanmu tentang tugas, fungsi, dan asas kejaksaan. Jawab sebelum waktu habis.',
      resultMessage: 'Penguasaan tugas dan fungsi kejaksaan adalah fondasi penuntutan yang profesional. Jawaban benar menunjukkan kesiapanmu menghadapi bantahan di ruang sidang.'
    });
  }

  function startStage8() {
    startQuizStage({
      index: 7,
      area: 'Ujian Karier',
      questions: D.exam,
      seconds: 12,
      prefix: 's8',
      speaker: 'Ketua Majelis',
      leftAvatar: 'MAJ',
      leftLabel: 'Majelis Hakim',
      rightAvatar: 'JA',
      rightLabel: 'Jaksa Agung',
      rightClass: '',
      stampOk: 'Lulus',
      stampBad: 'Perlu Perbaikan',
      lede: 'Ujian akhir karier: dua puluh satu soal campuran dari seluruh jenjang. Waktu hanya dua belas detik per soal.',
      resultMessage: 'Sidang paripurna menguji penguasaan hukum, struktur kejaksaan, dan integritas kepemimpinan. Hasil ini melengkapi rapor kariermu sebagai Jaksa Agung RI.'
    });
  }

  /* ================================================================
     TAHAP 4 — EKSEKUSI & PEMULIHAN ASET
     ================================================================ */
  function startStage4() {
    var meta = D.stages[3];
    var cards = [];
    D.pairs.forEach(function (p, pi) {
      cards.push({ pair: pi, label: p.a, icon: p.ai });
      cards.push({ pair: pi, label: p.b, icon: p.bi });
    });
    cards = shuffle(cards);

    var first = null;
    var locked = false, finished = false;
    var matched = 0, mismatches = 0;
    var duration = 110, remaining = duration;
    var timer = null, finishTimer = null, unlockTimer = null;
    var startedAt = Date.now();

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 4 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Balik kartu dan cocokkan delapan pasangan putusan atau upaya hukum dengan tindakan eksekusi yang benar.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Pasangan', '0/' + D.pairs.length, 's4-pairs') +
          hudItem('Salah', '0', 's4-miss') +
          hudItem('Waktu', duration + 's', 's4-time') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="s4-timebar"><span id="s4-bar"></span></div>';

    var body =
      '<div class="memory-grid" id="mem-grid">' + cards.map(function (c, i) {
        return '<button class="mem-card" type="button" data-i="' + i + '" aria-label="Kartu ' + (i + 1) + ' tertutup">' +
          '<div class="mem-inner">' +
            '<div class="mem-face mem-back">' + icon('scale') + '<span class="mem-mark">Bukti</span></div>' +
            '<div class="mem-face mem-front">' + icon(c.icon, 'ic') + '<span class="mem-label">' + c.label + '</span></div>' +
          '</div>' +
        '</button>';
      }).join('') + '</div>' +
      '<div class="memory-foot"><span>Pasangan <strong id="mem-pairs">0</strong>/' + D.pairs.length + '</span><span>Salah cocok <strong id="mem-miss">0</strong></span><span>Waktu <strong id="mem-time">' + duration + 's</strong></span></div>';

    stageShell(meta, head, body);

    $$('#mem-grid .mem-card').forEach(function (el) {
      el.addEventListener('click', function () { flip(el); });
    });

    function flip(el) {
      if (locked || finished) return;
      if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
      el.classList.add('flipped');
      el.setAttribute('aria-label', 'Kartu ' + (+el.dataset.i + 1) + ' terbuka: ' + cards[+el.dataset.i].label);
      Sound.flip();

      if (first === null) {
        first = { el: el, i: +el.dataset.i };
        return;
      }

      var a = cards[first.i];
      var b = cards[+el.dataset.i];

      if (a.pair === b.pair) {
        matched++;
        first.el.classList.add('matched');
        el.classList.add('matched');
        first.el.setAttribute('aria-label', 'Kartu ' + (first.i + 1) + ' cocok: ' + a.label);
        el.setAttribute('aria-label', 'Kartu ' + (+el.dataset.i + 1) + ' cocok: ' + b.label);
        first = null;
        Sound.match();
        document.getElementById('s4-pairs').textContent = matched;
        document.getElementById('mem-pairs').textContent = matched;
        if (matched === D.pairs.length) { locked = true; finishTimer = setTimeout(finish, 700); }
      } else {
        mismatches++;
        document.getElementById('s4-miss').textContent = mismatches;
        document.getElementById('mem-miss').textContent = mismatches;
        locked = true;
        var f = first;
        first = null;
        el.classList.add('wrong');
        f.el.classList.add('wrong');
        Sound.wrong();
        unlockTimer = setTimeout(function () {
          if (finished) return;
          el.classList.remove('flipped', 'wrong');
          f.el.classList.remove('flipped', 'wrong');
          el.setAttribute('aria-label', 'Kartu ' + (+el.dataset.i + 1) + ' tertutup');
          f.el.setAttribute('aria-label', 'Kartu ' + (f.i + 1) + ' tertutup');
          locked = false;
        }, 850);
      }
    }

    function tick() {
      if (finished || locked || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var el = document.getElementById('s4-time');
      var bar = document.getElementById('s4-bar');
      var wrap = document.getElementById('s4-timebar');
      var mem = document.getElementById('mem-time');
      var label = Math.ceil(remaining) + 's';
      if (el) el.textContent = label;
      if (mem) mem.textContent = label;
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(unlockTimer);
      var elapsed = Math.min(duration, Math.round((Date.now() - startedAt) / 1000));
      var score = clamp(Math.round(matched / D.pairs.length * 100 - mismatches * 5), 0, 100);
      var pairsHtml = '<div class="mat-note" style="text-align:left">' +
        '<strong style="color:var(--gold-2)">Pasangan yang diuji</strong>' +
        '<ul class="help-list" style="margin-top:8px">' + D.pairs.map(function (p) {
          return '<li><strong>' + p.a + '</strong> → ' + p.b + '. ' + p.why + '</li>';
        }).join('') + '</ul></div>';
      finishStage(3, score, [
        { label: 'Pasangan', value: matched + '/' + D.pairs.length, cls: matched === D.pairs.length ? 'good' : '' },
        { label: 'Salah cocok', value: mismatches, cls: mismatches ? 'bad' : '' },
        { label: 'Waktu', value: elapsed + 's' }
      ], 'Eksekusi adalah pelaksanaan putusan yang telah berkekuatan hukum tetap. Pemulihan aset dan perampasan barang bukti merupakan bagian penting dari penegakan hukum.', pairsHtml);
    }

    timer = setInterval(tick, 100);
    updateTimer();

    currentCleanup = function () { clearInterval(timer); clearTimeout(finishTimer); clearTimeout(unlockTimer); };
  }

  /* ================================================================
     TAHAP 5 — REKONSTRUKSI ALUR PERKARA
     ================================================================ */
  function startStage5() {
    var meta = D.stages[4];
    var steps = D.order;
    var total = steps.length;
    var pool = shuffle(steps.map(function (s, i) { return { i: i, t: s.t }; }));
    var placed = 0, mistakes = 0;
    var duration = 90, remaining = duration;
    var timer = null, finishTimer = null, wrongTimer = null;
    var locked = false, finished = false;
    var startedAt = Date.now();

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 5 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Susun alur penanganan perkara pidana dari laporan masyarakat hingga eksekusi. Klik langkah berikutnya yang benar.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Langkah', '0/' + total, 's5-count') +
          hudItem('Salah urut', '0', 's5-miss') +
          hudItem('Waktu', duration + 's', 's5-time') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="s5-timebar"><span id="s5-bar"></span></div>';

    var body =
      '<div class="order-layout">' +
        '<section class="panel order-timeline">' +
          '<p class="section-label">Alur penanganan perkara</p>' +
          '<div class="order-slots" id="s5-slots">' + steps.map(function (_, i) {
            return '<div class="order-slot' + (i === 0 ? ' current' : '') + '" data-slot="' + i + '">' +
              '<span class="slot-num">' + (i + 1) + '</span>' +
              '<span class="slot-text">Menunggu langkah...</span>' +
            '</div>';
          }).join('') + '</div>' +
        '</section>' +
        '<section class="panel order-pool-panel">' +
          '<p class="section-label">Pilih langkah berikutnya</p>' +
          '<div class="order-pool" id="s5-pool">' + pool.map(function (s) {
            return '<button class="order-item" type="button" data-i="' + s.i + '">' +
              '<span class="order-dot"></span><span>' + s.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div id="s5-feedback" role="status" aria-live="polite"></div>' +
        '</section>' +
      '</div>';

    stageShell(meta, head, body);

    $$('#s5-pool .order-item').forEach(function (el) {
      el.addEventListener('click', function () { pick(el); });
    });

    function pick(el) {
      if (locked || finished) return;
      var i = +el.dataset.i;
      if (i === placed) {
        placed++;
        el.classList.add('used');
        el.disabled = true;
        var slot = document.querySelector('.order-slot[data-slot="' + (placed - 1) + '"]');
        if (slot) {
          slot.classList.remove('current');
          slot.classList.add('filled');
          slot.querySelector('.slot-text').textContent = steps[i].t;
        }
        var next = document.querySelector('.order-slot[data-slot="' + placed + '"]');
        if (next) next.classList.add('current');
        document.getElementById('s5-count').textContent = placed + '/' + total;
        document.getElementById('s5-feedback').innerHTML =
          '<div class="feedback ok"><strong>Langkah ' + placed + ' tepat.</strong> ' + steps[i].why + '</div>';
        Sound.correct();
        if (placed === total) { locked = true; finishTimer = setTimeout(finish, 700); }
      } else {
        mistakes++;
        document.getElementById('s5-miss').textContent = mistakes;
        el.classList.add('shake');
        setTimeout(function () { el.classList.remove('shake'); }, 420);
        Sound.wrong();
        document.getElementById('s5-feedback').innerHTML =
          '<div class="feedback bad"><strong>Belum tepat.</strong> Langkah itu belum menjadi urutan berikutnya. Perhatikan tahapan penanganan perkara.</div>';
        locked = true;
        clearTimeout(wrongTimer);
        wrongTimer = setTimeout(function () {
          if (finished) return;
          locked = false;
        }, 350);
      }
    }

    function tick() {
      if (finished || locked || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var el = document.getElementById('s5-time');
      var bar = document.getElementById('s5-bar');
      var wrap = document.getElementById('s5-timebar');
      if (el) el.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      clearTimeout(finishTimer);
      clearTimeout(wrongTimer);
      var elapsed = Math.min(duration, Math.round((Date.now() - startedAt) / 1000));
      var score = clamp(Math.round(100 * placed / total - mistakes * 6), 0, 100);
      var list = '<div class="mat-note" style="text-align:left">' +
        '<strong style="color:var(--gold-2)">Alur yang benar</strong>' +
        '<ol class="help-list" style="margin-top:8px">' + steps.map(function (s) {
          return '<li><strong>' + s.t + '</strong> — ' + s.why + '</li>';
        }).join('') + '</ol></div>';
      finishStage(4, score, [
        { label: 'Langkah', value: placed + '/' + total, cls: placed === total ? 'good' : '' },
        { label: 'Salah urut', value: mistakes, cls: mistakes ? 'bad' : '' },
        { label: 'Waktu', value: elapsed + 's' }
      ], 'Alur perkara yang benar menjaga legalitas dan akuntabilitas penanganan perkara. Setiap tahap memiliki konsekuensi hukum dan administrasi.', list);
    }

    timer = setInterval(tick, 100);
    updateTimer();

    currentCleanup = function () { clearInterval(timer); clearTimeout(finishTimer); clearTimeout(wrongTimer); };
  }

  /* ================================================================
     TAHAP 6 — AUDIT BERKAS
     ================================================================ */
  function startStage6() {
    var meta = D.stages[5];
    var dossierIndex = 0;
    var selected = {};
    var auditScore = 0;
    var completedDossiers = 0;
    var locked = false, finished = false;
    var duration = 85, remaining = duration;
    var timer = null;
    var startedAt = Date.now();

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 6 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Tandai pernyataan yang merupakan pelanggaran prosedur. Berkas yang bersih adalah fondasi penuntutan yang kuat.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Berkas', (dossierIndex + 1) + '/' + D.audits.length) +
          hudItem('Skor', Math.round(auditScore), 's6-score') +
          hudItem('Waktu', duration + 's', 's6-time') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="s6-timebar"><span id="s6-bar"></span></div>';
    }

    function dotsHtml() {
      var out = '';
      for (var i = 0; i < D.audits.length; i++) {
        out += '<span class="' + (i < dossierIndex ? 'done' : i === dossierIndex ? 'on' : '') + '"></span>';
      }
      return out;
    }

    function render() {
      var a = D.audits[dossierIndex];
      var body =
        '<div class="case-grid">' +
          '<aside class="panel brief">' +
            '<div class="brief-label"><span>Audit Kepatuhan</span><span class="brief-no">' + a.no + '</span></div>' +
            '<h2 class="brief-title">' + a.title + '</h2>' +
            '<p class="brief-facts">' + a.facts + '</p>' +
            '<span class="brief-tag">Pengawasan Internal</span>' +
          '</aside>' +
          '<section class="panel">' +
            '<div class="step-dots">' + dotsHtml() + '</div>' +
            '<p class="section-label">Tandai pernyataan yang melanggar prosedur</p>' +
            '<div id="s6-body"><div class="ev-list">' + a.items.map(function (item, i) {
              return '<button class="ev-item" type="button" data-i="' + i + '" aria-pressed="false">' +
                '<span class="ev-check">' + icon('check') + '</span>' +
                '<span class="ev-main">' + item.t + '</span>' +
              '</button>';
            }).join('') + '</div></div>' +
            '<div id="s6-feedback" role="status" aria-live="polite"></div>' +
            '<div class="stage-actions" id="s6-actions"></div>' +
          '</section>' +
        '</div>';

      stageShell(meta, headHtml(), body);
      bind();
    }

    function bind() {
      $$('#s6-body .ev-item').forEach(function (el) {
        el.addEventListener('click', function () {
          if (locked) return;
          var i = el.dataset.i;
          if (selected[i]) delete selected[i]; else selected[i] = true;
          el.classList.toggle('selected');
          el.setAttribute('aria-pressed', selected[i] ? 'true' : 'false');
          Sound.click();
        });
      });
      var actions = document.getElementById('s6-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s6-submit" type="button">Periksa Audit</button>';
      document.getElementById('s6-submit').onclick = evaluate;
    }

    function evaluate() {
      if (locked) return;
      locked = true;
      var a = D.audits[dossierIndex];
      var violations = a.items.filter(function (x) { return x.violation; }).length;
      var per = 50 / violations;
      var picked = 0, falsePos = 0;

      $$('#s6-body .ev-item').forEach(function (el) {
        var i = +el.dataset.i;
        var item = a.items[i];
        var pick = !!selected[i];
        el.classList.add('locked');
        if (pick && item.violation) {
          picked++;
          el.classList.add('correct');
          markEvidence(el, 'Pelanggaran', false);
        } else if (pick && !item.violation) {
          falsePos++;
          el.classList.add('incorrect');
          markEvidence(el, 'Bukan pelanggaran', true);
        } else if (!pick && item.violation) {
          el.classList.add('missed');
          markEvidence(el, 'Terlewat', true);
        }
        if (pick || item.violation) appendWhy(el, item.why);
      });

      var pts = clamp(per * (picked - falsePos), 0, 50);
      auditScore += pts;
      completedDossiers++;
      var scoreEl = document.getElementById('s6-score');
      if (scoreEl) scoreEl.textContent = Math.round(auditScore);
      var tone = pts >= 40 ? 'ok' : pts >= 20 ? '' : 'bad';
      var note = falsePos > 0
        ? 'Ada pernyataan sah yang ikut ditandai.'
        : picked < violations
          ? 'Masih ada pelanggaran yang terlewat.'
          : 'Semua pelanggaran berhasil ditandai.';
      document.getElementById('s6-feedback').innerHTML =
        '<div class="feedback ' + tone + '"><strong>' + Math.round(pts) + ' / 50 poin.</strong> ' + note + '</div>';

      var actions = document.getElementById('s6-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s6-next" type="button">' +
        (dossierIndex < D.audits.length - 1 ? 'Berkas Berikutnya' : 'Selesaikan Tahap') + '</button>';
      document.getElementById('s6-next').onclick = function () {
        Sound.click();
        if (dossierIndex < D.audits.length - 1) {
          dossierIndex++;
          selected = {};
          locked = false;
          render();
        } else {
          finish();
        }
      };
      if (pts >= 40) Sound.correct(); else Sound.wrong();
    }

    function tick() {
      if (finished || locked || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        finish();
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var el = document.getElementById('s6-time');
      var bar = document.getElementById('s6-bar');
      var wrap = document.getElementById('s6-timebar');
      if (el) el.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      var elapsed = Math.min(duration, Math.round((Date.now() - startedAt) / 1000));
      finishStage(5, auditScore, [
        { label: 'Berkas', value: completedDossiers + '/' + D.audits.length, cls: completedDossiers === D.audits.length ? 'good' : '' },
        { label: 'Skor audit', value: Math.round(auditScore) + '/100', cls: auditScore >= 70 ? 'good' : auditScore < 40 ? 'bad' : '' },
        { label: 'Waktu', value: elapsed + 's' }
      ], 'Audit berkas memastikan prosedur penanganan perkara dipatuhi. Pelanggaran sekecil apa pun dapat merusak alat bukti dan kepercayaan publik.');
    }

    timer = setInterval(tick, 100);
    updateTimer();
    render();

    currentCleanup = function () { clearInterval(timer); };
  }

  /* ================================================================
     TAHAP 7 — MANAJEMEN KRISIS
     ================================================================ */
  function startStage7() {
    var meta = D.stages[6];
    var index = 0;
    var correct = 0, wrong = 0;
    var answers = [];
    var remaining = 20, timer = null;
    var locked = false, finished = false;

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 7 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Empat situasi krisis, satu keputusan terbaik untuk setiap situasi. Jaga stabilitas dan integritas lembaga.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Krisis', (index + 1) + '/' + D.crisis.length, 's7-count') +
          hudItem('Skor', Math.round(correct / D.crisis.length * 100), 's7-score') +
          hudItem('Stabilitas', clamp(100 - wrong * 25, 0, 100) + '%', 's7-stability') +
        '</div>' +
      '</div>';
    }

    function render() {
      var c = D.crisis[index];
      var dots = D.crisis.map(function (_, i) {
        var cls = answers[i] === true ? 'ok' : answers[i] === false ? 'no' : i === index ? 'on' : '';
        return '<span class="' + cls + '"></span>';
      }).join('');

      var body =
        '<div class="q-meta">' +
          '<div class="q-dots" id="s7-dots">' + dots + '</div>' +
          '<div class="q-timer" id="s7-timer">20s</div>' +
        '</div>' +
        '<div class="crisis-board">' +
          '<div class="crisis-card">' +
            '<span class="crisis-severity">' + c.severity + '</span>' +
            '<h2>' + c.title + '</h2>' +
            '<p>' + c.text + '</p>' +
            '<div class="verdict-stamp" id="s7-stamp"></div>' +
          '</div>' +
          '<div class="crisis-meter-label"><span>Stabilitas lembaga</span><strong id="s7-meter-text">' + clamp(100 - wrong * 25, 0, 100) + '%</strong></div>' +
          '<div class="crisis-meter"><span id="s7-meter" style="width:' + clamp(100 - wrong * 25, 0, 100) + '%"></span></div>' +
          '<div class="quiz-options" id="s7-opts">' + c.opts.map(function (o, i) {
            return '<button class="q-opt" type="button" data-i="' + i + '" aria-pressed="false">' +
              '<span class="key">' + (i + 1) + '</span><span>' + o.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div id="s7-feedback" role="status" aria-live="polite"></div>' +
          '<div class="stage-actions" id="s7-actions"></div>' +
        '</div>';

      stageShell(meta, headHtml(), body);
      $$('#s7-opts .q-opt').forEach(function (el) {
        el.addEventListener('click', function () { answer(+el.dataset.i); });
      });
      remaining = 20;
      updateTimer();
      startTimer();
    }

    function startTimer() {
      clearInterval(timer);
      timer = setInterval(function () {
        if (locked || finished || modalOpen()) return;
        remaining -= 0.1;
        if (remaining <= 0) {
          remaining = 0;
          updateTimer();
          answer(-1);
          return;
        }
        updateTimer();
      }, 100);
    }

    function updateTimer() {
      var el = document.getElementById('s7-timer');
      if (!el) return;
      el.textContent = Math.ceil(remaining) + 's';
      el.classList.toggle('low', remaining <= 7);
    }

    function answer(pick) {
      if (locked || finished) return;
      locked = true;
      clearInterval(timer);
      var c = D.crisis[index];
      var isCorrect = pick >= 0 && c.opts[pick].correct;
      answers[index] = isCorrect;
      if (isCorrect) { correct++; Sound.correct(); } else { wrong++; Sound.wrong(); }

      $$('#s7-opts .q-opt').forEach(function (el) {
        var i = +el.dataset.i;
        el.classList.add('locked');
        el.setAttribute('aria-pressed', i === pick ? 'true' : 'false');
        el.setAttribute('aria-disabled', 'true');
        if (c.opts[i].correct) el.classList.add('correct');
        else if (i === pick) el.classList.add('incorrect');
        else el.classList.add('dim');
      });

      var stamp = document.getElementById('s7-stamp');
      stamp.className = 'verdict-stamp show' + (isCorrect ? '' : ' bad');
      stamp.textContent = isCorrect ? 'Keputusan Tepat' : 'Kurang Tepat';
      if (stamp.parentNode) stamp.parentNode.classList.add('has-stamp');

      var dot = document.querySelectorAll('#s7-dots span')[index];
      if (dot) dot.className = isCorrect ? 'ok' : 'no';
      var chosen = pick >= 0 ? c.opts[pick] : null;
      document.getElementById('s7-feedback').innerHTML =
        '<div class="feedback ' + (isCorrect ? 'ok' : 'bad') + '"><strong>' +
        (isCorrect ? 'Keputusan tepat.' : pick < 0 ? 'Waktu habis.' : 'Keputusan kurang tepat.') + '</strong> ' +
        (chosen ? chosen.why : 'Waktu habis sebelum keputusan diambil.') +
        (isCorrect ? '' : ' Pilihan terbaik: <strong>' + c.opts.filter(function (o) { return o.correct; })[0].t + '</strong>.') + '</div>';

      var stability = clamp(100 - wrong * 25, 0, 100);
      document.getElementById('s7-score').textContent = Math.round(correct / D.crisis.length * 100);
      document.getElementById('s7-stability').textContent = stability + '%';
      document.getElementById('s7-meter-text').textContent = stability + '%';
      document.getElementById('s7-meter').style.width = stability + '%';
      document.getElementById('s7-meter').className = stability >= 70 ? '' : stability >= 40 ? 'warn' : 'bad';

      var actions = document.getElementById('s7-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s7-next" type="button">' +
        (index < D.crisis.length - 1 ? 'Krisis Berikutnya' : 'Selesaikan Tahap') + '</button>';
      document.getElementById('s7-next').onclick = function () {
        Sound.click();
        index++;
        if (index >= D.crisis.length) { finish(); return; }
        locked = false;
        render();
      };
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      var score = correct / D.crisis.length * 100;
      var stability = clamp(100 - wrong * 25, 0, 100);
      finishStage(6, score, [
        { label: 'Krisis tertangani', value: correct + '/' + D.crisis.length, cls: correct === D.crisis.length ? 'good' : correct < 2 ? 'bad' : '' },
        { label: 'Stabilitas', value: stability + '%', cls: stability >= 70 ? 'good' : stability < 40 ? 'bad' : '' },
        { label: 'Skor', value: Math.round(score) + '/100' }
      ], 'Kepemimpinan krisis menuntut kecepatan, integritas, dan koordinasi. Keputusan yang tepat menjaga kepercayaan publik dan marwah lembaga.');
    }

    currentKeyHandler = function (ev) {
      var n = parseInt(ev.key, 10);
      if (n >= 1 && n <= 4 && !locked) {
        ev.preventDefault();
        answer(n - 1);
      }
    };

    render();

    currentCleanup = function () { clearInterval(timer); };
  }

  /* ================================================================
     TANTANGAN HARIAN
     ================================================================ */
  function seededRandom(seedStr) {
    var h = 2166136261;
    for (var i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    h = h >>> 0;
    return function () {
      h += 0x6D2B79F5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function seededShuffle(arr, rand) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function dailyQuestions() {
    var seen = {};
    var pool = D.quiz.concat(D.exam).filter(function (q) {
      if (seen[q.q]) return false;
      seen[q.q] = true;
      return true;
    });
    var rand = seededRandom(dateKey());
    return seededShuffle(pool, rand).slice(0, 6).map(function (q) {
      return { q: q.q, why: q.why, opts: seededShuffle(q.opts, rand) };
    });
  }

  function startDaily() {
    if (dailyDone()) {
      toast('Tantangan hari ini sudah selesai. Kembali besok untuk melanjutkan streak.', 'bad');
      return;
    }
    cleanupStage();
    showScreen('screen-stage');
    Sound.unlock();
    startQuizStage({
      meta: {
        role: 'Tantangan Harian',
        id: 'Harian',
        kicker: 'Misi Harian',
        title: 'Tantangan Harian',
        eyebrow: 'Tantangan Harian · Misi Harian',
        progress: '6 soal · 15 detik per soal'
      },
      area: 'Tantangan Harian',
      questions: dailyQuestions(),
      seconds: 15,
      prefix: 'sd',
      speaker: 'Penguji Harian',
      leftAvatar: 'ADH',
      leftLabel: 'Adhyaksa',
      rightAvatar: 'JA',
      rightLabel: 'Jaksa Agung',
      stampOk: 'Lulus',
      stampBad: 'Perlu Ulang',
      lede: 'Enam soal campuran dari seluruh jenjang. Waktu lima belas detik per soal; selesaikan untuk menjaga streak harianmu.',
      resultMessage: 'Tantangan harian menjaga ketajaman hukum dan disiplin belajar. Kembali besok untuk memperpanjang streak.',
      onComplete: finishDaily
    });
  }

  function finishDaily(result) {
    cleanupStage();
    recordDaily(result.score);
    var fresh = awardBadges();
    save();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');

    var verdict = result.score >= 85 ? 'Luar biasa' : result.score >= 65 ? 'Baik' : result.score >= 40 ? 'Cukup' : 'Perlu latihan lagi';
    stageRoot.innerHTML =
      '<div class="result-panel daily-result">' +
        '<p class="result-kicker">Tantangan Harian · ' + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + '</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">Tantangan hari ini selesai. Skor terbaik harianmu adalah <strong>' + (state.stats.bestDaily || 0) + '</strong>.</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill ' + (result.correct >= 5 ? 'good' : result.correct < 3 ? 'bad' : '') + '">Benar <strong>' + result.correct + '/' + result.total + '</strong></span>' +
          '<span class="stat-pill">Waktu <strong>' + result.elapsed + 's</strong></span>' +
          '<span class="stat-pill good">Streak <strong>' + streak + ' hari</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="daily-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="daily-progress" type="button">Lencana &amp; Statistik</button>' +
          '<button class="btn btn-gold btn-small" id="daily-glossary" type="button">Glosarium</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(result.score);
    if (result.score >= 85) { confetti(); Sound.fanfare(); } else if (result.score >= 65) Sound.correct(); else Sound.stamp();

    document.getElementById('daily-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('daily-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('daily-glossary').onclick = function () { Sound.click(); openGlossary(); };
  }

  /* ================================================================
     OPERASI KHUSUS
     ================================================================ */
  function startSpecial(caseIdx) {
    caseIdx = caseIdx || 0;
    if (!specialUnlocked(caseIdx)) {
      toast(caseIdx === 1
        ? 'Operasi Khusus II terbuka setelah Operasi Khusus I selesai.'
        : 'Operasi Khusus I terbuka setelah delapan tahap karier selesai.', 'bad');
      return;
    }
    var next = nextSpecialPhase(caseIdx);
    if (next <= 0) {
      var run = specialRun(caseIdx);
      run[0] = run[1] = run[2] = null;
      state.stats.opsPlays = (state.stats.opsPlays || 0) + 1;
      save();
      next = 0;
    }
    cleanupStage();
    showScreen('screen-stage');
    Sound.unlock();
    if (next === 0) startSpecialSelection(caseIdx, 0);
    else if (next === 1) startSpecialSelection(caseIdx, 1);
    else startSpecialQuiz(caseIdx);
  }

  function startSpecialSelection(caseIdx, index) {
    var data = specialCaseData(caseIdx);
    var first = index === 0;
    var items = first ? data.actions : data.evidence;
    var pick = first ? 4 : 6;
    var duration = first ? 80 : 100;
    var phaseLabel = first ? 'Penyelidikan' : 'Penyidikan';
    var kicker = first ? 'Intelijen & Penyelidikan' : 'Penyidikan & Barang Bukti';
    var lede = first
      ? (caseIdx === 1
        ? 'Pilih empat langkah pelacakan aset yang sah, terkoordinasi, dan dapat dipertanggungjawabkan.'
        : 'Pilih empat langkah pertama yang sah, proporsional, dan dapat dipertanggungjawabkan.')
      : (caseIdx === 1
        ? 'Pilih enam bukti aliran dana dan kepemilikan aset yang sah serta relevan.'
        : 'Pilih enam barang bukti yang sah dan relevan untuk membangun konstruksi perkara.');
    var meta = {
      role: 'Operasi Khusus ' + (caseIdx === 1 ? 'II' : 'I'),
      id: 'OPS',
      kicker: kicker,
      title: 'Fase ' + (index + 1) + ' · ' + phaseLabel,
      eyebrow: specialCaseLabel(caseIdx) + ' · Fase ' + (index + 1) + ' dari 3',
      progress: '<strong>Fase ' + (index + 1) + '</strong> dari 3 · ' + data.caseNo
    };
    var selected = {};
    var remaining = duration;
    var timer = null;
    var locked = false, finished = false;

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">' + specialCaseLabel(caseIdx) + ' · Fase ' + (index + 1) + ' dari 3</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">' + lede + '</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Dipilih', '0/' + pick, 'ops-sel') +
          hudItem('Fase', (index + 1) + '/3', 'ops-phase') +
          hudItem('Waktu', duration + 's', 'ops-time') +
        '</div>' +
      '</div>' +
      '<div class="timebar" id="ops-timebar"><span id="ops-bar"></span></div>';

    var dots = [0, 1, 2].map(function (i) {
      var cls = typeof specialRun(caseIdx)[i] === 'number' ? 'done' : i === index ? 'on' : '';
      return '<span class="' + cls + '"></span>';
    }).join('');

    var body =
      '<div class="case-grid special-grid">' +
        '<aside class="panel brief">' +
          '<div class="brief-label"><span>' + specialCaseLabel(caseIdx) + '</span><span class="brief-no">' + data.caseNo + '</span></div>' +
          '<h2 class="brief-title">' + data.brief + '</h2>' +
          '<p class="brief-facts">' + data.facts + '</p>' +
          '<span class="brief-tag">' + data.tag + '</span>' +
          '<p class="special-brief-note"><strong>Fase ' + (index + 1) + '.</strong> ' + lede + ' Kasus ini fiktif untuk edukasi.</p>' +
        '</aside>' +
        '<section class="panel">' +
          '<div class="step-dots">' + dots + '</div>' +
          '<p class="section-label">' + (first
            ? (caseIdx === 1 ? 'Pilih empat langkah pelacakan aset' : 'Pilih empat langkah penyelidikan')
            : (caseIdx === 1 ? 'Pilih enam bukti aliran dana' : 'Pilih enam barang bukti')) + '</p>' +
          '<div class="ev-list" id="ops-list">' + items.map(function (item, i) {
            return '<button class="ev-item" type="button" data-i="' + i + '" aria-pressed="false">' +
              '<span class="ev-check">' + icon('check') + '</span>' +
              '<span class="ev-main">' + item.t + '</span>' +
            '</button>';
          }).join('') + '</div>' +
          '<div class="stage-actions" id="ops-actions">' +
            '<button class="btn btn-gold btn-small" id="ops-submit" type="button" disabled>Periksa Pilihan</button>' +
          '</div>' +
        '</section>' +
      '</div>';

    stageShell(meta, head, body);

    function countSelected() {
      return Object.keys(selected).length;
    }

    function updateSelection() {
      var count = countSelected();
      var sel = document.getElementById('ops-sel');
      var btn = document.getElementById('ops-submit');
      if (sel) sel.textContent = count + '/' + pick;
      if (btn) btn.disabled = count !== pick;
    }

    $$('#ops-list .ev-item').forEach(function (el) {
      el.addEventListener('click', function () {
        if (locked || finished) return;
        var i = +el.dataset.i;
        if (selected[i]) {
          delete selected[i];
          el.classList.remove('selected');
          el.setAttribute('aria-pressed', 'false');
        } else {
          if (countSelected() >= pick) {
            toast('Pilih tepat ' + pick + ' item. Batalkan salah satu pilihan dulu.', 'bad');
            return;
          }
          selected[i] = true;
          el.classList.add('selected');
          el.setAttribute('aria-pressed', 'true');
        }
        Sound.click();
        updateSelection();
      });
    });

    document.getElementById('ops-submit').onclick = function () { evaluate(); };

    function evaluate(force) {
      if (locked || finished) return;
      if (!force && countSelected() !== pick) return;
      locked = true;
      finished = true;
      clearInterval(timer);
      var validPicked = 0, invalidPicked = 0;
      $$('#ops-list .ev-item').forEach(function (el) {
        var i = +el.dataset.i;
        var item = items[i];
        var chosen = !!selected[i];
        el.classList.add('locked');
        if (chosen && item.valid) {
          validPicked++;
          el.classList.add('correct');
          markEvidence(el, 'Sah', false);
        } else if (chosen && !item.valid) {
          invalidPicked++;
          el.classList.add('incorrect');
          markEvidence(el, 'Tidak sah', true);
        } else if (!chosen && item.valid) {
          el.classList.add('missed');
          markEvidence(el, 'Terlewat', true);
        }
        if (chosen || item.valid) appendWhy(el, item.why);
      });
      var score = clamp(Math.round((validPicked / pick) * 100 - invalidPicked * 20), 0, 100);
      var stats = [
        { label: 'Sah', value: validPicked + '/' + pick, cls: validPicked === pick ? 'good' : validPicked < pick / 2 ? 'bad' : '' },
        { label: 'Bermasalah', value: invalidPicked, cls: invalidPicked ? 'bad' : '' },
        { label: 'Skor', value: score + '/100' }
      ];
      if (score >= 85) Sound.correct(); else Sound.wrong();
      finishSpecialSelection(caseIdx, index, score, stats, phaseLabel);
    }

    function tick() {
      if (finished || modalOpen()) return;
      remaining -= 0.1;
      if (remaining <= 0) {
        remaining = 0;
        updateTimer();
        evaluate(true);
        return;
      }
      updateTimer();
    }

    function updateTimer() {
      var el = document.getElementById('ops-time');
      var bar = document.getElementById('ops-bar');
      var wrap = document.getElementById('ops-timebar');
      if (el) el.textContent = Math.ceil(remaining) + 's';
      if (bar) bar.style.width = (remaining / duration * 100) + '%';
      if (wrap) wrap.classList.toggle('low', remaining <= 20);
    }

    timer = setInterval(tick, 100);
    updateTimer();
    currentCleanup = function () { clearInterval(timer); };
  }

  function finishSpecialSelection(caseIdx, index, score, stats, phaseLabel) {
    cleanupStage();
    specialRun(caseIdx)[index] = score;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var nextIndex = index + 1;
    var verdict = score >= 85 ? 'Luar biasa' : score >= 65 ? 'Baik' : score >= 40 ? 'Cukup' : 'Perlu belajar lagi';
    stageRoot.innerHTML =
      '<div class="result-panel special-result">' +
        '<p class="result-kicker">' + specialCaseLabel(caseIdx) + ' · Fase ' + (index + 1) + ' dari 3 · ' + phaseLabel + '</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">Fase ' + phaseLabel + ' selesai. ' + (index === 0
          ? (caseIdx === 1 ? 'Pelacakan aset yang sah membuka jalan pemulihan kerugian negara.' : 'Langkah penyelidikan yang sah menjaga fondasi perkara tetap kuat.')
          : (caseIdx === 1 ? 'Bukti aliran dana dan kepemilikan aset menentukan kekuatan pembuktian TPPU.' : 'Barang bukti yang sah dan relevan menentukan kekuatan pembuktian di persidangan.')) + '</p>' +
        '<div class="result-stats">' + stats.map(function (s) {
          return '<span class="stat-pill ' + (s.cls || '') + '">' + s.label + ' <strong>' + s.value + '</strong></span>';
        }).join('') + '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="ops-res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="ops-res-retry" type="button">Ulangi Fase</button>' +
          '<button class="btn btn-gold btn-small" id="ops-res-next" type="button">' +
            (nextIndex === 1 ? 'Lanjut ke Fase 2' : 'Lanjut ke Fase 3') + '</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(score);
    if (score >= 65) Sound.correct(); else Sound.stamp();

    document.getElementById('ops-res-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('ops-res-retry').onclick = function () {
      Sound.click();
      specialRun(caseIdx)[index] = null;
      save();
      startSpecialSelection(caseIdx, index);
    };
    document.getElementById('ops-res-next').onclick = function () {
      Sound.click();
      if (nextIndex === 1) startSpecialSelection(caseIdx, 1);
      else startSpecialQuiz(caseIdx);
    };
  }

  function startSpecialQuiz(caseIdx) {
    var data = specialCaseData(caseIdx);
    startQuizStage({
      meta: {
        role: 'Operasi Khusus ' + (caseIdx === 1 ? 'II' : 'I'),
        id: 'OPS',
        kicker: 'Penuntutan & Pemulihan Aset',
        title: 'Fase 3 · Penuntutan',
        eyebrow: specialCaseLabel(caseIdx) + ' · Fase 3 dari 3',
        progress: '<strong>Fase 3</strong> dari 3 · ' + data.caseNo
      },
      questions: data.quiz,
      seconds: 20,
      prefix: caseIdx === 1 ? 'ops2q' : 'opsq',
      area: specialCaseLabel(caseIdx),
      speaker: 'Ketua Majelis',
      leftAvatar: 'JPU',
      leftLabel: 'Jaksa Penuntut Umum',
      rightAvatar: 'MAJ',
      rightLabel: 'Ketua Majelis',
      stampOk: 'Diterima',
      stampBad: 'Perlu Perbaikan',
      lede: caseIdx === 1
        ? 'Enam keputusan penuntutan TPPU dan pemulihan aset. Pertimbangkan pembuktian, hak tersangka, dan kerugian negara.'
        : 'Enam keputusan penuntutan dan pemulihan aset. Jawab dengan mempertimbangkan pembuktian, hak tersangka, dan kerugian negara.',
      resultMessage: 'Penuntutan yang profesional menyeimbangkan pembuktian, pemulihan kerugian negara, dan perlindungan hak.',
      onComplete: function (result) { finishSpecialQuiz(caseIdx, result); }
    });
  }

  function finishSpecialQuiz(caseIdx, result) {
    cleanupStage();
    specialRun(caseIdx)[2] = result.score;
    if (caseIdx === 1) state.special2Done = true;
    else state.special1Done = true;
    var total = specialTotal(caseIdx);
    if (caseIdx === 1) state.special2Best = Math.max(state.special2Best || 0, total);
    else {
      state.specialBest = Math.max(state.specialBest || 0, total);
      if (specialDone(0)) state.special2Unlocked = true;
    }
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var data = specialCaseData(caseIdx);
    var verdict = total >= 300 ? 'Sempurna' : total >= 240 ? 'Luar biasa' : total >= 180 ? 'Baik' : total >= 120 ? 'Cukup' : 'Perlu belajar lagi';
    var phaseNames = ['Penyelidikan', 'Penyidikan', 'Penuntutan'];
    var nextCaseBtn = caseIdx === 0 && !specialDone(1)
      ? '<button class="btn btn-gold btn-small" id="ops-final-next" type="button">Lanjut ke Operasi II</button>'
      : '';
    stageRoot.innerHTML =
      '<div class="result-panel special-result">' +
        '<p class="result-kicker">' + specialCaseLabel(caseIdx) + ' · Hasil Akhir</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 300</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">' + data.title + ' selesai. ' + (total >= 240
          ? (caseIdx === 1 ? 'Kamu membongkar aliran dana dan menjaga jalur pemulihan aset negara.' : 'Kamu menjaga integritas penyelidikan, kekuatan bukti, dan pemulihan kerugian negara.')
          : 'Setiap fase meninggalkan pelajaran tentang prosedur, pembuktian, dan akuntabilitas.') + '</p>' +
        '<div class="result-stats">' + specialRun(caseIdx).map(function (s, i) {
          return '<span class="stat-pill ' + (s >= 85 ? 'good' : s < 40 ? 'bad' : '') + '">' + phaseNames[i] + ' <strong>' + s + '</strong></span>';
        }).join('') + '<span class="stat-pill good">Total <strong>' + total + '/300</strong></span></div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="ops-final-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="ops-final-progress" type="button">Lencana &amp; Statistik</button>' +
          '<button class="btn btn-ghost btn-small" id="ops-final-report" type="button">Rapor Karier</button>' +
          nextCaseBtn +
          '<button class="btn ' + (caseIdx === 0 ? 'btn-ghost' : 'btn-gold') + ' btn-small" id="ops-final-retry" type="button">Ulangi Operasi</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(total, 300);
    if (total >= 240) { confetti(); Sound.fanfare(); } else if (total >= 180) Sound.correct(); else Sound.stamp();

    document.getElementById('ops-final-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('ops-final-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('ops-final-report').onclick = function () { Sound.click(); renderFinal(); };
    document.getElementById('ops-final-retry').onclick = function () { Sound.click(); startSpecial(caseIdx); };
    var nextCase = document.getElementById('ops-final-next');
    if (nextCase) nextCase.onclick = function () { Sound.click(); startSpecial(1); };
  }

  function gauntletPool() {
    var pool = D.quiz.concat(D.exam, D.special.quiz, D.special2.quiz);
    var seen = {};
    return pool.filter(function (q) {
      if (seen[q.q]) return false;
      seen[q.q] = true;
      return true;
    });
  }

  function startGauntlet() {
    if (!agungUnlocked()) {
      toast('Sidang Agung terbuka setelah kedua Operasi Khusus selesai.', 'bad');
      return;
    }
    state.gauntletRuns = (state.gauntletRuns || 0) + 1;
    save();
    cleanupStage();
    showScreen('screen-stage');
    Sound.unlock();
    startQuizStage({
      meta: {
        role: 'Sidang Agung',
        id: 'AGUNG',
        kicker: 'Ujian Ketahanan',
        title: 'Sidang Agung',
        eyebrow: 'Sidang Agung · Ujian Ketahanan',
        progress: '<strong>20 soal</strong> · 3 nyawa'
      },
      questions: shuffle(gauntletPool()).slice(0, 20),
      seconds: 12,
      prefix: 'agung',
      area: 'Sidang Agung',
      speaker: 'Ketua Majelis Agung',
      leftAvatar: 'JPU',
      leftLabel: 'Jaksa Penuntut Umum',
      rightAvatar: 'MA',
      rightLabel: 'Majelis Agung',
      rightClass: '',
      stampOk: 'Diterima',
      stampBad: 'Ditolak',
      lede: 'Dua puluh soal campuran dari seluruh perjalanan karier. Tiga nyawa, dua belas detik per soal. Jawaban cepat dan beruntun menambah poin.',
      resultMessage: 'Sidang Agung menguji ketahanan, kecepatan, dan ketepatan Adhyaksa.',
      lives: 3,
      onComplete: finishGauntlet
    });
  }

  function finishGauntlet(result) {
    cleanupStage();
    var best = Math.max(state.gauntletBest || 0, result.score);
    var isRecord = result.score > (state.gauntletBest || 0);
    state.gauntletBest = best;
    state.gauntletStreak = Math.max(state.gauntletStreak || 0, result.maxStreak || 0);
    if (result.completed) state.gauntletWins = (state.gauntletWins || 0) + 1;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var verdict = result.score >= 3500 ? 'Adhyaksa Agung' : result.score >= 2800 ? 'Luar biasa' : result.score >= 2000 ? 'Baik' : result.score >= 1200 ? 'Cukup' : 'Perlu ketajaman lagi';
    stageRoot.innerHTML =
      '<div class="result-panel special-result agung-result">' +
        '<p class="result-kicker">Sidang Agung · ' + (result.completed ? '20 soal selesai' : 'Nyawa habis') + '</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 4000</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">' + (result.completed
          ? 'Kamu bertahan sampai soal terakhir. ' + (isRecord ? 'Rekor baru tercatat.' : 'Rekor terbaikmu ' + best + '/4000.')
          : 'Nyawa habis sebelum soal terakhir. Pelajari pembahasan lalu coba lagi.') + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill ' + (result.correct >= 16 ? 'good' : result.correct < 10 ? 'bad' : '') + '">Benar <strong>' + result.correct + '/' + result.total + '</strong></span>' +
          '<span class="stat-pill ' + (result.lives > 0 ? 'good' : 'bad') + '">Nyawa <strong>' + result.lives + '/' + result.maxLives + '</strong></span>' +
          '<span class="stat-pill ' + (result.maxStreak >= 10 ? 'good' : '') + '">Streak <strong>' + result.maxStreak + '</strong></span>' +
          '<span class="stat-pill ' + (result.score >= 2800 ? 'good' : result.score < 1200 ? 'bad' : '') + '">Skor <strong>' + result.score + '/4000</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="agung-final-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="agung-final-progress" type="button">Lencana &amp; Statistik</button>' +
          '<button class="btn btn-ghost btn-small" id="agung-final-report" type="button">Rapor Karier</button>' +
          '<button class="btn btn-gold btn-small" id="agung-final-retry" type="button">Ulangi Sidang</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(result.score, 4000);
    if (result.score >= 2800) { confetti(); Sound.fanfare(); } else if (result.score >= 1600) Sound.correct(); else Sound.stamp();

    document.getElementById('agung-final-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('agung-final-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('agung-final-report').onclick = function () { Sound.click(); renderFinal(); };
    document.getElementById('agung-final-retry').onclick = function () { Sound.click(); startGauntlet(); };
  }

  function startBanding() {
    var weak = weakReviewItems();
    if (!weak.length) {
      toast('Berkas evaluasi sudah bersih. Tidak ada soal untuk dibanding.', 'good');
      return;
    }
    state.bandingRuns = (state.bandingRuns || 0) + 1;
    save();
    if (modalEl && modalEl.open) closeModal();
    cleanupStage();
    showScreen('screen-stage');
    Sound.unlock();
    var chosen = shuffle(weak).slice(0, 10);
    startQuizStage({
      meta: {
        role: 'Sidang Banding',
        id: 'BANDING',
        kicker: 'Evaluasi Berkas',
        title: 'Sidang Banding',
        eyebrow: 'Sidang Banding · Evaluasi Berkas',
        progress: '<strong>' + chosen.length + ' soal</strong> · 15 detik'
      },
      questions: chosen,
      seconds: 15,
      prefix: 'banding',
      area: 'Sidang Banding',
      speaker: 'Ketua Majelis Banding',
      leftAvatar: 'JPU',
      leftLabel: 'Jaksa Penuntut Umum',
      rightAvatar: 'MA',
      rightLabel: 'Majelis Banding',
      stampOk: 'Banding Diterima',
      stampBad: 'Banding Ditolak',
      lede: 'Soal-soal ini diambil dari Berkas Evaluasi, yaitu pertanyaan yang jawaban terakhirmu belum tepat. Jawab dengan tenang untuk menutup berkas.',
      resultMessage: 'Sidang Banding menguji apakah pembahasan sebelumnya sudah benar-benar dipahami.',
      finishLabel: 'Selesaikan Banding',
      onComplete: finishBanding
    });
  }

  function finishBanding(result) {
    cleanupStage();
    var remaining = weakReviewItems().length;
    state.bandingDone = (state.bandingDone || 0) + 1;
    if (!remaining) state.bandingClears = (state.bandingClears || 0) + 1;
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var clean = !remaining;
    var verdict = clean ? 'Berkas Bersih' : result.score >= 85 ? 'Banding Kuat' : result.score >= 60 ? 'Cukup' : 'Perlu Ditinjau';
    stageRoot.innerHTML =
      '<div class="result-panel banding-result">' +
        '<p class="result-kicker">Sidang Banding · Berkas Diperbarui</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">' + (clean
          ? 'Semua soal yang pernah salah sudah dituntaskan. Berkas evaluasi bersih.'
          : remaining + ' soal masih perlu ditinjau. Buka Berkas Evaluasi untuk melihat catatannya.') + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill ' + (result.correct >= Math.ceil(result.total * 0.8) ? 'good' : result.correct < Math.ceil(result.total * 0.5) ? 'bad' : '') + '">Benar <strong>' + result.correct + '/' + result.total + '</strong></span>' +
          '<span class="stat-pill">Salah <strong>' + (result.total - result.correct) + '</strong></span>' +
          '<span class="stat-pill ' + (remaining ? 'bad' : 'good') + '">Sisa <strong>' + remaining + '</strong></span>' +
          '<span class="stat-pill ' + (result.score >= 80 ? 'good' : result.score < 40 ? 'bad' : '') + '">Akurasi <strong>' + result.score + '%</strong></span>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="banding-final-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="banding-final-progress" type="button">Lencana &amp; Statistik</button>' +
          '<button class="btn btn-ghost btn-small" id="banding-final-report" type="button">Rapor Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="banding-final-review" type="button">Buka Berkas</button>' +
          (remaining ? '<button class="btn btn-gold btn-small" id="banding-final-retry" type="button">Lanjut Banding</button>' : '') +
        '</div>' +
      '</div>';

    animateScoreRing(result.score, 100);
    if (clean) { confetti(); Sound.fanfare(); } else if (result.score >= 60) Sound.correct(); else Sound.stamp();

    document.getElementById('banding-final-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('banding-final-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('banding-final-report').onclick = function () { Sound.click(); renderFinal(); };
    document.getElementById('banding-final-review').onclick = function () { Sound.click(); openReview(); };
    var retry = document.getElementById('banding-final-retry');
    if (retry) retry.onclick = function () { Sound.click(); startBanding(); };
  }

  function startAreaPractice(areaId) {
    var area = D.areas.filter(function (a) { return a.id === areaId; })[0];
    if (!area) { toast('Area latihan tidak ditemukan.', 'bad'); return; }
    var pool = areaQuestions(area.id);
    if (!pool.length) { toast('Belum ada soal untuk area ini.', 'bad'); return; }
    state.practiceRuns = (state.practiceRuns || 0) + 1;
    save();
    if (modalEl && modalEl.open) closeModal();
    cleanupStage();
    showScreen('screen-stage');
    Sound.unlock();
    var chosen = shuffle(pool).slice(0, 6);
    startQuizStage({
      meta: {
        role: 'Latihan Terarah',
        id: 'LATIH',
        kicker: 'Peta Kompetensi',
        title: 'Latihan Terarah',
        eyebrow: area.name + ' · Latihan Terarah',
        progress: '<strong>' + chosen.length + ' soal</strong> · 20 detik'
      },
      questions: chosen,
      seconds: 20,
      prefix: 'latih',
      area: area.id,
      speaker: 'Pelatih Kompetensi',
      leftAvatar: 'JPU',
      leftLabel: 'Jaksa Penuntut Umum',
      rightAvatar: 'PEL',
      rightLabel: 'Pelatih',
      stampOk: 'Tepat',
      stampBad: 'Perbaiki',
      lede: 'Latihan terarah untuk ' + area.name.toLowerCase() + '. Fokus pada pemahaman, bukan sekadar mengejar skor.',
      resultMessage: 'Latihan Terarah memperkuat area yang paling perlu diasah.',
      finishLabel: 'Selesaikan Latihan',
      onComplete: function (result) { finishAreaPractice(area.id, result); }
    });
  }

  function finishAreaPractice(areaId, result) {
    cleanupStage();
    state.practiceDone = (state.practiceDone || 0) + 1;
    state.practiceBest = Math.max(state.practiceBest || 0, result.score);
    save();
    var fresh = awardBadges();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
    var area = D.areas.filter(function (a) { return a.id === areaId; })[0] || { name: areaId };
    var stats = areaStats(areaId);
    var remainingText = stats.weak
      ? stats.weak + ' soal area ini masih masuk Berkas Evaluasi. Tinjau pembahasannya sebelum mengulang.'
      : stats.coverage < 100
        ? 'Sesi ini bersih. ' + (stats.total - stats.attempted) + ' soal area ini belum tercatat; lanjutkan latihan untuk cakupan penuh.'
        : 'Seluruh soal area ini bersih. Pertahankan pemahamanmu.';
    var verdict = result.score === 100 ? 'Sempurna' : result.score >= 80 ? 'Latihan Kuat' : result.score >= 60 ? 'Cukup' : 'Perlu Ulang';
    stageRoot.innerHTML =
      '<div class="result-panel practice-result">' +
        '<p class="result-kicker">Latihan Terarah · ' + area.name + '</p>' +
        '<div class="score-ring" id="score-ring" style="--p:0">' +
          '<div class="ring-inner"><strong id="ring-num">0</strong><span>dari 100</span></div>' +
        '</div>' +
        '<h2 class="result-title">' + verdict + '</h2>' +
        '<p class="result-sub">' + remainingText + '</p>' +
        '<div class="result-stats">' +
          '<span class="stat-pill ' + (result.correct >= Math.ceil(result.total * 0.8) ? 'good' : result.correct < Math.ceil(result.total * 0.5) ? 'bad' : '') + '">Benar <strong>' + result.correct + '/' + result.total + '</strong></span>' +
          '<span class="stat-pill">Salah <strong>' + (result.total - result.correct) + '</strong></span>' +
          '<span class="stat-pill ' + (result.score >= 80 ? 'good' : result.score < 40 ? 'bad' : '') + '">Akurasi <strong>' + result.score + '%</strong></span>' +
          '<span class="stat-pill">Cakupan <strong>' + stats.coverage + '%</strong></span>' +
        '</div>' +
        '<div class="practice-mastery">' +
          '<div class="practice-mastery-head"><span>Penguasaan ' + area.name + '</span><strong class="' + stats.levelClass + '">' + stats.level + '</strong></div>' +
          '<div class="competency-bar"><span style="width:' + stats.bar + '%"></span></div>' +
          '<p>' + stats.attempted + '/' + stats.total + ' soal tercatat · ' + stats.weak + ' belum tuntas · akurasi ' + stats.accuracy + '%</p>' +
        '</div>' +
        resultBadgesHtml(fresh) +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="latih-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="latih-progress" type="button">Peta Kompetensi</button>' +
          '<button class="btn btn-ghost btn-small" id="latih-review" type="button">Buka Berkas</button>' +
          '<button class="btn btn-gold btn-small" id="latih-retry" type="button">Latih Lagi</button>' +
        '</div>' +
      '</div>';

    animateScoreRing(result.score, 100);
    if (result.score === 100) { confetti(); Sound.fanfare(); } else if (result.score >= 60) Sound.correct(); else Sound.stamp();

    document.getElementById('latih-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('latih-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('latih-review').onclick = function () { Sound.click(); openReview(); };
    document.getElementById('latih-retry').onclick = function () { Sound.click(); startAreaPractice(areaId); };
  }

  function openReview() {
    var weak = weakReviewItems(), summary = reviewSummary();
    var rows = weak.length
      ? weak.map(function (item) {
        var rec = state.review[item.q];
        var correct = item.opts.filter(function (o) { return o.correct; })[0];
        return '<div class="review-row">' +
          '<div class="review-row-top"><span class="review-area">' + item.area + '</span>' +
          '<span class="review-meta">Salah ' + rec.wrong + '× · Benar ' + rec.right + '×</span></div>' +
          '<p>' + item.q + '</p>' +
          '<details class="review-details"><summary>Lihat pembahasan</summary>' +
            '<p><strong>Jawaban tepat:</strong> ' + (correct ? correct.t : '—') + '</p>' +
            '<p>' + item.why + '</p>' +
          '</details>' +
        '</div>';
      }).join('')
      : '<div class="review-empty">' + (summary.attempted
        ? 'Semua soal yang pernah salah sudah dituntaskan. Pertahankan ketajamanmu.'
        : 'Belum ada jawaban kuis yang tercatat. Mainkan tahap kuis untuk membuka berkas evaluasi.') + '</div>';
    openModal(
      '<h2>Berkas Evaluasi</h2>' +
      '<p class="modal-lede">Catatan ini dibuat dari jawaban kuis di seluruh mode. Soal yang jawaban terakhirmu belum tepat masuk ke berkas banding; maksimal sepuluh soal per sesi.</p>' +
      '<div class="review-summary">' +
        '<div class="review-stat"><span>Soal dicatat</span><strong>' + summary.attempted + '/' + summary.total + '</strong></div>' +
        '<div class="review-stat ' + (summary.weak ? 'bad' : 'good') + '"><span>Belum tuntas</span><strong>' + summary.weak + '</strong></div>' +
        '<div class="review-stat"><span>Akurasi</span><strong>' + (summary.attempted ? summary.accuracy + '%' : '—') + '</strong></div>' +
      '</div>' +
      '<div class="review-list">' + rows + '</div>' +
      '<div class="result-actions" style="justify-content:flex-start">' +
        (weak.length ? '<button class="btn btn-gold btn-small" id="review-start" type="button">Mulai Sidang Banding</button>' : '') +
        '<button class="btn btn-ghost btn-small" id="review-close" type="button">Tutup</button>' +
      '</div>'
    );
    document.getElementById('review-close').onclick = closeModal;
    var start = document.getElementById('review-start');
    if (start) start.onclick = function () { Sound.click(); closeModal(); startBanding(); };
  }

  function reviewCardHtml() {
    var summary = reviewSummary();
    var label = summary.weak ? 'Perlu Ditinjau' : summary.attempted ? 'Bersih' : 'Belum Ada';
    var note = !summary.attempted
      ? 'Belum ada jawaban kuis yang tercatat.'
      : summary.weak
        ? 'Salah ' + summary.wrong + '× · akurasi ' + summary.accuracy + '%.'
        : 'Semua soal yang pernah salah sudah tuntas. Akurasi ' + summary.accuracy + '%.';
    return '<div class="special-card review-card">' +
      '<div class="special-main">' +
        '<div class="special-seal">' + icon('folder') + '</div>' +
        '<div class="special-copy">' +
          '<p class="eyebrow">Berkas Evaluasi · Pembelajaran</p>' +
          '<h2>Sidang Banding</h2>' +
          '<p class="special-desc">Tinjau kembali soal yang jawaban terakhirmu belum tepat, lalu tuntaskan lewat sesi banding.</p>' +
        '</div>' +
        '<div class="special-score"><strong>' + summary.weak + '</strong><span>dari ' + summary.total + ' soal</span><em>' + label + '</em></div>' +
      '</div>' +
      '<div class="special-foot">' +
        '<span class="special-note">' + note + '</span>' +
        '<button class="btn btn-gold btn-small" id="map-review" type="button">' + (summary.weak ? 'Buka Berkas' : 'Lihat Berkas') + '</button>' +
      '</div>' +
    '</div>';
  }

  /* ================================================================
     PETA KARIER & RAPOR
     ================================================================ */
  function lockedCardHtml(note) {
    return '<div class="special-card is-locked"><div class="special-main"><div class="special-seal">?</div>' +
      '<div class="special-copy"><p class="eyebrow">Terkunci</p><h2>Belum terungkap</h2><p>' + note + '</p></div></div></div>';
  }

  function specialCardHtml(caseIdx) {
    var data = specialCaseData(caseIdx);
    var run = specialRun(caseIdx);
    var unlocked = specialUnlocked(caseIdx);
    var record = specialDone(caseIdx);
    var next = nextSpecialPhase(caseIdx);
    var total = specialTotal(caseIdx);
    var any = run.some(function (v) { return typeof v === 'number'; });
    var complete = record && run.every(function (v) { return typeof v === 'number'; });
    var replaying = record && any && next > 0;
    var done = record && (!any || complete);
    var best = specialBestFor(caseIdx);
    var shownTotal = done ? Math.max(total, best) : total;
    var phaseNames = ['Penyelidikan', 'Penyidikan', 'Penuntutan'];
    var phases = [0, 1, 2].map(function (i) {
      var scored = typeof run[i] === 'number';
      var active = unlocked && !scored && i === next;
      return '<div class="special-phase ' + (scored ? 'done' : active ? 'active' : 'locked') + '">' +
        '<span>Fase ' + (i + 1) + '</span>' +
        '<strong>' + phaseNames[i] + '</strong>' +
        '<em>' + (scored ? run[i] : '—') + '</em>' +
      '</div>';
    }).join('');
    var note = !unlocked
      ? (caseIdx === 1
        ? 'Selesaikan Operasi Khusus I untuk membuka kasus TPPU.'
        : 'Kelanjutannya terbuka setelah semua tahap inti selesai.')
      : replaying
        ? 'Replay Operasi ' + (caseIdx === 1 ? 'II' : 'I') + ' · lanjut fase ' + (next + 1) + '. Rekor ' + best + '/300.'
        : done
          ? 'Kasus tuntas. Rekor ' + shownTotal + '/300.'
          : next === 0
            ? (caseIdx === 1
              ? 'Tiga fase, 300 poin. Lacak aliran dana dan aset.'
              : 'Tiga fase, 300 poin. Mulai dari penyelidikan intelijen.')
            : 'Lanjutkan dari fase ' + (next + 1) + ' tanpa mengulang fase sebelumnya.';
    var btn = !unlocked
      ? '<button class="btn btn-ghost btn-small" type="button" disabled>Terkunci</button>'
      : '<button class="btn ' + (done ? 'btn-ghost' : 'btn-gold') + ' btn-small" id="map-special-' + caseIdx + '" type="button">' +
        (replaying ? 'Lanjutkan Fase ' + (next + 1) : done ? 'Ulangi Operasi' : next === 0 ? 'Mulai Operasi' : 'Lanjutkan Fase ' + (next + 1)) + '</button>';

    if (!unlocked) return caseIdx === 0 ? lockedCardHtml(note) : '';

    return '<div class="special-card ' + (caseIdx === 1 ? 'case-two ' : '') + (done ? 'is-done' : '') + '">' +
      '<div class="special-main">' +
        '<div class="special-seal">' + icon(caseIdx === 1 ? 'search' : 'shield') + '</div>' +
        '<div class="special-copy">' +
          '<p class="eyebrow">' + specialCaseLabel(caseIdx) + ' · ' + (caseIdx === 1 ? 'TPPU' : 'Korupsi') + '</p>' +
          '<h2>' + data.title + '</h2>' +
          '<p>' + data.brief + '. ' + data.facts + '</p>' +
        '</div>' +
        '<div class="special-score">' +
          '<strong>' + (unlocked ? shownTotal : '—') + '</strong>' +
          '<span>/ 300</span>' +
          '<em>' + (done ? 'Selesai' : !unlocked ? 'Terkunci' : any ? 'Berjalan' : 'Siap') + '</em>' +
        '</div>' +
      '</div>' +
      '<div class="special-phases">' + phases + '</div>' +
      '<div class="special-foot">' +
        '<span class="special-note">' + note + '</span>' +
        btn +
      '</div>' +
    '</div>';
  }

  function agungCardHtml() {
    var unlocked = agungUnlocked();
    var best = state.gauntletBest || 0;
    var runs = state.gauntletRuns || 0;
    var streak = state.gauntletStreak || 0;
    var note = !unlocked
      ? 'Selesaikan kedua Operasi Khusus untuk membuka Sidang Agung.'
      : best
        ? 'Rekor ' + best + '/4000 · Streak terbaik ' + streak + ' · ' + runs + ' sesi.'
        : 'Dua puluh soal, tiga nyawa. Jawab cepat dan beruntun untuk skor tinggi.';
    var btn = !unlocked
      ? '<button class="btn btn-ghost btn-small" type="button" disabled>Terkunci</button>'
      : '<button class="btn btn-gold btn-small" id="map-agung" type="button">' + (best ? 'Ulangi Sidang' : 'Mulai Sidang') + '</button>';

    if (!unlocked) return '';

    return '<div class="special-card agung-card">' +
      '<div class="special-main">' +
        '<div class="special-seal">' + icon('gavel') + '</div>' +
        '<div class="special-copy">' +
          '<p class="eyebrow">Sidang Agung · Ujian Ketahanan</p>' +
          '<h2>Sidang Agung</h2>' +
          '<p>Ujian ketahanan Adhyaksa. Dua puluh soal acak dari seluruh perjalanan karier, tiga nyawa, dan dua belas detik per soal.</p>' +
        '</div>' +
        '<div class="special-score">' +
          '<strong>' + (unlocked && best ? best : '—') + '</strong>' +
          '<span>/ 4000</span>' +
          '<em>' + (!unlocked ? 'Terkunci' : best ? 'Rekor' : 'Siap') + '</em>' +
        '</div>' +
      '</div>' +
      '<div class="special-foot">' +
        '<span class="special-note">' + note + '</span>' +
        btn +
      '</div>' +
    '</div>';
  }

  function nextStepHtml() {
    var n = nextStageToPlay();
    if (!n) {
      return '<div class="next-step-card is-done">' +
        '<div><p class="eyebrow">Jalur karier</p><h2>Semua tahap inti selesai</h2><p>Buka rapor karier, atau eksplor mode tambahan saat sudah siap.</p></div>' +
        '<button class="btn btn-gold btn-small" id="map-next" type="button">Lihat Rapor</button>' +
      '</div>';
    }
    var s = D.stages[n - 1];
    return '<div class="next-step-card">' +
      '<div><p class="eyebrow">Langkah berikutnya</p><h2>Tahap ' + s.id + ' · ' + s.title + '</h2><p>' + s.desc + '</p></div>' +
      '<button class="btn btn-gold btn-small" id="map-next" type="button" data-next="' + n + '">Mulai Tahap ' + n + '</button>' +
    '</div>';
  }

  function mapExtrasHtml() {
    var daily = dailyDone();
    var streak = currentStreak();
    var dailyBest = state.stats.bestDaily || 0;
    var advancedUnlocked = (state.communityBest || 0) >= 85;
    var trialOpen = trialUnlocked();
    return '<div class="map-more-body">' +
      storyStripHtml() +
      branchCardHtml('route') +
      branchCardHtml('strategy') +
      dilemmaCardHtml() +
      '<div class="daily-card ' + (daily ? 'is-done' : '') + '">' +
        '<div class="daily-copy">' +
          '<p class="eyebrow">Tantangan Harian</p>' +
          '<h2>' + (daily ? 'Selesai untuk hari ini' : 'Enam soal, satu streak') + '</h2>' +
          '<p>' + (daily
            ? 'Skor terbaik harianmu <strong>' + dailyBest + '</strong>. Kembali besok untuk menjaga momentum.'
            : 'Latihan campuran dari seluruh jenjang. Jawab enam soal, masing-masing lima belas detik.') + '</p>' +
        '</div>' +
        '<div class="daily-side">' +
          (streak ? '<span class="daily-streak">' + streak + ' hari berturut</span>' : '') +
          '<button class="btn ' + (daily ? 'btn-ghost' : 'btn-gold') + ' btn-small" id="map-daily" type="button"' + (daily ? ' disabled' : '') + '>' +
            (daily ? 'Selesai Hari Ini' : 'Mulai Tantangan') +
          '</button>' +
        '</div>' +
      '</div>' +
      '<div class="daily-card community-card ' + (state.communityBest >= 85 ? 'is-done' : '') + '">' +
        '<div class="daily-copy">' +
          '<p class="eyebrow">Berkas Pengabdian</p>' +
          '<h2>Jaksa di Tengah Masyarakat</h2>' +
          '<p>Dua belas situasi pembinaan. Pilih program yang tepat: penerangan hukum, keadilan restoratif, Datun, Intelijen, atau Pengawasan.</p>' +
        '</div>' +
        '<div class="daily-side">' +
          (state.communityBest ? '<span class="daily-streak">Rekor <strong>' + state.communityBest + '/100</strong></span>' : '') +
          '<button class="btn ' + (state.communityBest ? 'btn-ghost' : 'btn-gold') + ' btn-small" id="map-community" type="button">' + (state.communityBest ? 'Latih Lagi' : 'Mulai Pengabdian') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="daily-card community-card community-advanced-card ' + (state.communityAdvancedBest >= 90 ? 'is-done' : '') + '">' +
        '<div class="daily-copy">' +
          (advancedUnlocked
            ? '<p class="eyebrow">Berkas Pengabdian II</p><h2>Jaksa Pembina Utama</h2><p>Delapan situasi lanjutan. Tentukan program, lalu pilih langkah penanganan yang tepat.</p>'
            : '<p class="eyebrow">Terkunci</p><h2>Belum terungkap</h2><p class="daily-lock">Raih 85+ pada Berkas Pengabdian.</p>') +
        '</div>' +
        '<div class="daily-side">' +
          (state.communityAdvancedBest ? '<span class="daily-streak">Rekor <strong>' + state.communityAdvancedBest + '/100</strong></span>' : '') +
          '<button class="btn ' + (advancedUnlocked ? (state.communityAdvancedBest ? 'btn-ghost' : 'btn-gold') : 'btn-ghost') + ' btn-small" id="map-community-advanced" type="button"' + (!advancedUnlocked ? ' disabled' : '') + '>' + (advancedUnlocked ? (state.communityAdvancedBest ? 'Latih Lanjutan' : 'Mulai Lanjutan') : 'Terkunci') + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="daily-card community-card trial-card ' + (state.trialBest >= 270 ? 'is-done' : '') + '">' +
        '<div class="daily-copy">' +
          (trialOpen
            ? '<p class="eyebrow">Berkas Dakwaan</p><h2>Meja Penuntut</h2><p>Tiga berkas, tiga fase: pilih pasal dakwaan, ajukan empat alat bukti, lalu jawab eksepsi penasihat hukum.</p>'
            : '<p class="eyebrow">Terkunci</p><h2>Belum terungkap</h2><p class="daily-lock">Selesaikan Tahap 2.</p>') +
        '</div>' +
        '<div class="daily-side">' +
          (state.trialBest ? '<span class="daily-streak">Rekor <strong>' + state.trialBest + '/300</strong></span>' : '') +
          '<button class="btn ' + (trialOpen ? (state.trialBest ? 'btn-ghost' : 'btn-gold') : 'btn-ghost') + ' btn-small" id="map-trial" type="button"' + (!trialOpen ? ' disabled' : '') + '>' + (trialOpen ? (state.trialBest ? 'Latih Sidang' : 'Mulai Sidang') : 'Terkunci') + '</button>' +
        '</div>' +
      '</div>' +
      specialCardHtml(0) +
      specialCardHtml(1) +
      agungCardHtml() +
      reviewCardHtml() +
      '<div class="map-foot map-foot-extra">' +
        openFiles().map(function (f, i, list) {
          var label = f.jenjang && (!i || list[i - 1].jenjang !== f.jenjang) ? '<span class="arc-stage-label">' + f.jenjang + '</span>' : '';
          return label + '<button class="btn btn-ghost btn-small" id="map-' + f.id + '" type="button">' + f.title + '</button>';
        }).join('') +
      '</div>' +
    '</div>';
  }

  function renderMap() {
    var total = totalScore();
    var done = completedCount();
    var rank = careerRank();
    var pred = predikatFor();

    var cards = D.stages.map(function (s, i) {
      var sc = state.scores[i];
      var locked = i > 0 && state.scores[i - 1] === null;
      var stateLabel = sc !== null ? 'Selesai' : 'Siap';
      var thresholds = [40, 65, 85];
      var stars = thresholds.map(function (min) {
        return '<svg class="' + (sc !== null && sc >= min ? 'on' : '') + '" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">' + ICONS.star + '</svg>';
      }).join('');

      if (locked) {
        return '<article class="stage-card locked">' +
          '<div class="stage-card-top"><span class="stage-num">' + pad2(s.id) + '</span><span class="stage-state">Terkunci</span></div>' +
          '<div class="stage-body"><h2>Belum terungkap</h2><p class="stage-desc">Selesaikan Tahap ' + (s.id - 1) + ' untuk membuka berkas ini.</p></div>' +
        '</article>';
      }

      return '<article class="stage-card ' + (sc !== null ? 'done' : '') + '">' +
        '<div class="stage-card-top">' +
          '<span class="stage-num">' + pad2(s.id) + '</span>' +
          '<span class="stage-icon">' + icon(s.icon) + '</span>' +
          '<span class="stage-state">' + stateLabel + '</span>' +
        '</div>' +
        '<div class="stage-body">' +
          '<p class="stage-role">' + s.role + '</p>' +
          '<p class="stage-rank">' + s.rank + ' · ' + s.echelon + '</p>' +
          '<p class="stage-kicker">' + s.kicker + '</p>' +
          '<h2>' + s.title + '</h2>' +
          '<p class="stage-desc">' + s.desc + '</p>' +
          '<p class="stage-skill">' + s.skill + '</p>' +
        '</div>' +
        '<div class="stage-card-foot">' +
          '<div class="stars" aria-label="Bintang">' + stars + '</div>' +
          '<button class="btn ' + (sc !== null ? 'btn-ghost' : 'btn-gold') + ' btn-small" data-stage="' + s.id + '" type="button">' +
            (sc !== null ? 'Ulangi' : 'Mulai') +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');

    mapRoot.innerHTML =
      '<div class="map-head">' +
        '<div>' +
          '<p class="eyebrow">Peta Karier</p>' +
          '<h1 class="map-title">Jalur Karier Adhyaksa</h1>' +
          '<p class="map-sub">Setiap tahap yang selesai membuka tahap berikutnya. Mode latihan bisa dibuka kapan saja.</p>' +
        '</div>' +
        '<div class="map-status">' +
          '<div class="rank-chip"><span>Jabatan saat ini</span><strong>' + rank.name + '</strong><em>' + rank.rank + ' · ' + rank.echelon + '</em></div>' +
          '<div class="total-chip"><span>Total skor</span><strong>' + total + ' / ' + (D.stages.length * 100) + '</strong></div>' +
          '<div class="predikat-chip"><span>Predikat kinerja</span><strong>' + pred.name + '</strong></div>' +
          '<div class="integrity-chip ' + (state.integrity >= 80 ? 'is-good' : state.integrity < 50 ? 'is-warn' : '') + '"><span>Integritas</span><strong>' + state.integrity + ' / 100</strong></div>' +
          (state.prestige ? '<div class="integrity-chip prestige-chip"><span>Prestise</span><strong>' + state.prestige + '</strong></div>' : '') +
        '</div>' +
      '</div>' +
      nextStepHtml() +
      '<div class="stage-grid">' + cards + '</div>' +
      '<details class="map-more">' +
        '<summary><span>Mode tambahan</span><small>Latihan, cerita, dan operasi · opsional</small></summary>' +
        mapExtrasHtml() +
      '</details>' +
      '<div class="map-foot">' +
        '<button class="btn btn-ghost btn-small" id="map-material" type="button">Materi &amp; Jenjang</button>' +
        '<button class="btn btn-ghost btn-small" id="map-progress" type="button">Lencana &amp; Statistik</button>' +
        '<button class="btn btn-ghost btn-small" id="map-glossary" type="button">Glosarium</button>' +
        '<button class="btn btn-gold btn-small" id="map-final" type="button"' + (done < D.stages.length ? ' disabled' : '') + '>Lihat Rapor Karier</button>' +
      '</div>';


    $$('[data-stage]', mapRoot).forEach(function (btn) {
      btn.addEventListener('click', function () {
        Sound.unlock();
        Sound.click();
        startStage(+btn.dataset.stage);
      });
    });
    var nextBtn = document.getElementById('map-next');
    if (nextBtn) nextBtn.onclick = function () {
      Sound.click();
      var n = +nextBtn.dataset.next;
      if (n) startStage(n); else renderFinal();
    };
    document.getElementById('map-material').onclick = function () { Sound.click(); openModal(materialHtml()); };
    document.getElementById('map-story').onclick = function () { Sound.click(); openStory(); };
    var dilemmaBtn = document.getElementById('map-dilemma');
    if (dilemmaBtn) dilemmaBtn.onclick = function () { Sound.click(); openDilemma(nextDilemmaIndex()); };
    var routeBtn = document.getElementById('map-route');
    if (routeBtn) routeBtn.onclick = function () { Sound.click(); openBranch('route'); };
    var strategyBtn = document.getElementById('map-strategy');
    if (strategyBtn) strategyBtn.onclick = function () { Sound.click(); openBranch('strategy'); };
    document.getElementById('map-daily').onclick = function () { Sound.click(); startDaily(); };
    document.getElementById('map-community').onclick = function () { Sound.click(); startCommunity(); };
    document.getElementById('map-trial').onclick = function () {
      if (!trialUnlocked()) { toast('Selesaikan Tahap 2 untuk membukanya.', 'bad'); return; }
      Sound.click(); startTrial();
    };
    var advancedBtn = document.getElementById('map-community-advanced');
    if (advancedBtn) advancedBtn.onclick = function () {
      if ((state.communityBest || 0) < 85) { toast('Selesaikan Berkas Pengabdian dengan skor 85+ untuk membuka tingkat lanjutan.', 'bad'); return; }
      Sound.click(); startCommunityAdvanced();
    };
    document.getElementById('map-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('map-glossary').onclick = function () { Sound.click(); openGlossary(); };
    var specialBtnEl = document.getElementById('map-special-0');
    if (specialBtnEl) specialBtnEl.onclick = function () { Sound.click(); startSpecial(0); };
    var specialBtn2El = document.getElementById('map-special-1');
    if (specialBtn2El) specialBtn2El.onclick = function () { Sound.click(); startSpecial(1); };
    var agungBtnEl = document.getElementById('map-agung');
    if (agungBtnEl) agungBtnEl.onclick = function () { Sound.click(); startGauntlet(); };
    var reviewBtnEl = document.getElementById('map-review');
    if (reviewBtnEl) reviewBtnEl.onclick = function () { Sound.click(); openReview(); };
    var shadowBtn = document.getElementById('map-shadow');
    if (shadowBtn) shadowBtn.onclick = function () { Sound.click(); openStory('shadow'); };
    var blackBtn = document.getElementById('map-black');
    if (blackBtn) blackBtn.onclick = function () { Sound.click(); openStory('black'); };
    var redBtn = document.getElementById('map-red');
    if (redBtn) redBtn.onclick = function () { Sound.click(); openStory('red'); };
    var yellowBtn = document.getElementById('map-yellow');
    if (yellowBtn) yellowBtn.onclick = function () { Sound.click(); openStory('yellow'); };
    D.story.colorArcs.forEach(function (arc) {
      var btn = document.getElementById('map-' + arc.id);
      if (btn) btn.onclick = function () { Sound.click(); openStory(arc.id); };
    });
    document.getElementById('map-final').onclick = function () { Sound.click(); renderFinal(); };
  }

  function renderFinal() {
    var total = totalScore();
    var done = completedCount();
    var rank = careerRank();
    var pred = predikatFor();
    var max = D.stages.length * 100;
    var specialMeta = specialDone(0) ? specialBestFor(0) + '/300' : state.specialBest ? 'Rekor ' + state.specialBest + '/300' : '—';
    var specialMeta2 = specialDone(1) ? specialBestFor(1) + '/300' : state.special2Best ? 'Rekor ' + state.special2Best + '/300' : '—';
    var agungMeta = state.gauntletBest ? state.gauntletBest + '/4000' : '—';
    var ending = storyEnding();
    var colorComplete = D.story.colorArcs.filter(function (arc) { return arcDone(arc.id) === arc.scenes.length; }).length;
    var title = done === D.stages.length
      ? 'Karier puncak: <em>' + rank.name + '</em>'
      : 'Kamu menjabat sebagai <em>' + rank.name + '</em>';

    finalRoot.innerHTML =
      '<div class="final-wrap">' +
        '<div class="final-hero">' +
          '<div class="rank-badge">' + icon('scale') + '</div>' +
          '<p class="eyebrow" style="justify-content:center">Rapor Karier</p>' +
          '<h1 class="final-title">' + title + '</h1>' +
          '<p class="final-sub">' + rank.desc + '</p>' +
          '<p class="final-rankline">' + rank.rank + ' · ' + rank.echelon + '</p>' +
          '<p class="final-cert-line">Program Edukasi JAKSA: Penjaga Keadilan · ' + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + '</p>' +
          '<div class="final-predikat">Predikat <strong>' + pred.name + '</strong> · ' + pred.desc + '</div>' +
          '<div class="final-score"><strong>' + total + '</strong><span>/ ' + max + ' poin</span></div>' +
          '<p class="final-meta">' + [
            ['Lencana', state.badges.length],
            ['Operasi I', specialUnlocked(0) ? specialMeta : ''],
            ['Operasi II', specialUnlocked(1) ? specialMeta2 : ''],
            ['Sidang Agung', agungUnlocked() ? agungMeta : ''],
            ['Tantangan harian', state.stats.dailyCount],
            ['Berkas Pengabdian', state.communityBest ? state.communityBest + '/100' : ''],
            ['Pengabdian II', state.communityAdvancedBest ? state.communityAdvancedBest + '/100' : ''],
            ['Berkas Dakwaan', state.trialBest ? state.trialBest + '/300' : ''],
            ['Streak', currentStreak() ? currentStreak() + ' hari' : ''],
            ['Integritas', state.integrity + '/100'],
            ['Prestise', state.prestige],
            ['Jalur', state.route ? branchInfo('route', state.route).title : ''],
            ['Strategi', state.strategy ? branchInfo('strategy', state.strategy).title : ''],
            ['Berkas Bayangan', shadowEnding() ? shadowEnding().title : ''],
            ['Berkas Hitam', blackEnding() ? blackEnding().title : ''],
            ['Berkas Merah', redEnding() ? redEnding().title : ''],
            ['Berkas Kuning', yellowEnding() ? yellowEnding().title : ''],
            ['Berkas warna tuntas', colorComplete]
          ].filter(function (row) { return row[1]; }).map(function (row) { return row[0] + ' <strong>' + row[1] + '</strong>'; }).join(' · ') + '</p>' +
          '<div class="final-story"><p class="story-beat-label">Epilog · ' + endingLabel(ending) + '</p><p>' + ending.short + (branchEndText('route') ? ' ' + branchEndText('route') : '') + (branchEndText('strategy') ? ' ' + branchEndText('strategy') : '') + '</p></div>' +
        '</div>' +
        '<div class="stage-bars">' + D.stages.map(function (s, i) {
          var v = state.scores[i] || 0;
          return '<div class="bar-row">' +
            '<span class="bar-name">' + s.id + '. ' + s.title + '</span>' +
            '<span class="bar-track"><span class="bar-fill" data-w="' + v + '"></span></span>' +
            '<span class="bar-score">' + v + '</span>' +
          '</div>';
        }).join('') + '</div>' +
        '<div class="final-actions">' +
          '<button class="btn btn-ghost btn-small" id="final-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="final-material" type="button">Materi &amp; Jenjang</button>' +
          (done === D.stages.length ? '<button class="btn btn-ghost btn-small" id="final-shadow" type="button">Berkas Bayangan</button>' : '') +
          (shadowDoneCount() === D.story.shadow.scenes.length ? '<button class="btn btn-ghost btn-small" id="final-black" type="button">Berkas Hitam</button>' : '') +
          (blackDoneCount() === D.story.black.scenes.length ? '<button class="btn btn-ghost btn-small" id="final-red" type="button">Berkas Merah</button>' : '') +
          (redDoneCount() === D.story.red.scenes.length ? '<button class="btn btn-ghost btn-small" id="final-yellow" type="button">Berkas Kuning</button>' : '') +
          D.story.colorArcs.map(function (arc) { return arcUnlocked(arc.id) ? '<button class="btn btn-ghost btn-small" id="final-' + arc.id + '" type="button">' + arc.title + '</button>' : ''; }).join('') +
          '<button class="btn btn-ghost btn-small" id="final-progress" type="button">Lencana &amp; Statistik</button>' +
          '<button class="btn btn-ghost btn-small" id="final-glossary" type="button">Glosarium</button>' +
          '<button class="btn btn-ghost btn-small" id="final-print" type="button">Cetak / Simpan PDF</button>' +
          (done === D.stages.length ? '<button class="btn btn-gold btn-small" id="final-prestige" type="button">Karier Baru+</button>' : '') +
          '<button class="btn btn-ghost btn-small" id="final-replay" type="button">Main Lagi</button>' +
        '</div>' +
        '<div class="print-only print-foot">' +
          '<div><span>Jakarta, ' + new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) + '</span><small>Tanggal rapor</small></div>' +
          '<div><span>Jaksa Agung RI</span><small>Simulasi edukasi</small></div>' +
        '</div>' +
      '</div>';

    showScreen('screen-final');
    requestAnimationFrame(function () {
      $$('.bar-fill', finalRoot).forEach(function (b) { b.style.width = b.dataset.w + '%'; });
    });
    if (total >= max * 0.6) { confetti(); Sound.fanfare(); }

    document.getElementById('final-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('final-material').onclick = function () { Sound.click(); openModal(materialHtml()); };
    document.getElementById('final-progress').onclick = function () { Sound.click(); openProgress(); };
    document.getElementById('final-glossary').onclick = function () { Sound.click(); openGlossary(); };
    var finalShadow = document.getElementById('final-shadow');
    if (finalShadow) finalShadow.onclick = function () { Sound.click(); openStory('shadow'); };
    var finalBlack = document.getElementById('final-black');
    if (finalBlack) finalBlack.onclick = function () { Sound.click(); openStory('black'); };
    var finalRed = document.getElementById('final-red');
    if (finalRed) finalRed.onclick = function () { Sound.click(); openStory('red'); };
    var finalYellow = document.getElementById('final-yellow');
    if (finalYellow) finalYellow.onclick = function () { Sound.click(); openStory('yellow'); };
    D.story.colorArcs.forEach(function (arc) {
      var btn = document.getElementById('final-' + arc.id);
      if (btn) btn.onclick = function () { Sound.click(); openStory(arc.id); };
    });
    document.getElementById('final-print').onclick = function () {
      Sound.click();
      if (window.JaksaAndroid && typeof window.JaksaAndroid.printPage === 'function') window.JaksaAndroid.printPage();
      else window.print();
    };
    document.getElementById('final-replay').onclick = function () { Sound.click(); confirmReset(); };
    var prestigeBtn = document.getElementById('final-prestige');
    if (prestigeBtn) prestigeBtn.onclick = function () { Sound.click(); confirmPrestige(); };
  }

  function confirmPrestige() {
    if (completedCount() !== D.stages.length) {
      toast('Karier Baru+ terbuka setelah delapan tahap selesai.', 'bad');
      return;
    }
    var next = (state.prestige || 0) + 1;
    openModal(
      '<h2>Mulai Karier Baru+?</h2>' +
      '<p class="modal-lede">Kamu mempertahankan lencana, rekor, statistik, dan catatan operasi. Skor delapan tahap, progres Operasi Khusus, Berkas Evaluasi, dilema, cabang investigasi, strategi akhir, serta cerita, Berkas Bayangan, Berkas Hitam, Berkas Merah, Berkas Kuning, dan seluruh Berkas Warna dimulai ulang. Prestise naik menjadi <strong>' + next + '</strong>; integritas awal menjadi <strong>' + prestigeStartIntegrity(next) + '/100</strong>.</p>' +
      '<div class="result-actions" style="justify-content:flex-start">' +
        '<button class="btn btn-ghost btn-small" id="prestige-cancel" type="button">Batal</button>' +
        '<button class="btn btn-gold btn-small" id="prestige-ok" type="button">Mulai Karier Baru+</button>' +
      '</div>'
    );
    document.getElementById('prestige-cancel').onclick = closeModal;
    document.getElementById('prestige-ok').onclick = function () {
      state.prestige = next;
      state.scores = D.stages.map(function () { return null; });
      state.integrity = prestigeStartIntegrity(next);
      state.dilemmas = {};
      state.route = '';
      state.strategy = '';
      state.shadow = { choices: {} };
      state.black = { choices: {} };
      state.red = { choices: {} };
      state.yellow = { choices: {}, route: '' };
      state.colorArcs = { blue: { choices: {} }, green: { choices: {} }, asset: { choices: {} }, redtua: { choices: {} }, putih: { choices: {} }, buronan: { choices: {} }, tikus: { choices: {} }, audit: { choices: {} }, jaringan: { choices: {} }, banding: { choices: {} }, hukum: { choices: {} }, dpa: { choices: {} }, saksi: { choices: {} }, tertunda: { choices: {} }, lingkungan: { choices: {} }, protokol: { choices: {} }, rantai: { choices: {} }, gelap: { choices: {} }, laut: { choices: {} }, kristal: { choices: {} }, jendela: { choices: {} }, keputusan: { choices: {} }, rantai_keputusan: { choices: {} }, puncak_krisis: { choices: {} }, eselon4: { choices: {} }, eselon3: { choices: {} }, eselon2: { choices: {} }, eselon1: { choices: {} }, eselon_agung: { choices: {} } };
      state.special = [null, null, null];
      state.special1Done = false;
      state.special2 = [null, null, null];
      state.special2Done = false;
      state.special2Unlocked = false;
      state.review = {};
      state.bandingRuns = 0;
      state.bandingDone = 0;
      state.bandingClears = 0;
      save();
      var fresh = awardBadges();
      if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
      closeModal();
      renderMap();
      startStage(1);
    };
  }

  function confirmReset() {
    openModal(
      '<h2>Mulai dari awal?</h2>' +
      '<p class="modal-lede">Seluruh skor delapan tahap, lencana, statistik, progres kedua Operasi Khusus, catatan Sidang Agung, Berkas Evaluasi, riwayat Latihan Terarah, serta Jejak Integritas, Dilema Adhyaksa, Cabang Investigasi, Strategi Akhir, Berkas Bayangan, Berkas Hitam, Berkas Merah, Berkas Kuning, seluruh Berkas Warna, dan Prestise akan dihapus. Kamu memulai karier sebagai Ajun Jaksa dari tahap pertama. Rekor terbaik tahap inti tetap tersimpan; rekor operasi dan Sidang Agung ikut dihapus.</p>' +
      '<div class="result-actions" style="justify-content:flex-start">' +
        '<button class="btn btn-ghost btn-small" id="reset-cancel" type="button">Batal</button>' +
        '<button class="btn btn-gold btn-small" id="reset-ok" type="button">Ya, mulai ulang</button>' +
      '</div>'
    );
    document.getElementById('reset-cancel').onclick = closeModal;
    document.getElementById('reset-ok').onclick = function () {
      state.scores = D.stages.map(function () { return null; });
      state.badges = [];
      state.stats = defaultStats();
      state.special = [null, null, null];
      state.special1Done = false;
      state.special2 = [null, null, null];
      state.special2Done = false;
      state.special2Unlocked = false;
      state.specialBest = 0;
      state.special2Best = 0;
      state.gauntletBest = 0;
      state.gauntletRuns = 0;
      state.gauntletWins = 0;
      state.gauntletStreak = 0;
      state.review = {};
      state.bandingRuns = 0;
      state.bandingDone = 0;
      state.bandingClears = 0;
      state.practiceRuns = 0;
      state.practiceDone = 0;
      state.practiceBest = 0;
      state.communityBest = 0;
      state.communityRuns = 0;
      state.communityClears = 0;
      state.communityAdvancedBest = 0;
      state.communityAdvancedRuns = 0;
      state.communityAdvancedClears = 0;
      state.trialBest = 0;
      state.trialRuns = 0;
      state.trialClears = 0;
      state.integrity = 60;
      state.dilemmas = {};
      state.prestige = 0;
      state.route = '';
      state.strategy = '';
      state.shadow = { choices: {} };
      state.black = { choices: {} };
      state.red = { choices: {} };
      state.yellow = { choices: {}, route: '' };
      state.colorArcs = { blue: { choices: {} }, green: { choices: {} }, asset: { choices: {} }, redtua: { choices: {} }, putih: { choices: {} }, buronan: { choices: {} }, tikus: { choices: {} }, audit: { choices: {} }, jaringan: { choices: {} }, banding: { choices: {} }, hukum: { choices: {} }, dpa: { choices: {} }, saksi: { choices: {} }, tertunda: { choices: {} }, lingkungan: { choices: {} }, protokol: { choices: {} }, rantai: { choices: {} }, gelap: { choices: {} }, laut: { choices: {} }, kristal: { choices: {} }, jendela: { choices: {} }, keputusan: { choices: {} }, rantai_keputusan: { choices: {} }, puncak_krisis: { choices: {} }, eselon4: { choices: {} }, eselon3: { choices: {} }, eselon2: { choices: {} }, eselon1: { choices: {} }, eselon_agung: { choices: {} } };
      save();
      closeModal();
      renderMap();
      startStage(1);
    };
  }

  function quickGuideHtml() {
    var n = nextStageToPlay();
    return '<h2>Panduan 3 Langkah</h2>' +
      '<p class="modal-lede">Tidak perlu membuka semua mode. Mulai dari satu tahap, lalu lanjut saat sudah nyaman.</p>' +
      '<ol class="quick-steps">' +
        '<li><strong>Baca berkas.</strong><span>Setiap tahap punya satu situasi dan satu keputusan utama.</span></li>' +
        '<li><strong>Pilih jawaban.</strong><span>Klik kartu atau opsi yang paling tepat. Kamu langsung melihat alasannya.</span></li>' +
        '<li><strong>Lihat hasil.</strong><span>Skor dan bintang tersimpan. Lanjut ke tahap berikutnya dari peta.</span></li>' +
      '</ol>' +
      '<p class="mat-note">Mode tambahan — latihan masyarakat, berkas dakwaan, operasi khusus, dan cerita — ada di bagian <strong>Mode tambahan</strong> pada peta. Buka hanya saat ingin mengeksplor.</p>' +
      (n ? '<p class="quick-next">Langkah berikutnya: <strong>Tahap ' + n + ' · ' + D.stages[n - 1].title + '</strong></p>' : '<p class="quick-next">Semua tahap inti sudah selesai. Buka rapor karier di peta.</p>');
  }

  function materialHtml() {
    var m = D.material;
    return '<h2>Tugas &amp; Fungsi Kejaksaan</h2>' +
      '<p class="modal-lede">' + m.intro + '</p>' +
      '<h3>Jenjang karier</h3>' +
      '<div class="mat-grid">' + m.career.map(function (d) {
        return '<div class="mat-item"><h4>' + d.h + '</h4><p>' + d.p + '</p></div>';
      }).join('') + '</div>' +
      '<h3>Jenjang fungsional jaksa</h3>' +
      '<div class="career-table">' + m.careerLadder.functional.map(function (r) {
        return '<div class="career-row"><span class="career-rank">' + r.rank + '</span><span class="career-gol">' + r.gol + '</span><span class="career-group">' + r.group + '</span></div>';
      }).join('') + '</div>' +
      '<h3>Jabatan struktural &amp; eselon</h3>' +
      '<div class="career-table">' + m.careerLadder.structural.map(function (r) {
        return '<div class="career-row"><span class="career-rank">' + r.position + '</span><span class="career-gol">' + r.echelon + '</span></div>';
      }).join('') + '</div>' +
      '<p class="mat-note">' + m.careerLadder.note + '</p>' +
      '<h3>Fungsi utama</h3>' +
      '<div class="mat-grid">' + m.duties.map(function (d) {
        return '<div class="mat-item"><h4>' + d.h + '</h4><p>' + d.p + '</p></div>';
      }).join('') + '</div>' +
      '<h3>Tri Krama Adhyaksa</h3>' +
      '<div class="mat-grid">' + m.principles.map(function (d) {
        return '<div class="mat-item"><h4>' + d.h + '</h4><p>' + d.p + '</p></div>';
      }).join('') + '</div>' +
      '<h3>Bidang di Kejaksaan</h3>' +
      '<div class="mat-grid">' + m.units.map(function (d) {
        return '<div class="mat-item"><h4>' + d.h + '</h4><p>' + d.p + '</p></div>';
      }).join('') + '</div>' +
      '<h3>Pembaruan Hukum 2026</h3>' +
      '<p class="modal-lede">' + m.legalUpdates.intro + '</p>' +
      '<div class="mat-grid legal-grid">' + m.legalUpdates.items.map(function (item) {
        return '<article class="mat-item legal-item">' +
          '<div class="legal-head"><h4>' + item.law + '</h4><span class="count-chip">' + item.effective + '</span></div>' +
          '<ul class="help-list">' + item.points.map(function (point) { return '<li>' + point + '</li>'; }).join('') + '</ul>' +
          '<a class="legal-source" href="' + item.source + '" target="_blank" rel="noopener noreferrer">' + item.sourceLabel + ' ↗</a>' +
        '</article>';
      }).join('') + '</div>' +
      '<p class="mat-note">' + m.legalUpdates.note + '</p>' +
      '<h3>Cara bermain</h3>' +
      '<ul class="help-list">' + m.howto.map(function (h) {
        return '<li><strong>' + h.h + '</strong> — ' + h.p + '</li>';
      }).join('') + '</ul>' +
      '<p class="mat-note">Acuan: UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021 tentang Kejaksaan RI; UU No. 1 Tahun 2023 (KUHP); UU No. 20 Tahun 2025 (KUHAP); UU No. 1 Tahun 2026 (Penyesuaian Pidana); Perja No. 15 Tahun 2020. Game ini edukasi, bukan nasihat hukum.</p>';
  }

  function progressHtml() {
    var unlocked = state.badges.length;
    var review = reviewSummary();
    var stats = [
      ['Tahap selesai', completedCount() + '/' + D.stages.length],
      ['Tahap sempurna', perfectCount() + '/' + D.stages.length],
      ['Bintang', starCount() + '/24'],
      ['Total skor', totalScore() + '/' + (D.stages.length * 100)],
      ['Rekor terbaik', state.best || '—'],
      ['Tahap dimainkan', state.stats.plays],
      ['Tantangan harian', state.stats.dailyCount],
      ['Streak harian', currentStreak() + ' hari'],
      ['Skor harian terbaik', state.stats.bestDaily || '—'],
      ['Operasi dimainkan', state.stats.opsPlays],
      ['Fase operasi I', specialUnlocked(0) ? specialPhaseText(0) : '—'],
      ['Fase operasi II', specialUnlocked(1) ? specialPhaseText(1) : '—'],
      ['Rekor operasi I', state.specialBest ? state.specialBest + '/300' : '—'],
      ['Rekor operasi II', state.special2Best ? state.special2Best + '/300' : '—'],
      ['Sidang Agung dimainkan', state.gauntletRuns],
      ['Rekor Sidang Agung', state.gauntletBest ? state.gauntletBest + '/4000' : '—'],
      ['Streak terbaik Agung', state.gauntletStreak ? state.gauntletStreak : '—'],
      ['Berkas terbuka', review.weak + ' soal'],
      ['Akurasi kuis', review.attempted ? review.accuracy + '%' : '—'],
      ['Sesi Banding', state.bandingDone],
      ['Latihan terarah', state.practiceDone],
      ['Rekor latihan', state.practiceBest ? state.practiceBest + '%' : '—'],
      ['Berkas pengabdian', state.communityRuns],
      ['Rekor pengabdian', state.communityBest ? state.communityBest + '/100' : '—'],
      ['Berkas pengabdian II', state.communityAdvancedRuns],
      ['Rekor pengabdian II', state.communityAdvancedBest ? state.communityAdvancedBest + '/100' : '—'],
      ['Berkas dakwaan', state.trialRuns],
      ['Rekor berkas dakwaan', state.trialBest ? state.trialBest + '/300' : '—'],
      ['Dilema diputuskan', dilemmaDoneCount()],
      ['Jejak integritas', state.integrity + '/100'],
      ['Akhir cerita', storyDoneCount() === D.story.chapters.length ? storyEnding().title : '—'],
      ['Jalur investigasi', branchInfo('route', state.route) ? branchInfo('route', state.route).title : '—'],
      ['Strategi akhir', branchInfo('strategy', state.strategy) ? branchInfo('strategy', state.strategy).title : '—'],
      ['Berkas warna tuntas', D.story.colorArcs.filter(function (arc) { return arcDone(arc.id) === arc.scenes.length; }).length],
      ['Prestise', state.prestige ? state.prestige : '—']
    ].filter(function (row, i) {
      // Enam baris inti selalu tampil; sisanya menunggu sampai ada isinya.
      return i < 6 || (row[1] && row[1] !== '—' && !/^0(\/| hari)/.test(row[1]));
    }).map(function (row) {
      return '<div class="progress-stat"><span>' + row[0] + '</span><strong>' + row[1] + '</strong></div>';
    }).join('');

    var cards = D.badges.filter(function (b) { return state.badges.indexOf(b.id) !== -1; }).map(function (b) {
      return '<article class="badge-card on">' +
        '<span class="badge-icon">' + icon(b.icon) + '</span>' +
        '<div class="badge-copy"><h4>' + b.name + '</h4><p>' + b.desc + '</p></div>' +
        '<span class="badge-status">Terbuka</span>' +
      '</article>';
    }).join('');

    return '<h2>Lencana &amp; Statistik</h2>' +
      '<p class="modal-lede">Rekam jejak karier, peta penguasaan per area, jejak integritas, dan lencana yang kamu kumpulkan. Semua tersimpan otomatis di perangkat ini.</p>' +
      competencyHtml() +
      '<h3>Statistik Karier</h3>' +
      '<div class="progress-grid">' + stats + '</div>' +
      '<h3>Koleksi lencana <span class="count-chip">' + unlocked + '</span></h3>' +
      '<div class="badge-grid">' + cards + '</div>' +
      (unlocked < D.badges.length ? '<p class="competency-lede">Lencana lain belum terungkap. Namanya baru muncul setelah kamu meraihnya.</p>' : '') +
      '<div class="progress-actions"><button class="btn btn-ghost btn-small" id="progress-glossary" type="button">Buka Glosarium</button></div>';
  }

  function openProgress() {
    openModal(progressHtml());
    var link = document.getElementById('progress-glossary');
    if (link) link.onclick = function () { Sound.click(); openGlossary(); };
    $$('[data-practice-area]').forEach(function (btn) {
      btn.onclick = function () {
        Sound.click();
        startAreaPractice(btn.dataset.practiceArea);
      };
    });
  }

  function glossaryHtml() {
    var tags = [];
    D.glossary.forEach(function (g) { if (tags.indexOf(g.tag) === -1) tags.push(g.tag); });
    var items = D.glossary.map(function (g) {
      return '<article class="gloss-item" data-tag="' + g.tag + '" data-search="' + (g.term + ' ' + g.def).toLowerCase() + '">' +
        '<div class="gloss-head"><h4>' + g.term + '</h4><span>' + g.tag + '</span></div>' +
        '<p>' + g.def + '</p>' +
      '</article>';
    }).join('');

    return '<h2>Glosarium Adhyaksa</h2>' +
      '<p class="modal-lede">Istilah penting dalam tugas dan fungsi Kejaksaan. Cari, saring, lalu hubungkan dengan pengalaman bermainmu.</p>' +
      '<div class="gloss-tools">' +
        '<input id="gloss-search" type="search" placeholder="Cari istilah atau makna..." aria-label="Cari istilah glosarium">' +
        '<div class="gloss-tags" id="gloss-tags">' +
          '<button class="gloss-tag is-active" data-gloss-tag="" type="button" aria-pressed="true">Semua</button>' +
          tags.map(function (t) { return '<button class="gloss-tag" data-gloss-tag="' + t + '" type="button" aria-pressed="false">' + t + '</button>'; }).join('') +
        '</div>' +
      '</div>' +
      '<div class="gloss-list" id="gloss-list">' + items + '</div>' +
      '<p class="mat-note">Acuan: UU No. 16 Tahun 2004 jo. UU No. 11 Tahun 2021; UU No. 1 Tahun 2023 (KUHP); UU No. 20 Tahun 2025 (KUHAP); UU No. 1 Tahun 2026; Perja No. 15 Tahun 2020. Bukan nasihat hukum.</p>';
  }

  function bindGlossary() {
    var list = document.getElementById('gloss-list');
    var search = document.getElementById('gloss-search');
    var tagWrap = document.getElementById('gloss-tags');
    if (!list || !search || !tagWrap) return;
    var activeTag = '';

    function filter() {
      var query = search.value.trim().toLowerCase();
      var shown = 0;
      $$('.gloss-item', list).forEach(function (item) {
        var matchTag = !activeTag || item.dataset.tag === activeTag;
        var matchQuery = !query || item.dataset.search.indexOf(query) !== -1;
        var visible = matchTag && matchQuery;
        item.classList.toggle('hidden', !visible);
        if (visible) shown++;
      });
      var empty = document.getElementById('gloss-empty');
      if (!empty) {
        empty = document.createElement('p');
        empty.id = 'gloss-empty';
        empty.className = 'gloss-empty';
        empty.textContent = 'Tidak ada istilah yang cocok. Coba kata kunci lain.';
        list.appendChild(empty);
      }
      empty.classList.toggle('hidden', shown !== 0);
    }

    search.addEventListener('input', filter);
    $$('button', tagWrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeTag = btn.dataset.glossTag || '';
        $$('button', tagWrap).forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        Sound.click();
        filter();
      });
    });
  }

  function openGlossary() {
    state.stats.glossaryOpened = true;
    save();
    var fresh = awardBadges();
    openModal(glossaryHtml());
    bindGlossary();
    if (fresh.length) toast('Lencana baru: ' + fresh.map(function (b) { return b.name; }).join(', '), 'good');
  }

  /* ---------------- efek ---------------- */
  function confetti() {
    var colors = ['#d9b45b', '#f0d99a', '#a8322d', '#57c48c', '#f4eee2'];
    var wrap = document.createElement('div');
    wrap.className = 'confetti';
    for (var i = 0; i < 90; i++) {
      var p = document.createElement('i');
      p.style.left = (Math.random() * 100) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDuration = (2.4 + Math.random() * 2.6) + 's';
      p.style.animationDelay = (Math.random() * 1.2) + 's';
      p.style.width = (5 + Math.random() * 6) + 'px';
      p.style.height = (8 + Math.random() * 10) + 'px';
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 6500);
  }

  /* ---------------- navigasi tahap ---------------- */
  function startStage(n) {
    cleanupStage();
    state.stats.plays = (state.stats.plays || 0) + 1;
    save();
    showScreen('screen-stage');
    if (n === 1) startStage1();
    else if (n === 2) startStage2();
    else if (n === 3) startStage3();
    else if (n === 4) startStage4();
    else if (n === 5) startStage5();
    else if (n === 6) startStage6();
    else if (n === 7) startStage7();
    else if (n === 8) startStage8();
  }

  /* ---------------- suara ---------------- */
  function updateSoundBtn() {
    var btn = document.getElementById('btn-sound');
    if (!btn) return;
    btn.setAttribute('aria-pressed', state.sound ? 'true' : 'false');
    btn.setAttribute('aria-label', state.sound ? 'Matikan suara' : 'Nyalakan suara');
  }

  function toggleSound() {
    state.sound = !state.sound;
    Sound.setEnabled(state.sound);
    save();
    updateSoundBtn();
    if (state.sound) { Sound.unlock(); Sound.click(); }
  }

  /* ---------------- init ---------------- */
  function init() {
    stageRoot = document.getElementById('stage-root');
    mapRoot = document.getElementById('map-root');
    finalRoot = document.getElementById('final-root');
    toastEl = document.getElementById('toast');
    modalEl = document.getElementById('modal');

    Sound.setEnabled(state.sound);
    updateSoundBtn();
    var freshBadges = awardBadges();
    if (freshBadges.length) toast('Lencana baru: ' + freshBadges.map(function (b) { return b.name; }).join(', '), 'good');

    var bestEl = document.getElementById('best-score');
    if (bestEl) bestEl.textContent = state.best || '—';

    document.getElementById('btn-start').addEventListener('click', function () {
      Sound.unlock();
      Sound.click();
      var n = nextStageToPlay();
      if (n) { startStage(n); return; }
      renderMap();
      showScreen('screen-map');
    });
    document.getElementById('btn-learn').addEventListener('click', function () {
      Sound.click();
      openModal(quickGuideHtml());
    });
    document.getElementById('btn-map-intro').addEventListener('click', function () {
      Sound.click();
      renderMap();
      showScreen('screen-map');
    });
    document.getElementById('btn-story').addEventListener('click', function () {
      Sound.click();
      openStory();
    });
    document.getElementById('btn-info').addEventListener('click', function () {
      Sound.click();
      openModal(materialHtml());
    });
    document.getElementById('btn-progress').addEventListener('click', function () {
      Sound.click();
      openProgress();
    });
    document.getElementById('btn-glossary').addEventListener('click', function () {
      Sound.click();
      openGlossary();
    });
    document.getElementById('btn-sound').addEventListener('click', toggleSound);
    document.getElementById('brand-home').addEventListener('click', function (ev) {
      ev.preventDefault();
      cleanupStage();
      showScreen('screen-intro');
    });
    document.getElementById('modal-close').addEventListener('click', closeModal);
    modalEl.addEventListener('click', function (ev) {
      if (ev.target === modalEl) closeModal();
    });
    modalEl.addEventListener('close', refreshActiveScreen);

    document.addEventListener('keydown', function (ev) {
      if (modalOpen()) return;
      if (currentKeyHandler) currentKeyHandler(ev);
    });

    updateIntroStart();
    renderMap();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
