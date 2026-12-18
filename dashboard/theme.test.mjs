import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const bootstrap = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const core = readFileSync(new URL('./js/app.js', import.meta.url), 'utf8');
const art = readFileSync(new URL('./js/christmas-art.js', import.meta.url), 'utf8');
const santa = readFileSync(new URL('./js/santa-magic.js', import.meta.url), 'utf8');

function boot(storage) {
  const root = { dataset: {}, classList: { toggle() {} } };
  const stage = { dataset: { mode: 'day' }, classList: { toggle() {} } }, meta = {}, santaLayer = { innerHTML: '' };
  const timers = [];
  const context = {
    window: { DATA: {} }, localStorage: storage,
    document: {
      hidden: false,
      documentElement: root,
      addEventListener() {},
      querySelector: s => s === '#stage' ? stage : s === '#santaLayer' ? santaLayer : meta,
    },
    location: { search: '?lite=1' }, navigator: { userAgent: 'Android 6 HomeHQKiosk' },
    setTimeout: (fn, ms) => { const id = timers.length + 1; timers.push({ id, fn, ms, cleared: false }); return id; },
    clearTimeout: id => { const t = timers.find(x => x.id === id); if (t) t.cleared = true; },
  };
  vm.createContext(context);
  vm.runInContext(bootstrap, context);
  vm.runInContext(core, context);
  context.App = context.window.App;
  vm.runInContext(art, context);
  vm.runInContext(santa, context);
  return { app: context.window.App, root, stage, meta, santaLayer, timers };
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
  const f = boot(storage);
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
  const reloaded = boot(storage);
  assert.equal(reloaded.app.santa.sound, false);
  assert.equal(reloaded.app.santa.visits, false);
});
