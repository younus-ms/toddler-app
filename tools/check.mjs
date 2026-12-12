/* Automated check: drives headless Chrome over the DevTools protocol,
   walks every screen, taps things, and takes screenshots.
   Usage: node tools/check.mjs [baseUrl]
   Requires: a running server (this script starts one if needed) and Chrome. */
import { spawn } from 'node:child_process';
import { writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = resolve(ROOT, '..', 'shots');
const PORT = 8099;
const CDP_PORT = 9333;
const BASE = process.argv[2] || `http://127.0.0.1:${PORT}/`;
const CHROME = process.env.CHROME || 'google-chrome';
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

const results = [];
const problems = [];
function ok(name, extra) { results.push({ name, pass: true, ...(extra || {}) }); }
function bad(name, extra) { results.push({ name, pass: false, ...(extra || {}) }); problems.push(name + (extra ? ' :: ' + JSON.stringify(extra) : '')); }
function expect(name, cond, extra) { cond ? ok(name, extra) : bad(name, extra); }

/* ---------- server ---------- */
let server = null;
async function startServer() {
  server = spawn('node', [resolve(ROOT, 'tools/serve.mjs'), String(PORT)], { stdio: 'pipe' });
  server.stdout.on('data', () => {});
  server.stderr.on('data', (d) => problems.push('server stderr: ' + d.toString().trim()));
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(BASE);
      if (r.ok) return;
    } catch { /* not up yet */ }
    await wait(150);
  }
  throw new Error('server did not start');
}

/* ---------- chrome + CDP ---------- */
let chrome = null;
let ws = null;
let sessionId = null;
let msgId = 0;
const pending = new Map();
const consoleErrors = [];

async function startChrome() {
  chrome = spawn(CHROME, [
    '--headless=new', '--no-sandbox', '--disable-dev-shm-usage', '--disable-gpu',
    '--hide-scrollbars', '--mute-audio', '--no-first-run',
    '--user-data-dir=/tmp/lab3-chrome', `--remote-debugging-port=${CDP_PORT}`,
    '--window-size=390,844', 'about:blank'
  ], { stdio: 'pipe' });
  chrome.stderr.on('data', () => {});
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${CDP_PORT}/json/version`);
      if (r.ok) return (await r.json()).webSocketDebuggerUrl;
    } catch { /* not up yet */ }
    await wait(200);
  }
  throw new Error('chrome did not start');
}

function send(method, params = {}, useSession = true) {
  const id = ++msgId;
  const payload = { id, method, params };
  if (useSession && sessionId) payload.sessionId = sessionId;
  return new Promise((res, rej) => {
    pending.set(id, { res, rej });
    ws.send(JSON.stringify(payload));
    setTimeout(() => {
      if (pending.has(id)) { pending.delete(id); rej(new Error('timeout ' + method)); }
    }, 20000);
  });
}

async function evalJs(expression, awaitPromise = false) {
  const r = await send('Runtime.evaluate', {
    expression, returnByValue: true, awaitPromise, userGesture: true
  });
  if (r.exceptionDetails) {
    throw new Error('eval failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  }
  return r.result.value;
}

async function shot(name, width, height) {
  if (width) {
    await send('Emulation.setDeviceMetricsOverride', {
      width, height, deviceScaleFactor: 1, mobile: true
    });
    await wait(250);
  }
  const r = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const file = resolve(SHOTS, name + '.png');
  await writeFile(file, Buffer.from(r.data, 'base64'));
  return file;
}

async function goto(hash) {
  await evalJs(`location.hash = ${JSON.stringify(hash)}; true`);
  await wait(450);
}

/* ---------- run ---------- */
async function main() {
  await mkdir(SHOTS, { recursive: true });
  await startServer();
  const wsUrl = await startChrome();
  ws = new WebSocket(wsUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });

  ws.onmessage = (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      const { res, rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
      return;
    }
    if (msg.method === 'Runtime.exceptionThrown') {
      consoleErrors.push('exception: ' + (msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text));
    }
    if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push('console.error: ' + msg.params.args.map((a) => a.value || a.description).join(' '));
    }
    if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') {
      consoleErrors.push('log: ' + msg.params.entry.text + ' ' + (msg.params.entry.url || ''));
    }
  };

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' }, false);
  const attached = await send('Target.attachToTarget', { targetId, flatten: true }, false);
  sessionId = attached.sessionId;
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  await send('Page.navigate', { url: BASE });
  await wait(1400);

  /* --- home --- */
  const home = await evalJs(`({
    tiles: document.querySelectorAll('.tile').length,
    labels: [...document.querySelectorAll('.tile .label')].map(e => e.textContent),
    parentKey: !!document.getElementById('parent-key'),
    dir: document.documentElement.dir,
    err: !document.getElementById('errbar').hidden
  })`);
  expect('home has 6 section tiles', home.tiles === 6, home);
  expect('home is right-to-left', home.dir === 'rtl');
  expect('no error banner on home', home.err === false);
  await shot('01-home', 390, 844);
  await shot('01b-home-tablet', 820, 1180);

  /* --- bubbles --- */
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await goto('#/s/bubbles');
  const bubblesBefore = await evalJs(`document.querySelectorAll('.bubble').length`);
  expect('bubbles screen shows bubbles', bubblesBefore >= 5, { bubblesBefore });
  await shot('02-bubbles', 390, 844);
  // tap one bubble with a real pointer event
  const box = await evalJs(`(() => {
    const b = document.querySelector('.bubble');
    const r = b.getBoundingClientRect();
    return { x: Math.round(r.x + r.width/2), y: Math.round(r.y + r.height/2) };
  })()`);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: box.x, y: box.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: box.x, y: box.y, button: 'left', clickCount: 1 });
  await wait(600);
  const bubblesAfter = await evalJs(`document.querySelectorAll('.bubble').length`);
  expect('bubble pops and respawns', bubblesAfter >= 5, { bubblesAfter });
  await shot('03-bubbles-popped', 390, 844);

  /* --- animals --- */
  await goto('#/s/animals');
  const animals = await evalJs(`({
    cards: document.querySelectorAll('.big-card').length,
    words: [...document.querySelectorAll('.big-card .word')].map(e => e.textContent)
  })`);
  expect('animals screen shows 8 cards', animals.cards === 8, animals);
  const ac = await evalJs(`(() => { const r = document.querySelector('.big-card').getBoundingClientRect(); return {x: Math.round(r.x+r.width/2), y: Math.round(r.y+r.height/2)}; })()`);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: ac.x, y: ac.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: ac.x, y: ac.y, button: 'left', clickCount: 1 });
  await wait(400);
  const audioState = await evalJs(`({ ctx: window.Sfx.ready(), muted: window.Sfx.isMuted() })`);
  expect('audio engine started after a tap', audioState.ctx === true, audioState);
  await shot('04-animals', 390, 844);

  /* --- colours: shapes then drawing --- */
  await goto('#/s/colors');
  const colours = await evalJs(`({
    stage: !!document.getElementById('shape-stage'),
    shapeBtns: document.querySelectorAll('.palette .tool-btn').length,
    tabs: document.querySelectorAll('.pill').length
  })`);
  expect('colours screen shows the shape stage', colours.stage === true, colours);
  const sc = await evalJs(`(() => { const r = document.getElementById('shape-stage').getBoundingClientRect(); return {x: Math.round(r.x+r.width/2), y: Math.round(r.y+r.height/2)}; })()`);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: sc.x, y: sc.y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: sc.x, y: sc.y, button: 'left', clickCount: 1 });
  await wait(300);
  await shot('05-colours-shapes', 390, 844);

  // switch to the drawing tab and draw a line
  await evalJs(`(() => { const p = [...document.querySelectorAll('.pill')][1]; p.click(); return true; })()`);
  await wait(400);
  const canvasBox = await evalJs(`(() => { const c = document.getElementById('draw-canvas'); const r = c.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height, w2: c.width, h2: c.height }; })()`);
  expect('drawing canvas exists and has pixels', canvasBox.w2 > 100 && canvasBox.h2 > 100, canvasBox);
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: Math.round(canvasBox.x + 40), y: Math.round(canvasBox.y + 60), button: 'left', clickCount: 1 });
  for (let i = 1; i <= 12; i++) {
    await send('Input.dispatchMouseEvent', {
      type: 'mouseMoved',
      x: Math.round(canvasBox.x + 40 + i * 18),
      y: Math.round(canvasBox.y + 60 + Math.sin(i / 2) * 40),
      button: 'left', buttons: 1
    });
  }
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: Math.round(canvasBox.x + 260), y: Math.round(canvasBox.y + 90), button: 'left', clickCount: 1 });
  await wait(300);
  const painted = await evalJs(`(() => {
    const c = document.getElementById('draw-canvas');
    const ctx = c.getContext('2d');
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let n = 0;
    for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
    return n;
  })()`);
  expect('finger drawing leaves ink on the canvas', painted > 500, { paintedPixels: painted });
  await shot('06-colours-draw', 390, 844);

  /* --- songs --- */
  await goto('#/s/songs');
  const songs = await evalJs(`({ cards: document.querySelectorAll('.big-card').length })`);
  expect('songs list shows 3 songs', songs.cards === 3, songs);
  await shot('07-songs-list', 390, 844);
  await evalJs(`(() => { document.querySelector('.big-card').click(); return true; })()`);
  await wait(300);
  const songStage = await evalJs(`({ play: !!document.getElementById('song-play'), actor: !!document.getElementById('song-actor') })`);
  expect('song stage opens', songStage.play === true && songStage.actor === true, songStage);
  await evalJs(`(() => { document.getElementById('song-play').click(); return true; })()`);
  await wait(700);
  const playing = await evalJs(`({ playing: document.getElementById('song-actor').className.indexOf('clap') > -1 })`);
  expect('song plays and the character moves', playing.playing === true, playing);
  await shot('08-song-playing', 390, 844);
  await evalJs(`(() => { document.getElementById('song-play').click(); return true; })()`);

  /* --- stories --- */
  await goto('#/s/stories');
  const stories = await evalJs(`({ cards: document.querySelectorAll('.big-card').length })`);
  expect('stories list shows 3 stories', stories.cards === 3, stories);
  await evalJs(`(() => { document.querySelector('.big-card').click(); return true; })()`);
  await wait(300);
  const storyPage = await evalJs(`({ text: document.getElementById('story-text').textContent, dots: document.querySelectorAll('.dot').length, svg: !!document.querySelector('.story-scene svg') })`);
  expect('story page shows text, scene and dots', !!storyPage.text && storyPage.dots === 5 && storyPage.svg, storyPage);
  await shot('09-story', 390, 844);
  await evalJs(`(() => { document.getElementById('story-next').click(); return true; })()`);
  await wait(300);
  const storyPage2 = await evalJs(`({ text: document.getElementById('story-text').textContent })`);
  expect('story advances to the next page', storyPage2.text !== storyPage.text, { first: storyPage.text, second: storyPage2.text });

  /* --- words --- */
  await goto('#/s/words');
  const words = await evalJs(`({
    pills: document.querySelectorAll('.pill').length,
    cards: document.querySelectorAll('.big-card').length,
    progress: document.querySelector('.progress-line').textContent
  })`);
  expect('words screen shows 8 groups and the family cards', words.pills === 8 && words.cards === 5, words);
  await shot('10-words', 390, 844);
  const totalWords = await evalJs(`window.WORDS.total`);
  expect('word list has 50 words', totalWords === 50, { totalWords });
  await evalJs(`(() => { document.querySelector('.big-card').click(); return true; })()`);
  await wait(300);
  const heard = await evalJs(`Object.keys(window.Store.load().progress.wordsHeard).length`);
  expect('tapping a word records it as heard', heard === 1, { heard });
  // every category renders
  const catCounts = await evalJs(`(async () => {
    const out = {};
    const pills = [...document.querySelectorAll('.pill')];
    for (let i = 0; i < pills.length; i++) {
      pills[i].click();
      await new Promise(r => setTimeout(r, 120));
      out[window.WORDS.cats[i].id] = document.querySelectorAll('.big-card').length;
    }
    return out;
  })()`, true);
  const sum = Object.values(catCounts).reduce((a, b) => a + b, 0);
  expect('all 50 word cards render across groups', sum === 50, catCounts);

  /* --- parent gate --- */
  await goto('#/home');
  await evalJs(`(() => { document.getElementById('parent-key').click(); return true; })()`);
  await wait(300);
  const gateOpen = await evalJs(`({ gate: !!document.querySelector('.gate'), q: document.querySelector('.hold-ring') ? 'hold' : 'math' })`);
  expect('parent gate opens with a hold step', gateOpen.gate === true && gateOpen.q === 'hold', gateOpen);
  await shot('11-gate-hold', 390, 844);
  // hold for 3.2 seconds with synthetic pointer events on the overlay
  await evalJs(`(() => {
    const w = document.querySelector('.gate');
    w.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 100, clientY: 100 }));
    return true;
  })()`);
  await wait(3400);
  const mathStage = await evalJs(`({ q: document.querySelector('.gate-q') ? document.querySelector('.gate-q').textContent : null, keys: document.querySelectorAll('.keypad button').length })`);
  expect('gate moves to the arithmetic step after holding', !!mathStage.q && mathStage.keys === 12, mathStage);
  await shot('12-gate-math', 390, 844);
  // solve it
  const solved = await evalJs(`(() => {
    const q = document.querySelector('.gate-q').textContent;   // "12 × 14 = ?"
    const m = q.match(/(\\d+)\\s*[×x]\\s*(\\d+)/);
    const answer = String(Number(m[1]) * Number(m[2]));
    const keys = [...document.querySelectorAll('.keypad button')];
    for (const ch of answer) {
      const k = keys.find(b => b.textContent === ch);
      if (k) k.click();
    }
    const ok = keys.find(b => b.textContent === '✓');
    if (ok) ok.click();
    return { q, answer };
  })()`);
  await wait(900);
  const afterGate = await evalJs(`({ gate: !!document.querySelector('.gate'), hash: location.hash })`);
  expect('correct answer opens the parent screen', afterGate.gate === false && afterGate.hash.indexOf('parent') > -1, { solved, afterGate });

  /* --- parent screen --- */
  const parent = await evalJs(`({
    tabs: document.querySelectorAll('.tab').length,
    stats: document.querySelectorAll('.stat').length,
    title: document.querySelector('.screen-title').textContent
  })`);
  expect('parent screen shows 3 tabs and 4 stats', parent.tabs === 3 && parent.stats === 4, parent);
  await shot('13-parent-overview', 390, 844);

  await evalJs(`(() => { [...document.querySelectorAll('.tab')][1].click(); return true; })()`);
  await wait(400);
  const logTab = await evalJs(`({
    rows: document.querySelectorAll('.log-table tbody tr').length,
    buttons: [...document.querySelectorAll('.panel .btn')].map(b => b.id)
  })`);
  expect('log tab lists events', logTab.rows > 3, { rows: logTab.rows });
  expect('log tab has JSON and CSV export', logTab.buttons.includes('export-json') && logTab.buttons.includes('export-csv'), logTab);
  await shot('14-parent-log', 390, 844);

  // CSV content check (built in page, without needing a download)
  const csvOk = await evalJs(`(() => {
    const data = window.Store.exportObject();
    const rows = [['time','event','detail']];
    data.log.forEach(e => rows.push([e.t, e.k, JSON.stringify(e.d||{})]));
    return { entries: data.log.length, hasProgress: !!data.progress, hasSettings: !!data.settings };
  })()`);
  expect('export object contains settings, progress and log', csvOk.entries > 3 && csvOk.hasProgress && csvOk.hasSettings, csvOk);

  await evalJs(`(() => { [...document.querySelectorAll('.tab')][2].click(); return true; })()`);
  await wait(400);
  const settingsTab = await evalJs(`({
    fields: document.querySelectorAll('.field').length,
    langBtns: document.querySelectorAll('#set-lang button').length,
    reset: !!document.getElementById('reset-all')
  })`);
  expect('settings tab has the 6 controls and reset', settingsTab.fields === 6 && settingsTab.langBtns === 2 && settingsTab.reset, settingsTab);
  await shot('15-parent-settings', 390, 844);

  /* --- switch to English --- */
  await evalJs(`(() => { document.querySelectorAll('#set-lang button')[1].click(); return true; })()`);
  await wait(600);
  const english = await evalJs(`({
    dir: document.documentElement.dir,
    lang: document.documentElement.lang,
    title: document.querySelector('.screen-title').textContent,
    tabs: [...document.querySelectorAll('.tab')].map(t => t.textContent)
  })`);
  expect('language switch turns the app into English and LTR', english.dir === 'ltr' && english.lang === 'en' && english.title.indexOf('Parent') > -1, english);
  await shot('16-parent-english', 390, 844);

  await goto('#/home');
  await wait(300);
  const homeEn = await evalJs(`({
    labels: [...document.querySelectorAll('.tile .label')].map(e => e.textContent),
    dir: document.documentElement.dir
  })`);
  expect('home screen follows the language setting', homeEn.dir === 'ltr' && homeEn.labels.includes('Bubbles & Tones'), homeEn);
  await shot('17-home-english', 390, 844);

  // put it back to Arabic
  await evalJs(`(() => { window.Store.setSetting('lang','ar'); window.App.applySettings(); return true; })()`);

  /* --- daily limit --- */
  await evalJs(`(() => {
    const s = window.Store.load();
    s.settings.sessionLimitMin = 1;
    s.progress.days[window.Store.todayKey()].ms = 61000;
    window.Store.saveNow();
    window.App.render();
    return true;
  })()`);
  await wait(6000);
  const limited = await evalJs(`({ overlay: !!document.getElementById('limit-overlay') })`);
  expect('daily limit shows the wind-down screen', limited.overlay === true, limited);
  await shot('18-daily-limit', 390, 844);
  await evalJs(`(() => {
    const s = window.Store.load();
    s.settings.sessionLimitMin = 15;
    s.progress.days[window.Store.todayKey()].ms = 0;
    window.Store.saveNow();
    const o = document.getElementById('limit-overlay');
    if (o) o.remove();
    return true;
  })()`);

  /* --- console errors and error banner --- */
  const errBar = await evalJs(`({ hidden: document.getElementById('errbar').hidden, text: document.getElementById('errbar').textContent })`);
  expect('no visible error banner at the end', errBar.hidden === true, errBar);
  expect('no uncaught errors or console errors', consoleErrors.length === 0, { consoleErrors });

  /* --- offline: service worker caches the app --- */
  const sw = await evalJs(`(async () => {
    try {
      const reg = await navigator.serviceWorker.register('sw.js');
      return { ok: true, scope: reg.scope };
    } catch (e) {
      return { ok: false, err: String((e && e.message) || e) };
    }
  })()`, true);
  expect('service worker registers for offline use', sw.ok === true, sw);

  const summary = {
    base: BASE,
    passed: results.filter((r) => r.pass).length,
    failed: problems.length,
    problems,
    results
  };
  console.log(JSON.stringify(summary, null, 2));

  await writeFile(resolve(SHOTS, 'report.json'), JSON.stringify(summary, null, 2));

  chrome.kill('SIGKILL');
  if (server) server.kill('SIGKILL');
  process.exit(problems.length ? 1 : 0);
}

main().catch(async (err) => {
  console.error('CHECK FAILED:', err.message);
  console.error(JSON.stringify({ results, problems }, null, 2));
  if (chrome) chrome.kill('SIGKILL');
  if (server) server.kill('SIGKILL');
  process.exit(2);
});
