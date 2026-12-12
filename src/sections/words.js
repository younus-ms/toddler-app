/* Section 6: my first words. 50 words in eight groups.
   Tap a card: the word is spoken and the picture bounces. */
(function (global) {
  'use strict';

  var el = UI.el;

  function mount(host) {
    var view = { cat: 'family' };
    var heardAtOpen = Object.keys(Store.load().progress.wordsHeard).length;

    var pills = el('div', { class: 'pills', role: 'tablist' });
    var progress = el('div', { class: 'progress-line' });
    var grid = el('div', { class: 'word-grid', id: 'word-grid' });
    host.appendChild(pills);
    host.appendChild(progress);
    host.appendChild(grid);

    function lang() { return I18N.lang(); }

    function renderProgress() {
      var heard = Object.keys(Store.load().progress.wordsHeard).length;
      UI.clear(progress);
      progress.appendChild(el('span', { text: I18N.t('words.heard', { a: heard, b: WORDS.total }), dir: 'ltr' }));
      var bar = el('div', { class: 'bar' }, [el('i', { style: { width: Math.round((heard / WORDS.total) * 100) + '%' } })]);
      progress.appendChild(bar);
    }

    function renderPills() {
      UI.clear(pills);
      WORDS.cats.forEach(function (c) {
        pills.appendChild(el('button', {
          class: 'pill',
          role: 'tab',
          'aria-selected': view.cat === c.id ? 'true' : 'false',
          onclick: function () {
            if (view.cat === c.id) return;
            view.cat = c.id;
            Sfx.blip(520);
            Store.log('words.category', { cat: c.id });
            renderPills();
            renderGrid();
          }
        }, [
          el('span', { html: Art.svg(c.icon) }),
          el('span', { text: I18N.t('words.cat.' + c.id) })
        ]));
      });
    }

    function renderGrid() {
      UI.clear(grid);
      var words = WORDS.list.filter(function (w) { return w.cat === view.cat; });
      // small groups get two columns so the cards stay big for small hands
      grid.style.gridTemplateColumns = (words.length <= 6) ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)';
      words.forEach(function (w) {
        var name = lang() === 'ar' ? w.ar : w.en;
        var other = lang() === 'ar' ? w.en : w.ar;
        var card = el('button', {
          class: 'big-card',
          dataset: { word: w.id },
          'aria-label': name,
          onclick: function () { speak(w, card); }
        }, [
          el('span', { class: 'art', html: Art.svg(w.art, { label: name }) }),
          el('span', { class: 'word' }, [document.createTextNode(name), el('small', { text: other })])
        ]);
        grid.appendChild(card);
      });
    }

    function speak(w, card) {
      Sfx.unlock();
      var name = lang() === 'ar' ? w.ar : w.en;
      if (w.sound) Sfx.animal(w.sound);
      else Sfx.pop(480);
      if (Store.load().settings.voice) Voice.speak(name, lang());
      Store.tap('words');
      Store.wordHeard(w.id);
      card.classList.remove('tapped-bounce');
      void card.offsetWidth;
      card.classList.add('tapped-bounce');
      renderProgress();
      Store.log('words.tap', { word: w.id, cat: w.cat });
    }

    renderPills();
    renderProgress();
    renderGrid();

    return {
      destroy: function () {
        var heardNow = Object.keys(Store.load().progress.wordsHeard).length;
        Store.log('words.summary', { heardAtOpen: heardAtOpen, heardNow: heardNow });
      }
    };
  }

  global.Sections = global.Sections || {};
  global.Sections.words = { mount: mount };
})(window);
