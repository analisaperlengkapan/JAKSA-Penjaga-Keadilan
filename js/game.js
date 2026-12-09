(function () {
  'use strict';

  var D = window.GAME_DATA;
  var Sound = window.Sound;
  var STORE_KEY = 'jaksa.v1';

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

  /* ---------------- state ---------------- */
  var state = (function () {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        return {
          scores: Array.isArray(s.scores) && s.scores.length === 4
            ? s.scores.map(function (v) { return typeof v === 'number' ? clamp(Math.round(v), 0, 100) : null; })
            : [null, null, null, null],
          sound: s.sound !== false,
          best: typeof s.best === 'number' ? s.best : 0
        };
      }
    } catch (e) { /* penyimpanan tidak tersedia */ }
    return { scores: [null, null, null, null], sound: true, best: 0 };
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
  function rankFor(total) {
    for (var i = 0; i < D.ranks.length; i++) {
      if (total >= D.ranks[i].min) return D.ranks[i];
    }
    return D.ranks[D.ranks.length - 1];
  }

  /* ---------------- elemen global ---------------- */
  var stageRoot, mapRoot, finalRoot, toastEl, modalEl;
  var currentCleanup = null;
  var currentKeyHandler = null;
  var toastTimer = null;

  function showScreen(id) {
    var cf = document.getElementById('confetti');
    if (cf) cf.innerHTML = '';
    $$('.screen').forEach(function (s) { s.classList.toggle('is-active', s.id === id); });
    window.scrollTo(0, 0);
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
    if (typeof modalEl.showModal === 'function') modalEl.showModal();
    else modalEl.setAttribute('open', '');
  }
  function closeModal() {
    if (typeof modalEl.close === 'function') modalEl.close();
    else modalEl.removeAttribute('open');
  }

  /* ---------------- kerangka tahap ---------------- */
  function stageShell(meta, headHtml, bodyHtml) {
    stageRoot.innerHTML =
      '<div class="stage-topbar">' +
        '<button class="back-btn" id="btn-back" type="button">' + icon('back') + 'Peta Karier</button>' +
        '<div class="stage-progress">Tahap <strong>' + meta.id + '</strong> dari 4</div>' +
      '</div>' + headHtml + bodyHtml;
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
  function finishStage(index, rawScore, stats, message, extraHtml) {
    cleanupStage();
    var score = clamp(Math.round(rawScore), 0, 100);
    state.scores[index] = score;
    state.best = Math.max(state.best || 0, totalScore());
    save();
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
        (extraHtml || '') +
        '<div class="result-actions">' +
          '<button class="btn btn-ghost btn-small" id="res-map" type="button">Peta Karier</button>' +
          '<button class="btn btn-ghost btn-small" id="res-retry" type="button">Ulangi</button>' +
          '<button class="btn btn-gold btn-small" id="res-next" type="button">' + (next ? 'Tahap Berikutnya' : 'Lihat Rapor') + '</button>' +
        '</div>' +
      '</div>';

    var ring = document.getElementById('score-ring');
    var num = document.getElementById('ring-num');
    var start = null;
    function animate(ts) {
      if (!start) start = ts;
      var t = Math.min(1, (ts - start) / 700);
      var eased = 1 - Math.pow(1 - t, 3);
      var val = Math.round(score * eased);
      num.textContent = val;
      ring.style.setProperty('--p', (score * eased).toFixed(1));
      if (t < 1) requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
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
      card.addEventListener('dragstart', function (ev) {
        ev.dataTransfer.setData('text/plain', 'report');
        ev.dataTransfer.effectAllowed = 'move';
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', function () { card.classList.remove('dragging'); });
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
      idx++;
      locked = false;
      if (idx >= total) { finish(); return; }
      renderReport();
    }

    function tick() {
      if (finished) return;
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
     TAHAP 2 — BERKAS PENUNTUTAN
     ================================================================ */
  function startStage2() {
    var meta = D.stages[1];
    var caseIndex = 0;
    var phase = 'evidence';
    var selected = {};
    var evScore = 0, artScore = 0;
    var locked = false;

    function dotsHtml() {
      var step = caseIndex * 2 + (phase === 'article' ? 1 : 0);
      var out = '';
      for (var i = 0; i < 4; i++) {
        out += '<span class="' + (i < step ? 'done' : i === step ? 'on' : '') + '"></span>';
      }
      return out;
    }

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 2 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Pilih alat bukti yang sah, lalu tentukan pasal yang paling tepat. Berkas yang lemah bisa gugur di persidangan.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Berkas', (caseIndex + 1) + '/2') +
          hudItem('Skor', Math.round(evScore + artScore), 's2-score') +
          hudItem('Langkah', (caseIndex * 2 + (phase === 'article' ? 2 : 1)) + '/4') +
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
            '<div id="s2-feedback"></div>' +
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
        return '<button class="article-opt" type="button" data-i="' + i + '">' +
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

      var pts = clamp(25 * (pickedValid - pickedInvalid) / validTotal, 0, 25);
      evScore += pts;
      var scoreEl = document.getElementById('s2-score');
      if (scoreEl) scoreEl.textContent = Math.round(evScore + artScore);
      var tone = pts >= 20 ? 'ok' : pts >= 10 ? '' : 'bad';
      var note = pickedInvalid > 0
        ? 'Ada alat bukti tidak sah yang ikut dimasukkan.'
        : missedValid > 0
          ? 'Masih ada alat bukti sah yang terlewat.'
          : 'Semua alat bukti sah berhasil dikumpulkan.';
      document.getElementById('s2-feedback').innerHTML =
        '<div class="feedback ' + tone + '"><strong>' + Math.round(pts) + ' / 25 poin.</strong> ' + note + '</div>';

      var actions = document.getElementById('s2-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s2-next" type="button">Lanjut ke Pasal</button>';
      document.getElementById('s2-next').onclick = function () {
        Sound.click();
        phase = 'article';
        selected = {};
        locked = false;
        render();
      };
      if (pts >= 20) Sound.correct(); else Sound.wrong();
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
        if (c.articles[i].correct) el.classList.add('correct');
        if (i === pick && !c.articles[i].correct) el.classList.add('incorrect');
      });

      if (ok) { artScore += 25; Sound.correct(); } else Sound.wrong();
      var scoreEl = document.getElementById('s2-score');
      if (scoreEl) scoreEl.textContent = Math.round(evScore + artScore);
      document.getElementById('s2-feedback').innerHTML =
        '<div class="feedback ' + (ok ? 'ok' : 'bad') + '"><strong>' +
        (ok ? 'Pasal tepat. +25 poin.' : 'Pasal kurang tepat.') + '</strong> ' + chosen.why +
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
        { label: 'Alat bukti', value: Math.round(evScore) + '/50', cls: evScore >= 35 ? 'good' : evScore < 20 ? 'bad' : '' },
        { label: 'Pasal', value: Math.round(artScore) + '/50', cls: artScore >= 40 ? 'good' : artScore < 25 ? 'bad' : '' },
        { label: 'Berkas', value: '2/2' }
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
  function startStage3() {
    var meta = D.stages[2];
    var qIndex = 0, correctCount = 0;
    var answers = [];
    var remaining = 20, timer = null;
    var locked = false, finished = false;

    function headHtml() {
      return '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 3 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Penasihat hukum menguji penguasaanmu tentang tugas, fungsi, dan asas kejaksaan. Jawab sebelum waktu habis.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Soal', (qIndex + 1) + '/' + D.quiz.length, 's3-count') +
          hudItem('Benar', correctCount, 's3-correct') +
          hudItem('Skor', correctCount * 10, 's3-score') +
        '</div>' +
      '</div>';
    }

    function renderQuestion() {
      var q = D.quiz[qIndex];
      var dots = D.quiz.map(function (_, i) {
        var cls = answers[i] === true ? 'ok' : answers[i] === false ? 'no' : i === qIndex ? 'on' : '';
        return '<span class="' + cls + '"></span>';
      }).join('');

      var body =
        '<div class="q-meta">' +
          '<div class="q-dots">' + dots + '</div>' +
          '<div class="q-timer" id="s3-timer">20s</div>' +
        '</div>' +
        '<div class="court">' +
          '<div class="court-side"><div class="avatar">JPU</div><span>Jaksa Penuntut Umum</span></div>' +
          '<div class="speech">' +
            '<span class="speaker">Penasihat Hukum</span>' +
            '<p>' + q.q + '</p>' +
            '<div class="verdict-stamp" id="s3-stamp"></div>' +
          '</div>' +
          '<div class="court-side ph"><div class="avatar">PH</div><span>Penasihat Hukum</span></div>' +
        '</div>' +
        '<div class="quiz-options" id="s3-opts">' + q.opts.map(function (o, i) {
          return '<button class="q-opt" type="button" data-i="' + i + '">' +
            '<span class="key">' + (i + 1) + '</span><span>' + o.t + '</span>' +
          '</button>';
        }).join('') + '</div>' +
        '<div id="s3-feedback"></div>' +
        '<div class="stage-actions" id="s3-actions"></div>';

      stageShell(meta, headHtml(), body);
      $$('#s3-opts .q-opt').forEach(function (el) {
        el.addEventListener('click', function () { answer(+el.dataset.i); });
      });
      remaining = 20;
      updateTimer();
      startTimer();
    }

    function startTimer() {
      clearInterval(timer);
      timer = setInterval(function () {
        if (locked || finished) return;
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
      var el = document.getElementById('s3-timer');
      if (!el) return;
      el.textContent = Math.ceil(remaining) + 's';
      el.classList.toggle('low', remaining <= 7);
    }

    function answer(pick) {
      if (locked || finished) return;
      locked = true;
      clearInterval(timer);
      var q = D.quiz[qIndex];
      var isCorrect = pick >= 0 && q.opts[pick].correct;
      answers[qIndex] = isCorrect;
      if (isCorrect) { correctCount++; Sound.correct(); } else Sound.wrong();

      $$('#s3-opts .q-opt').forEach(function (el) {
        var i = +el.dataset.i;
        el.classList.add('locked');
        if (q.opts[i].correct) el.classList.add('correct');
        else if (i === pick) el.classList.add('incorrect');
        else el.classList.add('dim');
      });

      var stamp = document.getElementById('s3-stamp');
      var dot = document.querySelectorAll('.q-dots span')[qIndex];
      if (dot) dot.className = isCorrect ? 'ok' : 'no';
      if (isCorrect) {
        stamp.className = 'verdict-stamp show';
        stamp.textContent = 'Bantahan Ditolak';
      } else {
        stamp.className = 'verdict-stamp show bad';
        stamp.textContent = pick < 0 ? 'Waktu Habis' : 'Bantahan Diterima';
      }

      document.getElementById('s3-feedback').innerHTML =
        '<div class="feedback ' + (isCorrect ? 'ok' : 'bad') + '"><strong>' +
        (isCorrect ? 'Tepat.' : 'Belum tepat.') + '</strong> ' + q.why + '</div>';

      document.getElementById('s3-correct').textContent = correctCount;
      document.getElementById('s3-score').textContent = correctCount * 10;

      var actions = document.getElementById('s3-actions');
      actions.innerHTML = '<button class="btn btn-gold btn-small" id="s3-next" type="button">' +
        (qIndex < D.quiz.length - 1 ? 'Soal Berikutnya' : 'Selesaikan Tahap') + '</button>';
      document.getElementById('s3-next').onclick = function () {
        Sound.click();
        qIndex++;
        if (qIndex >= D.quiz.length) { finish(); return; }
        locked = false;
        renderQuestion();
      };
    }

    function finish() {
      if (finished) return;
      finished = true;
      clearInterval(timer);
      finishStage(2, correctCount * 10, [
        { label: 'Jawaban benar', value: correctCount + '/' + D.quiz.length, cls: correctCount >= 8 ? 'good' : correctCount < 5 ? 'bad' : '' },
        { label: 'Salah', value: (D.quiz.length - correctCount), cls: correctCount < D.quiz.length ? 'bad' : '' },
        { label: 'Skor', value: correctCount * 10 + '/100' }
      ], 'Kamu menjawab ' + correctCount + ' dari ' + D.quiz.length + ' pertanyaan dengan benar. Penguasaan tugas dan fungsi kejaksaan adalah fondasi penuntutan yang profesional.');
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
    var duration = 100, remaining = duration;
    var timer = null, finishTimer = null;
    var startedAt = Date.now();

    var head =
      '<div class="stage-head">' +
        '<div>' +
          '<p class="eyebrow">Tahap 4 · ' + meta.kicker + '</p>' +
          '<h1>' + meta.title + '</h1>' +
          '<p class="lede">Balik kartu dan cocokkan setiap putusan atau upaya hukum dengan tindakan eksekusi yang benar.</p>' +
        '</div>' +
        '<div class="hud">' +
          hudItem('Pasangan', '0/6', 's4-pairs') +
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
      '<div class="memory-foot"><span>Pasangan <strong id="mem-pairs">0</strong>/6</span><span>Salah cocok <strong id="mem-miss">0</strong></span><span>Waktu <strong id="mem-time">100s</strong></span></div>';

    stageShell(meta, head, body);

    $$('#mem-grid .mem-card').forEach(function (el) {
      el.addEventListener('click', function () { flip(el); });
    });

    function flip(el) {
      if (locked || finished) return;
      if (el.classList.contains('flipped') || el.classList.contains('matched')) return;
      el.classList.add('flipped');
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
        first = null;
        Sound.match();
        document.getElementById('s4-pairs').textContent = matched;
        document.getElementById('mem-pairs').textContent = matched;
        if (matched === D.pairs.length) finishTimer = setTimeout(finish, 700);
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
        setTimeout(function () {
          el.classList.remove('flipped', 'wrong');
          f.el.classList.remove('flipped', 'wrong');
          locked = false;
        }, 850);
      }
    }

    function tick() {
      if (finished) return;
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
      var elapsed = Math.min(duration, Math.round((Date.now() - startedAt) / 1000));
      var score = clamp(Math.round(matched / D.pairs.length * 100 - mismatches * 5), 0, 100);
      var pairsHtml = '<div class="mat-note" style="text-align:left">' +
        '<strong style="color:var(--gold-2)">Pasangan yang diuji</strong>' +
        '<ul class="help-list" style="margin-top:8px">' + D.pairs.map(function (p) {
          return '<li><strong>' + p.a + '</strong> → ' + p.b + '. ' + p.why + '</li>';
        }).join('') + '</ul></div>';
      finishStage(3, score, [
        { label: 'Pasangan', value: matched + '/6', cls: matched === 6 ? 'good' : '' },
        { label: 'Salah cocok', value: mismatches, cls: mismatches ? 'bad' : '' },
        { label: 'Waktu', value: elapsed + 's' }
      ], 'Eksekusi adalah pelaksanaan putusan yang telah berkekuatan hukum tetap. Pemulihan aset dan perampasan barang bukti merupakan bagian penting dari penegakan hukum.', pairsHtml);
    }

    timer = setInterval(tick, 100);
    updateTimer();

    currentCleanup = function () { clearInterval(timer); clearTimeout(finishTimer); };
  }

  /* ================================================================
     PETA KARIER & RAPOR
     ================================================================ */
  function renderMap() {
    var total = totalScore();
    var done = completedCount();
    var rank = rankFor(total);

    var cards = D.stages.map(function (s, i) {
      var sc = state.scores[i];
      var locked = i > 0 && state.scores[i - 1] === null;
      var stateLabel = sc !== null ? 'Selesai' : locked ? 'Terkunci' : 'Siap';
      var thresholds = [40, 65, 85];
      var stars = thresholds.map(function (min) {
        return '<svg class="' + (sc !== null && sc >= min ? 'on' : '') + '" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true">' + ICONS.star + '</svg>';
      }).join('');

      return '<article class="stage-card ' + (locked ? 'locked' : '') + ' ' + (sc !== null ? 'done' : '') + '">' +
        '<div class="stage-card-top">' +
          '<span class="stage-num">' + pad2(s.id) + '</span>' +
          '<span class="stage-icon">' + icon(s.icon) + '</span>' +
          '<span class="stage-state">' + stateLabel + '</span>' +
        '</div>' +
        '<div class="stage-body">' +
          '<p class="stage-kicker">' + s.kicker + '</p>' +
          '<h2>' + s.title + '</h2>' +
          '<p class="stage-desc">' + s.desc + '</p>' +
          '<p class="stage-skill">' + s.skill + '</p>' +
        '</div>' +
        '<div class="stage-card-foot">' +
          '<div class="stars" aria-label="Bintang">' + stars + '</div>' +
          '<button class="btn ' + (sc !== null ? 'btn-ghost' : 'btn-gold') + ' btn-small" data-stage="' + s.id + '" type="button"' + (locked ? ' disabled' : '') + '>' +
            (sc !== null ? 'Ulangi' : 'Mulai') +
          '</button>' +
        '</div>' +
      '</article>';
    }).join('');

    mapRoot.innerHTML =
      '<div class="map-head">' +
        '<div>' +
          '<p class="eyebrow">Peta Karier</p>' +
          '<h1 class="map-title">Hari Pertama di Kejaksaan</h1>' +
          '<p class="map-sub">Selesaikan empat tahap untuk menguji pemahamanmu tentang tugas dan fungsi kejaksaan. Setiap tahap bernilai maksimal 100 poin.</p>' +
        '</div>' +
        '<div class="map-status">' +
          '<div class="rank-chip"><span>Pangkat saat ini</span><strong>' + rank.name + '</strong></div>' +
          '<div class="total-chip"><span>Total skor</span><strong>' + total + ' / 400</strong></div>' +
        '</div>' +
      '</div>' +
      '<div class="stage-grid">' + cards + '</div>' +
      '<div class="map-foot">' +
        '<button class="btn btn-ghost btn-small" id="map-material" type="button">Lihat Materi</button>' +
        '<button class="btn btn-gold btn-small" id="map-final" type="button"' + (done < 4 ? ' disabled' : '') + '>Lihat Rapor Karier</button>' +
      '</div>';

    $$('[data-stage]', mapRoot).forEach(function (btn) {
      btn.addEventListener('click', function () {
        Sound.unlock();
        Sound.click();
        startStage(+btn.dataset.stage);
      });
    });
    document.getElementById('map-material').onclick = function () { Sound.click(); openModal(materialHtml()); };
    document.getElementById('map-final').onclick = function () { Sound.click(); renderFinal(); };
  }

  function renderFinal() {
    var total = totalScore();
    var rank = rankFor(total);

    finalRoot.innerHTML =
      '<div class="final-wrap">' +
        '<div class="final-hero">' +
          '<div class="rank-badge">' + icon('scale') + '</div>' +
          '<p class="eyebrow" style="justify-content:center">Rapor Karier</p>' +
          '<h1 class="final-title">Kamu diangkat sebagai <em>' + rank.name + '</em></h1>' +
          '<p class="final-sub">' + rank.desc + '</p>' +
          '<div class="final-score"><strong>' + total + '</strong><span>/ 400 poin</span></div>' +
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
          '<button class="btn btn-ghost btn-small" id="final-material" type="button">Lihat Materi</button>' +
          '<button class="btn btn-gold btn-small" id="final-replay" type="button">Main Lagi</button>' +
        '</div>' +
      '</div>';

    showScreen('screen-final');
    requestAnimationFrame(function () {
      $$('.bar-fill', finalRoot).forEach(function (b) { b.style.width = b.dataset.w + '%'; });
    });
    if (total >= 240) { confetti(); Sound.fanfare(); }

    document.getElementById('final-map').onclick = function () { Sound.click(); renderMap(); showScreen('screen-map'); };
    document.getElementById('final-material').onclick = function () { Sound.click(); openModal(materialHtml()); };
    document.getElementById('final-replay').onclick = function () { Sound.click(); confirmReset(); };
  }

  function confirmReset() {
    openModal(
      '<h2>Mulai dari awal?</h2>' +
      '<p class="modal-lede">Seluruh skor tahap akan dihapus dan kamu memulai karier sebagai Jaksa muda dari tahap pertama.</p>' +
      '<div class="result-actions" style="justify-content:flex-start">' +
        '<button class="btn btn-ghost btn-small" id="reset-cancel" type="button">Batal</button>' +
        '<button class="btn btn-gold btn-small" id="reset-ok" type="button">Ya, mulai ulang</button>' +
      '</div>'
    );
    document.getElementById('reset-cancel').onclick = closeModal;
    document.getElementById('reset-ok').onclick = function () {
      state.scores = [null, null, null, null];
      save();
      closeModal();
      renderMap();
      startStage(1);
    };
  }

  function materialHtml() {
    var m = D.material;
    return '<h2>Tugas &amp; Fungsi Kejaksaan</h2>' +
      '<p class="modal-lede">' + m.intro + '</p>' +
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
      '<h3>Cara bermain</h3>' +
      '<ul class="help-list">' +
        '<li><strong>Verifikasi Laporan</strong> — seret kartu laporan ke bidang yang tepat, atau ketuk bidangnya.</li>' +
        '<li><strong>Berkas Penuntutan</strong> — pilih alat bukti yang sah lalu tentukan pasal yang tepat.</li>' +
        '<li><strong>Ruang Sidang</strong> — jawab 10 pertanyaan sebelum waktu habis.</li>' +
        '<li><strong>Eksekusi &amp; Pemulihan Aset</strong> — cocokkan putusan dengan tindakan eksekusi yang benar.</li>' +
      '</ul>' +
      '<p class="mat-note">Acuan: UU No. 16 Tahun 2004 tentang Kejaksaan Republik Indonesia jo. UU No. 11 Tahun 2021. Game ini dibuat untuk edukasi dan bukan simulasi hukum resmi.</p>';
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
    showScreen('screen-stage');
    if (n === 1) startStage1();
    else if (n === 2) startStage2();
    else if (n === 3) startStage3();
    else if (n === 4) startStage4();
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

    var bestEl = document.getElementById('best-score');
    if (bestEl) bestEl.textContent = state.best || '—';

    document.getElementById('btn-start').addEventListener('click', function () {
      Sound.unlock();
      Sound.click();
      renderMap();
      showScreen('screen-map');
    });
    document.getElementById('btn-learn').addEventListener('click', function () {
      Sound.click();
      openModal(materialHtml());
    });
    document.getElementById('btn-info').addEventListener('click', function () {
      Sound.click();
      openModal(materialHtml());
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

    document.addEventListener('keydown', function (ev) {
      if (modalEl.open) return;
      if (currentKeyHandler) currentKeyHandler(ev);
    });

    renderMap();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
