/* Efek suara sintetis dengan Web Audio API — tanpa aset eksternal. */
window.Sound = (function () {
  var ctx = null;
  var enabled = true;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, vol, slideTo) {
    var c = ensure();
    if (!c || !enabled) return;
    var t0 = c.currentTime + (start || 0);
    var osc = c.createOscillator();
    var gain = c.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol || 0.08, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(start, dur, vol, filterFreq) {
    var c = ensure();
    if (!c || !enabled) return;
    var t0 = c.currentTime + (start || 0);
    var len = Math.max(1, Math.floor(c.sampleRate * dur));
    var buf = c.createBuffer(1, len, c.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    var src = c.createBufferSource();
    src.buffer = buf;
    var filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq || 900;
    var gain = c.createGain();
    gain.gain.value = vol || 0.2;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(c.destination);
    src.start(t0);
  }

  return {
    setEnabled: function (v) { enabled = !!v; },
    isEnabled: function () { return enabled; },
    unlock: function () { ensure(); },
    click: function () { tone(520, 0, 0.06, 'triangle', 0.05); },
    hover: function () { tone(760, 0, 0.03, 'sine', 0.025); },
    flip: function () { tone(420, 0, 0.07, 'triangle', 0.05, 620); },
    correct: function () {
      tone(660, 0, 0.11, 'sine', 0.07);
      tone(880, 0.09, 0.13, 'sine', 0.065);
      tone(1320, 0.19, 0.22, 'sine', 0.055);
    },
    wrong: function () {
      tone(190, 0, 0.2, 'sawtooth', 0.055, 120);
      tone(140, 0.11, 0.24, 'square', 0.035, 90);
    },
    stamp: function () {
      noise(0, 0.13, 0.28, 520);
      tone(120, 0, 0.12, 'sine', 0.12, 70);
    },
    gavel: function () {
      noise(0, 0.09, 0.3, 1600);
      tone(150, 0, 0.14, 'sine', 0.16, 60);
    },
    tick: function () { tone(980, 0, 0.035, 'sine', 0.03); },
    match: function () {
      tone(700, 0, 0.09, 'sine', 0.06);
      tone(1050, 0.07, 0.14, 'sine', 0.055);
    },
    fanfare: function () {
      var notes = [523, 659, 784, 1046, 1318];
      for (var i = 0; i < notes.length; i++) {
        tone(notes[i], i * 0.13, 0.3, 'triangle', 0.07);
      }
      tone(1568, 0.66, 0.6, 'sine', 0.06);
    }
  };
})();
