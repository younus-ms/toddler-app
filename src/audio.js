/* Audio: every sound in the app is generated live with the Web Audio API.
   No audio files, no downloads, nothing to license. Animal sounds are
   cartoon approximations made from oscillators, not recordings. */
(function (global) {
  'use strict';

  var ctx = null;
  var master = null;
  var muted = false;
  var unlocked = false;
  var activeMelody = null; // { nodes: [], timers: [], stop: fn }

  function ensure() {
    if (ctx) return ctx;
    var AC = global.AudioContext || global.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.9;
      master.connect(ctx.destination);
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  /* Browsers block audio until the first real touch. */
  function unlock() {
    var c = ensure();
    if (!c) return;
    if (c.state === 'suspended') c.resume().catch(function () {});
    unlocked = true;
  }

  function setMuted(m) { muted = !!m; }

  function now() { return ctx ? ctx.currentTime : 0; }

  function noiseBuffer(dur) {
    var len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function env(gainNode, t0, attack, hold, release, peak) {
    var g = gainNode.gain;
    g.cancelScheduledValues(t0);
    g.setValueAtTime(0.0001, t0);
    g.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
    if (hold > 0) g.setValueAtTime(Math.max(0.0002, peak), t0 + attack + hold);
    g.exponentialRampToValueAtTime(0.0001, t0 + attack + hold + release);
  }

  function tone(opts) {
    if (!ensure() || muted) return null;
    var t0 = now() + (opts.delay || 0);
    var dur = opts.dur || 0.25;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, t0);
    if (opts.glideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.glideTo), t0 + dur);

    var node = osc;
    if (opts.lowpass) {
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = opts.lowpass;
      lp.Q.value = opts.q || 0.8;
      osc.connect(lp);
      node = lp;
    }
    node.connect(g);
    g.connect(master);
    env(g, t0, opts.attack || 0.012, Math.max(0, dur * 0.35), Math.max(0.02, dur * 0.65), opts.gain || 0.25);
    osc.start(t0);
    osc.stop(t0 + dur + 0.08);

    if (opts.vibrato) {
      var lfo = ctx.createOscillator();
      var lg = ctx.createGain();
      lfo.frequency.value = opts.vibrato.rate || 6;
      lg.gain.value = opts.vibrato.depth || 20;
      lfo.connect(lg);
      lg.connect(osc.frequency);
      lfo.start(t0);
      lfo.stop(t0 + dur + 0.08);
    }
    if (opts.tremolo) {
      var tl = ctx.createOscillator();
      var tg = ctx.createGain();
      tl.frequency.value = opts.tremolo.rate || 24;
      tg.gain.value = opts.tremolo.depth || 0.12;
      tl.connect(tg);
      tg.connect(g.gain);
      tl.start(t0);
      tl.stop(t0 + dur + 0.08);
    }
    return osc;
  }

  function noise(opts) {
    if (!ensure() || muted) return;
    var t0 = now() + (opts.delay || 0);
    var src = ctx.createBufferSource();
    src.buffer = noiseBuffer(opts.dur || 0.2);
    var bp = ctx.createBiquadFilter();
    bp.type = opts.filter || 'bandpass';
    bp.frequency.value = opts.freq || 1200;
    bp.Q.value = opts.q || 1.2;
    var g = ctx.createGain();
    src.connect(bp); bp.connect(g); g.connect(master);
    env(g, t0, 0.008, 0.02, opts.dur || 0.2, opts.gain || 0.12);
    src.start(t0);
    src.stop(t0 + (opts.dur || 0.2) + 0.05);
  }

  /* ---------- note names ---------- */
  var SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };

  function freqOf(name) {
    var m = /^([A-G])(#|b)?(-?\d)$/.exec(String(name).trim());
    if (!m) return 440;
    var semi = SEMI[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0);
    var octave = parseInt(m[3], 10);
    var midi = (octave + 1) * 12 + semi;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  /* ---------- simple sounds ---------- */
  function pop(freq) {
    tone({ freq: freq || 520, glideTo: (freq || 520) * 1.7, dur: 0.14, type: 'sine', gain: 0.22, attack: 0.005 });
  }

  function blip(freq) {
    tone({ freq: freq || 660, dur: 0.1, type: 'triangle', gain: 0.18 });
  }

  function chime() {
    [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
      tone({ freq: f, dur: 0.42, type: 'sine', gain: 0.16, delay: i * 0.09 });
    });
  }

  function gentle() {
    tone({ freq: 392, glideTo: 294, dur: 0.5, type: 'sine', gain: 0.14 });
  }

  function success() {
    [523.25, 659.25, 783.99].forEach(function (f, i) {
      tone({ freq: f, dur: 0.3, type: 'triangle', gain: 0.16, delay: i * 0.11 });
    });
  }

  /* ---------- animal sounds (cartoon approximations) ---------- */
  var ANIMALS = {
    cat: function () {
      tone({ freq: 760, glideTo: 430, dur: 0.5, type: 'triangle', gain: 0.2, vibrato: { rate: 7, depth: 26 } });
      tone({ freq: 430, glideTo: 620, dur: 0.28, type: 'triangle', gain: 0.13, delay: 0.42, vibrato: { rate: 8, depth: 18 } });
    },
    dog: function () {
      [0, 0.26].forEach(function (d) {
        tone({ freq: 240, glideTo: 150, dur: 0.17, type: 'sawtooth', gain: 0.22, delay: d, lowpass: 900 });
        noise({ freq: 700, dur: 0.12, gain: 0.08, delay: d });
      });
    },
    cow: function () {
      tone({ freq: 150, glideTo: 96, dur: 1.0, type: 'sawtooth', gain: 0.2, attack: 0.12, lowpass: 620, vibrato: { rate: 5, depth: 8 } });
    },
    sheep: function () {
      tone({ freq: 520, glideTo: 470, dur: 0.75, type: 'square', gain: 0.12, tremolo: { rate: 26, depth: 0.09 }, lowpass: 1400 });
    },
    bird: function () {
      [0, 0.12, 0.24, 0.42].forEach(function (d, i) {
        tone({ freq: 2300 + i * 220, glideTo: 3000 + i * 200, dur: 0.075, type: 'sine', gain: 0.14, delay: d });
      });
    },
    fish: function () {
      [0, 0.14, 0.28].forEach(function (d, i) {
        tone({ freq: 620 + i * 180, glideTo: 1100 + i * 220, dur: 0.1, type: 'sine', gain: 0.13, delay: d });
      });
      noise({ freq: 2400, dur: 0.18, gain: 0.05, delay: 0.05 });
    },
    frog: function () {
      [0, 0.16, 0.32].forEach(function (d) {
        tone({ freq: 210, glideTo: 150, dur: 0.1, type: 'square', gain: 0.18, delay: d, lowpass: 800 });
      });
    },
    duck: function () {
      [0, 0.2].forEach(function (d) {
        tone({ freq: 420, glideTo: 250, dur: 0.2, type: 'sawtooth', gain: 0.16, delay: d, lowpass: 1600 });
        noise({ freq: 1100, dur: 0.1, gain: 0.05, delay: d });
      });
    }
  };

  function animal(id) {
    var fn = ANIMALS[id];
    if (fn) fn(); else blip(600);
  }

  /* ---------- melodies ---------- */
  function stopMelody() {
    if (!activeMelody) return;
    activeMelody.timers.forEach(function (t) { clearTimeout(t); });
    activeMelody.nodes.forEach(function (n) {
      try { n.stop(); } catch (e) { /* already stopped */ }
    });
    activeMelody = null;
  }

  /* notes: [{ n: 'C5', b: 1 }], bpm, type, onNote(index) */
  function playMelody(notes, opts) {
    stopMelody();
    if (!ensure() || muted) return null;
    opts = opts || {};
    var bpm = opts.bpm || 110;
    var beat = 60 / bpm;
    var t = 0;
    var nodes = [];
    var timers = [];
    var total = 0;

    notes.forEach(function (note, i) {
      var dur = (note.b || 1) * beat;
      total = t + dur;
      var delayMs = t * 1000;
      var node = tone({
        freq: freqOf(note.n),
        dur: Math.min(dur * 0.95, 0.9),
        type: opts.type || 'triangle',
        gain: opts.gain || 0.16,
        delay: t,
        attack: 0.02
      });
      if (node) nodes.push(node);
      if (opts.onNote) {
        timers.push(setTimeout(function () { opts.onNote(i); }, delayMs));
      }
      t += dur;
    });

    var done = setTimeout(function () {
      activeMelody = null;
      if (opts.onEnd) opts.onEnd();
    }, total * 1000 + 120);
    timers.push(done);

    activeMelody = { nodes: nodes, timers: timers, stop: stopMelody };
    return { durationMs: total * 1000 };
  }

  global.Sfx = {
    unlock: unlock,
    setMuted: setMuted,
    pop: pop,
    blip: blip,
    chime: chime,
    gentle: gentle,
    success: success,
    animal: animal,
    tone: tone,
    playMelody: playMelody,
    stopMelody: stopMelody,
    freqOf: freqOf,
    isMuted: function () { return muted; },
    ready: function () { return !!ctx; }
  };
})(window);
