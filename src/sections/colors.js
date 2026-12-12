/* Section 3: colours, shapes and finger drawing. */
(function (global) {
  'use strict';

  var el = UI.el;

  var SHAPES = [
    { id: 'circle', ar: 'دايرة', en: 'Circle' },
    { id: 'square', ar: 'مربع', en: 'Square' },
    { id: 'triangle', ar: 'مثلث', en: 'Triangle' },
    { id: 'star', ar: 'نجمة', en: 'Star' }
  ];

  var COLOURS = [
    { ar: 'أحمر', en: 'Red', hex: '#e8503a' },
    { ar: 'أزرق', en: 'Blue', hex: '#3d6fd6' },
    { ar: 'أصفر', en: 'Yellow', hex: '#f7c948' },
    { ar: 'أخضر', en: 'Green', hex: '#3aa76d' },
    { ar: 'برتقاني', en: 'Orange', hex: '#f59a23' },
    { ar: 'بنفسجي', en: 'Purple', hex: '#8a5cf0' },
    { ar: 'وردي', en: 'Pink', hex: '#e46aa6' },
    { ar: 'أزرق سماوي', en: 'Sky blue', hex: '#2f9fb0' }
  ];

  function shapePath(id, colour) {
    if (id === 'circle') return '<circle cx="50" cy="50" r="40" fill="' + colour + '"/>';
    if (id === 'square') return '<rect x="12" y="12" width="76" height="76" rx="14" fill="' + colour + '"/>';
    if (id === 'triangle') return '<path d="M50 10 L92 86 H8 Z" fill="' + colour + '" stroke-linejoin="round"/>';
    return '<path d="M50 8 L63 40 L97 42 L71 64 L79 96 L50 78 L21 96 L29 64 L3 42 L37 40 Z" fill="' + colour + '"/>';
  }

  function mount(host) {
    var state = { tab: 'shapes', colour: 0, shape: 0 };
    var tabs = el('div', { class: 'pills', role: 'tablist' });
    var body = el('div', { style: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', gap: 'var(--pad)', minHeight: '0' } });
    host.appendChild(tabs);
    host.appendChild(body);

    var shapesView = null;
    var drawView = null;

    function renderTabs() {
      UI.clear(tabs);
      [['shapes', 'sec.colors', 'colors.tab.shapes'], ['draw', 'ui.eraser', 'colors.tab.draw']].forEach(function (row) {
        tabs.appendChild(el('button', {
          class: 'pill',
          role: 'tab',
          'aria-selected': state.tab === row[0] ? 'true' : 'false',
          onclick: function () { switchTab(row[0]); }
        }, [
          el('span', { html: Art.svg(row[1]) }),
          el('span', { text: I18N.t(row[2]) })
        ]));
      });
    }

    function switchTab(tab) {
      if (state.tab === tab) return;
      state.tab = tab;
      Store.log('colors.tab', { tab: tab });
      renderTabs();
      UI.clear(body);
      if (tab === 'shapes') body.appendChild(buildShapes());
      else body.appendChild(buildDraw());
    }

    /* ---------- shapes ---------- */
    function buildShapes() {
      if (shapesView) shapesView = null;
      var stage = el('button', {
        class: 'song-stage',
        id: 'shape-stage',
        style: { background: '#fff' },
        'aria-label': I18N.t('sec.colors'),
        onclick: function () {
          state.colour = (state.colour + 1) % COLOURS.length;
          paint();
          var c = COLOURS[state.colour];
          Sfx.unlock();
          Sfx.pop(400 + state.colour * 70);
          if (Store.load().settings.voice) Voice.speak(I18N.lang() === 'ar' ? c.ar : c.en, I18N.lang());
          Store.tap('colors');
        }
      });
      var picker = el('div', { class: 'palette' });
      function pickerIcon(i) {
        var colour = (i === state.shape) ? COLOURS[state.colour].hex : '#c9bdaf';
        return '<svg viewBox="0 0 100 100" style="width:42px;height:42px">' + shapePath(SHAPES[i].id, colour) + '</svg>';
      }
      SHAPES.forEach(function (s, i) {
        picker.appendChild(el('button', {
          class: 'tool-btn',
          dataset: { shape: s.id },
          'aria-label': I18N.lang() === 'ar' ? s.ar : s.en,
          html: pickerIcon(i),
          onclick: function () {
            state.shape = i;
            paint();
            Sfx.unlock();
            Sfx.blip(520 + i * 60);
            if (Store.load().settings.voice) Voice.speak(I18N.lang() === 'ar' ? s.ar : s.en, I18N.lang());
            Store.tap('colors');
          }
        }));
      });

      function paint() {
        var s = SHAPES[state.shape];
        var c = COLOURS[state.colour];
        stage.innerHTML = '<svg viewBox="0 0 100 100" style="width:min(52vmin,340px);height:min(52vmin,340px)">' + shapePath(s.id, c.hex) + '</svg>' +
          '<div class="song-line">' + (I18N.lang() === 'ar' ? c.ar + ' · ' + s.ar : c.en + ' · ' + s.en) + '</div>';
        Array.prototype.forEach.call(picker.children, function (btn, j) { btn.innerHTML = pickerIcon(j); });
      }

      var wrap = el('div', { style: { display: 'flex', flexDirection: 'column', gap: 'var(--pad)', flex: '1 1 auto', minHeight: '0' } }, [stage, picker]);
      paint();
      return wrap;
    }

    /* ---------- drawing ---------- */
    function buildDraw() {
      var wrapEl = el('div', { class: 'draw-wrap' });
      var canvas = el('canvas', { id: 'draw-canvas' });
      wrapEl.appendChild(canvas);
      var ctx = canvas.getContext('2d');
      var strokes = [];       // [{ colour, width, points: [{x,y}] }]  x,y in 0..1
      var drawing = null;
      var erasing = false;
      var colour = COLOURS[0].hex;
      var width = 0.018;      // relative to canvas width

      var palette = el('div', { class: 'palette' });
      COLOURS.forEach(function (c, i) {
        palette.appendChild(el('button', {
          class: 'swatch',
          'aria-selected': i === 0 ? 'true' : 'false',
          'aria-label': I18N.lang() === 'ar' ? c.ar : c.en,
          style: { background: c.hex },
          onclick: function (ev) {
            colour = c.hex;
            erasing = false;
            Sfx.unlock();
            Sfx.blip(560 + i * 40);
            Array.prototype.forEach.call(palette.querySelectorAll('.swatch'), function (b) { b.setAttribute('aria-selected', 'false'); });
            ev.currentTarget.setAttribute('aria-selected', 'true');
            if (Store.load().settings.voice) Voice.speak(I18N.lang() === 'ar' ? c.ar : c.en, I18N.lang());
            Store.tap('colors');
          }
        }));
      });

      var eraserBtn = el('button', {
        class: 'tool-btn', 'aria-label': I18N.t('colors.eraser'), html: Art.svg('ui.eraser'),
        onclick: function () {
          erasing = !erasing;
          eraserBtn.style.background = erasing ? '#ffe0ee' : '';
          Sfx.blip(erasing ? 300 : 500);
        }
      });
      var undoBtn = el('button', {
        class: 'tool-btn', 'aria-label': I18N.t('colors.undo'), html: Art.svg('ui.undo'),
        onclick: function () { strokes.pop(); redraw(); Sfx.blip(360); }
      });
      var clearBtn = el('button', {
        class: 'tool-btn', 'aria-label': I18N.t('colors.clear'), html: Art.svg('ui.trash')
      });
      var clearTimer = null;
      function startClear() {
        clearBtn.style.background = '#ffe0e0';
        clearTimer = setTimeout(function () {
          strokes = [];
          redraw();
          Sfx.gentle();
          clearBtn.style.background = '';
          Store.log('colors.clear', {});
        }, 1200);
      }
      function stopClear() {
        if (clearTimer) { clearTimeout(clearTimer); clearTimer = null; }
        clearBtn.style.background = '';
      }
      clearBtn.addEventListener('pointerdown', startClear);
      clearBtn.addEventListener('pointerup', stopClear);
      clearBtn.addEventListener('pointercancel', stopClear);
      clearBtn.addEventListener('pointerleave', stopClear);

      var tools = el('div', { class: 'palette' }, [eraserBtn, undoBtn, clearBtn]);
      var box = el('div', { style: { display: 'flex', flexDirection: 'column', gap: '10px', flex: '1 1 auto', minHeight: '0' } }, [
        wrapEl, palette, tools
      ]);

      function sizeCanvas() {
        var rect = wrapEl.getBoundingClientRect();
        var dpr = Math.min(global.devicePixelRatio || 1, 2.5);
        canvas.width = Math.max(1, Math.round(rect.width * dpr));
        canvas.height = Math.max(1, Math.round(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        redraw();
      }

      function redraw() {
        var rect = wrapEl.getBoundingClientRect();
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        strokes.forEach(function (st) {
          ctx.strokeStyle = st.colour;
          ctx.lineWidth = Math.max(2, st.width * rect.width);
          ctx.beginPath();
          st.points.forEach(function (p, i) {
            var x = p.x * rect.width;
            var y = p.y * rect.height;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          });
          if (st.points.length === 1) {
            ctx.arc(st.points[0].x * rect.width, st.points[0].y * rect.height, Math.max(1, st.width * rect.width / 2), 0, Math.PI * 2);
            ctx.fillStyle = st.colour;
            ctx.fill();
          } else {
            ctx.stroke();
          }
        });
      }

      function pos(ev) {
        var r = canvas.getBoundingClientRect();
        return { x: (ev.clientX - r.left) / r.width, y: (ev.clientY - r.top) / r.height };
      }

      canvas.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        canvas.setPointerCapture(ev.pointerId);
        Sfx.unlock();
        drawing = { colour: erasing ? '#ffffff' : colour, width: erasing ? width * 2.4 : width, points: [pos(ev)] };
        strokes.push(drawing);
        Store.tap('colors');
        redraw();
      });
      canvas.addEventListener('pointermove', function (ev) {
        if (!drawing) return;
        ev.preventDefault();
        drawing.points.push(pos(ev));
        redraw();
      });
      function endStroke() {
        if (drawing && drawing.points.length < 2) {
          // a single tap still leaves a dot
          drawing.points.push({ x: drawing.points[0].x + 0.0005, y: drawing.points[0].y + 0.0005 });
        }
        drawing = null;
      }
      canvas.addEventListener('pointerup', endStroke);
      canvas.addEventListener('pointercancel', endStroke);
      canvas.addEventListener('pointerleave', endStroke);

      var ro = null;
      if (global.ResizeObserver) {
        ro = new global.ResizeObserver(function () { sizeCanvas(); });
        ro.observe(wrapEl);
      } else {
        global.addEventListener('resize', sizeCanvas);
      }
      setTimeout(sizeCanvas, 30);

      box.destroy = function () {
        if (ro) ro.disconnect();
        global.removeEventListener('resize', sizeCanvas);
      };
      return box;
    }

    renderTabs();
    body.appendChild(buildShapes());

    return {
      destroy: function () {
        Store.log('colors.summary', { tab: state.tab });
      }
    };
  }

  global.Sections = global.Sections || {};
  global.Sections.colors = { mount: mount };
})(window);
