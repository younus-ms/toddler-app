/* More pictograms: food, body, home, nature, numbers and toys.
   Loaded after icons.js and added to the same Art table. */
(function (global) {
  'use strict';

  var MORE = {
    /* ---------- food ---------- */
    apple: '<path d="M50 26 q-8 -8 -18 -2 q-16 10 -10 30 q6 22 20 28 q8 4 8 -2 q0 6 8 2 q14 -6 20 -28 q6 -20 -10 -30 q-10 -6 -18 2" fill="#e8503a"/><path d="M50 26 q0 -12 6 -16" stroke="#8b5e3c" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 12 q14 -6 18 6 q-14 6 -18 -6" fill="#3aa76d"/>',
    banana: '<path d="M22 30 q6 44 46 44 q18 0 18 -12 q-4 4 -14 2 q-32 -6 -38 -36 q-2 -8 -12 2" fill="#f7c948"/><path d="M22 30 q-4 -6 2 -8" stroke="#8b5e3c" stroke-width="5" fill="none" stroke-linecap="round"/>',
    milk: '<path d="M32 34 h36 l-4 50 a6 6 0 0 1 -6 6 H42 a6 6 0 0 1 -6 -6 z" fill="#ffffff" stroke="#cfd6de" stroke-width="3"/><path d="M30 20 h40 v14 H30 z" fill="#bfe8fb"/><rect x="40" y="54" width="20" height="20" rx="4" fill="#8fd4f2"/>',
    bread: '<path d="M18 44 q0 -22 32 -22 q32 0 32 22 q0 8 -8 8 v18 a6 6 0 0 1 -6 6 H32 a6 6 0 0 1 -6 -6 V52 q-8 0 -8 -8" fill="#e8b96a"/><path d="M36 44 q6 -10 0 -16 M50 44 q6 -10 0 -16 M64 44 q6 -10 0 -16" stroke="#c99a4b" stroke-width="4" fill="none" stroke-linecap="round"/>',
    water: '<path d="M50 12 q22 30 22 44 a22 22 0 0 1 -44 0 q0 -14 22 -44" fill="#4aa8e0"/><path d="M40 58 a10 10 0 0 0 10 10" stroke="#ffffff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/>',
    egg: '<ellipse cx="50" cy="52" rx="28" ry="34" fill="#fff6e0" stroke="#e8d6b0" stroke-width="3"/><ellipse cx="50" cy="54" rx="14" ry="16" fill="#f7c948"/>',
    orange: '<circle cx="50" cy="54" r="32" fill="#f59a23"/><path d="M50 54 L50 22 M50 54 L78 62 M50 54 L22 62 M50 54 L70 32 M50 54 L30 32" stroke="#e07d10" stroke-width="2.6"/><path d="M50 24 q10 -12 20 -6 q-6 12 -20 6" fill="#3aa76d"/>',
    cheese: '<path d="M14 66 L50 26 L86 66 Z" fill="#f7c948"/><path d="M14 66 h72 v14 H14 z" fill="#e8b96a"/><circle cx="42" cy="60" r="6" fill="#e0a92b"/><circle cx="60" cy="64" r="4" fill="#e0a92b"/>',

    /* ---------- body ---------- */
    eye: '<path d="M10 52 q40 -34 80 0 q-40 34 -80 0" fill="#ffffff" stroke="#2b2118" stroke-width="3"/><circle cx="50" cy="52" r="15" fill="#3d6fd6"/><circle cx="50" cy="52" r="7" fill="#2b2118"/><circle cx="56" cy="46" r="3.4" fill="#ffffff"/>',
    hand: '<path d="M32 88 q-8 -18 -8 -30 V44 a6 6 0 0 1 12 0 v-8 a6 6 0 0 1 12 0 v8 a6 6 0 0 1 12 0 v6 a6 6 0 0 1 12 0 v18 q0 12 -12 20 z" fill="#f2c49b"/><path d="M24 52 q-10 -6 -8 -14 q10 -2 12 8" fill="#f2c49b"/>',
    foot: '<path d="M26 26 q10 -10 18 2 q6 10 2 22 q-4 12 4 18 q10 8 6 16 q-6 8 -22 4 q-16 -4 -18 -20 q-2 -20 10 -42" fill="#f2c49b"/><circle cx="70" cy="30" r="6" fill="#f2c49b"/><circle cx="78" cy="46" r="5.4" fill="#f2c49b"/><circle cx="76" cy="60" r="4.6" fill="#f2c49b"/>',
    nose: '<path d="M52 14 q-4 24 -10 34 q-6 10 2 16 q8 6 18 2 q8 -4 6 -10 q-2 -6 -8 -8" fill="#f2c49b" stroke="#d9a97f" stroke-width="2.4"/><circle cx="42" cy="66" r="4" fill="#c98a52"/><circle cx="58" cy="66" r="4" fill="#c98a52"/>',
    mouth: '<path d="M18 46 q32 -22 64 0 q-32 34 -64 0" fill="#e8503a"/><path d="M18 46 q32 -10 64 0" stroke="#b5342a" stroke-width="3" fill="none"/>',
    ear: '<path d="M64 20 q-30 -8 -38 18 q-6 20 10 30 q10 6 8 16 q-2 10 8 8 q14 -4 12 -20 q-2 -14 4 -22 q8 -14 -4 -30" fill="#f2c49b" stroke="#d9a97f" stroke-width="2.4"/><path d="M56 36 q-16 -4 -20 12 q-2 12 8 16" stroke="#d9a97f" stroke-width="3" fill="none" stroke-linecap="round"/>',

    /* ---------- home ---------- */
    house: '<path d="M50 14 L88 46 H12 Z" fill="#e8503a"/><rect x="22" y="46" width="56" height="40" rx="4" fill="#f7c948"/><rect x="40" y="58" width="20" height="28" rx="3" fill="#8b5e3c"/><rect x="28" y="56" width="10" height="10" rx="2" fill="#bfe8fb"/>',
    bed: '<rect x="8" y="34" width="10" height="50" rx="4" fill="#8b5e3c"/><rect x="18" y="56" width="74" height="16" rx="6" fill="#e46aa6"/><rect x="22" y="44" width="22" height="14" rx="6" fill="#ffffff"/><rect x="82" y="44" width="10" height="40" rx="4" fill="#8b5e3c"/><rect x="18" y="72" width="74" height="12" rx="4" fill="#c98a52"/>',
    chair: '<rect x="30" y="18" width="40" height="34" rx="6" fill="#3d6fd6"/><rect x="24" y="52" width="52" height="12" rx="5" fill="#2f5fb0"/><path d="M30 64 v22 M70 64 v22" stroke="#8b5e3c" stroke-width="6" stroke-linecap="round"/>',
    cup: '<path d="M24 30 h44 l-6 48 a8 8 0 0 1 -8 6 H38 a8 8 0 0 1 -8 -6 z" fill="#ffffff" stroke="#cfd6de" stroke-width="3"/><path d="M68 40 q16 0 16 12 q0 12 -16 12" stroke="#cfd6de" stroke-width="5" fill="none"/><rect x="28" y="40" width="36" height="10" fill="#bfe8fb"/>',
    clock: '<circle cx="50" cy="50" r="34" fill="#ffffff" stroke="#2b2118" stroke-width="6"/><path d="M50 28 v24 l16 10" stroke="#e8503a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="50" cy="50" r="4" fill="#2b2118"/>',

    /* ---------- nature ---------- */
    sun: '<circle cx="50" cy="50" r="22" fill="#f7c948"/><path d="M50 8 v12 M50 80 v12 M8 50 h12 M80 50 h12 M20 20 l9 9 M71 71 l9 9 M80 20 l-9 9 M29 71 l-9 9" stroke="#f59a23" stroke-width="7" stroke-linecap="round"/>',
    moon: '<path d="M60 12 a38 38 0 1 0 26 60 A30 30 0 0 1 60 12 Z" fill="#f7c948"/><circle cx="30" cy="34" r="5" fill="#e0a92b"/><circle cx="26" cy="58" r="4" fill="#e0a92b"/>',
    star: '<path d="M50 8 L63 40 L97 42 L71 64 L79 96 L50 78 L21 96 L29 64 L3 42 L37 40 Z" fill="#f7c948" stroke="#e0a92b" stroke-width="3" stroke-linejoin="round"/>',
    tree: '<rect x="44" y="60" width="12" height="30" rx="4" fill="#8b5e3c"/><circle cx="50" cy="40" r="22" fill="#3aa76d"/><circle cx="30" cy="52" r="15" fill="#4bc07f"/><circle cx="70" cy="52" r="15" fill="#4bc07f"/>',
    flower: '<circle cx="50" cy="34" r="12" fill="#f7c948"/><circle cx="34" cy="24" r="11" fill="#e46aa6"/><circle cx="66" cy="24" r="11" fill="#e46aa6"/><circle cx="32" cy="44" r="11" fill="#e46aa6"/><circle cx="68" cy="44" r="11" fill="#e46aa6"/><path d="M50 46 v44" stroke="#3aa76d" stroke-width="6" stroke-linecap="round"/><path d="M50 66 q-16 -4 -18 -18 q16 2 18 18" fill="#3aa76d"/>',
    rain: '<circle cx="34" cy="40" r="16" fill="#cfd6de"/><circle cx="54" cy="32" r="20" fill="#cfd6de"/><circle cx="72" cy="42" r="14" fill="#cfd6de"/><rect x="30" y="42" width="46" height="16" rx="8" fill="#cfd6de"/><path d="M34 66 v12 M50 70 v14 M66 66 v12" stroke="#4aa8e0" stroke-width="7" stroke-linecap="round"/>',

    /* ---------- numbers (dots) ---------- */
    n1: '<circle cx="50" cy="50" r="18" fill="#3d6fd6"/>',
    n2: '<circle cx="36" cy="50" r="15" fill="#3d6fd6"/><circle cx="64" cy="50" r="15" fill="#3d6fd6"/>',
    n3: '<circle cx="32" cy="34" r="13" fill="#3d6fd6"/><circle cx="68" cy="34" r="13" fill="#3d6fd6"/><circle cx="50" cy="66" r="13" fill="#3d6fd6"/>',
    n4: '<circle cx="32" cy="32" r="13" fill="#3d6fd6"/><circle cx="68" cy="32" r="13" fill="#3d6fd6"/><circle cx="32" cy="68" r="13" fill="#3d6fd6"/><circle cx="68" cy="68" r="13" fill="#3d6fd6"/>',
    n5: '<circle cx="28" cy="28" r="12" fill="#3d6fd6"/><circle cx="72" cy="28" r="12" fill="#3d6fd6"/><circle cx="50" cy="50" r="12" fill="#3d6fd6"/><circle cx="28" cy="72" r="12" fill="#3d6fd6"/><circle cx="72" cy="72" r="12" fill="#3d6fd6"/>',

    /* ---------- toys ---------- */
    car: '<rect x="12" y="50" width="76" height="22" rx="10" fill="#e8503a"/><path d="M28 50 q6 -18 22 -18 q16 0 22 18" fill="#f7c948"/><circle cx="30" cy="74" r="10" fill="#2b2118"/><circle cx="70" cy="74" r="10" fill="#2b2118"/><circle cx="30" cy="74" r="4" fill="#cfd6de"/><circle cx="70" cy="74" r="4" fill="#cfd6de"/>',
    ball: '<circle cx="50" cy="52" r="32" fill="#3d6fd6"/><path d="M18 52 q32 -26 64 0 q-32 26 -64 0" fill="#f7c948"/><path d="M50 20 q-14 32 0 64" stroke="#ffffff" stroke-width="5" fill="none"/>',
    teddy: '<circle cx="28" cy="26" r="11" fill="#c98a52"/><circle cx="72" cy="26" r="11" fill="#c98a52"/><circle cx="50" cy="40" r="22" fill="#e0a86b"/><circle cx="42" cy="36" r="3.4" fill="#2b2118"/><circle cx="58" cy="36" r="3.4" fill="#2b2118"/><ellipse cx="50" cy="48" rx="7" ry="5" fill="#8b5e3c"/><ellipse cx="50" cy="76" rx="22" ry="18" fill="#e0a86b"/><circle cx="50" cy="74" r="9" fill="#f2c49b"/>'
  };

  Object.keys(MORE).forEach(function (k) { global.Art.art[k] = MORE[k]; });
})(window);
