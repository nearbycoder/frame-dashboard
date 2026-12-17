import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const bootstrap = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const core = readFileSync(new URL('./js/app.js', import.meta.url), 'utf8');
const art = readFileSync(new URL('./js/christmas-art.js', import.meta.url), 'utf8');
const santa = readFileSync(new URL('./js/santa-magic.js', import.meta.url), 'utf8');
const elfHack = readFileSync(new URL('./js/elf-hack.js', import.meta.url), 'utf8');

function boot(storage, nowDate) {
  const root = { dataset: {}, classList: { toggle() {} } };
  const stage = { dataset: { mode: 'day' }, classList: { toggle() {} } }, meta = {}, santaLayer = { innerHTML: '' }, elfLayer = { innerHTML: '', addEventListener() {} }, elfHackBar = { hidden: true, innerHTML: '', firstChild: null, addEventListener() {} };
  const timers = [];
  const context = {
    window: { DATA: {}, ELF_MEDIA: { cam: 'data:image/jpeg;base64,AA', peek: 'data:image/webp;base64,BB' } }, localStorage: storage,
    document: {
      hidden: false,
      documentElement: root,
      addEventListener() {},
      querySelector: s => s === '#stage' ? stage : s === '#santaLayer' ? santaLayer : s === '#elfLayer' ? elfLayer : s === '#elfHackBar' ? elfHackBar : meta,
    },
    location: { search: '?lite=1' }, navigator: { userAgent: 'Android 6 HomeHQKiosk' },
    setTimeout: (fn, ms) => { const id = timers.length + 1; timers.push({ id, fn, ms, cleared: false }); return id; },
    clearTimeout: id => { const t = timers.find(x => x.id === id); if (t) t.cleared = true; },
  };
  vm.createContext(context);
  vm.runInContext(bootstrap, context);
  vm.runInContext(core, context);
  context.App = context.window.App;
  if (nowDate) context.App.now = () => nowDate;
  vm.runInContext(art, context);
  vm.runInContext(santa, context);
  vm.runInContext(elfHack, context);
  return { app: context.window.App, root, stage, meta, santaLayer, elfLayer, elfHackBar, timers };
}

test('dark dashboard preference survives overlays and a new page boot', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage);
  assert.equal(f.app.festive, 'evergreen');
  assert.equal(f.root.dataset.festive, 'evergreen');
  assert.equal(f.meta.content, '#F6F1E6');
  f.app.setMode('dark');
  assert.equal(f.root.dataset.theme, 'dark');
  assert.equal(f.app.mode, 'day'); // Normal interactive dashboard and idle behaviour.
  for (const mode of ['ambient', 'night', 'nightdash']) {
    f.app.setMode(mode);
    assert.equal(f.app.theme, 'dark');
    f.app.resumeDashboard();
    assert.equal(f.stage.dataset.mode, 'day');
    assert.equal(f.root.dataset.theme, 'dark');
  }
  const reloaded = boot(storage);
  assert.equal(reloaded.app.theme, 'dark');
  assert.equal(reloaded.root.dataset.theme, 'dark');
  assert.equal(reloaded.app.festive, 'evergreen');
  assert.equal(reloaded.meta.content, '#0E1B15');
  reloaded.app.setMode('day');
  assert.equal(boot(storage).app.theme, 'light');
});

test('Christmas themes persist across overlays and page reloads, migrate old seasonal keys, and classic restores neutral palette', () => {
  const values = new Map([['homehq.festive', 'harvest']]);
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage);
  assert.equal(f.app.festive, 'evergreen');
  f.app.setFestive('hearth');
  assert.equal(f.root.dataset.festive, 'hearth');
  assert.equal(f.meta.content, '#F7EFE4');
  f.app.setMode('dark');
  assert.equal(f.meta.content, '#1B0F10');
  f.app.setMode('ambient');
  f.app.resumeDashboard();
  const reloaded = boot(storage);
  assert.equal(reloaded.app.festive, 'hearth');
  assert.equal(reloaded.root.dataset.festive, 'hearth');
  assert.equal(reloaded.app.theme, 'dark');
  assert.equal(reloaded.meta.content, '#1B0F10');

  reloaded.app.setFestive('frost');
  assert.equal(boot(storage).app.festive, 'frost');
  assert.equal(boot(storage).meta.content, '#0C1522');

  reloaded.app.setFestive('classic');
  const classicDark = boot(storage);
  assert.equal(classicDark.app.festive, 'classic');
  assert.equal(classicDark.meta.content, '#17191D');
  classicDark.app.setMode('day');
  assert.equal(boot(storage).meta.content, '#F2EEE6');
});

test('unavailable storage still permits theme changes and invalid modes or festive themes do nothing', () => {
  const f = boot({ getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } });
  assert.equal(f.app.theme, 'light');
  assert.equal(f.app.festive, 'evergreen');
  f.app.setMode('dark');
  f.app.setMode('unknown');
  f.app.setFestive('frost');
  f.app.setFestive('harvest');
  assert.equal(f.root.dataset.theme, 'dark');
  assert.equal(f.root.dataset.festive, 'frost');
  assert.equal(f.app.mode, 'day');
});

test('Christmas countdown handles regular days, Christmas Eve, Christmas Day, holidays and new year', () => {
  const f = boot({ getItem() { return null; }, setItem() {} });
  assert.equal(f.app.christmasCountdown(new Date(2026, 10, 28, 14, 0)), '27 days to Christmas');
  assert.equal(f.app.christmasCountdown(new Date(2026, 11, 24, 9, 0)), 'Christmas Eve');
  assert.equal(f.app.christmasCountdown(new Date(2026, 11, 25, 8, 0)), 'Merry Christmas!');
  assert.equal(f.app.christmasCountdown(new Date(2026, 11, 28, 15, 0)), 'Happy Holidays!');
  assert.equal(f.app.christmasCountdown(new Date(2026, 0, 1, 10, 0)), '358 days to Christmas');
  assert.equal(f.app.christmasCountdown(new Date(2026, 11, 23, 23, 30)), '2 days to Christmas');
});

test('Santa visits fly over with Ho Ho Ho, respect Night and Classic modes, and clean up DOM', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage, new Date(2026, 11, 10, 14, 0));
  f.app.emit('ready');
  assert.equal(f.timers.length, 1);
  // Trigger welcome flyover
  f.timers[0].fn();
  assert.ok(f.santaLayer.innerHTML.includes('santa-flyover'));
  assert.ok(f.santaLayer.innerHTML.includes('Ho! Ho! Ho!'));
  // Active flyover cleans itself up after finishing
  const cleanup = f.timers.find(t => !t.cleared && t.ms === 10000);
  assert.ok(cleanup);
  cleanup.fn();
  assert.equal(f.santaLayer.innerHTML, '');
  // Peek visit works on demand and clears when entering Night mode
  assert.equal(f.app.santa.visit('peek'), true);
  assert.ok(f.santaLayer.innerHTML.includes('santa-peek'));
  f.app.setMode('night');
  assert.equal(f.santaLayer.innerHTML, '');
  // Classic mode disables Santa visits
  f.app.resumeDashboard();
  f.app.setFestive('classic');
  assert.equal(f.app.santa.visit('sleigh'), false);
  // Sound & visit preferences persist
  f.app.santa.setSound(false);
  f.app.santa.setVisits(false);
  const reloaded = boot(storage, new Date(2026, 11, 10, 14, 0));
  assert.equal(reloaded.app.santa.sound, false);
  assert.equal(reloaded.app.santa.visits, false);
});

test('One-day Elf Hack auto-activates only on Dec 17, 2026, supports overrides, and cleans up after peeking', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const onDay = boot(storage, new Date(2026, 11, 17, 8, 30));
  assert.equal(onDay.app.elf.isActive(), true);
  assert.equal(onDay.app.elf.isActive(new Date(2026, 11, 16, 23, 59)), false);
  assert.equal(onDay.app.elf.isActive(new Date(2026, 11, 18, 0, 1)), false);
  onDay.app.emit('ready');
  assert.equal(onDay.root.dataset.elfHack, 'on');
  assert.equal(onDay.elfHackBar.hidden, false);
  assert.equal(onDay.app.elf.peek(true), true);
  assert.ok(onDay.elfLayer.innerHTML.includes('elf-peek-wrap'));
  // Clears in Night mode
  onDay.app.setMode('night');
  assert.equal(onDay.elfLayer.innerHTML, '');
  // Manual override off persists
  onDay.app.resumeDashboard();
  onDay.app.elf.setMode('off');
  assert.equal(onDay.app.elf.isActive(), false);
  assert.equal(onDay.root.dataset.elfHack, 'off');
  assert.equal(boot(storage, new Date(2026, 11, 17, 9, 0)).app.elf.isActive(), false);
  // Manual override on works on any day
  onDay.app.elf.setMode('on');
  assert.equal(boot(storage, new Date(2026, 11, 20, 9, 0)).app.elf.isActive(), true);
  // Classic mode always turns elf hack off
  onDay.app.setFestive('classic');
  assert.equal(onDay.app.elf.isActive(), false);
});
