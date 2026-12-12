/* Speech: uses the device's own speech synthesis for word pronunciation.
   It is optional. If the device has no matching voice, we stay silent and
   the word is still shown on screen. */
(function (global) {
  'use strict';

  var supported = !!(global.speechSynthesis && global.SpeechSynthesisUtterance);
  var enabled = true;
  var voices = [];
  var warnedMissing = false;
  var lastSpoken = { text: '', at: 0 };

  function refreshVoices() {
    if (!supported) return;
    try { voices = global.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  }

  if (supported) {
    refreshVoices();
    if (typeof global.speechSynthesis.addEventListener === 'function') {
      global.speechSynthesis.addEventListener('voiceschanged', refreshVoices);
    } else {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  function pickVoice(lang) {
    if (!voices.length) refreshVoices();
    var want = (lang || 'ar').toLowerCase();
    var exact = voices.filter(function (v) { return (v.lang || '').toLowerCase().indexOf(want) === 0; });
    if (exact.length) {
      var egyptian = exact.filter(function (v) { return /eg/i.test(v.lang || ''); });
      return egyptian[0] || exact[0];
    }
    return null;
  }

  function hasVoice(lang) { return !!pickVoice(lang); }

  /* speak(text, lang). Returns true when speech was actually started. */
  function speak(text, lang) {
    if (!supported || !enabled || !text) return false;
    var key = (lang || 'ar') + '|' + text;
    var t = Date.now();
    if (key === lastSpoken.text && t - lastSpoken.at < 350) return false; // debounce double taps
    lastSpoken = { text: key, at: t };

    var voice = pickVoice(lang);
    if (!voice && !warnedMissing) {
      warnedMissing = true;
      if (global.Store) {
        global.Store.log('voice.unavailable', { lang: lang || 'ar', voices: voices.length });
      }
    }
    try {
      global.speechSynthesis.cancel();
      var u = new global.SpeechSynthesisUtterance(text);
      u.lang = voice ? voice.lang : (lang === 'en' ? 'en-US' : 'ar-EG');
      if (voice) u.voice = voice;
      u.rate = 0.82;
      u.pitch = 1.05;
      u.volume = 1;
      global.speechSynthesis.speak(u);
      return true;
    } catch (e) {
      return false;
    }
  }

  function stop() {
    if (!supported) return;
    try { global.speechSynthesis.cancel(); } catch (e) { /* ignore */ }
  }

  global.Voice = {
    supported: supported,
    setEnabled: function (v) { enabled = !!v; if (!v) stop(); },
    speak: speak,
    stop: stop,
    hasVoice: hasVoice,
    voiceCount: function () { return voices.length; }
  };
})(window);
