/* Pictograms: every illustration in the app is inline SVG drawn from these
   small definitions. No image files, so nothing to load and nothing to break.
   Each entry is the inner markup of a 100x100 viewBox. */
(function (global) {
  'use strict';

  var C = {
    ink: '#2b2118', skin: '#f2c49b', hair: '#3a2a1e', white: '#ffffff',
    cream: '#fff3d6', red: '#e8503a', orange: '#f59a23', yellow: '#f7c948',
    green: '#3aa76d', teal: '#2f9fb0', blue: '#3d6fd6', purple: '#8a5cf0',
    pink: '#e46aa6', brown: '#8b5e3c', grey: '#9aa0a6'
  };

  var ART = {
    /* ---------- section icons ---------- */
    'sec.bubbles': '<circle cx="38" cy="40" r="24" fill="#8fd4f2"/><circle cx="68" cy="62" r="18" fill="#5fb8e6"/><circle cx="26" cy="72" r="11" fill="#bfe8fb"/><circle cx="30" cy="32" r="6" fill="#fff" opacity=".8"/>',
    'sec.animals': '<circle cx="50" cy="58" r="20" fill="#f59a23"/><circle cx="26" cy="34" r="10" fill="#f59a23"/><circle cx="50" cy="24" r="10" fill="#f59a23"/><circle cx="74" cy="34" r="10" fill="#f59a23"/><circle cx="50" cy="58" r="9" fill="#fff3d6"/>',
    'sec.colors': '<circle cx="50" cy="50" r="30" fill="#ffffff"/><circle cx="50" cy="24" r="9" fill="#e8503a"/><circle cx="74" cy="42" r="9" fill="#f59a23"/><circle cx="64" cy="70" r="9" fill="#3aa76d"/><circle cx="36" cy="70" r="9" fill="#3d6fd6"/><circle cx="26" cy="42" r="9" fill="#8a5cf0"/><circle cx="50" cy="50" r="8" fill="#f7c948"/>',
    'sec.songs': '<path d="M38 70 V28 l34 -8 v42" stroke="#8a5cf0" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="30" cy="72" r="12" fill="#8a5cf0"/><circle cx="64" cy="64" r="12" fill="#8a5cf0"/>',
    'sec.stories': '<path d="M50 26 q-18 -10 -34 -4 v50 q16 -6 34 4 q18 -10 34 -4 v-50 q-16 -6 -34 4" fill="#3aa76d"/><path d="M50 26 v50" stroke="#fff" stroke-width="4"/>',
    'sec.words': '<path d="M14 30 q0 -12 12 -12 h48 q12 0 12 12 v26 q0 12 -12 12 h-26 l-16 14 v-14 h-6 q-12 0 -12 -12 z" fill="#f7c948"/><circle cx="38" cy="44" r="5" fill="#2b2118"/><circle cx="52" cy="44" r="5" fill="#2b2118"/><circle cx="66" cy="44" r="5" fill="#2b2118"/>',

    /* ---------- interface ---------- */
    'ui.back': '<path d="M62 18 L30 50 l32 32" stroke="#2b2118" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    'ui.next': '<path d="M38 18 L70 50 l-32 32" stroke="#2b2118" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    'ui.gear': '<circle cx="50" cy="50" r="14" fill="#7d6a57"/><path d="M50 12 l7 10 12 -3 3 12 10 7 -5 11 5 11 -10 7 -3 12 -12 -3 -7 10 -7 -10 -12 3 -3 -12 -10 -7 5 -11 -5 -11 10 -7 3 -12 12 3 z" fill="#7d6a57" opacity=".55"/>',
    'ui.play': '<path d="M34 20 L80 50 L34 80 Z" fill="#fff"/>',
    'ui.stop': '<rect x="30" y="30" width="40" height="40" rx="8" fill="#fff"/>',
    'ui.speaker': '<path d="M18 40 h14 l18 -16 v52 l-18 -16 h-14 z" fill="#2b2118"/><path d="M62 36 q12 14 0 28" stroke="#2b2118" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M74 26 q22 24 0 48" stroke="#2b2118" stroke-width="6" fill="none" stroke-linecap="round"/>',
    'ui.eraser': '<path d="M20 64 L52 32 a8 8 0 0 1 12 0 l14 14 a8 8 0 0 1 0 12 L52 84 H34 z" fill="#e46aa6"/><path d="M42 42 L68 68" stroke="#fff" stroke-width="5"/>',
    'ui.undo': '<path d="M26 44 h34 a18 18 0 0 1 0 36 H40" stroke="#2b2118" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M40 30 L24 44 l16 14" stroke="#2b2118" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    'ui.trash': '<path d="M28 32 h44 l-4 50 a6 6 0 0 1 -6 6 H38 a6 6 0 0 1 -6 -6 z" fill="#e8503a"/><rect x="22" y="22" width="56" height="9" rx="4" fill="#e8503a"/><rect x="42" y="12" width="16" height="8" rx="4" fill="#e8503a"/>',
    'ui.download': '<path d="M50 16 v38" stroke="#2b2118" stroke-width="9" stroke-linecap="round"/><path d="M32 44 L50 62 L68 44" stroke="#2b2118" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 78 h60" stroke="#2b2118" stroke-width="9" stroke-linecap="round"/>',
    'ui.check': '<path d="M22 52 L42 72 L78 28" stroke="#3aa76d" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    'ui.star': '<path d="M50 12 L62 40 L92 42 L69 62 L76 92 L50 76 L24 92 L31 62 L8 42 L38 40 Z" fill="#f7c948"/>',
    'ui.moon': '<path d="M62 10 a40 40 0 1 0 28 62 A34 34 0 0 1 62 10 Z" fill="#f7c948"/>',
    'ui.clock': '<circle cx="50" cy="50" r="34" fill="#fff" stroke="#2b2118" stroke-width="6"/><path d="M50 30 v22 l14 10" stroke="#2b2118" stroke-width="6" fill="none" stroke-linecap="round"/>',

    /* ---------- animals ---------- */
    cat: '<path d="M28 40 L24 14 L48 28 Z" fill="#f2a65a"/><path d="M72 40 L76 14 L52 28 Z" fill="#f2a65a"/><ellipse cx="50" cy="58" rx="30" ry="27" fill="#f6b877"/><circle cx="39" cy="54" r="5" fill="#2b2118"/><circle cx="61" cy="54" r="5" fill="#2b2118"/><path d="M45 67 q5 6 10 0" stroke="#2b2118" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 58 h10 M18 68 h10 M82 58 h-10 M82 68 h-10" stroke="#2b2118" stroke-width="2.4" stroke-linecap="round"/>',
    dog: '<ellipse cx="24" cy="48" rx="10" ry="19" fill="#8b5e3c"/><ellipse cx="76" cy="48" rx="10" ry="19" fill="#8b5e3c"/><ellipse cx="50" cy="52" rx="28" ry="26" fill="#c99a6b"/><circle cx="40" cy="46" r="4.5" fill="#2b2118"/><circle cx="60" cy="46" r="4.5" fill="#2b2118"/><ellipse cx="50" cy="68" rx="14" ry="11" fill="#fff3d6"/><ellipse cx="50" cy="63" rx="6" ry="4.5" fill="#2b2118"/><path d="M50 68 v7" stroke="#2b2118" stroke-width="2.6" stroke-linecap="round"/>',
    cow: '<path d="M30 24 q-12 -9 -16 3 q7 7 14 4" fill="#e8d6b0"/><path d="M70 24 q12 -9 16 3 q-7 7 -14 4" fill="#e8d6b0"/><ellipse cx="50" cy="52" rx="30" ry="28" fill="#ffffff" stroke="#cbbfb0" stroke-width="3"/><ellipse cx="32" cy="40" rx="9" ry="7" fill="#4a3b2e"/><ellipse cx="64" cy="62" rx="8" ry="5" fill="#4a3b2e"/><circle cx="38" cy="50" r="4" fill="#2b2118"/><circle cx="62" cy="50" r="4" fill="#2b2118"/><ellipse cx="50" cy="70" rx="15" ry="11" fill="#f7c0c0"/><circle cx="44" cy="68" r="2.6" fill="#b96b6b"/><circle cx="56" cy="68" r="2.6" fill="#b96b6b"/>',
    sheep: '<g fill="#ffffff" stroke="#d6cec2" stroke-width="3"><circle cx="34" cy="40" r="14"/><circle cx="66" cy="40" r="14"/><circle cx="50" cy="32" r="15"/><circle cx="28" cy="58" r="13"/><circle cx="72" cy="58" r="13"/><circle cx="50" cy="62" r="15"/></g><ellipse cx="50" cy="50" rx="15" ry="17" fill="#5b4a3a"/><circle cx="44" cy="46" r="3.6" fill="#ffffff"/><circle cx="56" cy="46" r="3.6" fill="#ffffff"/><ellipse cx="50" cy="58" rx="5" ry="4" fill="#2b2118"/>',
    bird: '<ellipse cx="50" cy="58" rx="26" ry="22" fill="#2f9fb0"/><circle cx="66" cy="40" r="14" fill="#2f9fb0"/><path d="M78 38 l14 5 -14 7 z" fill="#f59a23"/><circle cx="69" cy="37" r="3.4" fill="#ffffff"/><circle cx="69" cy="37" r="1.8" fill="#2b2118"/><path d="M34 56 q12 10 24 0 q-12 16 -24 0" fill="#ffffff" opacity=".35"/><path d="M32 78 l-6 10 M46 80 l-3 10" stroke="#f59a23" stroke-width="4" stroke-linecap="round"/>',
    fish: '<path d="M24 50 L10 34 v32 z" fill="#f59a23"/><ellipse cx="56" cy="50" rx="30" ry="20" fill="#3d6fd6"/><circle cx="74" cy="44" r="4.5" fill="#ffffff"/><circle cx="74" cy="44" r="2.2" fill="#2b2118"/><path d="M48 34 q10 16 0 32" stroke="#ffffff" stroke-width="3" fill="none" opacity=".6"/><path d="M52 50 q10 -8 18 0" stroke="#ffffff" stroke-width="3" fill="none" opacity=".5"/>',
    frog: '<circle cx="34" cy="32" r="13" fill="#3aa76d"/><circle cx="66" cy="32" r="13" fill="#3aa76d"/><circle cx="34" cy="32" r="7" fill="#ffffff"/><circle cx="66" cy="32" r="7" fill="#ffffff"/><circle cx="34" cy="32" r="3.4" fill="#2b2118"/><circle cx="66" cy="32" r="3.4" fill="#2b2118"/><ellipse cx="50" cy="62" rx="32" ry="24" fill="#4bc07f"/><path d="M28 64 q22 20 44 0" stroke="#2b2118" stroke-width="3.4" fill="none" stroke-linecap="round"/><circle cx="28" cy="56" r="3.4" fill="#e8503a" opacity=".45"/><circle cx="72" cy="56" r="3.4" fill="#e8503a" opacity=".45"/>',
    duck: '<ellipse cx="50" cy="64" rx="30" ry="20" fill="#f7c948"/><circle cx="66" cy="36" r="15" fill="#f7c948"/><path d="M80 34 l16 5 -16 6 z" fill="#f59a23"/><circle cx="70" cy="32" r="3" fill="#2b2118"/><path d="M32 60 q10 8 22 2" stroke="#e0a92b" stroke-width="3" fill="none"/>',
    rabbit: '<ellipse cx="38" cy="24" rx="8" ry="20" fill="#ffffff" stroke="#e6d9cc" stroke-width="2"/><ellipse cx="62" cy="24" rx="8" ry="20" fill="#ffffff" stroke="#e6d9cc" stroke-width="2"/><ellipse cx="38" cy="24" rx="3.6" ry="13" fill="#f7c0c0"/><ellipse cx="62" cy="24" rx="3.6" ry="13" fill="#f7c0c0"/><ellipse cx="50" cy="62" rx="28" ry="26" fill="#ffffff" stroke="#e6d9cc" stroke-width="2"/><circle cx="40" cy="56" r="4" fill="#2b2118"/><circle cx="60" cy="56" r="4" fill="#2b2118"/><ellipse cx="50" cy="66" rx="4.5" ry="3.4" fill="#e46aa6"/><path d="M50 69 v4" stroke="#2b2118" stroke-width="2.4" stroke-linecap="round"/>',
    elephant: '<circle cx="28" cy="46" r="18" fill="#b9b0c9"/><circle cx="72" cy="46" r="18" fill="#b9b0c9"/><ellipse cx="50" cy="52" rx="26" ry="26" fill="#cdc4dd"/><path d="M50 62 q-6 22 4 30" stroke="#cdc4dd" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="40" cy="46" r="4" fill="#2b2118"/><circle cx="60" cy="46" r="4" fill="#2b2118"/>',

    /* ---------- family ---------- */
    mom: '<circle cx="50" cy="34" r="16" fill="#f2c49b"/><path d="M30 36 q18 -26 40 -2 q-10 -8 -20 -8 q-12 0 -20 10" fill="#3a2a1e"/><path d="M50 50 l-22 34 h44 z" fill="#e46aa6"/><circle cx="44" cy="32" r="2.8" fill="#2b2118"/><circle cx="56" cy="32" r="2.8" fill="#2b2118"/><path d="M44 42 q6 5 12 0" stroke="#2b2118" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    dad: '<circle cx="50" cy="34" r="16" fill="#f2c49b"/><path d="M34 32 q16 -20 32 0 q-16 -8 -32 0" fill="#3a2a1e"/><path d="M32 86 v-22 q0 -12 18 -12 q18 0 18 12 v22 z" fill="#3d6fd6"/><circle cx="44" cy="32" r="2.8" fill="#2b2118"/><circle cx="56" cy="32" r="2.8" fill="#2b2118"/><path d="M44 42 q6 5 12 0" stroke="#2b2118" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
    grandma: '<circle cx="50" cy="38" r="15" fill="#f2c49b"/><path d="M30 46 q0 -28 20 -28 q20 0 20 28 q-7 -10 -20 -10 q-13 0 -20 10" fill="#d8d8d8"/><circle cx="50" cy="16" r="8" fill="#d8d8d8"/><circle cx="43" cy="38" r="5.5" fill="none" stroke="#2b2118" stroke-width="2.2"/><circle cx="57" cy="38" r="5.5" fill="none" stroke="#2b2118" stroke-width="2.2"/><path d="M48.5 38 h3" stroke="#2b2118" stroke-width="2"/><path d="M50 54 l-20 32 h40 z" fill="#8a5cf0"/><path d="M45 49 q5 4 10 0" stroke="#2b2118" stroke-width="2.4" fill="none" stroke-linecap="round"/>',
    grandpa: '<circle cx="50" cy="36" r="15" fill="#f2c49b"/><path d="M35 30 q15 -14 30 0 q-15 -6 -30 0" fill="#d8d8d8"/><circle cx="43" cy="34" r="2.8" fill="#2b2118"/><circle cx="57" cy="34" r="2.8" fill="#2b2118"/><path d="M37 44 q13 8 26 0" stroke="#ececec" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M32 86 v-20 q0 -11 18 -11 q18 0 18 11 v20 z" fill="#3aa76d"/>',
    baby: '<circle cx="50" cy="44" r="24" fill="#f2c49b"/><path d="M50 20 q8 -10 0 -12" stroke="#3a2a1e" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="41" cy="42" r="3.4" fill="#2b2118"/><circle cx="59" cy="42" r="3.4" fill="#2b2118"/><circle cx="34" cy="50" r="4" fill="#f7a8a8" opacity=".6"/><circle cx="66" cy="50" r="4" fill="#f7a8a8" opacity=".6"/><path d="M42 54 q8 7 16 0" stroke="#2b2118" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M34 86 q0 -16 16 -16 q16 0 16 16 z" fill="#f7c948"/>',

    /* ---------- story props ---------- */
    toothbrush: '<rect x="30" y="30" width="14" height="56" rx="6" fill="#3d6fd6"/><rect x="44" y="22" width="34" height="14" rx="6" fill="#ffffff" stroke="#cfd6de" stroke-width="2"/><path d="M52 22 v-8 M60 22 v-8 M68 22 v-8" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>',
    soap: '<rect x="22" y="40" width="56" height="34" rx="14" fill="#f7c0d8"/><ellipse cx="50" cy="36" rx="20" ry="8" fill="#ffffff" opacity=".7"/><circle cx="34" cy="24" r="6" fill="#bfe8fb"/><circle cx="62" cy="20" r="8" fill="#bfe8fb"/>',
    towel: '<rect x="24" y="18" width="52" height="64" rx="8" fill="#2f9fb0"/><rect x="24" y="44" width="52" height="10" fill="#ffffff" opacity=".55"/><circle cx="50" cy="72" r="5" fill="#ffffff" opacity=".6"/>',
    pot: '<rect x="20" y="42" width="60" height="38" rx="10" fill="#9aa0a6"/><rect x="12" y="38" width="76" height="10" rx="5" fill="#7b8188"/><path d="M40 30 q6 -10 0 -16 M60 30 q6 -10 0 -16" stroke="#cfd6de" stroke-width="4" fill="none" stroke-linecap="round"/>',
    spoon: '<ellipse cx="50" cy="26" rx="14" ry="18" fill="#cfd6de"/><rect x="45" y="42" width="10" height="46" rx="5" fill="#cfd6de"/>',
    plate: '<circle cx="50" cy="52" r="34" fill="#ffffff" stroke="#e6d9cc" stroke-width="3"/><circle cx="50" cy="52" r="22" fill="#f4f7fa"/>',
    shirt: '<path d="M34 20 h32 l14 12 -10 12 -6 -6 v42 H36 V38 l-6 6 -10 -12 z" fill="#8a5cf0"/>',
    pillow: '<rect x="16" y="34" width="68" height="36" rx="16" fill="#ffffff" stroke="#e6d9cc" stroke-width="3"/><path d="M30 44 q10 10 0 18 M70 44 q-10 10 0 18" stroke="#e6d9cc" stroke-width="3" fill="none"/>',
    cloud: '<circle cx="34" cy="54" r="16" fill="#ffffff"/><circle cx="54" cy="46" r="20" fill="#ffffff"/><circle cx="72" cy="58" r="14" fill="#ffffff"/><rect x="30" y="56" width="46" height="14" rx="7" fill="#ffffff"/>',
    sponge: '<rect x="20" y="42" width="60" height="34" rx="10" fill="#f7c948"/><circle cx="36" cy="56" r="4" fill="#e0a92b"/><circle cx="54" cy="62" r="4" fill="#e0a92b"/><circle cx="66" cy="52" r="4" fill="#e0a92b"/>',
    bubbles: '<circle cx="34" cy="40" r="16" fill="#bfe8fb"/><circle cx="60" cy="30" r="10" fill="#8fd4f2"/><circle cx="64" cy="62" r="14" fill="#bfe8fb"/><circle cx="30" cy="68" r="8" fill="#8fd4f2"/>',
    rug: '<ellipse cx="50" cy="66" rx="42" ry="20" fill="#e46aa6"/><ellipse cx="50" cy="66" rx="26" ry="11" fill="#f7c948"/>',
    window: '<rect x="18" y="18" width="64" height="64" rx="8" fill="#bfe8fb" stroke="#8b5e3c" stroke-width="6"/><path d="M50 18 v64 M18 50 h64" stroke="#8b5e3c" stroke-width="6"/>',
    door: '<rect x="28" y="14" width="44" height="72" rx="6" fill="#c98a52"/><rect x="34" y="22" width="32" height="26" rx="4" fill="#e8c9a8"/><circle cx="62" cy="60" r="5" fill="#f7c948"/>'
  };

  function svg(name, opts) {
    var inner = ART[name];
    if (!inner) inner = '<circle cx="50" cy="50" r="34" fill="#e6d9cc"/>';
    var o = opts || {};
    var cls = o.className ? ' class="' + o.className + '"' : '';
    var label = o.label ? ' role="img" aria-label="' + String(o.label).replace(/"/g, '&quot;') + '"' : ' aria-hidden="true" focusable="false"';
    return '<svg viewBox="0 0 100 100"' + cls + label + ' xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>';
  }

  global.Art = { svg: svg, art: ART, colors: C, has: function (n) { return !!ART[n]; } };
})(window);
