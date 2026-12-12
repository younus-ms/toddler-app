/* Section 2: animal sounds.
   Eight big cards. Tap one and it makes a sound, says its name and bounces. */
(function (global) {
  'use strict';

  var el = UI.el;

  function mount(host) {
    var counts = {};
    var grid = el('div', { class: 'card-grid grid-animals', id: 'animal-grid' });

    ANIMALS.forEach(function (a) {
      var name = I18N.lang() === 'ar' ? a.ar : a.en;
      var card = el('button', {
        class: 'big-card',
        dataset: { animal: a.id },
        'aria-label': name,
        onclick: function () { play(a, card); }
      }, [
        el('span', { class: 'art', html: Art.svg(a.art, { label: name }) }),
        el('span', { class: 'word' }, [document.createTextNode(name)])
      ]);
      grid.appendChild(card);
    });

    host.appendChild(grid);

    function play(a, card) {
      Sfx.unlock();
      Sfx.animal(a.id);
      var name = I18N.lang() === 'ar' ? a.ar : a.en;
      if (Store.load().settings.voice) Voice.speak(name, I18N.lang());
      counts[a.id] = (counts[a.id] || 0) + 1;
      Store.tap('animals');
      card.classList.remove('tapped-bounce');
      // force the animation to restart
      void card.offsetWidth;
      card.classList.add('tapped-bounce');
    }

    return {
      destroy: function () {
        Store.log('animals.summary', { counts: counts });
      }
    };
  }

  global.Sections = global.Sections || {};
  global.Sections.animals = { mount: mount };
})(window);
