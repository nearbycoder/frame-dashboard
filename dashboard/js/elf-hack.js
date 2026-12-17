// One-day "Elves Hacked the Frame" mischief takeover (auto-active on Dec 17, 2026).
// Automatically turns itself off on Dec 18, and can be toggled manually in Display settings.
(function () {
  'use strict';
  var ELF_DAY = '2026-12-17';
  var MIN_MS = 3 * 60 * 1000;
  var MAX_MS = 5 * 60 * 1000;
  var WELCOME_MS = 4200;
  var PEEK_MS = 8200;

  var MESSAGES = [
    'Hehehe! We hacked your picture frame!',
    'ELF RULE #1: No chores today! (Just kidding, Mom!)',
    'Psst… we added 999 candy canes to Shopping!',
    'Santa checked twice — you’re on the SUPER NICE list!',
    'Caught us! Tap us to see our secret Elf Hacker Cam!',
    'Ho Ho HACKED! Don’t tell Santa we touched the Wi-Fi!'
  ];

  var mode = 'auto';
  try {
    var saved = localStorage.getItem('homehq.elfHack');
    if (saved === 'auto' || saved === 'on' || saved === 'off') mode = saved;
  } catch (_) {}

  var timer = null;
  var activeTimer = null;
  var layer = null;
  var bar = null;
  var msgIndex = 0;
  var audioCtx = null;

  function dateKey(date) {
    var d = date || App.now();
    var m = d.getMonth() + 1, day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function isActive(date) {
    if (App.festive === 'classic') return false;
    if (mode === 'on') return true;
    if (mode === 'off') return false;
    return dateKey(date) === ELF_DAY;
  }

  function isQuietTime() {
    if (App.mode === 'night' || App.mode === 'nightdash') return true;
    var h = App.now().getHours();
    return h >= 22 || h < 7;
  }

  function playElfBleep(forceSound) {
    if (App.santa && !App.santa.sound) return;
    if (!forceSound && isQuietTime()) return;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended' && audioCtx.resume) audioCtx.resume().catch(function () {});
      if (audioCtx.state === 'suspended') return;
      var t0 = audioCtx.currentTime + 0.04;
      var master = audioCtx.createGain();
      master.gain.setValueAtTime(0.14, t0);
      master.connect(audioCtx.destination);
      // Cheeky retro hacker bleeps into a cheerful ascending elf chime!
      var seq = [
        [880, 0.00, 0.06, 'square'],
        [1174.66, 0.07, 0.06, 'square'],
        [987.77, 0.14, 0.06, 'square'],
        [1318.51, 0.22, 0.09, 'triangle'],
        [1046.50, 0.34, 0.10, 'triangle'],
        [1318.51, 0.46, 0.10, 'triangle'],
        [1567.98, 0.58, 0.24, 'triangle']
      ];
      seq.forEach(function (n) {
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.type = n[3];
        osc.frequency.setValueAtTime(n[0], t0 + n[1]);
        g.gain.setValueAtTime(0.0001, t0 + n[1]);
        g.gain.exponentialRampToValueAtTime(n[3] === 'square' ? 0.24 : 0.45, t0 + n[1] + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[1] + n[2] + 0.08);
        osc.connect(g);
        g.connect(master);
        osc.start(t0 + n[1]);
        osc.stop(t0 + n[1] + n[2] + 0.1);
      });
    } catch (_) {}
  }

  function clearActive() {
    clearTimeout(activeTimer);
    activeTimer = null;
    if (layer) layer.innerHTML = '';
  }

  function syncChrome() {
    var on = isActive();
    document.documentElement.dataset.elfHack = on ? 'on' : 'off';
    if (bar) {
      bar.hidden = !on;
      if (on && !bar.firstChild) {
        bar.innerHTML = '<span class="elf-rec-dot"></span><b>ELF-OS v12.17 · FRAME HACKED BY THE ELVES!</b><span class="elf-bar-cta">Tap for Live Elf Cam</span>';
      }
    }
  }

  function peek(manual) {
    if (!layer || !isActive()) return false;
    if (!manual && (document.hidden || App.mode === 'night' || App.mode === 'nightdash')) return false;
    var M = window.ELF_MEDIA;
    if (!M || !M.peek) return false;
    clearActive();
    var msg = MESSAGES[msgIndex % MESSAGES.length];
    msgIndex++;
    layer.innerHTML = '<div class="elf-peek-wrap" role="presentation">' +
      '<button class="elf-peek-btn" data-open-elf-cam aria-label="Open Live Elf Hacker Cam">' +
        '<div class="elf-bubble"><span>' + App.esc(msg) + '</span></div>' +
        '<img class="elf-peek-img" src="' + M.peek + '" alt="Four mischievous elves peeking over the edge of the screen">' +
      '</button>' +
    '</div>';
    playElfBleep(!!manual);
    activeTimer = setTimeout(clearActive, PEEK_MS);
    return true;
  }

  function openCam() {
    var M = window.ELF_MEDIA;
    if (!M || !M.cam) return;
    clearActive();
    playElfBleep(true);
    var stamp = App.fmt ? App.fmt.time(App.now()) : '';
    App.sheet('<div class="elf-cam-modal">' +
      '<div class="elf-cam-head"><span class="elf-rec-dot"></span><b>NORTH POLE ELF CAM · LIVE FEED</b><span class="elf-cam-stamp">CAM-04 · ' + App.esc(stamp) + '</span></div>' +
      '<div class="elf-cam-frame">' +
        '<img src="' + M.cam + '" alt="Four elves caught red-handed hacking the smart picture frame on a tiny laptop">' +
        '<div class="elf-cam-hud-tl">ELF-OS ROOT // ACCESS GRANTED</div>' +
        '<div class="elf-cam-hud-br">CAUGHT RED-HANDED!</div>' +
      '</div>' +
      '<div class="elf-terminal" data-elf-log>' +
        '<div>&gt; [ELF-OS v12.17] Connected via peppermint USB cable… OK</div>' +
        '<div>&gt; [SHOPPING] Requesting 999 candy canes &amp; hot cocoa… PENDING MOM</div>' +
        '<div>&gt; [SANTA-LINK] Checking Naughty/Nice status… <b>SUPER NICE LIST ★</b></div>' +
        '<div data-elf-status>&gt; [ALERT] Uh oh! Someone tapped the screen! Act natural! 🧝</div>' +
      '</div>' +
      '<div class="elf-cam-actions">' +
        '<button class="btn elf-btn-giggle" data-elf-giggle>Elf giggle!</button>' +
        '<button class="btn btn--solid" data-close>Shoo Elves!</button>' +
      '</div>' +
    '</div>', {
      cls: 'sheet--elf-cam',
      onMount: function (sheet) {
        sheet.setAttribute('role', 'dialog');
        sheet.setAttribute('aria-modal', 'true');
        sheet.setAttribute('aria-label', 'Live Elf Hacker Cam');
        var quips = [
          '> [ELVES] Hehehe! We’re not leaving until we get cookies! 🍪',
          '> [BABY ELF] *types furiously on tiny keyboard* 01001000 01001111!',
          '> [TINSEL ELF] Don’t worry, we didn’t erase the calendar… mostly!',
          '> [PJ ELF] Santa says keep being awesome — only 8 days left! 🎄'
        ];
        var q = 0;
        sheet.querySelector('[data-elf-giggle]').onclick = function () {
          playElfBleep(true);
          sheet.querySelector('[data-elf-status]').textContent = quips[q % quips.length];
          q++;
        };
      }
    });
  }

  function scheduleNext(delayMs) {
    clearTimeout(timer);
    timer = null;
    if (!isActive()) return;
    var wait = typeof delayMs === 'number' ? delayMs : (MIN_MS + Math.round(Math.random() * (MAX_MS - MIN_MS)));
    timer = setTimeout(function () {
      timer = null;
      if (!isActive()) { syncChrome(); return; }
      peek(false);
      scheduleNext();
    }, wait);
  }

  App.elf = {
    DAY: ELF_DAY,
    get mode() { return mode; },
    isActive: isActive,
    setMode: function (next) {
      if (['auto', 'on', 'off'].indexOf(next) < 0) return;
      mode = next;
      try { localStorage.setItem('homehq.elfHack', mode); } catch (_) {}
      syncChrome();
      if (isActive()) scheduleNext(WELCOME_MS);
      else { clearTimeout(timer); timer = null; clearActive(); }
      App.emit('elf', isActive());
    },
    peek: peek,
    openCam: openCam,
    stop: clearActive
  };

  App.on('ready', function () {
    layer = App.$('#elfLayer');
    bar = App.$('#elfHackBar');
    if (bar) bar.addEventListener('click', openCam);
    if (layer) layer.addEventListener('click', function (e) {
      if (e.target.closest('[data-open-elf-cam]')) openCam();
    });
    syncChrome();
    if (isActive()) scheduleNext(WELCOME_MS);
  });

  App.on('festive', function () {
    syncChrome();
    if (isActive()) { if (!timer) scheduleNext(WELCOME_MS); }
    else { clearTimeout(timer); timer = null; clearActive(); }
  });

  App.on('mode', function (m) {
    if (m === 'night' || m === 'nightdash') clearActive();
  });

  // Automatically turn off right after midnight when Dec 18 arrives!
  App.on('minute', function () {
    var wasOn = document.documentElement.dataset.elfHack === 'on';
    var nowOn = isActive();
    if (wasOn !== nowOn) {
      syncChrome();
      if (!nowOn) { clearTimeout(timer); timer = null; clearActive(); }
      else scheduleNext(WELCOME_MS);
      App.emit('elf', nowOn);
    }
  });
})();
