/* Store: settings, progress and the detailed event log.
   Everything lives in localStorage on the device. No network calls anywhere. */
(function (global) {
  'use strict';

  var KEY = 'lab3.state.v1';
  var LOG_CAP = 4000;
  var SAVE_DEBOUNCE_MS = 400;

  function todayKey(d) {
    var x = d ? new Date(d) : new Date();
    var m = String(x.getMonth() + 1).padStart(2, '0');
    var day = String(x.getDate()).padStart(2, '0');
    return x.getFullYear() + '-' + m + '-' + day;
  }

  function defaults() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      settings: {
        lang: 'ar',
        sound: true,
        voice: true,
        sessionLimitMin: 15,
        highContrast: false,
        reduceMotion: false
      },
      progress: {
        totalMs: 0,
        sessions: 0,
        taps: 0,
        wordsHeard: {},
        sections: {
          bubbles: { plays: 0, ms: 0 },
          animals: { plays: 0, ms: 0 },
          colors: { plays: 0, ms: 0 },
          songs: { plays: 0, ms: 0 },
          stories: { plays: 0, ms: 0 },
          words: { plays: 0, ms: 0 }
        },
        days: {}
      },
      log: []
    };
  }

  var state = null;
  var saveTimer = null;

  function migrate(raw) {
    var base = defaults();
    if (!raw || typeof raw !== 'object') return base;
    var out = base;
    out.createdAt = raw.createdAt || base.createdAt;
    if (raw.settings) {
      Object.keys(base.settings).forEach(function (k) {
        if (raw.settings[k] !== undefined) out.settings[k] = raw.settings[k];
      });
    }
    if (raw.progress) {
      var p = raw.progress;
      out.progress.totalMs = Number(p.totalMs) || 0;
      out.progress.sessions = Number(p.sessions) || 0;
      out.progress.taps = Number(p.taps) || 0;
      out.progress.wordsHeard = (p.wordsHeard && typeof p.wordsHeard === 'object') ? p.wordsHeard : {};
      if (p.sections) {
        Object.keys(out.progress.sections).forEach(function (k) {
          if (p.sections[k]) {
            out.progress.sections[k].plays = Number(p.sections[k].plays) || 0;
            out.progress.sections[k].ms = Number(p.sections[k].ms) || 0;
          }
        });
      }
      if (p.days && typeof p.days === 'object') out.progress.days = p.days;
    }
    if (Array.isArray(raw.log)) out.log = raw.log.slice(-LOG_CAP);
    return out;
  }

  function load() {
    if (state) return state;
    var raw = null;
    try {
      raw = JSON.parse(global.localStorage.getItem(KEY) || 'null');
    } catch (e) {
      raw = null;
    }
    state = migrate(raw);
    return state;
  }

  function saveNow() {
    if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
    try {
      global.localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      // Storage can be full or blocked. The app keeps working in memory.
      if (global.__lab3Log) global.__lab3Log('storage.error', { message: String(e && e.message || e) });
      return false;
    }
  }

  function save() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, SAVE_DEBOUNCE_MS);
  }

  function dayRec(key) {
    var s = load();
    var k = key || todayKey();
    if (!s.progress.days[k]) s.progress.days[k] = { ms: 0, taps: 0, sessions: 0 };
    return s.progress.days[k];
  }

  /* log(kind, detail) records one event. kind is a short machine name,
     detail is a small plain object (must stay JSON-serialisable). */
  function log(kind, detail) {
    var s = load();
    var entry = { t: new Date().toISOString(), k: kind, d: detail || {} };
    s.log.push(entry);
    if (s.log.length > LOG_CAP) s.log.splice(0, s.log.length - LOG_CAP);
    save();
    return entry;
  }

  function addPlayMs(ms, section) {
    if (!ms || ms < 0) return;
    var s = load();
    var day = dayRec();
    s.progress.totalMs += ms;
    day.ms += ms;
    if (section && s.progress.sections[section]) s.progress.sections[section].ms += ms;
    save();
  }

  function tap(section) {
    var s = load();
    s.progress.taps += 1;
    dayRec().taps += 1;
    save();
  }

  function sectionPlay(section) {
    var s = load();
    if (s.progress.sections[section]) s.progress.sections[section].plays += 1;
    save();
  }

  function wordHeard(id) {
    var s = load();
    s.progress.wordsHeard[id] = (s.progress.wordsHeard[id] || 0) + 1;
    save();
  }

  function startSession() {
    var s = load();
    s.progress.sessions += 1;
    dayRec().sessions += 1;
    save();
    log('session.start', { sessions: s.progress.sessions });
  }

  function todayMs() { return dayRec().ms; }

  function last7() {
    var out = [];
    var now = new Date();
    for (var i = 6; i >= 0; i--) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var k = todayKey(d);
      var rec = load().progress.days[k];
      out.push({ key: k, ms: rec ? rec.ms : 0, date: d });
    }
    return out;
  }

  function setSetting(key, value) {
    var s = load();
    s.settings[key] = value;
    save();
    log('settings.change', { key: key, value: value });
  }

  function reset() {
    state = defaults();
    saveNow();
    log('data.reset', {});
    saveNow();
  }

  function exportObject() {
    var s = load();
    return {
      app: 'lab3',
      appName: 'لعب وتعلم / Play & Learn',
      version: 1,
      exportedAt: new Date().toISOString(),
      locale: navigator.language || '',
      settings: s.settings,
      progress: s.progress,
      log: s.log
    };
  }

  function bytesUsed() {
    try {
      var raw = global.localStorage.getItem(KEY) || '';
      return raw.length * 2; // UTF-16 estimate
    } catch (e) { return 0; }
  }

  global.Store = {
    load: load,
    save: save,
    saveNow: saveNow,
    log: log,
    addPlayMs: addPlayMs,
    tap: tap,
    sectionPlay: sectionPlay,
    wordHeard: wordHeard,
    startSession: startSession,
    todayMs: todayMs,
    todayKey: todayKey,
    last7: last7,
    setSetting: setSetting,
    reset: reset,
    exportObject: exportObject,
    bytesUsed: bytesUsed,
    KEY: KEY
  };
})(window);
