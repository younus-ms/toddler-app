/* Section 4: songs and movement.
   Three short songs with public domain melodies. A big character shows the
   movement and the melody plays while it moves. */
(function (global) {
  'use strict';

  var el = UI.el;

  function mount(host) {
    var view = { song: null, playing: false };
    var wrap = el('div', { style: { display: 'flex', flexDirection: 'column', flex: '1 1 auto', gap: 'var(--pad)', minHeight: '0' } });
    host.appendChild(wrap);

    function lang() { return I18N.lang(); }

    function renderList() {
      stop();
      view.song = null;
      UI.clear(wrap);
      var grid = el('div', { class: 'card-grid', style: { gridTemplateColumns: 'repeat(1, 1fr)' } });
      if (window.matchMedia('(min-width: 760px) and (min-aspect-ratio: 1/1)').matches) {
        grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
      }
      SONGS.forEach(function (s) {
        grid.appendChild(el('button', {
          class: 'big-card',
          dataset: { song: s.id },
          'aria-label': s[lang()].title,
          onclick: function () { openSong(s); }
        }, [
          el('span', { class: 'art', html: Art.svg('teddy', { label: s[lang()].title }) }),
          el('span', { class: 'word' }, [document.createTextNode(s[lang()].title)])
        ]));
      });
      wrap.appendChild(grid);
    }

    function openSong(s) {
      view.song = s;
      Store.log('songs.open', { song: s.id });
      UI.clear(wrap);
      var actor = el('div', { class: 'song-actor', id: 'song-actor' }, [
        el('span', { class: 'ground' }),
        el('span', { style: { display: 'block', width: '100%', height: '100%' }, html: Art.svg('teddy') }),
        el('span', { class: 'mv l', html: Art.svg('hand') }),
        el('span', { class: 'mv r', html: Art.svg('hand') })
      ]);
      var line = el('div', { class: 'song-line', id: 'song-line', text: s[lang()].line });
      var title = el('div', { class: 'song-line', text: s[lang()].title, style: { fontSize: 'clamp(16px,3vmin,24px)', color: '#7d6a57' } });
      var playBtn = el('button', {
        class: 'song-big-play', id: 'song-play', 'aria-label': I18N.t('songs.play'),
        html: Art.svg('ui.play'),
        onclick: function () { toggle(s); }
      });
      var stage = el('div', { class: 'song-stage' }, [title, actor, line, playBtn]);
      var backRow = el('div', { class: 'story-nav' }, [
        el('button', {
          class: 'story-arrow', 'aria-label': I18N.t('nav.back'), html: Art.svg('ui.back'),
          onclick: renderList
        }),
        el('div', {})
      ]);
      wrap.appendChild(stage);
      wrap.appendChild(backRow);
    }

    function toggle(s) {
      if (view.playing) { stop(); return; }
      Sfx.unlock();
      view.playing = true;
      Store.tap('songs');
      var actor = document.getElementById('song-actor');
      var btn = document.getElementById('song-play');
      if (actor) actor.className = 'song-actor ' + s.move;
      if (btn) { btn.innerHTML = Art.svg('ui.stop'); btn.setAttribute('aria-label', I18N.t('songs.stop')); }
      Store.log('songs.play', { song: s.id });
      Sfx.playMelody(s.notes, {
        bpm: s.bpm,
        type: 'triangle',
        gain: 0.18,
        onEnd: function () {
          view.playing = false;
          var a = document.getElementById('song-actor');
          var b = document.getElementById('song-play');
          if (a) a.className = 'song-actor';
          if (b) { b.innerHTML = Art.svg('ui.play'); b.setAttribute('aria-label', I18N.t('songs.play')); }
        }
      });
    }

    function stop() {
      Sfx.stopMelody();
      view.playing = false;
      var a = document.getElementById('song-actor');
      var b = document.getElementById('song-play');
      if (a) a.className = 'song-actor';
      if (b) { b.innerHTML = Art.svg('ui.play'); b.setAttribute('aria-label', I18N.t('songs.play')); }
    }

    renderList();

    return { destroy: function () { stop(); } };
  }

  global.Sections = global.Sections || {};
  global.Sections.songs = { mount: mount };
})(window);
