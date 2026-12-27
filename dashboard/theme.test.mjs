import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const bootstrap = html.match(/<script>([\s\S]*?)<\/script>/)[1];
const core = readFileSync(new URL('./js/app.js', import.meta.url), 'utf8');
const art = readFileSync(new URL('./js/newyear-art.js', import.meta.url), 'utf8');
const party = readFileSync(new URL('./js/newyear-magic.js', import.meta.url), 'utf8');

function boot(storage) {
  const root = { dataset: {}, classList: { toggle() {} } };
  const stage = { dataset: { mode: 'day' }, classList: { toggle() {} } }, meta = {}, partyLayer = { innerHTML: '' };
  const timers = [];
  const context = {
    window: { DATA: {} }, localStorage: storage,
    document: {
      hidden: false,
      documentElement: root,
      addEventListener() {},
      querySelector: s => s === '#stage' ? stage : s === '#partyLayer' ? partyLayer : meta,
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
  vm.runInContext(party, context);
  return { window: context.window, app: context.window.App, root, stage, meta, partyLayer, timers };
}

test('dark dashboard preference survives overlays and a new page boot', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage);
  assert.equal(f.app.festive, 'midnight');
  assert.equal(f.root.dataset.festive, 'midnight');
  assert.equal(f.meta.content, '#F5F1E6');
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
  assert.equal(reloaded.app.festive, 'midnight');
  assert.equal(reloaded.meta.content, '#0B1026');
  reloaded.app.setMode('day');
  assert.equal(boot(storage).app.theme, 'light');
});

test("New Year's themes persist across overlays and page reloads, migrate old seasonal keys, and classic restores neutral palette", () => {
  const values = new Map([['homehq.festive', 'evergreen']]);
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage);
  assert.equal(f.app.festive, 'midnight');
  f.app.setFestive('champagne');
  assert.equal(f.root.dataset.festive, 'champagne');
  assert.equal(f.meta.content, '#FAF0EA');
  f.app.setMode('dark');
  assert.equal(f.meta.content, '#1C0D17');
  f.app.setMode('ambient');
  f.app.resumeDashboard();
  const reloaded = boot(storage);
  assert.equal(reloaded.app.festive, 'champagne');
  assert.equal(reloaded.root.dataset.festive, 'champagne');
  assert.equal(reloaded.app.theme, 'dark');
  assert.equal(reloaded.meta.content, '#1C0D17');

  reloaded.app.setFestive('disco');
  assert.equal(boot(storage).app.festive, 'disco');
  assert.equal(boot(storage).meta.content, '#0F0C22');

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
  assert.equal(f.app.festive, 'midnight');
  f.app.setMode('dark');
  f.app.setMode('unknown');
  f.app.setFestive('disco');
  f.app.setFestive('harvest');
  assert.equal(f.root.dataset.theme, 'dark');
  assert.equal(f.root.dataset.festive, 'disco');
  assert.equal(f.app.mode, 'day');
});

test("New Year's countdown covers the days before, New Year's Eve, New Year's Day and January", () => {
  const f = boot({ getItem() { return null; }, setItem() {} });
  const at = (...a) => f.app.newYearCountdown(new Date(...a));
  assert.equal(at(2026, 11, 26, 14, 0), '6 days to 2027');
  assert.equal(at(2026, 11, 30, 23, 30), '2 days to 2027');
  assert.equal(at(2026, 11, 31, 9, 0), 'New Year’s Eve');
  assert.equal(at(2026, 11, 31, 18, 48), '5 hr 12 min to 2027');
  assert.equal(at(2026, 11, 31, 23, 59, 30), '1 min to 2027');
  assert.equal(at(2027, 0, 1, 0, 0), 'Happy New Year!');
  assert.equal(at(2027, 0, 5, 10, 0), 'Hello, 2027!');
});

test('Fireworks shows play, respect Night and Classic modes, clean up, and keep Christmas mute settings', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  const f = boot(storage);
  f.app.emit('ready');
  assert.equal(f.timers.length, 1);
  f.timers[0].fn();
  assert.ok(f.partyLayer.innerHTML.includes('party-burst'));
  const cleanup = f.timers.find(t => !t.cleared && t.ms === 9000);
  assert.ok(cleanup);
  cleanup.fn();
  assert.equal(f.partyLayer.innerHTML, '');
  assert.equal(f.app.party.start('toast'), true);
  assert.ok(f.partyLayer.innerHTML.includes('party-toast'));
  f.app.setMode('night');
  assert.equal(f.partyLayer.innerHTML, '');
  f.app.resumeDashboard();
  f.app.setFestive('classic');
  assert.equal(f.app.party.start('fireworks'), false);
  f.app.party.setSound(false);
  f.app.party.setShows(false);
  const reloaded = boot(storage);
  assert.equal(reloaded.app.party.sound, false);
  assert.equal(reloaded.app.party.shows, false);
  const muted = boot({ getItem: k => k === 'homehq.santaSound' ? 'off' : null, setItem() {} });
  assert.equal(muted.app.party.sound, false);
  assert.equal(muted.app.party.shows, true);
});

test('New Year\'s Eve counts down the last ten seconds and celebrates midnight once, but never in Night mode', () => {
  const f = boot({ getItem() { return null; }, setItem() {} });
  f.app.emit('ready');
  const second = (...a) => f.app.emit('second', new Date(...a));
  second(2026, 11, 31, 23, 59, 49);
  assert.equal(f.partyLayer.innerHTML, '');
  second(2026, 11, 31, 23, 59, 50);
  assert.ok(f.partyLayer.innerHTML.includes('>10<'));
  assert.equal(f.app.party.start('fireworks'), false); // Nothing interrupts the countdown.
  second(2026, 11, 31, 23, 59, 59);
  assert.ok(f.partyLayer.innerHTML.includes('>1<'));
  second(2027, 0, 1, 0, 0, 1); // 12:00:00 tick skipped
  assert.ok(f.partyLayer.innerHTML.includes('Welcome to 2027'));
  f.timers.find(t => !t.cleared && t.ms === 24000).fn();
  second(2027, 0, 1, 0, 0, 2);
  assert.equal(f.partyLayer.innerHTML, '');
  f.app.setMode('night');
  second(2027, 11, 31, 23, 59, 55);
  assert.equal(f.partyLayer.innerHTML, '');
});

test('automatic chimes play at most every four hours, across reloads, while tapping always plays', () => {
  const values = new Map();
  const storage = { getItem: k => values.get(k), setItem: (k, v) => values.set(k, v) };
  let notes = 0;
  const param = { setValueAtTime() {}, exponentialRampToValueAtTime() {} };
  class AudioContext {
    state = 'running'; currentTime = 0; destination = {};
    createGain() { return { gain: param, connect() {} }; }
    createOscillator() { return { frequency: param, connect() {}, start() { notes++; }, stop() {} }; }
  }
  const start = () => { const f = boot(storage); f.window.AudioContext = AudioContext; f.app.emit('ready'); return f; };
  let f = start();
  const autoShow = (...at) => {
    f.app.now = () => new Date(...at);
    notes = 0;
    f.timers.filter(t => !t.cleared && t.ms !== 9000).at(-1).fn();
    assert.ok(f.partyLayer.innerHTML);
    return notes > 0;
  };
  assert.equal(autoShow(2026, 11, 27, 10, 0), true);
  assert.equal(autoShow(2026, 11, 27, 10, 7), false);
  notes = 0;
  f.app.party.start('fireworks');
  assert.ok(notes > 0);
  f = start();
  assert.equal(autoShow(2026, 11, 27, 13, 59), false);
  assert.equal(autoShow(2026, 11, 27, 14, 0), true);
  assert.equal(autoShow(2026, 11, 27, 22, 30), false); // Quiet hours
  assert.equal(autoShow(2026, 11, 28, 7, 0), true);
});
