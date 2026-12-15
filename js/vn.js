/* Mesin visual novel JAKSA. Tanpa framework dan tanpa aset eksternal. */
(function () {
  'use strict';

  var D = window.VN_DATA;
  if (!D) return;

  var branchEntries = {};
  (function () {
    var targeted = {};
    D.chapters.forEach(function (c) {
      (c.choices || []).forEach(function (choice) {
        (choice.options || []).forEach(function (opt) { if (opt.next != null) targeted[opt.next] = true; });
      });
    });
    D.chapters.forEach(function (c) {
      if (!c.branch || targeted[c.id]) return;
      if (!branchEntries[c.after]) branchEntries[c.after] = [];
      branchEntries[c.after].push(c);
    });
  })();

  var SAVE_KEY = 'jaksa.vn.v2';
  function saveKey() {
    return window.JaksaProfiles ? window.JaksaProfiles.storageKey(SAVE_KEY) : SAVE_KEY;
  }
  var state = {
    chapter: 0,
    beat: 0,
    decision: 0,
    score: 0,
    integrity: 60,
    leadership: 50,
    phase: 'title',
    notes: [],
    log: [],
    flags: [],
    visitedMain: [],
    seenCast: [],
    optionOrders: {},
    outcomeOption: null,
    pendingEnding: null,
    endingScale: null
  };
  var epiIndex = 0;
  var epiBeatId = null;
  var typing = false;
  var typeTimer = null;
  var fullText = '';
  var autoEnabled = false;
  var autoTimer = null;
  var resumeAutoAfterPause = false;
  var pauseSaveFailed = false;
  var lastSpeaker = null;
  var lastDotKey = '';
  var modalTab = 'notes';

  function $(id) { return document.getElementById(id); }
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function castOf(key) { return D.cast[key] || D.cast.narrator; }
  function choicesOf(ch) { return ch.choices || (ch.choice ? [ch.choice] : []); }
  function mainChapters() { return D.chapters.filter(function (ch) { return !ch.branch; }); }
  function sagaOf(ch) {
    var act = D.acts && D.acts[(ch.act || 1) - 1];
    return act && D.sagas ? D.sagas[(act.saga || 1) - 1] : null;
  }
  function difficultyOf(ch) {
    var act = D.acts && D.acts[(ch.act || 1) - 1];
    return act && act.difficulty;
  }
  function indexOfChapter(id) {
    for (var i = 0; i < D.chapters.length; i += 1) if (D.chapters[i].id === id) return i;
    return -1;
  }
  function mainIndexById(id) {
    var main = mainChapters();
    for (var i = 0; i < main.length; i += 1) if (main[i].id === id) return i;
    return 0;
  }
  function mainNumber(id) { return mainIndexById(id) + 1; }
  function currentMainId() {
    var ch = D.chapters[state.chapter];
    return ch && ch.branch ? (ch.after || 1) : ch ? ch.id : 1;
  }
  function shuffled(list) {
    var out = list.slice();
    for (var i = out.length - 1; i > 0; i -= 1) {
      var j = Math.floor(Math.random() * (i + 1));
      var swap = out[i];
      out[i] = out[j];
      out[j] = swap;
    }
    return out;
  }
  function optionOrderFor(ch, choice, options) {
    var key = ch.id + ':' + state.decision;
    var order = state.optionOrders[key];
    var valid = order && order.length === options.length && order.every(function (index) {
      return options.some(function (item) { return item.index === index; });
    });
    if (!valid) {
      order = shuffled(options.map(function (item) { return item.index; }));
      state.optionOrders[key] = order;
    }
    return order;
  }
  function currentChoice() {
    var choices = choicesOf(D.chapters[state.chapter]);
    return choices[state.decision] || choices[0];
  }
  function hasFlag(flag) { return !!flag && state.flags.indexOf(flag) !== -1; }
  function addFlags(flags) {
    (flags || []).forEach(function (flag) {
      if (flag && state.flags.indexOf(flag) === -1) state.flags.push(flag);
    });
  }
  function allowed(item) {
    if (!item) return false;
    if (item.requires && !hasFlag(item.requires)) return false;
    if (item.requiresAll && !item.requiresAll.every(hasFlag)) return false;
    if (item.requiresAnyFlag && !item.requiresAnyFlag.some(hasFlag)) return false;
    if (item.unless && hasFlag(item.unless)) return false;
    if (item.unlessAny && item.unlessAny.some(hasFlag)) return false;
    return true;
  }
  function beatsOf(ch) { return ch.beats.filter(allowed); }
  function epilogueBeats() { return D.epilogue.beats.filter(allowed); }
  var scoreCeilingCache = null;
  function playableScoreCeiling() {
    var byId = {};
    D.chapters.forEach(function (ch, i) { byId[ch.id] = i; });
    var main = mainChapters();
    var mainIndex = {};
    main.forEach(function (ch, i) { mainIndex[ch.id] = i; });
    var memo = {};
    var visiting = {};

    function continuation(chapterIndex) {
      var ch = D.chapters[chapterIndex];
      var best = -Infinity;
      if (ch.end) return 0;
      if (ch.next != null && byId[ch.next] != null) {
        best = Math.max(best, walk(byId[ch.next], 0));
      } else if (!ch.branch) {
        var nextMain = main[mainIndex[ch.id] + 1];
        if (nextMain) best = Math.max(best, walk(byId[nextMain.id], 0));
      } else if (mainIndex[ch.after] != null) {
        var afterMain = main[mainIndex[ch.after] + 1];
        if (afterMain) best = Math.max(best, walk(byId[afterMain.id], 0));
      }
      if (!ch.branch) {
        (branchEntries[ch.id] || []).forEach(function (branch) {
          best = Math.max(best, walk(byId[branch.id], 0));
        });
      }
      return best === -Infinity ? 0 : best;
    }

    function walk(chapterIndex, decision) {
      var key = chapterIndex + ':' + decision;
      if (memo[key] != null) return memo[key];
      if (visiting[key]) return 0;
      visiting[key] = true;
      var ch = D.chapters[chapterIndex];
      var choices = choicesOf(ch);
      var best = 0;
      if (decision >= choices.length) {
        best = continuation(chapterIndex);
      } else {
        choices[decision].options.forEach(function (opt) {
          var value = opt.points || 0;
          if (opt.end || opt.finish) {
            // terminal
          } else if (opt.next != null && byId[opt.next] != null) {
            value += walk(byId[opt.next], 0);
          } else if (decision < choices.length - 1) {
            value += walk(chapterIndex, decision + 1);
          } else {
            value += continuation(chapterIndex);
          }
          if (value > best) best = value;
        });
      }
      visiting[key] = false;
      memo[key] = best;
      return best;
    }

    return walk(0, 0);
  }

  function maxScore() {
    if (scoreCeilingCache == null) scoreCeilingCache = playableScoreCeiling();
    return scoreCeilingCache;
  }

  var els = {
    title: $('vn-title'),
    game: $('vn-game'),
    end: $('vn-end'),
    titleLede: $('vn-title-lede'),
    start: $('vn-start'),
    resume: $('vn-continue'),
    sound: $('vn-sound'),
    chapterLabel: $('vn-chapter-label'),
    chapterTitle: $('vn-chapter-title'),
    rank: $('vn-rank'),
    rankBadge: $('vn-rank-badge'),
    dots: $('vn-dots'),
    score: $('vn-score'),
    integrity: $('vn-integrity'),
    leadership: $('vn-leadership'),
    stage: $('vn-stage'),
    portrait: $('vn-portrait'),
    nameplate: $('vn-nameplate'),
    dialogue: $('vn-dialogue'),
    continueHint: $('vn-continue-hint'),
    choice: $('vn-choice'),
    outcome: $('vn-outcome'),
    chapter: $('vn-chapter'),
    codexBtn: $('vn-codex-btn'),
    logBtn: $('vn-log-btn'),
    autoBtn: $('vn-auto-btn'),
    saveBtn: $('vn-save-btn'),
    exitBtn: $('vn-exit-btn'),
    quickSave: $('vn-quick-save'),
    pause: $('vn-pause'),
    pauseCard: $('vn-pause-card'),
    pauseTitle: $('vn-pause-title'),
    pauseCopy: $('vn-pause-copy'),
    pauseHint: $('vn-pause-hint'),
    pauseExit: $('vn-pause-exit'),
    pauseResume: $('vn-pause-resume'),
    modal: $('vn-modal'),
    modalTitle: $('vn-modal-title'),
    modalTabs: $('vn-modal-tabs'),
    modalBody: $('vn-modal-body'),
    speakerIntro: $('vn-speaker-intro'),
    modalClose: $('vn-modal-close')
  };

  function showScreen(id) {
    ['vn-title', 'vn-game', 'vn-end'].forEach(function (screenId) {
      var el = $(screenId);
      if (el) el.classList.toggle('is-active', screenId === id);
    });
  }

  function setBg(name) {
    document.body.dataset.bg = name || 'archive';
  }

  function soundClick() {
    if (window.Sound) { window.Sound.unlock(); window.Sound.click(); }
  }

  function save() {
    try {
      localStorage.setItem(saveKey(), JSON.stringify({
        chapter: state.chapter,
        score: state.score,
        integrity: state.integrity,
        leadership: state.leadership,
        notes: state.notes,
        flags: state.flags,
        visitedMain: state.visitedMain,
        seenCast: state.seenCast,
        optionOrders: state.optionOrders,
        outcomeOption: state.outcomeOption,
        phase: state.phase,
        beat: state.beat,
        decision: state.decision,
        epi: epiIndex,
        epiId: epiBeatId,
        pendingEnding: state.pendingEnding,
        endingScale: state.endingScale
      }));
      return true;
    } catch (e) {
      return false;
    }
  }

  function loadSave() {
    try {
      var raw = localStorage.getItem(saveKey());
      if (!raw) return null;
      var saved = JSON.parse(raw);
      if (!saved || typeof saved.chapter !== 'number') return null;
      if (saved.chapter < 0 || saved.chapter >= D.chapters.length) return null;
      if (!Array.isArray(saved.notes)) saved.notes = [];
      if (!Array.isArray(saved.flags)) saved.flags = [];
      if (typeof saved.leadership !== 'number') saved.leadership = 50;
      if (!Array.isArray(saved.visitedMain)) saved.visitedMain = [];
      if (!Array.isArray(saved.seenCast)) saved.seenCast = [];
      if (!saved.optionOrders || typeof saved.optionOrders !== 'object') saved.optionOrders = {};
      if (typeof saved.outcomeOption !== 'number') saved.outcomeOption = null;
      return saved;
    } catch (e) { return null; }
  }

  function clearSave() {
    try { localStorage.removeItem(saveKey()); } catch (e) { /* abaikan */ }
  }

  function clearAuto() {
    clearTimeout(autoTimer);
    autoTimer = null;
  }

  function overlayOpen() {
    return !els.pause.hidden || !els.modal.hidden;
  }

  function scheduleAuto() {
    clearAuto();
    if (!autoEnabled || overlayOpen() || (state.phase !== 'dialogue' && state.phase !== 'epilogue') || typing) return;
    autoTimer = setTimeout(function () {
      if (autoEnabled && !overlayOpen() && (state.phase === 'dialogue' || state.phase === 'epilogue')) advance();
    }, 1500);
  }

  function setAuto(enabled) {
    autoEnabled = !!enabled;
    clearAuto();
    if (els.autoBtn) {
      els.autoBtn.classList.toggle('is-on', autoEnabled);
      els.autoBtn.setAttribute('aria-pressed', autoEnabled ? 'true' : 'false');
    }
    if (autoEnabled && (state.phase === 'dialogue' || state.phase === 'epilogue')) {
      if (typing) finishTyping();
      else scheduleAuto();
    }
  }

  function pushLog(who, text) {
    if (!text) return;
    state.log.push({ who: who, text: text });
    if (state.log.length > 120) state.log.shift();
  }

  function badgeKindFor(echelon) {
    var e = (echelon || '').toLowerCase();
    if (e.indexOf('wakil jaksa agung') !== -1) return 'wakil';
    if (e.indexOf('jaksa agung republik') !== -1) return 'agung';
    if (e.indexOf('pelaksana tugas kepala kejaksaan tinggi') !== -1 || e.indexOf('plt. kajati') !== -1) return 'plt_kajati';
    if (e.indexOf('kepala kejaksaan tinggi') !== -1 || e.indexOf('kajati') !== -1) return 'kajati';
    if (e.indexOf('direktur') !== -1) return 'direktur';
    if (e.indexOf('jaksa agung muda') !== -1) return 'jam';
    if (e.indexOf('pelaksana tugas jam') !== -1 || e.indexOf('plt. jam') !== -1) return 'plt_jam';
    if (e.indexOf('pelaksana tugas kepala kejaksaan negeri') !== -1 || e.indexOf('plt. kepala kejaksaan negeri') !== -1) return 'plt_kajari';
    if (e.indexOf('kepala kejaksaan negeri') !== -1) return 'kajari';
    if (e.indexOf('asisten pidana khusus') !== -1) return 'asisten';
    if (e.indexOf('koordinator reformasi') !== -1) return 'koordinator_kejagung';
    if (e.indexOf('calon jam') !== -1) return 'calon_jam';
    if (e.indexOf('koordinator tim pidsus') !== -1) return 'koordinator_tim';
    if (e.indexOf('kepala seksi') !== -1) return 'kasi';
    if (e.indexOf('jaksa utama pratama') !== -1) return 'jaksa_utama_pratama';
    if (e.indexOf('jaksa utama muda') !== -1) return 'jaksa_utama_muda';
    if (e.indexOf('jaksa utama madya') !== -1) return 'jaksa_utama_madya';
    if (e.indexOf('jaksa utama') !== -1) return 'jaksa_utama';
    if (e.indexOf('jaksa madya') !== -1) return 'jaksa_madya';
    if (e.indexOf('jaksa fungsional senior') !== -1) return 'jaksa_muda';
    if (e.indexOf('jaksa fungsional') !== -1 || e.indexOf('jaksa pratama') !== -1) return 'jaksa_pratama';
    if (e.indexOf('ajun jaksa') !== -1) return 'ajun';
    return 'jaksa_pratama';
  }
  function badgeSpecFor(echelon) {
    var kind = badgeKindFor(echelon);
    if (kind === 'ajun') return { bars: 2 };
    if (kind === 'jaksa_pratama') return { bars: 3 };
    if (kind === 'jaksa_muda') return { flowers: 1 };
    if (kind === 'jaksa_madya') return { flowers: 2 };
    if (kind === 'jaksa_utama_pratama') return { flowers: 3 };
    if (kind === 'jaksa_utama_muda') return { stars: 1 };
    if (kind === 'jaksa_utama_madya') return { stars: 2 };
    if (kind === 'jaksa_utama') return { stars: 3 };
    if (kind === 'kasi') return { flowers: 1 };
    if (kind === 'koordinator_tim') return { flowers: 2 };
    if (kind === 'asisten') return { flowers: 3 };
    if (kind === 'koordinator_kejagung') return { stars: 1 };
    if (kind === 'calon_jam') return { stars: 1 };
    if (kind === 'direktur') return { stars: 2 };
    if (kind === 'plt_jam') return { stars: 2 };
    if (kind === 'jam') return { stars: 3 };
    if (kind === 'plt_kajari') return { flowers: 1, laurel: true, box: true };
    if (kind === 'kajari') return { flowers: 3, laurel: true, box: true };
    if (kind === 'plt_kajati') return { stars: 1, laurel: true, box: true };
    if (kind === 'kajati') return { stars: 2, laurel: true, box: true };
    if (kind === 'wakil') return { stars: 3, laurel: true, box: true };
    if (kind === 'agung') return { flowers: 4, laurel: true };
    return { bars: 3 };
  }
  function badgeLabelFor(echelon) {
    var spec = badgeSpecFor(echelon);
    var parts = [];
    if (spec.bars) parts.push(spec.bars + ' balok emas');
    if (spec.flowers) parts.push(spec.flowers + ' melati');
    if (spec.stars) parts.push(spec.stars + ' bintang');
    if (spec.laurel) parts.push('laurel');
    if (spec.box) parts.push('kotak merah');
    return parts.join(' + ');
  }
  function redBox(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="#c45a4f" stroke-width="1.8" stroke-linejoin="round"/>';
  }
  function flowerStack(n, withLaurel, withBox) {
    var body = '';
    if (n === 1) body = flowerAt(20, 28, 7);
    else if (n === 2) body = flowerAt(20, 20, 5.5) + flowerAt(20, 36, 5.5);
    else if (n === 3) body = flowerAt(20, 15, 4.6) + flowerAt(20, 27, 4.6) + flowerAt(20, 39, 4.6);
    else body = flowerAt(14, 21, 4.6) + flowerAt(26, 21, 4.6) + flowerAt(14, 33, 4.6) + flowerAt(26, 33, 4.6);
    if (withLaurel) body += laurel();
    if (withBox) body += redBox(11, n >= 3 ? 8 : n === 2 ? 10 : 18, 18, n >= 3 ? 38 : n === 2 ? 34 : 20);
    return body;
  }
  function starStack(n, withLaurel, withBox) {
    var body = '';
    if (n === 1) body = starAt(20, 28, 7.5);
    else if (n === 2) body = starAt(20, 19, 6) + starAt(20, 35, 6);
    else body = starAt(20, 15, 5.2) + starAt(20, 27, 5.2) + starAt(20, 39, 5.2);
    if (withLaurel) body += laurel();
    if (withBox) body += redBox(11, n >= 3 ? 8 : n === 2 ? 10 : 18, 18, n >= 3 ? 38 : n === 2 ? 32 : 20);
    return body;
  }
  function barStack(n) {
    var ys = n === 1 ? [27] : n === 2 ? [23, 29] : [19, 25, 31];
    return ys.map(function (y) {
      return '<rect x="10" y="' + y + '" width="20" height="3.4" rx="1.2" fill="#d9b96f" stroke="#f1dda6" stroke-width="0.45"/>';
    }).join('');
  }
  function flowerAt(cx, cy, r) {
    var p = r * 0.58;
    return '<g fill="#d9b96f" stroke="#f1dda6" stroke-width="0.55">' +
      '<circle cx="' + cx + '" cy="' + (cy - r * 0.62) + '" r="' + p + '"/>' +
      '<circle cx="' + (cx - r * 0.54) + '" cy="' + (cy + r * 0.38) + '" r="' + p + '"/>' +
      '<circle cx="' + (cx + r * 0.54) + '" cy="' + (cy + r * 0.38) + '" r="' + p + '"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + (r * 0.32) + '" fill="#f5e3b0"/>' +
    '</g>';
  }
  function starAt(cx, cy, r) {
    var points = [];
    for (var i = 0; i < 10; i += 1) {
      var angle = -Math.PI / 2 + i * Math.PI / 5;
      var radius = i % 2 ? r * 0.45 : r;
      points.push((cx + Math.cos(angle) * radius).toFixed(1) + ',' + (cy + Math.sin(angle) * radius).toFixed(1));
    }
    return '<polygon points="' + points.join(' ') + '" fill="#d9b96f" stroke="#f1dda6" stroke-width="0.6"/>';
  }
  function laurel() {
    return '<path d="M8 41c-3-7-3-15 2-22M32 41c3-7 3-15-2-22" fill="none" stroke="#b89455" stroke-width="1.4"/>' +
      '<path d="M9 33l-4 1M9 28l-4 1M10 23l-3 2M31 33l4 1M31 28l4 1M30 23l3 2" stroke="#b89455" stroke-width="1.1"/>';
  }
  function shortRankFor(echelon) {
    var e = echelon || '';
    if (e.indexOf('Wakil Jaksa Agung') !== -1) return 'Wakil Jaksa Agung';
    if (e.indexOf('Jaksa Agung Republik') !== -1) return 'Jaksa Agung';
    if (e.indexOf('Pelaksana Tugas Kepala Kejaksaan Tinggi') !== -1 || e.indexOf('Plt. Kajati') !== -1) return 'Plt. Kajati';
    if (e.indexOf('Kepala Kejaksaan Tinggi') !== -1 || e.indexOf('Kajati') !== -1) return 'Kajati';
    if (e.indexOf('Direktur') !== -1) return 'Direktur';
    if (e.indexOf('Pelaksana Tugas Kepala Kejaksaan Negeri') !== -1) return 'Plt. Kajari';
    if (e.indexOf('Kepala Kejaksaan Negeri') !== -1) return 'Kajari';
    if (e.indexOf('Asisten Pidana Khusus') !== -1) return 'Asisten Pidsus';
    if (e.indexOf('Koordinator Tim Pidsus') !== -1) return 'Koordinator Pidsus';
    if (e.indexOf('Koordinator Reformasi') !== -1) return 'Koordinator Reformasi';
    if (e.indexOf('Calon JAM') !== -1) return 'Calon JAM';
    if (e.indexOf('Pelaksana Tugas JAM') !== -1) return 'Plt. JAM';
    if (e.indexOf('Jaksa Agung Muda Pengawasan') !== -1) return 'JAM Pengawasan';
    if (e.indexOf('Jaksa Agung Muda Pembinaan') !== -1) return 'JAM Pembinaan';
    if (e.indexOf('Jaksa Agung Muda Intelijen') !== -1) return 'JAM Intelijen';
    if (e.indexOf('Jaksa Agung Muda Pidana Khusus') !== -1) return 'JAM Pidsus';
    if (e.indexOf('Jaksa Agung Muda Pidana Umum') !== -1) return 'JAM Pidum';
    if (e.indexOf('Kepala Seksi') !== -1) return 'Kasi';
    if (e.indexOf('Jaksa Utama Pratama') !== -1) return 'Jaksa Utama Pratama';
    if (e.indexOf('Jaksa Madya') !== -1) return 'Jaksa Madya';
    if (e.indexOf('Jaksa Pratama') !== -1) return 'Jaksa Pratama';
    return e.split('·')[0].trim() || 'Jaksa';
  }
  function rankBadgeSvg(echelon) {
    var spec = badgeSpecFor(echelon);
    var body = '';
    if (spec.bars) body = barStack(spec.bars);
    else if (spec.flowers) body = flowerStack(spec.flowers, spec.laurel, spec.box);
    else if (spec.stars) body = starStack(spec.stars, spec.laurel, spec.box);
    else body = barStack(3);
    return '<svg viewBox="0 0 40 52" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      '<path d="M5 2h30l4 7v33l-4 6H5l-4-6V9z" fill="#15120e" stroke="#c9aa6a" stroke-width="1.4"/>' +
      '<path d="M8 5h24l3 5v31l-3 5H8l-3-5V10z" fill="none" stroke="rgba(201,170,106,.35)" stroke-width="1"/>' +
      '<circle cx="20" cy="9.5" r="2" fill="#c9aa6a"/>' + body +
    '</svg>';
  }

  function updateHud() {
    var epilogue = state.phase === 'epilogue';
    var ch = D.chapters[state.chapter] || D.chapters[0];
    var main = mainChapters();
    var currentIndex = epilogue ? main.length - 1 : mainIndexById(currentMainId());
    var actLabel = D.acts && ch.act && D.acts[ch.act - 1] ? 'Akta ' + pad(ch.act) + ' · ' : '';
    els.chapterLabel.textContent = epilogue ? 'Epilog' : ch.branch ? actLabel + 'Cabang · Setelah Bab ' + pad(mainNumber(ch.after || 1)) : actLabel + 'Bab ' + pad(mainNumber(ch.id));
    els.chapterTitle.textContent = epilogue ? D.epilogue.title : ch.title;
    var rank = ch.echelon || '';
    if (els.rank) {
      els.rank.textContent = rank ? 'Jabatan: ' + rank : 'Jabatan: —';
      els.rank.title = rank;
    }
    if (els.rankBadge) {
      els.rankBadge.innerHTML = rank ? rankBadgeSvg(rank) : '';
      els.rankBadge.title = rank ? 'Simbol pangkat: ' + badgeLabelFor(rank) + ' — ' + rank : '';
    }
    els.score.textContent = state.score;
    els.integrity.textContent = state.integrity;
    if (els.leadership) els.leadership.textContent = state.leadership;
    var dotKey = currentIndex + ':' + (epilogue ? 'epi' : 'main');
    if (dotKey !== lastDotKey) {
      lastDotKey = dotKey;
      var dotWindow = 41;
      var dotStart = Math.max(0, Math.min(currentIndex - Math.floor(dotWindow / 2), main.length - dotWindow));
      els.dots.innerHTML = main.slice(dotStart, dotStart + dotWindow).map(function (_, j) {
        var i = dotStart + j;
        var cls = epilogue || i < currentIndex ? 'is-done' : i === currentIndex ? 'is-current' : '';
        return '<i class="' + cls + '" aria-hidden="true"></i>';
      }).join('');
      els.dots.title = 'Bab ' + (currentIndex + 1) + ' dari ' + main.length;
    }
  }

  function nameplateFor(who) {
    var cast = castOf(who);
    var label = cast.label || cast.role;
    var ch = D.chapters[state.chapter];
    var rank = shortRankFor(ch && ch.echelon ? ch.echelon : '');
    var text = who === 'narrator' ? '' : who === 'you' ? 'Kamu (' + rank + ')' : cast.name + ' (' + label + ')';
    els.nameplate.textContent = text;
    els.nameplate.classList.toggle('is-narration', who === 'narrator');
    if (who === 'narrator') els.nameplate.setAttribute('aria-label', 'Narasi');
    else els.nameplate.removeAttribute('aria-label');
    return cast;
  }

  function renderPortrait(who) {
    var cast = castOf(who);
    if (who === lastSpeaker) {
      nameplateFor(who);
      if (els.speakerIntro) {
        els.speakerIntro.hidden = true;
        els.speakerIntro.textContent = '';
      }
      return;
    }
    lastSpeaker = who;
    els.portrait.dataset.tone = cast.tone || 'narrator';
    els.portrait.innerHTML =
      '<span class="vn-initials">' + cast.initials + '</span>' +
      '<span class="vn-portrait-role">' + cast.role + '</span>';
    nameplateFor(who);
    if (els.speakerIntro) {
      var showIntro = who !== 'narrator' && who !== 'you' && cast.intro && state.seenCast.indexOf(who) === -1;
      els.speakerIntro.hidden = !showIntro;
      els.speakerIntro.textContent = showIntro ? cast.intro : '';
      if (showIntro) state.seenCast.push(who);
    }
  }

  function typeText(text) {
    clearInterval(typeTimer);
    fullText = text || '';
    if (!fullText) {
      typing = false;
      els.dialogue.textContent = '';
      els.dialogue.classList.remove('is-typing');
      scheduleAuto();
      return;
    }
    typing = true;
    els.dialogue.classList.add('is-typing');
    els.dialogue.textContent = fullText.slice(0, 1);
    var i = 1;
    typeTimer = setInterval(function () {
      i += 1;
      els.dialogue.textContent = fullText.slice(0, i);
      if (i >= fullText.length) {
        clearInterval(typeTimer);
        typing = false;
        els.dialogue.classList.remove('is-typing');
        scheduleAuto();
      }
    }, 18);
  }

  function finishTyping() {
    clearInterval(typeTimer);
    els.dialogue.textContent = fullText;
    els.dialogue.classList.remove('is-typing');
    typing = false;
    scheduleAuto();
  }

  function renderBeat() {
    var ch = D.chapters[state.chapter];
    var beats = beatsOf(ch);
    var beat = beats[state.beat] || beats[beats.length - 1];
    state.phase = 'dialogue';
    state.outcomeOption = null;
    clearAuto();
    els.chapter.hidden = true;
    els.stage.hidden = false;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.continueHint.hidden = false;
    renderPortrait(beat.who);
    typeText(beat.text);
    pushLog(beat.who, beat.text);
    updateHud();
    save();
  }

  function advance() {
    if (overlayOpen()) return;
    clearAuto();
    if (state.phase === 'epilogue') {
      if (typing) { finishTyping(); return; }
      if (epiIndex < epilogueBeats().length - 1) {
        epiIndex += 1;
        renderEpiBeat();
        return;
      }
      endGame(state.pendingEnding);
      state.pendingEnding = null;
      return;
    }
    if (state.phase !== 'dialogue') return;
    if (typing) { finishTyping(); return; }
    var ch = D.chapters[state.chapter];
    if (state.beat < beatsOf(ch).length - 1) {
      state.beat += 1;
      renderBeat();
      return;
    }
    showChoice();
  }

  function showChoice() {
    var ch = D.chapters[state.chapter];
    var choices = choicesOf(ch);
    var choice = currentChoice();
    state.phase = 'choice';
    state.outcomeOption = null;
    setAuto(false);
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.continueHint.hidden = true;
    els.outcome.hidden = true;
    renderPortrait('you');
    els.nameplate.textContent = 'Pilihan';
    els.nameplate.classList.remove('is-narration');
    els.nameplate.removeAttribute('aria-label');
    els.dialogue.classList.remove('is-typing');
    els.dialogue.innerHTML = '<p class="vn-prompt">' + choice.prompt + '</p>';
    els.choice.hidden = false;
    save();
    var options = choice.options.map(function (opt, i) {
      return { opt: opt, index: i };
    }).filter(function (item) { return allowed(item.opt); });
    if (!options.length) {
      options = choice.options.map(function (opt, i) { return { opt: opt, index: i }; });
    }
    var order = optionOrderFor(ch, choice, options);
    var byIndex = {};
    options.forEach(function (item) { byIndex[item.index] = item; });
    els.choice.innerHTML =
      '<p class="vn-choice-label">' +
        (choices.length > 1 ? 'Keputusan ' + (state.decision + 1) + ' dari ' + choices.length : 'Pilih satu keputusan') +
        ' · urutan diacak' +
      '</p>' +
      '<div class="vn-options">' +
        order.map(function (index, position) {
          var item = byIndex[index];
          return '<button class="vn-option" type="button" data-choice="' + item.index + '">' +
            '<b>' + (position + 1) + '</b><span>' + item.opt.label + '</span>' +
          '</button>';
        }).join('') +
      '</div>';
    Array.prototype.forEach.call(els.choice.querySelectorAll('[data-choice]'), function (btn) {
      btn.addEventListener('click', function () {
        choose(parseInt(btn.dataset.choice, 10));
      });
    });
    pushLog('choice', choice.prompt);
    updateHud();
  }

  function choose(index) {
    if (state.phase !== 'choice') return;
    var ch = D.chapters[state.chapter];
    var choice = currentChoice();
    var opt = choice.options[index];
    if (!opt || !allowed(opt)) return;
    soundClick();
    if (window.Sound) {
      if (opt.points >= 80) window.Sound.correct();
      else window.Sound.wrong();
    }
    state.score += opt.points;
    state.endingScale = opt.endingScale != null ? opt.endingScale : null;
    state.integrity = Math.max(0, Math.min(100, state.integrity + (opt.integrity || 0)));
    state.leadership = Math.max(0, Math.min(100, state.leadership + (opt.leadership || 0)));
    addFlags(opt.flags);
    if (state.notes.indexOf(ch.id) === -1) state.notes.push(ch.id);
    pushLog('outcome', opt.label + ' — ' + opt.outcome);
    state.outcomeOption = index;
    state.phase = 'outcome';
    save();
    renderOutcome(index);
  }

  function renderOutcome(index) {
    var ch = D.chapters[state.chapter];
    var choice = choicesOf(ch)[state.decision];
    var opt = choice && choice.options ? choice.options[index] : null;
    if (!opt) return false;
    state.phase = 'outcome';
    state.outcomeOption = index;
    els.stage.hidden = false;
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.continueHint.hidden = true;
    renderPortrait('narrator');
    els.nameplate.textContent = 'Catatan Berkas';
    els.nameplate.classList.remove('is-narration');
    els.nameplate.removeAttribute('aria-label');
    els.dialogue.innerHTML = '<p>' + opt.outcome + '</p>';
    els.outcome.hidden = false;
    var choices = choicesOf(ch);
    var remaining = state.decision < choices.length - 1;
    var finish = !!opt.finish;
    var branchNow = opt.next != null || !!opt.end || finish;
    var more = remaining && !branchNow;
    var target = opt.next != null ? opt.next : (!more ? ch.next : null);
    var endId = opt.end || (!more && ch.end) || null;
    var lastMain = finish || (!more && !target && !endId && currentMainId() === mainChapters()[mainChapters().length - 1].id);
    var targetChapter = target != null ? D.chapters[indexOfChapter(target)] : null;
    var nextMain = mainChapters()[mainIndexById(currentMainId()) + 1];
    var nextLabel = finish ? 'Baca Epilog' : more ? 'Lanjut ke Keputusan ' + (state.decision + 2) :
      endId ? (opt.epilogue ? 'Baca Epilog' : 'Tamat Lebih Cepat') :
      targetChapter ? (targetChapter.branch ? 'Masuk Cabang' : 'Gabung ke Bab ' + pad(mainNumber(target))) :
      lastMain || !nextMain ? 'Baca Epilog' : 'Lanjut ke Bab ' + pad(mainNumber(nextMain.id));
    var explicitBranch = !!(targetChapter && targetChapter.branch);
    var branches = !ch.branch && !more && !endId && !finish && !explicitBranch ? (branchEntries[ch.id] || []) : [];
    els.outcome.innerHTML =
      '<p class="vn-outcome-label">Catatan Hukum</p>' +
      '<p class="vn-outcome-why">' + opt.why + '</p>' +
      '<div class="vn-outcome-actions">' +
      '<button class="vn-btn vn-btn-gold" id="vn-next" type="button">' + nextLabel + '</button>' +
      branches.map(function (branch) {
        return '<button class="vn-btn" type="button" data-branch="' + branch.id + '">Buka Cabang · ' + branch.title + '</button>';
      }).join('') +
      '</div>';
    $('vn-next').onclick = function () {
      soundClick();
      if (finish) { state.pendingEnding = null; startEpilogue(); }
      else if (more) nextDecision();
      else if (endId) { if (opt.epilogue) { state.pendingEnding = endId; startEpilogue(); } else endGame(endId); }
      else if (target != null) nextChapter(target);
      else if (lastMain) startEpilogue();
      else nextChapter();
    };
    Array.prototype.forEach.call(els.outcome.querySelectorAll('[data-branch]'), function (btn) {
      btn.onclick = function () {
        soundClick();
        nextChapter(parseInt(btn.dataset.branch, 10));
      };
    });
    updateHud();
    return true;
  }

  function nextDecision() {
    state.outcomeOption = null;
    state.decision += 1;
    state.phase = 'choice';
    showChoice();
  }

  function nextChapter(targetId) {
    var idx = targetId != null ? indexOfChapter(targetId) : -1;
    if (idx < 0) {
      var ch = D.chapters[state.chapter];
      if (ch && ch.next != null) idx = indexOfChapter(ch.next);
    }
    if (idx < 0) {
      var main = mainChapters();
      var nextMain = main[mainIndexById(currentMainId()) + 1];
      if (!nextMain) { startEpilogue(); return; }
      idx = indexOfChapter(nextMain.id);
    }
    if (idx < 0) { startEpilogue(); return; }
    state.chapter = idx;
    state.beat = 0;
    state.decision = 0;
    state.outcomeOption = null;
    state.phase = 'chapter';
    showChapterCard();
  }

  function showChapterCard() {
    var ch = D.chapters[state.chapter];
    state.phase = 'chapter';
    state.beat = 0;
    state.decision = 0;
    state.outcomeOption = null;
    setBg(ch.bg);
    save();
    updateHud();
    els.stage.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.chapter.hidden = false;
    els.chapter.innerHTML =
      '<article class="vn-chapter-card' + (ch.branch ? ' vn-chapter-branch' : '') + '">' +
        '<p class="vn-kicker">' + (ch.branch ? (sagaOf(ch) ? sagaOf(ch).title + ' · ' : '') + 'Cabang Cerita · Akta ' + pad(ch.act || 1) + ' · Setelah Bab ' + pad(mainNumber(ch.after || 1)) : (sagaOf(ch) ? sagaOf(ch).title + ' · ' : '') + 'Akta ' + pad(ch.act || 1) + ' · ' + ((D.acts && D.acts[ch.act - 1]) ? D.acts[ch.act - 1].title : 'Perjalanan') + ' — Bab ' + pad(mainNumber(ch.id)) + ' dari ' + pad(mainChapters().length)) + '</p>' +
        (ch.branch ? '<p class="vn-branch-tag">Cabang</p>' : '') +
        '<h2>' + ch.title + '</h2>' +
        '<p class="vn-chapter-place">' + ch.place + '</p>' +
        '<p class="vn-chapter-time">' + ch.time + ' · ' + choicesOf(ch).length + ' keputusan</p>' +
        (ch.echelon ? '<p class="vn-chapter-role"><span>Jabatan</span><i class="vn-chapter-rank-badge" title="Simbol pangkat: ' + badgeLabelFor(ch.echelon) + ' — ' + ch.echelon + '">' + rankBadgeSvg(ch.echelon) + '</i>' + ch.echelon + '</p>' : '') +
        (!ch.branch && D.acts && D.acts[ch.act - 1] && D.acts[ch.act - 1].promote ? '<p class="vn-chapter-focus"><span>Jenjang berikutnya</span>' + D.acts[ch.act - 1].promote + '</p>' : '') +
        (ch.puzzle ? '<p class="vn-chapter-focus"><span>Teka-teki</span>' + ch.puzzle + '</p>' : '') +
        (ch.poac ? '<p class="vn-chapter-focus"><span>POAC</span>' + ch.poac + '</p>' : '') +
        (ch.classic ? '<p class="vn-chapter-focus"><span>Lensa Klasik</span>' + ch.classic + '</p>' : '') +
        '<p class="vn-chapter-focus"><span>Fokus</span>' + ch.focus + '</p>' +
        (difficultyOf(ch) ? '<p class="vn-chapter-focus"><span>Tingkat</span>' + difficultyOf(ch) + '</p>' : '') +
        (ch.branch ? '<p class="vn-branch-note">Cabang ini bisa bergabung kembali ke alur utama, bercabang lagi, atau berakhir lebih cepat.</p>' : '') +
        '<button class="vn-btn vn-btn-gold" id="vn-begin" type="button">Buka ' + (ch.branch ? 'Cabang' : 'Bab') + '</button>' +
      '</article>';
    $('vn-begin').onclick = function () {
      soundClick();
      beginChapter();
    };
  }

  function beginChapter() {
    var ch = D.chapters[state.chapter];
    if (ch && !ch.branch && state.visitedMain.indexOf(ch.id) === -1) state.visitedMain.push(ch.id);
    els.chapter.hidden = true;
    state.phase = 'dialogue';
    state.beat = 0;
    state.outcomeOption = null;
    renderBeat();
  }

  function startEpilogue() {
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    epiIndex = 0;
    epiBeatId = null;
    state.phase = 'epilogue';
    state.outcomeOption = null;
    setBg(D.epilogue.bg);
    els.chapter.hidden = true;
    els.choice.hidden = true;
    els.outcome.hidden = true;
    els.stage.hidden = false;
    updateHud();
    renderEpiBeat();
  }

  function renderEpiBeat() {
    var beats = epilogueBeats();
    var beat = beats[epiIndex] || beats[beats.length - 1];
    epiBeatId = beat && beat.id ? beat.id : null;
    state.outcomeOption = null;
    els.continueHint.hidden = false;
    renderPortrait(beat.who);
    typeText(beat.text);
    pushLog('epilogue', beat.text);
    updateHud();
    save();
  }

  function startNew() {
    var saved = loadSave();
    if (saved && !window.confirm('Mulai Bab 1 akan menghapus progres tersimpan. Lanjutkan?')) return;
    soundClick();
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    lastSpeaker = null;
    lastDotKey = '';
    epiIndex = 0;
    epiBeatId = null;
    state = { chapter: 0, beat: 0, decision: 0, score: 0, integrity: 60, leadership: 50, phase: 'chapter', notes: [], log: [], flags: [], visitedMain: [], seenCast: [], optionOrders: {}, outcomeOption: null, pendingEnding: null, endingScale: null };
    showScreen('vn-game');
    showChapterCard();
  }

  function savedEndingScale(saved) {
    if (saved.endingScale != null) return saved.endingScale;
    var ch = D.chapters[saved.chapter];
    if (!ch) return null;
    var choices = choicesOf(ch);
    var choice = choices[saved.decision || 0];
    var opt = choice && choice.options ? choice.options[saved.outcomeOption] : null;
    if (!opt && choice && choice.options) {
      var scales = [];
      choice.options.forEach(function (option) {
        if (option.endingScale != null && scales.indexOf(option.endingScale) === -1) scales.push(option.endingScale);
      });
      if (scales.length === 1) return scales[0];
    }
    return opt && opt.endingScale != null ? opt.endingScale : null;
  }

  function epilogueIndexById(id) {
    if (!id) return -1;
    var beats = epilogueBeats();
    for (var i = 0; i < beats.length; i += 1) {
      if (beats[i].id === id) return i;
    }
    return -1;
  }

  function savedEpiIndex(saved) {
    var beats = epilogueBeats();
    if (!beats.length) return 0;
    if (saved.epiId) {
      var byId = epilogueIndexById(saved.epiId);
      if (byId >= 0) return byId;
    }
    var legacy = saved.epi;
    if (typeof legacy !== 'number' || legacy < 0) return 0;
    // Old saves stored an index into the unfiltered beat list. Resolve that
    // beat first, then use the next visible beat so ending-specific scenes
    // are not skipped.
    var target = D.epilogue.beats[legacy];
    if (target) {
      var targetIndex = epilogueIndexById(target.id);
      if (targetIndex >= 0) return targetIndex;
      for (var i = legacy + 1; i < D.epilogue.beats.length; i += 1) {
        var nextIndex = epilogueIndexById(D.epilogue.beats[i].id);
        if (nextIndex >= 0) return nextIndex;
      }
    }
    return Math.min(legacy, beats.length - 1);
  }

  function resumeGame() {
    var saved = loadSave();
    if (!saved) { startNew(); return; }
    soundClick();
    lastSpeaker = null;
    lastDotKey = '';
    state = {
      chapter: saved.chapter,
      beat: saved.beat || 0,
      decision: saved.decision || 0,
      score: saved.score || 0,
      integrity: saved.integrity == null ? 60 : saved.integrity,
      leadership: saved.leadership == null ? 50 : saved.leadership,
      phase: 'chapter',
      notes: saved.notes || [],
      log: [],
      flags: saved.flags || [],
      visitedMain: saved.visitedMain || [],
      seenCast: saved.seenCast || [],
      optionOrders: saved.optionOrders || {},
      outcomeOption: saved.outcomeOption,
      pendingEnding: saved.pendingEnding || null,
      endingScale: savedEndingScale(saved)
    };
    var ch = D.chapters[state.chapter];
    showScreen('vn-game');
    if (saved.phase === 'epilogue' && D.epilogue) {
      state.phase = 'epilogue';
      epiIndex = savedEpiIndex(saved);
      els.chapter.hidden = true;
      setBg(D.epilogue.bg);
      renderEpiBeat();
      updateHud();
      return;
    }
    if (ch && saved.phase === 'outcome' && typeof saved.outcomeOption === 'number') {
      els.chapter.hidden = true;
      setBg(ch.bg);
      if (renderOutcome(saved.outcomeOption)) {
        updateHud();
        return;
      }
    }
    if (ch && saved.phase === 'choice' && state.decision < choicesOf(ch).length) {
      state.phase = 'choice';
      state.outcomeOption = null;
      els.chapter.hidden = true;
      setBg(ch.bg);
      showChoice();
      updateHud();
      return;
    }
    if (ch && saved.phase === 'dialogue' && state.beat > 0 && state.beat < beatsOf(ch).length) {
      state.phase = 'dialogue';
      state.outcomeOption = null;
      els.chapter.hidden = true;
      setBg(ch.bg);
      renderBeat();
      updateHud();
      return;
    }
    state.beat = 0;
    state.decision = 0;
    showChapterCard();
  }

  function openPause() {
    var stored = save();
    pauseSaveFailed = !stored;
    resumeAutoAfterPause = autoEnabled;
    clearAuto();
    var ch = D.chapters[state.chapter];
    var where = '';
    if (state.phase === 'epilogue') where = 'Epilog';
    else if (ch) where = (ch.branch ? 'Cabang setelah Bab ' + pad(mainNumber(ch.after || 1)) : 'Bab ' + pad(mainNumber(ch.id))) + ' · ' + ch.title;
    els.pauseTitle.textContent = stored ? 'Progresmu aman' : 'Penyimpanan diblokir';
    els.pauseCopy.textContent = stored
      ? 'Progres tersimpan otomatis di perangkat ini.' + (where ? ' Posisi terakhir: ' + where + '.' : '')
      : 'Browser memblokir penyimpanan lokal. Progres ini belum tersimpan; jangan tutup tab sebelum menyelesaikan bab.';
    els.pauseHint.innerHTML = stored
      ? 'Saat kembali, pilih <strong>Lanjutkan Bab</strong> di layar judul. Menutup tab juga tidak menghapus progres.'
      : 'Jika kamu keluar sekarang, progres terakhir akan hilang.';
    els.pauseExit.textContent = stored ? 'Simpan & Keluar ke Judul' : 'Keluar tanpa simpan';
    els.pause.hidden = false;
    els.pauseCard.focus();
  }

  function closePause(restoreFocus, resumeAuto) {
    els.pause.hidden = true;
    pauseSaveFailed = false;
    if (resumeAuto !== false && resumeAutoAfterPause) scheduleAuto();
    resumeAutoAfterPause = false;
    if (restoreFocus !== false && els.quickSave) els.quickSave.focus();
  }

  function exitToTitle(force) {
    var stored = save();
    if (!stored && !force && !window.confirm('Progres tidak dapat disimpan. Keluar tanpa menyimpan?')) return;
    closePause(false, false);
    setAuto(false);
    clearInterval(typeTimer);
    typing = false;
    showScreen('vn-title');
    setupTitle();
    setBg('archive');
  }

  function rankFor(score, scale) {
    var max = scale != null ? scale : maxScore();
    var pct = max ? score / max : 0;
    for (var i = 0; i < D.end.ranks.length; i += 1) {
      if (pct >= D.end.ranks[i].minPct) return D.end.ranks[i];
    }
    return D.end.ranks[D.end.ranks.length - 1];
  }

  function endingFor(score, integrity, scale) {
    var max = scale != null ? scale : maxScore();
    var pct = max ? score / max : 0;
    for (var i = 0; i < D.end.endings.length; i += 1) {
      var ending = D.end.endings[i];
      if (ending.early) continue;
      if (ending.requiresFlag && !hasFlag(ending.requiresFlag)) continue;
      if (ending.requiresFlags && !ending.requiresFlags.every(hasFlag)) continue;
      if (ending.requiresAnyFlag && !ending.requiresAnyFlag.some(hasFlag)) continue;
      if (ending.excludesFlag && hasFlag(ending.excludesFlag)) continue;
      if (ending.excludesFlags && ending.excludesFlags.some(hasFlag)) continue;
      if (ending.minPct != null && pct < ending.minPct) continue;
      if (ending.maxPct != null && pct > ending.maxPct) continue;
      if (ending.minIntegrity != null && integrity < ending.minIntegrity) continue;
      if (ending.maxIntegrity != null && integrity > ending.maxIntegrity) continue;
      if (ending.minLeadership != null && state.leadership < ending.minLeadership) continue;
      return ending;
    }
    return D.end.endings[D.end.endings.length - 1];
  }

  function endGame(forcedId) {
    clearInterval(typeTimer);
    typing = false;
    clearAuto();
    clearSave();
    setBg('agung');
    var scale = state.endingScale != null ? state.endingScale : maxScore();
    var rank = rankFor(state.score, scale);
    var ending = forcedId ? D.end.endings.filter(function (e) { return e.id === forcedId; })[0] : null;
    if (!ending) ending = endingFor(state.score, state.integrity, scale);
    var max = scale;
    var main = mainChapters();
    els.end.innerHTML =
      '<div class="vn-end-card">' +
        '<p class="vn-kicker">' + D.end.kicker + '</p>' +
        '<p class="vn-ending-label">Ending · ' + ending.name + '</p>' +
        '<h1>' + rank.name + '</h1>' +
        '<p class="vn-end-score">' + state.score + '<span> / ' + max + ' poin</span></p>' +
        '<div class="vn-end-stats">' +
          '<span>Integritas <strong>' + state.integrity + '</strong></span>' +
          '<span>Kepemimpinan <strong>' + state.leadership + '</strong></span>' +
          '<span>Bab <strong>' + state.visitedMain.length + '/' + main.length + '</strong></span>' +
          '<span>Berkas <strong>' + state.notes.length + '/' + D.chapters.length + '</strong></span>' +
        '</div>' +
        (ending.early ? '<p class="vn-end-early">Cabang ini berakhir lebih cepat. Pilihan lain masih membuka jalan yang lebih panjang.</p>' : '') +
        '<p class="vn-end-ending">' + ending.desc + '</p>' +
        '<p class="vn-end-desc">' + rank.desc + '</p>' +
        '<p class="vn-end-desc">' + D.end.closing + '</p>' +
        '<div class="vn-end-actions">' +
          '<button class="vn-btn vn-btn-gold" id="vn-restart" type="button">Ulangi Cerita</button>' +
          '<a class="vn-btn vn-btn-ghost" href="classic.html">Mode Klasik</a>' +
        '</div>' +
      '</div>';
    showScreen('vn-end');
    $('vn-restart').onclick = startNew;
  }

  function renderCodex() {
    Array.prototype.forEach.call(els.modalTabs.querySelectorAll('[data-tab]'), function (btn) {
      btn.classList.toggle('is-active', btn.dataset.tab === modalTab);
    });
    if (modalTab === 'notes') {
      els.modalTitle.textContent = 'Berkas Kasus';
      var unlocked = D.chapters.filter(function (ch) { return state.notes.indexOf(ch.id) !== -1; });
      if (!unlocked.length) {
        els.modalBody.innerHTML = '<p class="vn-empty">Belum ada catatan. Selesaikan satu bab untuk membuka catatan hukumnya.</p>';
        return;
      }
      els.modalBody.innerHTML = unlocked.map(function (ch) {
        return '<article class="vn-note">' +
          '<p class="vn-note-label">Bab ' + pad(mainNumber(ch.id)) + ' · ' + ch.title + '</p>' +
          '<h3>' + ch.focus + '</h3>' +
          (ch.classic ? '<p class="vn-note-classic">Lensa klasik: ' + ch.classic + '</p>' : '') +
          '<p>' + ch.caseNote + '</p>' +
          (ch.puzzle ? '<p class="vn-note-puzzle">Teka-teki: ' + ch.puzzle + '</p>' : '') +
        '</article>';
      }).join('');
      return;
    }
    if (modalTab === 'cast') {
      els.modalTitle.textContent = 'Daftar Pemeran & Peran';
      els.modalBody.innerHTML = '<p class="vn-empty" style="margin-bottom:14px">Setiap nama disertai perannya. Peran diperkenalkan saat tokoh pertama kali muncul.</p>' +
        Object.keys(D.cast).filter(function (key) { return key !== 'narrator' && key !== 'you'; }).map(function (key) {
          var c = D.cast[key];
          return '<article class="vn-cast-item">' +
            '<strong>' + c.name + '</strong>' +
            '<span class="vn-cast-role">' + (c.label || c.role) + '</span>' +
            '<p>' + (c.intro || c.role) + '</p>' +
          '</article>';
        }).join('');
      return;
    }
    if (modalTab === 'glossary') {
      els.modalTitle.textContent = 'Glosarium Adhyaksa';
      els.modalBody.innerHTML = D.glossary.map(function (item) {
        return '<div class="vn-glossary-item"><strong>' + item.term + '</strong><p>' + item.def + '</p></div>';
      }).join('');
      return;
    }
    if (modalTab === 'refs') {
      els.modalTitle.textContent = 'Rujukan & Jejak Klasik';
      var classicRefs = (D.classicRefs || []).map(function (item) {
        return '<div class="vn-glossary-item"><strong>' + item.title + '</strong><p>' + item.note + '</p></div>';
      }).join('');
      els.modalBody.innerHTML = '<p class="vn-empty" style="margin-bottom:14px">Jejak cerita mode klasik dan rujukan manajerial/hukum yang menjadi lensa visual novel. Tokoh dan peristiwa tetap fiktif.</p>' +
        (classicRefs ? '<h3 class="vn-ref-heading">Jejak Mode Klasik</h3>' + classicRefs : '') +
        '<h3 class="vn-ref-heading">Rujukan Manajerial & Hukum</h3>' +
        (D.references || []).map(function (item) {
          return '<div class="vn-glossary-item"><strong>' + item.author + ' · <em>' + item.work + '</em></strong><p>' + item.note + '</p></div>';
        }).join('');
      return;
    }
    els.modalTitle.textContent = 'Riwayat Percakapan';
    if (!state.log.length) {
      els.modalBody.innerHTML = '<p class="vn-empty">Riwayat akan muncul saat kamu mulai membaca bab.</p>';
      return;
    }
    var names = { choice: 'Pilihan', outcome: 'Catatan', epilogue: 'Epilog' };
    els.modalBody.innerHTML = state.log.map(function (item) {
      var cast = castOf(item.who);
      var name = names[item.who] || (item.who === 'narrator' ? 'Narasi' : item.who === 'you' ? 'Kamu (Jaksa)' : cast.name + ' (' + (cast.label || cast.role) + ')');
      return '<p class="vn-log-item"><strong>' + name + '</strong>' + item.text + '</p>';
    }).join('');
    els.modalBody.scrollTop = els.modalBody.scrollHeight;
  }

  function openCodex(tab) {
    clearAuto();
    modalTab = tab || 'notes';
    els.modal.hidden = false;
    renderCodex();
    els.modalClose.focus();
  }

  function closeCodex() {
    els.modal.hidden = true;
    if (autoEnabled && (state.phase === 'dialogue' || state.phase === 'epilogue')) scheduleAuto();
  }

  function setupTitle() {
    els.titleLede.textContent = D.intro;
    var saved = loadSave();
    if (saved) {
      els.resume.hidden = false;
      var savedChapter = D.chapters[saved.chapter];
      els.resume.textContent = savedChapter && savedChapter.branch ? 'Lanjutkan Cabang' : 'Lanjutkan Bab ' + pad(savedChapter ? mainNumber(savedChapter.id) : saved.chapter + 1);
    }
  }

  function updateSoundButton() {
    var on = !window.Sound || window.Sound.isEnabled();
    els.sound.setAttribute('aria-pressed', on ? 'true' : 'false');
    els.sound.setAttribute('aria-label', on ? 'Matikan suara' : 'Nyalakan suara');
    els.sound.title = on ? 'Suara aktif' : 'Suara mati';
  }

  els.start.addEventListener('click', startNew);
  els.resume.addEventListener('click', resumeGame);
  els.stage.addEventListener('click', function (e) {
    if (e.target.closest('button') || !els.modal.hidden) return;
    soundClick();
    advance();
  });
  els.saveBtn.addEventListener('click', function () {
    soundClick();
    var stored = save();
    var old = els.saveBtn.textContent;
    els.saveBtn.textContent = stored ? 'Tersimpan' : 'Gagal simpan';
    els.saveBtn.classList.toggle('is-on', stored);
    setTimeout(function () { els.saveBtn.textContent = old; els.saveBtn.classList.remove('is-on'); }, 1800);
  });
  els.exitBtn.addEventListener('click', function () {
    soundClick();
    openPause();
  });
  els.quickSave.addEventListener('click', function () {
    soundClick();
    openPause();
  });
  els.pauseExit.addEventListener('click', function () {
    soundClick();
    exitToTitle(pauseSaveFailed);
  });
  els.pauseResume.addEventListener('click', function () {
    soundClick();
    closePause();
  });
  els.pause.addEventListener('click', function (e) {
    if (e.target === els.pause) closePause();
  });
  els.autoBtn.addEventListener('click', function () {
    soundClick();
    setAuto(!autoEnabled);
  });
  els.codexBtn.addEventListener('click', function () { soundClick(); openCodex('notes'); });
  els.logBtn.addEventListener('click', function () { soundClick(); openCodex('log'); });
  els.modalClose.addEventListener('click', closeCodex);
  els.modal.addEventListener('click', function (e) {
    if (e.target === els.modal) closeCodex();
  });
  els.modalTabs.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-tab]');
    if (!btn) return;
    modalTab = btn.dataset.tab;
    renderCodex();
  });
  if (window.Sound) {
    els.sound.addEventListener('click', function () {
      window.Sound.setEnabled(!window.Sound.isEnabled());
      updateSoundButton();
      soundClick();
    });
  } else {
    els.sound.hidden = true;
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!els.pause.hidden) { closePause(); return; }
      if (!els.modal.hidden) { closeCodex(); return; }
    }
    if (!els.game.classList.contains('is-active') || !els.modal.hidden || !els.pause.hidden) return;
    if (state.phase === 'choice' && (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')) {
      var buttons = els.choice.querySelectorAll('[data-choice]');
      var opt = buttons[parseInt(e.key, 10) - 1];
      if (opt) { e.preventDefault(); opt.click(); }
      return;
    }
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target && e.target.closest && e.target.closest('button, a[href], input, textarea, select')) return;
    if (state.phase !== 'dialogue' && state.phase !== 'epilogue') return;
    e.preventDefault();
    soundClick();
    advance();
  });

  function persistProgress() {
    if (window.JaksaProfiles && JaksaProfiles.isSwitching()) return;
    if (els.game.classList.contains('is-active')) save();
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') persistProgress();
  });
  window.addEventListener('pagehide', persistProgress);

  setupTitle();
  updateHud();
  updateSoundButton();
  setBg('archive');
}());
