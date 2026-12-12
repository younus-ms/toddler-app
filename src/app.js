/* App shell: routing, home screen, play-time tracking, parent gate,
   daily limit, and the error banner. */
(function (global) {
  'use strict';

  var el = UI.el;
  var t = function (k, v) { return I18N.t(k, v); };

  var root = document.getElementById('app');
  var current = null;          // { destroy: fn }
  var play = { section: null, lastTick: 0 };
  var limitShown = false;
  var started = false;

  /* ---------- settings applied to the document ---------- */
  function applySettings() {
    var s = Store.load().settings;
    I18N.setLang(s.lang);
    document.documentElement.dataset.contrast = s.highContrast ? 'high' : 'normal';
    document.documentElement.dataset.motion = s.reduceMotion ? 'off' : 'on';
    Sfx.setMuted(!s.sound);
    Voice.setEnabled(!!s.voice);
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var h = (location.hash || '#/home').replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    if (parts[0] === 's' && parts[1]) return { name: 'section', id: parts[1] };
    if (parts[0] === 'parent') return { name: 'parent', tab: parts[1] || 'overview' };
    return { name: 'home' };
  }

  function go(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function destroyCurrent() {
    stopPlay();
    if (current && typeof current.destroy === 'function') {
      try { current.destroy(); } catch (e) { UI.showError('destroy: ' + e.message); }
    }
    current = null;
    UI.clear(root);
    Sfx.stopMelody();
    Voice.stop();
  }

  /* ---------- play time ---------- */
  function startPlay(section) {
    play.section = section;
    play.lastTick = Date.now();
  }

  function tickPlay() {
    if (!play.section) return;
    var now = Date.now();
    var delta = now - play.lastTick;
    play.lastTick = now;
    if (document.hidden) return;
    if (delta > 0 && delta < 120000) Store.addPlayMs(delta, play.section);
    checkLimit();
  }

  function stopPlay() {
    tickPlay();
    play.section = null;
  }

  function checkLimit() {
    var s = Store.load().settings;
    if (!s.sessionLimitMin) return;
    var limitMs = s.sessionLimitMin * 60000;
    if (Store.todayMs() < limitMs) return;
    if (limitShown) return;
    limitShown = true;
    Store.log('limit.reached', { limitMin: s.sessionLimitMin, todayMs: Store.todayMs() });
    showLimit();
  }

  function showLimit() {
    Sfx.stopMelody();
    Voice.stop();
    var overlay = el('div', { class: 'overlay', id: 'limit-overlay' }, [
      el('div', { class: 'box' }, [
        el('div', { class: 'moon', html: Art.svg('ui.moon') }),
        el('h2', { text: t('limit.title') }),
        el('p', { text: t('limit.body') }),
        el('button', { class: 'btn', text: t('limit.parent'), onclick: function () { openGate(function () {
          // A parent unlocked: give another 15 minutes and log it.
          var today = Store.todayKey();
          var rec = Store.load().progress.days[today];
          if (rec) rec.ms = Math.max(0, rec.ms - 15 * 60000);
          Store.save();
          limitShown = false;
          Store.log('limit.extended', { minutes: 15 });
          if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
          UI.toast(I18N.lang() === 'ar' ? 'وقت إضافي ١٥ دقيقة' : '15 more minutes');
        }); } })
      ])
    ]);
    document.body.appendChild(overlay);
  }

  /* ---------- parent gate ---------- */
  var gateBusy = false;

  function openGate(onPass) {
    if (gateBusy) return;
    gateBusy = true;
    Store.log('gate.open', {});

    var holdMs = 3000;
    var holdStart = 0;
    var holdTimer = null;
    var stage = 'hold';
    var attempts = 0;
    var lockedUntil = 0;
    var answer = 0;
    var typed = '';
    var a = 3 + Math.floor(Math.random() * 7);
    var b = 11 + Math.floor(Math.random() * 8);
    answer = a * b;

    var msg = el('div', { class: 'gate-msg' });
    var ring = el('div', { class: 'hold-ring' }, [el('span', { text: '3' })]);
    var body = el('div');
    var card = el('div', { class: 'gate-card' }, [
      el('h2', { text: t('gate.title') }),
      body,
      msg,
      el('div', { class: 'gate-row' }, [
        el('button', { class: 'btn ghost', text: t('gate.cancel'), onclick: close })
      ])
    ]);
    var wrap = el('div', { class: 'gate', role: 'dialog', 'aria-modal': 'true' }, [card]);
    document.body.appendChild(wrap);

    function close() {
      if (holdTimer) clearTimeout(holdTimer);
      wrap.removeEventListener('pointerdown', down);
      wrap.removeEventListener('pointerup', up);
      wrap.removeEventListener('pointercancel', up);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      gateBusy = false;
      Store.log('gate.close', { passed: false });
    }

    function showHold() {
      stage = 'hold';
      UI.clear(body);
      ring.style.setProperty('--p', 0);
      ring.firstChild.textContent = '3';
      body.appendChild(el('p', { text: t('gate.hold') }));
      body.appendChild(ring);
      wrap.addEventListener('pointerdown', down);
      wrap.addEventListener('pointerup', up);
      wrap.addEventListener('pointercancel', up);
    }

    function down(ev) {
      if (stage !== 'hold') return;
      if (Date.now() < lockedUntil) return;
      holdStart = Date.now();
      if (holdTimer) clearInterval(holdTimer);
      holdTimer = setInterval(function () {
        var pct = Math.min(100, ((Date.now() - holdStart) / holdMs) * 100);
        ring.style.setProperty('--p', Math.round(pct));
        ring.firstChild.textContent = String(Math.max(0, Math.ceil((holdMs - (Date.now() - holdStart)) / 1000)));
        if (pct >= 100) {
          clearInterval(holdTimer);
          holdTimer = null;
          showMath();
        }
      }, 60);
    }

    function up() {
      if (holdTimer) { clearInterval(holdTimer); holdTimer = null; }
      if (stage === 'hold') {
        ring.style.setProperty('--p', 0);
        ring.firstChild.textContent = '3';
      }
    }

    function showMath() {
      stage = 'math';
      wrap.removeEventListener('pointerdown', down);
      wrap.removeEventListener('pointerup', up);
      wrap.removeEventListener('pointercancel', up);
      UI.clear(body);
      typed = '';
      var q = el('div', { class: 'gate-q', text: a + ' × ' + b + ' = ?' });
      var display = el('div', { class: 'gate-q', text: '—', style: { color: '#7d6a57' } });
      var pad = el('div', { class: 'keypad' });
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', t('gate.clear'), '0', '✓'].forEach(function (k) {
        pad.appendChild(el('button', {
          text: k,
          onclick: function () {
            if (Date.now() < lockedUntil) return;
            if (k === t('gate.clear')) { typed = ''; display.textContent = '—'; return; }
            if (k === '✓') { submit(); return; }
            if (typed.length < 4) { typed += k; display.textContent = typed; }
            if (typed.length >= 3) submit();
          }
        }));
      });
      body.appendChild(el('p', { text: t('gate.solve') }));
      body.appendChild(q);
      body.appendChild(display);
      body.appendChild(pad);
      msg.textContent = '';
    }

    function submit() {
      if (Date.now() < lockedUntil) return;
      if (parseInt(typed, 10) === answer) {
        Store.log('gate.pass', {});
        var cb = onPass;
        if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
        gateBusy = false;
        if (cb) cb();
        return;
      }
      attempts += 1;
      Store.log('gate.fail', { attempts: attempts });
      typed = '';
      if (attempts >= 3) {
        lockedUntil = Date.now() + 20000;
        var tick = setInterval(function () {
          var left = Math.ceil((lockedUntil - Date.now()) / 1000);
          if (left <= 0) { clearInterval(tick); msg.textContent = ''; }
          else msg.textContent = t('gate.locked', { s: left });
        }, 500);
      } else {
        msg.textContent = t('gate.wrong');
      }
    }

    showHold();
  }

  /* ---------- home ---------- */
  var SECTIONS = [
    { id: 'bubbles', art: 'sec.bubbles' },
    { id: 'animals', art: 'sec.animals' },
    { id: 'colors', art: 'sec.colors' },
    { id: 'songs', art: 'sec.songs' },
    { id: 'stories', art: 'sec.stories' },
    { id: 'words', art: 'sec.words' }
  ];

  function renderHome() {
    var screen = el('div', { class: 'screen home', id: 'screen-home' }, [
      el('div', { class: 'home-head' }, [
        el('div', { class: 'home-title', text: t('app.name') })
      ])
    ]);
    var tiles = el('div', { class: 'tiles' });
    SECTIONS.forEach(function (s) {
      var heard = Object.keys(Store.load().progress.wordsHeard).length;
      var tile = el('button', {
        class: 'tile',
        dataset: { s: s.id },
        'aria-label': t('sec.' + s.id),
        onclick: function () { Sfx.unlock(); Sfx.pop(440); go('#/s/' + s.id); }
      }, [
        el('span', { class: 'art', html: Art.svg(s.art, { label: t('sec.' + s.id) }) }),
        el('span', { class: 'label', text: t('sec.' + s.id) })
      ]);
      if (s.id === 'words' && heard > 0) {
        tile.appendChild(el('span', { class: 'count', text: heard + '/' + WORDS.total }));
      }
      tiles.appendChild(tile);
    });
    screen.appendChild(tiles);

    var key = el('button', {
      class: 'parent-key',
      id: 'parent-key',
      'aria-label': t('gate.title'),
      html: Art.svg('ui.gear'),
      onclick: function () { Sfx.unlock(); openGate(function () { go('#/parent'); }); }
    });
    screen.appendChild(key);
    return screen;
  }

  /* ---------- section screens ---------- */
  function renderSection(id) {
    var def = global.Sections && global.Sections[id];
    if (!def) { go('#/home'); return; }

    var host = el('div', { class: 'screen', id: 'screen-' + id });
    var top = el('div', { class: 'topbar' }, [
      el('button', {
        class: 'round-btn', 'aria-label': t('nav.back'), html: Art.svg('ui.back', { className: 'icon-back' }),
        onclick: function () { go('#/home'); }
      }),
      el('div', { class: 'screen-title', text: t('sec.' + id) }),
      el('div', { class: 'spacer' }),
      el('button', {
        class: 'round-btn', id: 'sound-toggle', 'aria-label': t('set.sound'),
        html: Art.svg(Store.load().settings.sound ? 'ui.speaker' : 'ui.stop'),
        onclick: function (ev) {
          var s = Store.load().settings;
          Store.setSetting('sound', !s.sound);
          Sfx.setMuted(!Store.load().settings.sound);
          ev.currentTarget.innerHTML = Art.svg(Store.load().settings.sound ? 'ui.speaker' : 'ui.stop');
          UI.toast(Store.load().settings.sound ? t('toast.soundOn') : t('toast.soundOff'));
        }
      })
    ]);
    host.appendChild(top);

    var body = el('div', { class: 'section-body', style: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', gap: 'var(--pad)', minHeight: '0' } });
    host.appendChild(body);

    root.appendChild(host);

    Store.sectionPlay(id);
    Store.log('section.open', { section: id });
    startPlay(id);

    var inst = null;
    try {
      inst = def.mount(body, { go: go, t: t });
    } catch (e) {
      UI.showError('mount ' + id + ': ' + e.message);
      Store.log('error.mount', { section: id, message: e.message });
    }

    current = {
      destroy: function () {
        Store.log('section.close', { section: id, ms: 0 });
        if (inst && typeof inst.destroy === 'function') {
          try { inst.destroy(); } catch (e) { /* ignore */ }
        }
      }
    };
  }

  /* ---------- render ---------- */
  function render() {
    destroyCurrent();
    var route = parseHash();
    if (route.name === 'parent') {
      Store.log('parent.open', { tab: route.tab });
      current = global.Parent.render(root, { go: go, t: t, tab: route.tab });
    } else if (route.name === 'section') {
      renderSection(route.id);
    } else {
      root.appendChild(renderHome());
      current = { destroy: function () {} };
    }
    checkLimit();
  }

  /* ---------- boot ---------- */
  function boot() {
    if (started) return;
    started = true;
    applySettings();
    Store.startSession();

    window.addEventListener('error', function (ev) {
      var m = (ev && ev.message) || 'unknown error';
      UI.showError(t('err.title') + ': ' + m);
      Store.log('error.runtime', { message: String(m).slice(0, 300) });
    });
    window.addEventListener('unhandledrejection', function (ev) {
      var m = (ev && ev.reason && ev.reason.message) || 'unhandled rejection';
      Store.log('error.promise', { message: String(m).slice(0, 300) });
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        Store.log('app.hidden', {});
        tickPlay();
      } else {
        Store.log('app.visible', {});
        play.lastTick = Date.now();
      }
    });

    window.addEventListener('beforeunload', function () {
      stopPlay();
      Store.log('session.end', { todayMs: Store.todayMs() });
      Store.saveNow();
    });

    setInterval(function () { tickPlay(); checkLimit(); }, 5000);
    window.addEventListener('hashchange', render);
    render();

    if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline install is optional */ });
    }
  }

  global.App = {
    boot: boot,
    go: go,
    gate: openGate,
    applySettings: applySettings,
    render: render,
    state: function () { return Store.load(); }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
