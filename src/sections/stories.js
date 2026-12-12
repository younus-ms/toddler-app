/* Section 5: daily routine stories.
   Three picture stories. A parent can read the line or tap the speaker. */
(function (global) {
  'use strict';

  var el = UI.el;

  function sceneSvg(page) {
    var inner = '<rect x="0" y="0" width="100" height="100" fill="' + page.bg + '"/>';
    page.items.forEach(function (it) {
      var art = Art.art[it.art] || '';
      inner += '<g transform="translate(' + it.x + ',' + it.y + ') scale(' + it.s + ')">' + art + '</g>';
    });
    return '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  function mount(host) {
    var view = { story: null, page: 0 };
    var wrap = el('div', { style: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', gap: 'var(--pad)', minHeight: '0' } });
    host.appendChild(wrap);

    function lang() { return I18N.lang(); }

    function renderList() {
      Voice.stop();
      view.story = null;
      UI.clear(wrap);
      var grid = el('div', { class: 'card-grid', style: { gridTemplateColumns: 'repeat(1, 1fr)' } });
      if (window.matchMedia('(min-width: 760px) and (min-aspect-ratio: 1/1)').matches) {
        grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
      }
      STORIES.forEach(function (s) {
        grid.appendChild(el('button', {
          class: 'big-card',
          dataset: { story: s.id },
          'aria-label': s[lang()],
          onclick: function () { openStory(s); }
        }, [
          el('span', { class: 'art', html: sceneSvg(s.pages[0]) }),
          el('span', { class: 'word' }, [document.createTextNode(s[lang()])])
        ]));
      });
      wrap.appendChild(grid);
    }

    function openStory(s) {
      view.story = s;
      view.page = 0;
      Store.log('story.open', { story: s.id });
      renderPage();
    }

    function renderPage() {
      var s = view.story;
      var page = s.pages[view.page];
      var last = view.page === s.pages.length - 1;
      UI.clear(wrap);

      var stage = el('div', { class: 'story-stage', id: 'story-stage', style: { backgroundColor: page.bg } }, [
        el('div', { class: 'story-scene', html: sceneSvg(page) }),
        el('div', { class: 'story-text', id: 'story-text', text: page[lang()] })
      ]);      stage.addEventListener('click', function (ev) {
        // tap the right side goes forward, the left side goes back
        var r = stage.getBoundingClientRect();
        var forward = (ev.clientX - r.left) > r.width / 2;
        if (document.dir === 'rtl') forward = !forward;
        if (forward && !last) { view.page += 1; Sfx.blip(620); Store.tap('stories'); renderPage(); }
        else if (!forward && view.page > 0) { view.page -= 1; Sfx.blip(460); renderPage(); }
        else if (forward && last) { Sfx.success(); Store.log('story.finish', { story: s.id }); }
      });

      var dots = el('div', { class: 'story-dots' });
      s.pages.forEach(function (_, i) {
        dots.appendChild(el('span', { class: 'dot', dataset: { on: i === view.page ? '1' : '0' } }));
      });

      var nav = el('div', { class: 'story-nav' }, [
        el('button', {
          class: 'story-arrow', id: 'story-prev', 'aria-label': I18N.t('nav.prev'), html: Art.svg('ui.back', { className: 'icon-back' }),
          disabled: view.page === 0,
          onclick: function () { if (view.page > 0) { view.page -= 1; Sfx.blip(460); renderPage(); } }
        }),
        el('button', {
          class: 'story-arrow', id: 'story-read', 'aria-label': I18N.t('nav.read'), html: Art.svg('ui.speaker'),
          onclick: function () {
            Sfx.unlock();
            Voice.speak(page[lang()], lang());
            Store.log('story.read', { story: s.id, page: view.page });
          }
        }),
        el('button', {
          class: 'story-arrow', id: 'story-next', 'aria-label': I18N.t('nav.next'), html: Art.svg('ui.next', { className: 'icon-next' }),
          disabled: last,
          onclick: function () {
            if (view.page < s.pages.length - 1) { view.page += 1; Sfx.blip(620); Store.tap('stories'); renderPage(); }
          }
        })
      ]);

      var head = el('div', { style: { display: 'flex', alignItems: 'center', gap: '10px', flex: '0 0 auto' } }, [
        el('div', { class: 'screen-title', style: { fontSize: 'clamp(18px,3.4vmin,26px)', flex: '1 1 auto' }, text: s[lang()] }),
        el('button', {
          class: 'btn ghost', id: 'story-back', style: { whiteSpace: 'nowrap', minHeight: '44px', padding: '8px 14px' },
          text: I18N.t('stories.list'),
          onclick: renderList
        })
      ]);

      wrap.appendChild(head);
      wrap.appendChild(stage);
      wrap.appendChild(dots);
      wrap.appendChild(nav);
    }

    renderList();

    return { destroy: function () { Voice.stop(); } };
  }

  global.Sections = global.Sections || {};
  global.Sections.stories = { mount: mount };
})(window);
