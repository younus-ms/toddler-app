/* Three songs for the songs and movement section.
   The melodies are old public domain tunes (Twinkle, Mary Had a Little Lamb,
   Frere Jacques). The Arabic and English lines are written for this app:
   short, simple, and about a movement the child can copy. */
(function (global) {
  'use strict';

  global.SONGS = [
    {
      id: 'clap',
      move: 'clap',
      ar: { title: 'صفّق إيديك', line: 'صفّق صفّق بإيديك' },
      en: { title: 'Clap Your Hands', line: 'Clap, clap, clap your hands' },
      bpm: 108,
      notes: [
        { n: 'C5', b: 1 }, { n: 'C5', b: 1 }, { n: 'G5', b: 1 }, { n: 'G5', b: 1 },
        { n: 'A5', b: 1 }, { n: 'A5', b: 1 }, { n: 'G5', b: 2 },
        { n: 'F5', b: 1 }, { n: 'F5', b: 1 }, { n: 'E5', b: 1 }, { n: 'E5', b: 1 },
        { n: 'D5', b: 1 }, { n: 'D5', b: 1 }, { n: 'C5', b: 2 }
      ]
    },
    {
      id: 'jump',
      move: 'jump',
      ar: { title: 'اقفز زي الأرنب', line: 'اقفز اقفز زي الأرنب' },
      en: { title: 'Jump Like a Rabbit', line: 'Jump, jump, like a rabbit' },
      bpm: 120,
      notes: [
        { n: 'E5', b: 1 }, { n: 'D5', b: 1 }, { n: 'C5', b: 1 }, { n: 'D5', b: 1 },
        { n: 'E5', b: 1 }, { n: 'E5', b: 1 }, { n: 'E5', b: 2 },
        { n: 'D5', b: 1 }, { n: 'D5', b: 1 }, { n: 'D5', b: 2 },
        { n: 'E5', b: 1 }, { n: 'G5', b: 1 }, { n: 'G5', b: 2 }
      ]
    },
    {
      id: 'wave',
      move: 'wave',
      ar: { title: 'لوّح بإيدك', line: 'لوّح لوّح بإيدك' },
      en: { title: 'Wave Your Hand', line: 'Wave, wave, wave your hand' },
      bpm: 100,
      notes: [
        { n: 'C5', b: 1 }, { n: 'D5', b: 1 }, { n: 'E5', b: 1 }, { n: 'C5', b: 1 },
        { n: 'C5', b: 1 }, { n: 'D5', b: 1 }, { n: 'E5', b: 1 }, { n: 'C5', b: 1 },
        { n: 'E5', b: 1 }, { n: 'F5', b: 1 }, { n: 'G5', b: 2 },
        { n: 'E5', b: 1 }, { n: 'F5', b: 1 }, { n: 'G5', b: 2 }
      ]
    }
  ];
})(window);
