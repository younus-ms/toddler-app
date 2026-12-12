/* Three short picture stories about the daily routine.
   Each page is a scene built from the same pictograms plus one short line.
   A parent reads the line, or taps the speaker to hear it. */
(function (global) {
  'use strict';

  global.STORIES = [
    {
      id: 'morning',
      ar: 'صباح الخير',
      en: 'Good Morning',
      pages: [
        { bg: '#ffeec9', items: [{ art: 'sun', x: 28, y: 16, s: 0.5 }], ar: 'الشمس طلعت.', en: 'The sun is up.' },
        { bg: '#ffe7d6', items: [{ art: 'baby', x: 26, y: 18, s: 0.5 }, { art: 'sun', x: 62, y: 12, s: 0.28 }], ar: 'صباح الخير يا حبيبي.', en: 'Good morning, little one.' },
        { bg: '#e6f4ff', items: [{ art: 'water', x: 18, y: 20, s: 0.42 }, { art: 'soap', x: 56, y: 30, s: 0.4 }], ar: 'نغسل الوش بالميّة.', en: 'We wash our face with water.' },
        { bg: '#eaf7ee', items: [{ art: 'toothbrush', x: 24, y: 16, s: 0.44 }, { art: 'cup', x: 60, y: 26, s: 0.34 }], ar: 'نغسل السنان كويس.', en: 'We brush our teeth well.' },
        { bg: '#fff3d6', items: [{ art: 'bread', x: 14, y: 22, s: 0.36 }, { art: 'milk', x: 44, y: 24, s: 0.34 }, { art: 'apple', x: 70, y: 26, s: 0.28 }], ar: 'نفطر عشان نبقى أقوياء.', en: 'We eat breakfast to be strong.' }
      ]
    },
    {
      id: 'mealtime',
      ar: 'وقت الأكل',
      en: 'Mealtime',
      pages: [
        { bg: '#fff0e6', items: [{ art: 'plate', x: 30, y: 24, s: 0.44 }, { art: 'spoon', x: 62, y: 20, s: 0.34 }], ar: 'الطبق قدامنا.', en: 'The plate is in front of us.' },
        { bg: '#fff6e0', items: [{ art: 'bread', x: 12, y: 26, s: 0.3 }, { art: 'cheese', x: 40, y: 28, s: 0.3 }, { art: 'apple', x: 68, y: 26, s: 0.26 }], ar: 'في عيش وجبنة وتفاحة.', en: 'There is bread, cheese and an apple.' },
        { bg: '#e6f4ff', items: [{ art: 'cup', x: 34, y: 20, s: 0.42 }], ar: 'نشرب ميّة.', en: 'We drink water.' },
        { bg: '#eaf7ee', items: [{ art: 'hand', x: 20, y: 20, s: 0.38 }, { art: 'towel', x: 56, y: 18, s: 0.4 }], ar: 'نمسح إيدينا.', en: 'We wipe our hands.' },
        { bg: '#fff3d6', items: [{ art: 'plate', x: 22, y: 26, s: 0.4 }, { art: 'star', x: 64, y: 20, s: 0.32 }], ar: 'خلصنا، الحمد لله.', en: 'All done, thank God.' }
      ]
    },
    {
      id: 'bedtime',
      ar: 'وقت النوم',
      en: 'Bedtime',
      pages: [
        { bg: '#2b2f5c', items: [{ art: 'moon', x: 20, y: 14, s: 0.4 }, { art: 'star', x: 58, y: 12, s: 0.22 }, { art: 'star', x: 74, y: 34, s: 0.16 }], ar: 'القمر طلع.', en: 'The moon is out.' },
        { bg: '#1f3a5c', items: [{ art: 'bubbles', x: 18, y: 18, s: 0.42 }, { art: 'sponge', x: 58, y: 30, s: 0.36 }], ar: 'ناخد حمّام دافي.', en: 'We take a warm bath.' },
        { bg: '#2b2f5c', items: [{ art: 'shirt', x: 30, y: 20, s: 0.42 }], ar: 'نلبس البجامة.', en: 'We put on pyjamas.' },
        { bg: '#243055', items: [{ art: 'bed', x: 16, y: 26, s: 0.56 }, { art: 'pillow', x: 58, y: 20, s: 0.3 }], ar: 'ننام على السرير.', en: 'We lie on the bed.' },
        { bg: '#1b2344', items: [{ art: 'teddy', x: 22, y: 24, s: 0.36 }, { art: 'moon', x: 60, y: 14, s: 0.3 }], ar: 'تصبح على خير.', en: 'Good night.' }
      ]
    }
  ];
})(window);
