/* Section 1: bubbles with tones.
   A toddler taps a bubble, it pops with a musical note. Nothing to read,
   nothing to lose: bubbles always come back. Bubbles are placed on a
   jittered grid so they never sit on top of each other. */
(function (global) {
  'use strict';

  var el = UI.el;
  var SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
  var COLOURS = ['#8fd4f2', '#f7c948', '#e46aa6', '#4bc07f', '#8a5cf0', '#f59a23'];
  var COLS = 3;
  var ROWS = 4;
  var TOTAL = 9;

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function mount(host) {
    var pops = 0;
    var field = el('div', { class: 'bubble-field', id: 'bubble-field' });
    host.appendChild(field);

    var cells = [];
    for (var r = 0; r < ROWS; r++) {
      for (var c = 0; c < COLS; c++) cells.push({ r: r, c: c });
    }
    shuffle(cells);
    var free = cells.slice();

    function spawn() {
      var cell = free.pop() || { r: Math.floor(Math.random() * ROWS), c: Math.floor(Math.random() * COLS) };
      var size = 20 + Math.random() * 5;                 // vmin
      var cellW = 100 / COLS;
      var cellH = 100 / ROWS;
      var left = cell.c * cellW + (cellW - size) / 2 + (Math.random() * 4 - 2);
      var top = cell.r * cellH + (cellH - size * 0.9) / 2 + (Math.random() * 4 - 2);
      var freq = SCALE[Math.floor(Math.random() * SCALE.length)];

      var b = el('button', {
        class: 'bubble',
        'aria-label': 'bubble',
        dataset: { freq: String(freq), cell: cell.r + '-' + cell.c },
        style: {
          width: size + 'vmin',
          height: size + 'vmin',
          left: Math.max(0, Math.min(100 - size, left)) + '%',
          top: Math.max(0, Math.min(100 - size, top)) + '%',
          background: COLOURS[Math.floor(Math.random() * COLOURS.length)],
          animationDelay: (Math.random() * 2).toFixed(2) + 's'
        }
      });
      b.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        pop(b, freq, cell);
      });
      field.appendChild(b);
      return b;
    }

    function pop(b, freq, cell) {
      if (b.classList.contains('pop')) return;
      Sfx.unlock();
      Sfx.pop(freq);
      b.classList.add('pop');
      pops += 1;
      Store.tap('bubbles');

      if (pops % 8 === 0) {
        Sfx.chime();
        var star = el('div', {
          style: {
            position: 'absolute', left: '40%', top: '40%', width: '20vmin', height: '20vmin',
            pointerEvents: 'none'
          },
          html: Art.svg('ui.star')
        });
        star.animate([
          { transform: 'scale(.2) rotate(-40deg)', opacity: 1 },
          { transform: 'scale(1.1) rotate(10deg)', opacity: 1 },
          { transform: 'scale(1.3) rotate(30deg)', opacity: 0 }
        ], { duration: 900, easing: 'ease-out' });
        field.appendChild(star);
        setTimeout(function () { if (star.parentNode) star.parentNode.removeChild(star); }, 950);
      }

      setTimeout(function () {
        if (b.parentNode) b.parentNode.removeChild(b);
        free.push(cell);
        spawn();
      }, 340);
    }

    for (var i = 0; i < TOTAL; i++) spawn();

    return {
      destroy: function () {
        Store.log('bubbles.summary', { pops: pops });
      }
    };
  }

  global.Sections = global.Sections || {};
  global.Sections.bubbles = { mount: mount };
})(window);
