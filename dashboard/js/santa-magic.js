// Magical periodic Santa visits (sleigh flyover & cozy peek) + synthesized jingle bells.
// Zero permanent RAF loops: DOM nodes exist only during the ~7-10s visit and are cleaned up after.
(function () {
  'use strict';
  var MIN_MS = 5 * 60 * 1000;
  var MAX_MS = 9 * 60 * 1000;
  var WELCOME_MS = 6500;
  var SLEIGH_MS = 10000;
  var PEEK_MS = 6500;

  var timer = null;
  var activeTimer = null;
  var layer = null;
  var visitCount = 0;
  var audioCtx = null;

  var soundEnabled = true;
  var visitsEnabled = true;
  try {
    if (localStorage.getItem('homehq.santaSound') === 'off') soundEnabled = false;
    if (localStorage.getItem('homehq.santaVisits') === 'off') visitsEnabled = false;
  } catch (_) {}

  function isQuietTime() {
    if (App.mode === 'night' || App.mode === 'nightdash') return true;
    var h = App.now().getHours();
    return h >= 22 || h < 7;
  }

  function unlockAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume().catch(function () {});
      return audioCtx;
    } catch (_) { return null; }
  }

  // Synthesize a sparkling Jingle Bells chime melody + gentle sleigh-bell shimmer (offline, tiny).
  function playJingleBells(forceSound) {
    if (!soundEnabled) return;
    if (!forceSound && isQuietTime()) return;
    var ctx = unlockAudio();
    if (!ctx || ctx.state === 'suspended') return;
    try {
      var t0 = ctx.currentTime + 0.06;
      var master = ctx.createGain();
      master.gain.setValueAtTime(0.18, t0);
      master.connect(ctx.destination);

      // Jingle Bells motif: E5 E5 E5 | E5 E5 E5 | E5 G5 C5 D5 E5
      var notes = [
        [659.25, 0.00, 0.16], [659.25, 0.20, 0.16], [659.25, 0.40, 0.34],
        [659.25, 0.82, 0.16], [659.25, 1.02, 0.16], [659.25, 1.22, 0.34],
        [659.25, 1.64, 0.16], [783.99, 1.84, 0.16], [523.25, 2.04, 0.24],
        [587.33, 2.30, 0.14], [659.25, 2.48, 0.58]
      ];
      notes.forEach(function (n) {
        var freq = n[0], start = t0 + n[1], dur = n[2];
        // Bell fundamental + shimmering overtone
        [1, 2.0, 3.01].forEach(function (mult, idx) {
          var osc = ctx.createOscillator();
          var g = ctx.createGain();
          osc.type = idx === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(freq * mult, start);
          var peak = idx === 0 ? 0.55 : idx === 1 ? 0.22 : 0.08;
          g.gain.setValueAtTime(0.0001, start);
          g.gain.exponentialRampToValueAtTime(peak, start + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.22);
          osc.connect(g);
          g.connect(master);
          osc.start(start);
          osc.stop(start + dur + 0.25);
        });
      });

      // Soft metallic sleigh-bell jingles on the beat
      var jingleTimes = [0.0, 0.40, 0.82, 1.22, 1.64, 2.04, 2.48];
      var sampleRate = ctx.sampleRate || 44100;
      var bufLen = Math.floor(sampleRate * 0.11);
      var noiseBuf = ctx.createBuffer(1, bufLen, sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.32));
      jingleTimes.forEach(function (dt) {
        var src = ctx.createBufferSource();
        src.buffer = noiseBuf;
        var bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(5800 + Math.random() * 1400, t0 + dt);
        bp.Q.setValueAtTime(6, t0 + dt);
        var g = ctx.createGain();
        g.gain.setValueAtTime(0.16, t0 + dt);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dt + 0.11);
        src.connect(bp);
        bp.connect(g);
        g.connect(master);
        src.start(t0 + dt);
      });
    } catch (_) {}
  }

  function clearActive() {
    clearTimeout(activeTimer);
    activeTimer = null;
    if (layer) layer.innerHTML = '';
  }

  function showVisit(kind, manual) {
    if (!layer || App.festive === 'classic') return false;
    if (!manual && (document.hidden || App.mode === 'night' || App.mode === 'nightdash')) return false;
    clearActive();
    visitCount++;
    var mode = kind || (visitCount % 3 === 0 ? 'peek' : 'sleigh');
    var phrases = ['Ho! Ho! Ho!', 'Ho! Ho! Ho! Merry Christmas!', 'Jingle all the way!'];
    var text = mode === 'peek' ? 'Ho! Ho! Ho! Merry Christmas!' : phrases[(visitCount - 1) % phrases.length];

    if (mode === 'peek') {
      layer.innerHTML = '<div class="santa-peek" role="presentation">' +
        '<div class="santa-bubble santa-bubble--peek"><span>' + App.esc(text) + '</span></div>' +
        App.festiveArt.santaPeek() +
      '</div>';
      playJingleBells(!!manual);
      activeTimer = setTimeout(clearActive, PEEK_MS);
    } else {
      layer.innerHTML = '<div class="santa-flyover" role="presentation">' +
        '<div class="santa-bubble santa-bubble--sleigh"><span>' + App.esc(text) + '</span></div>' +
        App.festiveArt.santaSleigh() +
      '</div>';
      playJingleBells(!!manual);
      activeTimer = setTimeout(clearActive, SLEIGH_MS);
    }
    return true;
  }

  function scheduleNext(delayMs) {
    clearTimeout(timer);
    timer = null;
    if (!visitsEnabled || App.festive === 'classic') return;
    var wait = typeof delayMs === 'number' ? delayMs : (MIN_MS + Math.round(Math.random() * (MAX_MS - MIN_MS)));
    timer = setTimeout(function () {
      timer = null;
      if (App.festive === 'classic' || !visitsEnabled) return;
      showVisit(null, false);
      scheduleNext();
    }, wait);
  }

  App.santa = {
    get sound() { return soundEnabled; },
    get visits() { return visitsEnabled; },
    setSound: function (on) {
      soundEnabled = !!on;
      try { localStorage.setItem('homehq.santaSound', soundEnabled ? 'on' : 'off'); } catch (_) {}
      App.emit('santa');
    },
    setVisits: function (on) {
      visitsEnabled = !!on;
      try { localStorage.setItem('homehq.santaVisits', visitsEnabled ? 'on' : 'off'); } catch (_) {}
      if (!visitsEnabled) { clearTimeout(timer); timer = null; clearActive(); }
      else scheduleNext();
      App.emit('santa');
    },
    visit: function (kind) {
      unlockAudio();
      var shown = showVisit(kind || 'sleigh', true);
      if (shown && visitsEnabled) scheduleNext();
      return shown;
    },
    stop: clearActive
  };

  App.on('ready', function () {
    layer = App.$('#santaLayer');
    // Unlock audio smoothly on first tap anywhere on the frame.
    document.addEventListener('pointerdown', function () {
      if (soundEnabled && App.festive !== 'classic') unlockAudio();
    }, { capture: true, passive: true });
    if (visitsEnabled && App.festive !== 'classic') scheduleNext(WELCOME_MS);
  });

  App.on('festive', function (f) {
    if (f === 'classic') { clearTimeout(timer); timer = null; clearActive(); }
    else if (visitsEnabled && !timer) scheduleNext(WELCOME_MS);
  });

  App.on('mode', function (m) {
    if (m === 'night' || m === 'nightdash') clearActive();
  });
})();
