// Fireworks shows, champagne toasts, chimes, and the New Year's Eve midnight countdown.
// No permanent animation loops: DOM nodes exist only during a show and are removed afterwards.
(function () {
  'use strict';
  var MIN_MS = 5 * 60 * 1000;
  var MAX_MS = 9 * 60 * 1000;
  var WELCOME_MS = 6500;
  var FIREWORKS_MS = 9000;
  var TOAST_MS = 6500;
  var MIDNIGHT_MS = 24000;
  var CHIME_GAP_MS = 4 * 60 * 60 * 1000; // Automatic shows are silent in between.

  var timer = null;
  var activeTimer = null;
  var active = null; // 'fireworks' | 'toast' | 'countdown' | 'midnight'
  var layer = null;
  var showCount = 0;
  var celebrated = 0; // Year whose arrival has been celebrated.
  var audioCtx = null;

  function saved(key, old) {
    try { return (localStorage.getItem(key) || localStorage.getItem(old)) !== 'off'; } catch (_) { return true; }
  }
  // A frame that was muted (or had visits off) for Christmas stays that way.
  var soundEnabled = saved('homehq.partySound', 'homehq.santaSound');
  var showsEnabled = saved('homehq.partyShows', 'homehq.santaVisits');

  function isNightMode() { return App.mode === 'night' || App.mode === 'nightdash'; }
  function isQuietTime() {
    var h = App.now().getHours();
    return isNightMode() || h >= 22 || h < 7;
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

  // Opening phrase of Auld Lang Syne on synthesized bells: [frequency, beats].
  var MELODY = [
    [523.25, 1], [698.46, 1.5], [698.46, 0.5], [698.46, 1], [880, 1], [783.99, 1.5], [698.46, 0.5], [783.99, 1], [880, 1],
    [698.46, 1.5], [698.46, 0.5], [880, 1], [1046.5, 1], [1174.66, 3]
  ];
  // Remembered across reloads so an update does not restart the four-hour wait.
  var lastChime = 0;
  try { lastChime = Number(localStorage.getItem('homehq.partyChimeAt')) || 0; } catch (_) {}
  function chimeDue() {
    var since = App.now() - lastChime;
    return since < 0 || since >= CHIME_GAP_MS; // Negative: the clock was corrected backwards.
  }
  // Tapping to launch always plays and leaves the automatic schedule alone.
  function playChimes(manual) {
    if (!soundEnabled || (!manual && (isQuietTime() || !chimeDue()))) return;
    var ctx = unlockAudio();
    if (!ctx || ctx.state === 'suspended') return;
    try {
      var at = ctx.currentTime + 0.06, master = ctx.createGain();
      master.gain.setValueAtTime(0.17, at);
      master.connect(ctx.destination);
      MELODY.forEach(function (n) {
        var len = n[1] * 0.4;
        [1, 2, 3.01].forEach(function (mult, i) {
          var osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = i === 0 ? 'triangle' : 'sine';
          osc.frequency.setValueAtTime(n[0] * mult, at);
          g.gain.setValueAtTime(0.0001, at);
          g.gain.exponentialRampToValueAtTime([0.55, 0.2, 0.07][i], at + 0.012);
          g.gain.exponentialRampToValueAtTime(0.0001, at + len + 0.3);
          osc.connect(g); g.connect(master);
          osc.start(at); osc.stop(at + len + 0.35);
        });
        at += len;
      });
      if (!manual) {
        lastChime = +App.now();
        try { localStorage.setItem('homehq.partyChimeAt', String(lastChime)); } catch (_) {}
      }
    } catch (_) {}
  }

  function clearActive() {
    clearTimeout(activeTimer);
    activeTimer = null;
    active = null;
    if (layer) layer.innerHTML = '';
  }

  // x, y, size, delay (s), colours
  var BURSTS = [
    [230, 210, 300, 0.7, '#FFD766', '#FF7FAE'], [1040, 180, 340, 1.3, '#8FB0FF', '#FFFFFF'], [640, 150, 280, 2.1, '#FF7FAE', '#FFD766'],
    [170, 560, 260, 2.9, '#B79BFF', '#8FF0DC'], [1110, 550, 300, 3.5, '#FFD766', '#FFF3C9'], [420, 170, 300, 4.4, '#8FF0DC', '#8FB0FF'],
    [880, 140, 320, 5.1, '#FF9C6B', '#FFD766'], [640, 640, 280, 5.9, '#8FB0FF', '#FF7FAE']
  ];
  function fireworksHTML(title, sub, midnight) {
    return '<div class="party-show' + (midnight ? ' party-show--midnight' : '') + '" role="presentation"><div class="party-sky"></div>' +
      BURSTS.map(function (b) {
        return '<div class="party-rocket" style="left:' + (b[0] - 2) + 'px;top:' + b[1] + 'px;animation-delay:' + (b[3] - 0.7).toFixed(1) + 's"></div>' +
          '<div class="party-burst" style="left:' + (b[0] - b[2] / 2) + 'px;top:' + (b[1] - b[2] / 2) + 'px;animation-delay:' + b[3] + 's">' + App.festiveArt.firework(b[2], b[4], b[5]) + '</div>';
      }).join('') +
      '<div class="party-title"><b>' + App.esc(title) + '</b><span>' + App.esc(sub) + '</span></div></div>';
  }

  function present(kind, html, ms) {
    clearActive();
    active = kind;
    layer.innerHTML = html;
    activeTimer = setTimeout(clearActive, ms);
  }

  function show(kind, manual) {
    if (!layer || App.festive === 'classic') return false;
    if (active === 'countdown' || active === 'midnight') return false;
    if (!manual && (document.hidden || isNightMode())) return false;
    showCount++;
    var now = App.now(), year = App.newYearFor(now), arrived = now.getMonth() === 0;
    if ((kind || (showCount % 3 === 0 ? 'toast' : 'fireworks')) === 'toast') {
      present('toast', '<div class="party-toast" role="presentation"><div class="party-bubble">Cheers to ' + year + '!</div>' + App.festiveArt.toast() + '</div>', TOAST_MS);
    } else {
      var titles = arrived ? ['Happy New Year!', 'Hello, ' + year + '!'] : ['Cheers to ' + year + '!', 'Goodbye, ' + (year - 1) + '!'];
      present('fireworks', fireworksHTML(titles[showCount % 2 ? 0 : 1], App.newYearCountdown(now)), FIREWORKS_MS);
    }
    playChimes(!!manual);
    return true;
  }

  // Ten-second countdown on Dec 31, then a longer show. A missed tick at 12:00:00 still celebrates.
  function midnightTick(n) {
    if (!layer || !showsEnabled || App.festive === 'classic' || isNightMode()) return;
    var m = n.getMonth(), d = n.getDate(), h = n.getHours(), min = n.getMinutes(), s = n.getSeconds();
    if (m === 11 && d === 31 && h === 23 && min === 59 && s >= 50) {
      present('countdown', '<div class="party-show party-show--count" role="presentation"><div class="party-sky"></div><div class="party-count num">' + (60 - s) + '</div></div>', 3000);
    } else if (m === 0 && d === 1 && h === 0 && min === 0 && s < 15 && celebrated !== n.getFullYear()) {
      celebrated = n.getFullYear();
      present('midnight', fireworksHTML('Happy New Year!', 'Welcome to ' + celebrated, true), MIDNIGHT_MS);
      playChimes(false);
    }
  }

  function scheduleNext(delayMs) {
    clearTimeout(timer);
    timer = null;
    if (!showsEnabled || App.festive === 'classic') return;
    timer = setTimeout(function () {
      timer = null;
      show(null, false);
      scheduleNext();
    }, typeof delayMs === 'number' ? delayMs : MIN_MS + Math.round(Math.random() * (MAX_MS - MIN_MS)));
  }

  App.party = {
    get sound() { return soundEnabled; },
    get shows() { return showsEnabled; },
    setSound: function (on) {
      soundEnabled = !!on;
      try { localStorage.setItem('homehq.partySound', soundEnabled ? 'on' : 'off'); } catch (_) {}
    },
    setShows: function (on) {
      showsEnabled = !!on;
      try { localStorage.setItem('homehq.partyShows', showsEnabled ? 'on' : 'off'); } catch (_) {}
      if (showsEnabled) scheduleNext();
      else { clearTimeout(timer); timer = null; clearActive(); }
    },
    start: function (kind) {
      unlockAudio();
      var shown = show(kind || 'fireworks', true);
      if (shown) scheduleNext();
      return shown;
    }
  };

  App.on('ready', function () {
    layer = App.$('#partyLayer');
    document.addEventListener('pointerdown', function () {
      if (soundEnabled && App.festive !== 'classic') unlockAudio();
      // Someone is using the frame: get an ordinary show out of the way. Midnight plays through.
      if (active === 'fireworks' || active === 'toast') clearActive();
    }, { capture: true, passive: true });
    scheduleNext(WELCOME_MS);
  });
  App.on('second', midnightTick);
  App.on('festive', function (f) {
    if (f === 'classic') { clearTimeout(timer); timer = null; clearActive(); }
    else if (!timer) scheduleNext(WELCOME_MS);
  });
  App.on('mode', function () { if (isNightMode()) clearActive(); });
})();
