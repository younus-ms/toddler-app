/* Parent area: summary, detailed log, settings.
   Nothing here talks to the network. Export creates a file on the device. */
(function (global) {
  'use strict';

  var el = UI.el;

  var EVENT_LABELS = {
    'session.start': { ar: 'بداية جلسة', en: 'Session started' },
    'session.end': { ar: 'نهاية جلسة', en: 'Session ended' },
    'section.open': { ar: 'فتح قسم', en: 'Section opened' },
    'section.close': { ar: 'قفل قسم', en: 'Section closed' },
    'bubbles.summary': { ar: 'فقاعات', en: 'Bubbles' },
    'animals.summary': { ar: 'حيوانات', en: 'Animals' },
    'colors.tab': { ar: 'تبويب الرسم', en: 'Colours tab' },
    'colors.clear': { ar: 'مسح الرسم', en: 'Drawing cleared' },
    'colors.summary': { ar: 'ألوان وأشكال', en: 'Colours' },
    'songs.open': { ar: 'فتح أغنية', en: 'Song opened' },
    'songs.play': { ar: 'تشغيل أغنية', en: 'Song played' },
    'story.open': { ar: 'فتح قصة', en: 'Story opened' },
    'story.read': { ar: 'قراءة قصة', en: 'Story read aloud' },
    'story.finish': { ar: 'خلص قصة', en: 'Story finished' },
    'words.category': { ar: 'مجموعة كلمات', en: 'Word group' },
    'words.tap': { ar: 'كلمة', en: 'Word' },
    'words.summary': { ar: 'ملخص كلمات', en: 'Words summary' },
    'parent.open': { ar: 'فتح شاشة الوالدين', en: 'Parent screen opened' },
    'gate.open': { ar: 'محاولة دخول', en: 'Gate opened' },
    'gate.pass': { ar: 'دخول والدين', en: 'Parent entered' },
    'gate.fail': { ar: 'إجابة غلط', en: 'Wrong answer' },
    'gate.close': { ar: 'إلغاء الدخول', en: 'Gate cancelled' },
    'settings.change': { ar: 'تغيير إعداد', en: 'Setting changed' },
    'data.reset': { ar: 'مسح البيانات', en: 'Data erased' },
    'limit.reached': { ar: 'الوقت خلص', en: 'Daily limit reached' },
    'limit.extended': { ar: 'وقت إضافي', en: 'Extra time' },
    'voice.unavailable': { ar: 'صوت غير متاح', en: 'No device voice' },
    'app.hidden': { ar: 'التطبيق في الخلفية', en: 'App hidden' },
    'app.visible': { ar: 'التطبيق ظاهر', en: 'App visible' },
    'error.runtime': { ar: 'خطأ', en: 'Error' },
    'error.promise': { ar: 'خطأ', en: 'Error' },
    'error.mount': { ar: 'خطأ في قسم', en: 'Section error' },
    'storage.error': { ar: 'خطأ تخزين', en: 'Storage error' }
  };

  function label(kind) {
    var row = EVENT_LABELS[kind];
    if (!row) return kind;
    return row[I18N.lang()] || row.ar;
  }

  function detailText(d) {
    if (!d || !Object.keys(d).length) return '';
    var parts = [];
    Object.keys(d).forEach(function (k) {
      var v = d[k];
      if (v && typeof v === 'object') v = JSON.stringify(v);
      parts.push(k + ': ' + v);
    });
    return parts.join(' · ');
  }

  function csvCell(v) {
    var s = String(v === undefined || v === null ? '' : v);
    if (/[",\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function render(root, ctx) {
    var tab = ctx.tab || 'overview';
    var wrap = el('div', { class: 'screen parent', id: 'screen-parent' });
    var head = el('div', { class: 'topbar' }, [
      el('button', {
        class: 'round-btn', id: 'parent-back', 'aria-label': I18N.t('parent.toChild'), html: Art.svg('ui.back', { className: 'icon-back' }),
        onclick: function () { ctx.go('#/home'); }
      }),
      el('div', { class: 'screen-title', text: I18N.t('parent.title') }),
      el('div', { class: 'spacer' })
    ]);
    var tabs = el('div', { class: 'tabs' });
    var scroll = el('div', { class: 'parent-scroll', id: 'parent-scroll' });
    wrap.appendChild(head);
    wrap.appendChild(tabs);
    wrap.appendChild(scroll);
    root.appendChild(wrap);

    function renderTabs() {
      UI.clear(tabs);
      [['overview', 'parent.tab.overview'], ['log', 'parent.tab.log'], ['settings', 'parent.tab.settings']].forEach(function (row) {
        tabs.appendChild(el('button', {
          class: 'tab', role: 'tab', 'aria-selected': tab === row[0] ? 'true' : 'false',
          text: I18N.t(row[1]),
          onclick: function () { tab = row[0]; renderTabs(); renderBody(); }
        }));
      });
    }

    function renderBody() {
      UI.clear(scroll);
      if (tab === 'overview') scroll.appendChild(overviewPanel());
      else if (tab === 'log') scroll.appendChild(logPanel());
      else scroll.appendChild(settingsPanel());
    }

    /* ---------- overview ---------- */
    function overviewPanel() {
      var st = Store.load();
      var p = st.progress;
      var todayMs = Store.todayMs();
      var limit = st.settings.sessionLimitMin;
      var heard = Object.keys(p.wordsHeard).length;

      var stats = el('div', { class: 'stat-row' }, [
        el('div', { class: 'stat' }, [
          el('b', { text: UI.duration(todayMs) }),
          el('span', { text: I18N.t('ov.today') })
        ]),
        el('div', { class: 'stat' }, [
          el('b', { text: String(todaySessions()) }),
          el('span', { text: I18N.t('ov.sessions') })
        ]),
        el('div', { class: 'stat' }, [
          el('b', { text: heard + '/' + WORDS.total }),
          el('span', { text: I18N.t('ov.words') })
        ]),
        el('div', { class: 'stat' }, [
          el('b', { text: limit ? limit + ' ' + I18N.t('ov.minutes') : I18N.t('ov.limitOff') }),
          el('span', { text: I18N.t('ov.limit') })
        ])
      ]);

      var week = Store.last7();
      var maxMs = Math.max.apply(null, week.map(function (d) { return d.ms; }).concat([60000]));
      var weekRow = el('div', { class: 'week' });
      week.forEach(function (d) {
        var h = Math.max(3, Math.round((d.ms / maxMs) * 100));
        var label2 = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س'];
        var labelEn = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
        var idx = d.date.getDay();
        weekRow.appendChild(el('div', { class: 'col', title: d.key + ' ' + UI.duration(d.ms) }, [
          el('i', { style: { height: h + '%' } }),
          el('span', { text: I18N.lang() === 'ar' ? label2[idx] : labelEn[idx] })
        ]));
      });

      var secRows = el('div');
      var secValues = Object.keys(p.sections).map(function (k) { return p.sections[k].ms; });
      var maxSec = Math.max.apply(null, secValues.concat([1000]));
      Object.keys(p.sections).forEach(function (k) {
        var ms = p.sections[k].ms;
        secRows.appendChild(el('div', { class: 'section-row' }, [
          el('span', { class: 'name', text: I18N.t('sec.' + k) }),
          el('span', { class: 'bar' }, [el('i', { style: { width: Math.max(2, Math.round((ms / maxSec) * 100)) + '%' } })]),
          el('span', { class: 'val', text: UI.duration(ms) })
        ]));
      });

      var panel = el('div');
      panel.appendChild(el('div', { class: 'panel' }, [stats]));
      panel.appendChild(el('div', { class: 'panel' }, [
        el('h2', { text: I18N.t('ov.week') }),
        weekRow
      ]));
      panel.appendChild(el('div', { class: 'panel' }, [
        el('h2', { text: I18N.t('ov.sections') }),
        secRows,
        el('p', { text: I18N.t('ov.taps') + ': ' + p.taps + ' · ' + I18N.t('ov.words') + ': ' + I18N.t('ov.wordsTotal', { a: heard, b: WORDS.total }) })
      ]));
      if (p.totalMs === 0) panel.appendChild(el('div', { class: 'panel' }, [el('p', { text: I18N.t('ov.noData') })]));
      return panel;
    }

    function todaySessions() {
      var rec = Store.load().progress.days[Store.todayKey()];
      return rec ? rec.sessions : 0;
    }

    /* ---------- log ---------- */
    function logPanel() {
      var entries = Store.load().log.slice(-150).reverse();
      var panel = el('div', { class: 'panel' }, [
        el('h2', { text: I18N.t('log.title') }),
        el('p', { text: I18N.t('log.hint') }),
        el('p', { id: 'log-count', text: I18N.t('log.count', { n: Store.load().log.length }) })
      ]);

      var actions = el('div', { style: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '12px' } }, [
        el('button', {
          class: 'btn', id: 'export-json', text: I18N.t('log.exportJson'),
          onclick: function () {
            var data = Store.exportObject();
            var ok = UI.download('lab3-log-' + UI.stamp() + '.json', JSON.stringify(data, null, 2), 'application/json');
            Store.log('log.export', { format: 'json', ok: ok, entries: data.log.length });
            UI.toast(ok ? I18N.t('log.downloaded') : 'error');
          }
        }),
        el('button', {
          class: 'btn ghost', id: 'export-csv', text: I18N.t('log.exportCsv'),
          onclick: function () {
            var rows = [['time', 'event', 'event_label', 'detail']];
            Store.load().log.forEach(function (e) {
              rows.push([e.t, e.k, label(e.k), JSON.stringify(e.d || {})]);
            });
            var csv = '\ufeff' + rows.map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
            var ok = UI.download('lab3-log-' + UI.stamp() + '.csv', csv, 'text/csv');
            Store.log('log.export', { format: 'csv', ok: ok, entries: rows.length - 1 });
            UI.toast(ok ? I18N.t('log.downloaded') : 'error');
          }
        }),
        el('button', {
          class: 'btn ghost', id: 'export-backup', text: I18N.t('set.export'),
          onclick: function () {
            var ok = UI.download('lab3-backup-' + UI.stamp() + '.json', JSON.stringify(Store.exportObject(), null, 2), 'application/json');
            UI.toast(ok ? I18N.t('log.downloaded') : 'error');
          }
        }),
        el('button', {
          class: 'btn danger', id: 'log-clear', text: I18N.t('log.clear'),
          onclick: function () {
            if (!global.confirm(I18N.t('set.reset.confirm'))) return;
            Store.load().log.length = 0;
            Store.log('log.clear', {});
            Store.saveNow();
            UI.toast(I18N.t('log.cleared'));
            renderBody();
          }
        })
      ]);
      panel.appendChild(actions);

      if (!entries.length) {
        panel.appendChild(el('p', { text: I18N.t('log.empty') }));
        return panel;
      }

      var table = el('table', { class: 'log-table' });
      table.appendChild(el('thead', {}, [
        el('tr', {}, [
          el('th', { text: I18N.t('log.th.time') }),
          el('th', { text: I18N.t('log.th.event') }),
          el('th', { text: I18N.t('log.th.detail') })
        ])
      ]));
      var tbody = el('tbody');
      entries.forEach(function (e) {
        tbody.appendChild(el('tr', {}, [
          el('td', { class: 't', text: UI.clock(e.t) }),
          el('td', { class: 'k', text: label(e.k) }),
          el('td', { class: 'd', text: detailText(e.d) })
        ]));
      });
      table.appendChild(tbody);
      panel.appendChild(table);
      return panel;
    }

    /* ---------- settings ---------- */
    function seg(options, current, onPick) {
      var box = el('div', { class: 'seg' });
      options.forEach(function (o) {
        box.appendChild(el('button', {
          text: o.label,
          'aria-pressed': String(o.value === current),
          dataset: { v: String(o.value) },
          onclick: function () {
            onPick(o.value);
            Array.prototype.forEach.call(box.children, function (b) {
              b.setAttribute('aria-pressed', String(b.dataset.v === String(o.value)));
            });
          }
        }));
      });
      return box;
    }

    function settingsPanel() {
      var s = Store.load().settings;
      var panel = el('div', { class: 'panel' }, [el('h2', { text: I18N.t('set.title') })]);

      function row(labelKey, hintKey, control, id) {
        return el('div', { class: 'field', id: id }, [
          el('div', {}, [
            el('span', { class: 'lbl', text: I18N.t(labelKey) }),
            hintKey ? el('span', { class: 'hint', text: I18N.t(hintKey) }) : null
          ]),
          control
        ]);
      }

      panel.appendChild(row('set.language', 'set.language.hint', seg([
        { label: 'العربية', value: 'ar' },
        { label: 'English', value: 'en' }
      ], s.lang, function (v) {
        Store.setSetting('lang', v);
        App.applySettings();
        rerenderAll();
      }), 'set-lang'));

      panel.appendChild(row('set.sound', null, seg([
        { label: I18N.t('set.on'), value: true },
        { label: I18N.t('set.off'), value: false }
      ], s.sound, function (v) {
        Store.setSetting('sound', v);
        Sfx.setMuted(!v);
        if (v) Sfx.blip(660);
      }), 'set-sound'));

      panel.appendChild(row('set.voice', 'set.voice.hint', seg([
        { label: I18N.t('set.on'), value: true },
        { label: I18N.t('set.off'), value: false }
      ], s.voice, function (v) {
        Store.setSetting('voice', v);
        Voice.setEnabled(v);
        if (v) Voice.speak(I18N.lang() === 'ar' ? 'أهلاً' : 'Hello', I18N.lang());
      }), 'set-voice'));

      panel.appendChild(row('set.limit', 'set.limit.hint', seg([
        { label: '5', value: 5 }, { label: '10', value: 10 }, { label: '15', value: 15 },
        { label: '20', value: 20 }, { label: '30', value: 30 }, { label: I18N.t('set.limit.off'), value: 0 }
      ], s.sessionLimitMin, function (v) {
        Store.setSetting('sessionLimitMin', v);
      }), 'set-limit'));

      panel.appendChild(row('set.contrast', null, seg([
        { label: I18N.t('set.on'), value: true },
        { label: I18N.t('set.off'), value: false }
      ], s.highContrast, function (v) {
        Store.setSetting('highContrast', v);
        App.applySettings();
      }), 'set-contrast'));

      panel.appendChild(row('set.motion', null, seg([
        { label: I18N.t('set.on'), value: true },
        { label: I18N.t('set.off'), value: false }
      ], s.reduceMotion, function (v) {
        Store.setSetting('reduceMotion', v);
        App.applySettings();
      }), 'set-motion'));

      var about = el('div', { class: 'panel' }, [
        el('h2', { text: I18N.t('set.about') }),
        el('p', { text: I18N.t('set.about.text') }),
        el('p', { text: I18N.t('set.version') + ': 1.0.0 · ' + I18N.t('set.storage') + ': ' + Math.round(Store.bytesUsed() / 1024) + ' KB' }),
        el('p', { text: 'voices: ' + (Voice.voiceCount() || 0) + ' · voice for this language: ' + (Voice.hasVoice(I18N.lang()) ? 'yes' : 'no') })
      ]);

      var danger = el('div', { class: 'panel' }, [
        el('h2', { text: I18N.t('set.reset') }),
        el('p', { text: I18N.t('set.reset.hint') }),
        el('button', {
          class: 'btn danger', id: 'reset-all', text: I18N.t('set.reset'),
          onclick: function () {
            if (!global.confirm(I18N.t('set.reset.confirm'))) return;
            Store.reset();
            App.applySettings();
            UI.toast(I18N.t('set.reset.done'));
            rerenderAll();
          }
        })
      ]);

      var out = el('div');
      out.appendChild(panel);
      out.appendChild(about);
      out.appendChild(danger);
      return out;
    }

    function rerenderAll() {
      // language or theme changed: rebuild the whole screen with new strings
      UI.clear(root);
      var fresh = render(root, { go: ctx.go, t: ctx.t, tab: tab });
      if (fresh && fresh.destroy) fresh.destroy();
    }

    renderTabs();
    renderBody();

    return { destroy: function () { Store.saveNow(); } };
  }

  global.Parent = { render: render };
})(window);
