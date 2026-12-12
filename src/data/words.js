/* 50 first words. Egyptian Arabic as a parent would say it, plus English.
   Each word has a pictogram from Art and a category. */
(function (global) {
  'use strict';

  var CATS = [
    { id: 'family', icon: 'mom' },
    { id: 'animals', icon: 'cat' },
    { id: 'food', icon: 'apple' },
    { id: 'body', icon: 'eye' },
    { id: 'home', icon: 'house' },
    { id: 'nature', icon: 'sun' },
    { id: 'numbers', icon: 'n3' },
    { id: 'toys', icon: 'ball' }
  ];

  var WORDS = [
    /* family */
    { id: 'mama', ar: 'ماما', en: 'Mum', art: 'mom', cat: 'family' },
    { id: 'baba', ar: 'بابا', en: 'Dad', art: 'dad', cat: 'family' },
    { id: 'teta', ar: 'تيتا', en: 'Grandma', art: 'grandma', cat: 'family' },
    { id: 'gedo', ar: 'جدو', en: 'Grandpa', art: 'grandpa', cat: 'family' },
    { id: 'baby', ar: 'بيبي', en: 'Baby', art: 'baby', cat: 'family' },

    /* animals */
    { id: 'cat', ar: 'قطة', en: 'Cat', art: 'cat', cat: 'animals', sound: 'cat' },
    { id: 'dog', ar: 'كلب', en: 'Dog', art: 'dog', cat: 'animals', sound: 'dog' },
    { id: 'cow', ar: 'بقرة', en: 'Cow', art: 'cow', cat: 'animals', sound: 'cow' },
    { id: 'sheep', ar: 'خروف', en: 'Sheep', art: 'sheep', cat: 'animals', sound: 'sheep' },
    { id: 'bird', ar: 'عصفور', en: 'Bird', art: 'bird', cat: 'animals', sound: 'bird' },
    { id: 'fish', ar: 'سمكة', en: 'Fish', art: 'fish', cat: 'animals', sound: 'fish' },
    { id: 'frog', ar: 'ضفدع', en: 'Frog', art: 'frog', cat: 'animals', sound: 'frog' },
    { id: 'duck', ar: 'بطة', en: 'Duck', art: 'duck', cat: 'animals', sound: 'duck' },
    { id: 'rabbit', ar: 'أرنب', en: 'Rabbit', art: 'rabbit', cat: 'animals' },
    { id: 'elephant', ar: 'فيل', en: 'Elephant', art: 'elephant', cat: 'animals' },

    /* food */
    { id: 'apple', ar: 'تفاحة', en: 'Apple', art: 'apple', cat: 'food' },
    { id: 'banana', ar: 'موزة', en: 'Banana', art: 'banana', cat: 'food' },
    { id: 'milk', ar: 'لبن', en: 'Milk', art: 'milk', cat: 'food' },
    { id: 'bread', ar: 'عيش', en: 'Bread', art: 'bread', cat: 'food' },
    { id: 'water', ar: 'مية', en: 'Water', art: 'water', cat: 'food' },
    { id: 'egg', ar: 'بيضة', en: 'Egg', art: 'egg', cat: 'food' },
    { id: 'orange', ar: 'برتقان', en: 'Orange', art: 'orange', cat: 'food' },
    { id: 'cheese', ar: 'جبنة', en: 'Cheese', art: 'cheese', cat: 'food' },

    /* body */
    { id: 'eye', ar: 'عين', en: 'Eye', art: 'eye', cat: 'body' },
    { id: 'hand', ar: 'إيد', en: 'Hand', art: 'hand', cat: 'body' },
    { id: 'foot', ar: 'رجل', en: 'Foot', art: 'foot', cat: 'body' },
    { id: 'nose', ar: 'مناخير', en: 'Nose', art: 'nose', cat: 'body' },
    { id: 'mouth', ar: 'بق', en: 'Mouth', art: 'mouth', cat: 'body' },
    { id: 'ear', ar: 'ودن', en: 'Ear', art: 'ear', cat: 'body' },

    /* home */
    { id: 'house', ar: 'بيت', en: 'House', art: 'house', cat: 'home' },
    { id: 'door', ar: 'باب', en: 'Door', art: 'door', cat: 'home' },
    { id: 'window', ar: 'شباك', en: 'Window', art: 'window', cat: 'home' },
    { id: 'bed', ar: 'سرير', en: 'Bed', art: 'bed', cat: 'home' },
    { id: 'chair', ar: 'كرسي', en: 'Chair', art: 'chair', cat: 'home' },
    { id: 'cup', ar: 'كوباية', en: 'Cup', art: 'cup', cat: 'home' },
    { id: 'clock', ar: 'ساعة', en: 'Clock', art: 'clock', cat: 'home' },

    /* nature */
    { id: 'sun', ar: 'شمس', en: 'Sun', art: 'sun', cat: 'nature' },
    { id: 'moon', ar: 'قمر', en: 'Moon', art: 'moon', cat: 'nature' },
    { id: 'star', ar: 'نجمة', en: 'Star', art: 'star', cat: 'nature' },
    { id: 'tree', ar: 'شجرة', en: 'Tree', art: 'tree', cat: 'nature' },
    { id: 'flower', ar: 'وردة', en: 'Flower', art: 'flower', cat: 'nature' },
    { id: 'rain', ar: 'مطر', en: 'Rain', art: 'rain', cat: 'nature' },

    /* numbers */
    { id: 'n1', ar: 'واحد', en: 'One', art: 'n1', cat: 'numbers' },
    { id: 'n2', ar: 'اتنين', en: 'Two', art: 'n2', cat: 'numbers' },
    { id: 'n3', ar: 'تلاتة', en: 'Three', art: 'n3', cat: 'numbers' },
    { id: 'n4', ar: 'أربعة', en: 'Four', art: 'n4', cat: 'numbers' },
    { id: 'n5', ar: 'خمسة', en: 'Five', art: 'n5', cat: 'numbers' },

    /* toys */
    { id: 'car', ar: 'عربية', en: 'Car', art: 'car', cat: 'toys' },
    { id: 'ball', ar: 'كورة', en: 'Ball', art: 'ball', cat: 'toys' },
    { id: 'teddy', ar: 'دبدوب', en: 'Teddy', art: 'teddy', cat: 'toys' }
  ];

  global.WORDS = { list: WORDS, cats: CATS, total: WORDS.length };
})(window);
