/* i18n: Arabic (default) and English.
   Child screens use icons and sound; text here is mostly for parents and
   for the word cards that a parent reads with the child. */
(function (global) {
  'use strict';

  var STRINGS = {
    ar: {
      'app.name': 'لعب وتعلم',
      'app.tagline': 'لعب بسيط للأقل من ٣ سنين',
      'nav.back': 'رجوع',
      'nav.home': 'الرئيسية',
      'nav.next': 'التالي',
      'nav.prev': 'السابق',
      'nav.close': 'إغلاق',
      'nav.read': 'اقرأ',
      'home.hint': 'دوس على أي حاجة',
      'sec.bubbles': 'فقاعات ونغمات',
      'sec.animals': 'أصوات الحيوانات',
      'sec.colors': 'ألوان وأشكال',
      'sec.songs': 'أغاني وحركة',
      'sec.stories': 'قصص الروتين',
      'sec.words': 'كلماتي الأولى',

      'colors.tab.shapes': 'أشكال',
      'colors.tab.draw': 'رسم',
      'colors.clear': 'مسح الرسم',
      'colors.clear.hold': 'اضغط مع الاستمرار للمسح',
      'colors.undo': 'رجوع خطوة',
      'colors.eraser': 'ممحاة',

      'songs.play': 'شغّل الأغنية',
      'songs.stop': 'وقف',

      'stories.done': 'خلصت القصة',
      'stories.again': 'من الأول',
      'stories.list': 'كل القصص',

      'words.heard': '{a} / {b}',
      'words.cat.family': 'العيلة',
      'words.cat.animals': 'حيوانات',
      'words.cat.food': 'أكل',
      'words.cat.body': 'جسمي',
      'words.cat.home': 'البيت',
      'words.cat.nature': 'طبيعة',
      'words.cat.numbers': 'أرقام',
      'words.cat.toys': 'ألعاب',

      'gate.title': 'منطقة الوالدين',
      'gate.hold': 'اضغط مع الاستمرار ٣ ثوان',
      'gate.solve': 'حل المسألة عشان تدخل',
      'gate.wrong': 'الإجابة غلط، جرّب تاني',
      'gate.locked': 'استنى {s} ثانية وجرّب تاني',
      'gate.cancel': 'إلغاء',
      'gate.clear': 'مسح',

      'parent.title': 'شاشة الوالدين',
      'parent.tab.overview': 'ملخص',
      'parent.tab.log': 'السجل',
      'parent.tab.settings': 'إعدادات',
      'parent.toChild': 'رجوع للتطبيق',

      'ov.today': 'وقت اللعب النهاردة',
      'ov.week': 'آخر ٧ أيام',
      'ov.sessions': 'عدد الجلسات',
      'ov.words': 'كلمات اتسمعت',
      'ov.taps': 'عدد اللمسات',
      'ov.sections': 'الوقت في كل قسم',
      'ov.minutes': 'دقيقة',
      'ov.noData': 'لسه مفيش لعب مسجل.',
      'ov.wordsTotal': '{a} من {b}',
      'ov.limit': 'الحد اليومي',
      'ov.limitOff': 'مفيش حد',

      'log.title': 'سجل مفصل',
      'log.hint': 'كل حدث بيتسجل على الجهاز نفسه، ومفيش أي حاجة بتطلع على الإنترنت.',
      'log.count': '{n} حدث مسجل',
      'log.empty': 'السجل فاضي.',
      'log.exportJson': 'تنزيل JSON',
      'log.exportCsv': 'تنزيل CSV',
      'log.clear': 'مسح السجل',
      'log.cleared': 'السجل اتمسح',
      'log.downloaded': 'الملف اتنزل',
      'log.th.time': 'الوقت',
      'log.th.event': 'الحدث',
      'log.th.detail': 'التفاصيل',

      'set.title': 'الإعدادات',
      'set.language': 'اللغة الافتراضية',
      'set.language.hint': 'لغة شاشة الوالدين والنصوص المكتوبة. الطفل بيستخدم الصور والصوت.',
      'set.sound': 'أصوات التطبيق',
      'set.voice': 'نطق الكلمات',
      'set.voice.hint': 'بيستخدم صوت الجهاز. لو الجهاز مفيهوش صوت عربي، الكلمات هتظهر مكتوبة بدون نطق.',
      'set.limit': 'حد وقت اللعب اليومي',
      'set.limit.hint': 'لما الوقت يخلص، التطبيق بيقفل بهدوء ويطلب من الوالدين.',
      'set.limit.off': 'بدون حد',
      'set.contrast': 'تباين عالي',
      'set.motion': 'تقليل الحركة',
      'set.on': 'مفتوح',
      'set.off': 'مقفول',
      'set.reset': 'مسح كل البيانات',
      'set.reset.hint': 'بيمسح التقدم والسجل والإعدادات من الجهاز.',
      'set.reset.confirm': 'متأكد؟ ده مش ممكن يترجع.',
      'set.reset.done': 'كل البيانات اتمسحت',
      'set.about': 'عن البرنامج',
      'set.about.text': 'تطبيق لعب وتعلم للأطفال أقل من ٣ سنين. مفيش إعلانات، مفيش حساب، مفيش إنترنت، ومفيش أي بيانات بتطلع من الجهاز. كل حاجة بتتخزن محليًا على الجهاز نفسه.',
      'set.version': 'الإصدار',
      'set.storage': 'المساحة المستخدمة',
      'set.export': 'نسخة احتياطية كاملة (JSON)',

      'limit.title': 'خلاص، وقت اللعب خلص',
      'limit.body': 'اللعب هيرجع بكرة. لو محتاج وقت أكتر، اطلب من ماما أو بابا.',
      'limit.parent': 'أنا والد/والدة',

      'toast.soundOn': 'الصوت مفتوح',
      'toast.soundOff': 'الصوت مقفول',
      'err.title': 'حصل خطأ'
    },
    en: {
      'app.name': 'Play & Learn',
      'app.tagline': 'Simple play for under threes',
      'nav.back': 'Back',
      'nav.home': 'Home',
      'nav.next': 'Next',
      'nav.prev': 'Back',
      'nav.close': 'Close',
      'nav.read': 'Read',
      'home.hint': 'Tap anything',
      'sec.bubbles': 'Bubbles & Tones',
      'sec.animals': 'Animal Sounds',
      'sec.colors': 'Colours & Shapes',
      'sec.songs': 'Songs & Movement',
      'sec.stories': 'Daily Stories',
      'sec.words': 'My First Words',

      'colors.tab.shapes': 'Shapes',
      'colors.tab.draw': 'Draw',
      'colors.clear': 'Clear drawing',
      'colors.clear.hold': 'Hold to clear',
      'colors.undo': 'Undo',
      'colors.eraser': 'Eraser',

      'songs.play': 'Play song',
      'songs.stop': 'Stop',

      'stories.done': 'The end',
      'stories.again': 'Start again',
      'stories.list': 'All stories',

      'words.heard': '{a} / {b}',
      'words.cat.family': 'Family',
      'words.cat.animals': 'Animals',
      'words.cat.food': 'Food',
      'words.cat.body': 'My body',
      'words.cat.home': 'Home',
      'words.cat.nature': 'Nature',
      'words.cat.numbers': 'Numbers',
      'words.cat.toys': 'Toys',

      'gate.title': 'Parents area',
      'gate.hold': 'Press and hold for 3 seconds',
      'gate.solve': 'Solve this to enter',
      'gate.wrong': 'Wrong answer, try again',
      'gate.locked': 'Wait {s} seconds and try again',
      'gate.cancel': 'Cancel',
      'gate.clear': 'Clear',

      'parent.title': 'Parent screen',
      'parent.tab.overview': 'Summary',
      'parent.tab.log': 'Log',
      'parent.tab.settings': 'Settings',
      'parent.toChild': 'Back to the app',

      'ov.today': 'Play time today',
      'ov.week': 'Last 7 days',
      'ov.sessions': 'Sessions',
      'ov.words': 'Words heard',
      'ov.taps': 'Taps',
      'ov.sections': 'Time in each section',
      'ov.minutes': 'min',
      'ov.noData': 'No play recorded yet.',
      'ov.wordsTotal': '{a} of {b}',
      'ov.limit': 'Daily limit',
      'ov.limitOff': 'No limit',

      'log.title': 'Detailed log',
      'log.hint': 'Every event is stored on this device only. Nothing leaves the device.',
      'log.count': '{n} events recorded',
      'log.empty': 'The log is empty.',
      'log.exportJson': 'Download JSON',
      'log.exportCsv': 'Download CSV',
      'log.clear': 'Clear log',
      'log.cleared': 'Log cleared',
      'log.downloaded': 'File downloaded',
      'log.th.time': 'Time',
      'log.th.event': 'Event',
      'log.th.detail': 'Detail',

      'set.title': 'Settings',
      'set.language': 'Default language',
      'set.language.hint': 'Language of the parent screen and written text. The child uses pictures and sound.',
      'set.sound': 'App sounds',
      'set.voice': 'Spoken words',
      'set.voice.hint': 'Uses the device voice. If the device has no Arabic voice, words are shown without speech.',
      'set.limit': 'Daily play limit',
      'set.limit.hint': 'When time is up the app closes gently and asks for a parent.',
      'set.limit.off': 'No limit',
      'set.contrast': 'High contrast',
      'set.motion': 'Reduce motion',
      'set.on': 'On',
      'set.off': 'Off',
      'set.reset': 'Erase all data',
      'set.reset.hint': 'Deletes progress, the log and settings from this device.',
      'set.reset.confirm': 'Are you sure? This cannot be undone.',
      'set.reset.done': 'All data erased',
      'set.about': 'About',
      'set.about.text': 'A play and learn app for children under three. No ads, no account, no internet, and no data leaves the device. Everything is stored locally on the device.',
      'set.version': 'Version',
      'set.storage': 'Storage used',
      'set.export': 'Full backup (JSON)',

      'limit.title': 'Play time is over for now',
      'limit.body': 'Play comes back tomorrow. If you need more time, ask a parent.',
      'limit.parent': 'I am a parent',

      'toast.soundOn': 'Sound on',
      'toast.soundOff': 'Sound off',
      'err.title': 'Something went wrong'
    }
  };

  var lang = 'ar';

  function setLang(next) {
    lang = (next === 'en') ? 'en' : 'ar';
    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
  }

  function t(key, vars) {
    var table = STRINGS[lang] || STRINGS.ar;
    var s = table[key];
    if (s === undefined) s = (STRINGS.ar[key] !== undefined ? STRINGS.ar[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(String(vars[k]));
      });
    }
    return s;
  }

  global.I18N = {
    setLang: setLang,
    lang: function () { return lang; },
    t: t,
    other: function () { return lang === 'ar' ? 'en' : 'ar'; },
    table: STRINGS
  };
})(window);
