// Alerts, banners and display settings.
(function () {
  'use strict';
  var $ = App.$;

  // ------------------------------------------------------------ banners (amber, actionable)
  App.banner = function (opts) {
    var box = $('#banners');
    var b = document.createElement('div');
    b.className = 'banner banner--' + (opts.tone || 'amber');
    b.innerHTML = App.icon(opts.icon || 'bell', 30) + '<div class="banner-text"><b>' + opts.title + '</b><span>' + (opts.sub || '') + '</span></div>' +
      (opts.action ? '<button class="banner-btn banner-btn--solid" data-act>' + opts.action + '</button>' : '') +
      '<button class="banner-btn" data-x>' + (opts.dismiss || 'Dismiss') + '</button>';
    box.appendChild(b);
    b.classList.add('is-in');
    function kill() { b.remove(); }
    b.querySelector('[data-x]').onclick = kill;
    if (opts.action) b.querySelector('[data-act]').onclick = function () { kill(); opts.onAction(); };
    if (opts.ms) setTimeout(kill, opts.ms);
    return kill;
  };

  // ------------------------------------------------------------ display settings
  var FESTIVE_OPTIONS = [
    { id: 'evergreen', name: 'Evergreen', sub: 'Pine, holly & gold', swatches: ['#123124', '#C2252B', '#C98E24'] },
    { id: 'hearth', name: 'Santa’s Hearth', sub: 'Cranberry & fireplace', swatches: ['#5B141B', '#B31F26', '#E39324'] },
    { id: 'frost', name: 'Winter Frost', sub: 'Midnight snow & berry', swatches: ['#132A42', '#3A8BC7', '#C93040'] },
    { id: 'classic', name: 'Classic', sub: 'Neutral year-round', swatches: ['#F2EEE6', '#17191D', '#7A756B'] }
  ];
  App.openDisplaySettings = function () {
    var S = App.santa, E = App.elf;
    var elfLabel = function (m) { return m === 'auto' ? 'Elf hack: Dec 17' : m === 'on' ? 'Elf hack: On' : 'Elf hack: Off'; };
    App.sheet('<div class="sheet-pad"><div class="label">Display</div><h2 class="serif sheet-h">Display settings</h2>' +
      '<div class="display-modes">' +
      '<button data-mode="day" aria-pressed="' + (App.theme === 'light') + '" class="' + (App.theme === 'light' ? 'is-on' : '') + '">Light</button>' +
      '<button data-mode="dark" aria-pressed="' + (App.theme === 'dark') + '" class="' + (App.theme === 'dark' ? 'is-on' : '') + '">Dark</button>' +
      '<button data-mode="ambient">Ambient</button><button data-mode="night">Night</button></div>' +
      '<div class="label display-section-label">Christmas theme</div>' +
      '<div class="festive-modes">' + FESTIVE_OPTIONS.map(function (opt) {
        var on = App.festive === opt.id;
        return '<button data-festive="' + opt.id + '" aria-pressed="' + on + '" class="' + (on ? 'is-on' : '') + '">' +
          '<span class="festive-mode-top"><b>' + opt.name + '</b><span class="festive-swatches">' +
          opt.swatches.map(function (hex) { return '<i style="background:' + hex + '"></i>'; }).join('') +
          '</span></span><small>' + opt.sub + '</small></button>';
      }).join('') + '</div>' +
      (S ? '<div class="label display-section-label">Santa magic</div>' +
        '<div class="santa-controls">' +
        '<button data-santa-send>Send Santa now!</button>' +
        '<button data-santa-visits aria-pressed="' + S.visits + '" class="' + (S.visits ? 'is-on' : '') + '">Santa visits: ' + (S.visits ? 'On' : 'Off') + '</button>' +
        '<button data-santa-sound aria-pressed="' + S.sound + '" class="' + (S.sound ? 'is-on' : '') + '">Jingle bells: ' + (S.sound ? 'On' : 'Muted') + '</button>' +
        '</div>' : '') +
      (E ? '<div class="label display-section-label">Elf mischief</div>' +
        '<div class="santa-controls">' +
        '<button data-elf-cam-open>Open Elf Cam</button>' +
        '<button data-elf-peek>Elves peek!</button>' +
        '<button data-elf-mode class="' + (E.isActive() ? 'is-on' : '') + '">' + elfLabel(E.mode) + '</button>' +
        '</div>' : '') + '</div>', {
      cls: 'sheet--display', onMount: function (sheet, close) {
        sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'Display settings');
        sheet.addEventListener('click', function (e) {
          var elfCam = e.target.closest('[data-elf-cam-open]');
          if (elfCam && E) {
            if (App.festive === 'classic') App.setFestive('evergreen');
            close();
            E.openCam();
            return;
          }
          var elfPeek = e.target.closest('[data-elf-peek]');
          if (elfPeek && E) {
            if (App.festive === 'classic') App.setFestive('evergreen');
            if (!E.isActive()) E.setMode('on');
            close();
            E.peek(true);
            return;
          }
          var elfModeBtn = e.target.closest('[data-elf-mode]');
          if (elfModeBtn && E) {
            var order = ['auto', 'on', 'off'];
            var next = order[(order.indexOf(E.mode) + 1) % order.length];
            E.setMode(next);
            elfModeBtn.classList.toggle('is-on', E.isActive());
            elfModeBtn.textContent = elfLabel(E.mode);
            return;
          }
          var send = e.target.closest('[data-santa-send]');
          if (send && S) {
            if (App.festive === 'classic') App.setFestive('evergreen');
            close();
            S.visit('sleigh');
            return;
          }
          var visitsBtn = e.target.closest('[data-santa-visits]');
          if (visitsBtn && S) {
            S.setVisits(!S.visits);
            visitsBtn.classList.toggle('is-on', S.visits);
            visitsBtn.setAttribute('aria-pressed', String(S.visits));
            visitsBtn.textContent = 'Santa visits: ' + (S.visits ? 'On' : 'Off');
            return;
          }
          var soundBtn = e.target.closest('[data-santa-sound]');
          if (soundBtn && S) {
            S.setSound(!S.sound);
            soundBtn.classList.toggle('is-on', S.sound);
            soundBtn.setAttribute('aria-pressed', String(S.sound));
            soundBtn.textContent = 'Jingle bells: ' + (S.sound ? 'On' : 'Muted');
            return;
          }
          var f = e.target.closest('[data-festive]');
          if (f) {
            App.setFestive(f.dataset.festive);
            App.$$('[data-festive]', sheet).forEach(function (btn) {
              var on = btn.dataset.festive === App.festive;
              btn.classList.toggle('is-on', on);
              btn.setAttribute('aria-pressed', String(on));
            });
            return;
          }
          var b = e.target.closest('[data-mode]');
          if (!b) return;
          close(); App.setMode(b.dataset.mode);
        });
      }
    });
  };
  App.on('ready', function () {
    $('#displaySettings').onclick = App.openDisplaySettings;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') App.closeSheet();
    });
  });
})();
