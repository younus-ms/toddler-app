# تطبيق تعليمي للأطفال تحت ثلاث سنوات / Toddler App

![screenshot](docs/screenshot.png)

---

## العربية

### ما هو المشروع

تطبيق ويب تعليمي للأطفال أقل من ثلاث سنوات: حيوانات، كلمات، أغاني، وحكايات، بواجهة كبيرة وبسيطة وأصوات. تطبيق ويب تقدمي يشتغل في المتصفح بدون سيرفر.

الصورة اللي فوق من التشغيل الفعلي في Chrome: شاشة البداية «لعب وتعلم».

### اللي بيعمل

- شاشة بداية بمداخل الأنشطة، وأزرار كبيرة مناسبة للأطفال.
- محتوى في `src/data/`: حيوانات (`animals.js`)، كلمات (`words.js`)، أغاني (`songs.js`)، وحكايات (`stories.js`).
- أصوات عبر `src/audio.js`، وعربي وإنجليزي عبر `src/i18n.js`.
- تطبيق ويب تقدمي (`manifest.webmanifest`) بأيقونات جاهزة.

### التشغيل

```bash
python3 -m http.server 8080     # ثم افتح http://localhost:8080/index.html
node tools/serve.mjs 8080       # خادم المشروع (بيرفض طلبات المتصفح في وضع معين)
npm run check                   # فحص
```

أو افتح `index.html` في المتصفح مباشرة.

### اللي اتجرّب واللي ما اتجرّبش

اتجرّب هنا في 12 ديسمبر 2026:

- خدمت المشروع بخادم محلي وفتحت `index.html` في Chrome headless وصورته. الصورة فوق من التشغيل الفعلي.
- خادم المشروع `tools/serve.mjs` رد على الطلب برسالة `browser requests are not allowed` في وضع التشغيل ده، فاستخدمت خادمًا محليًا عاديًا للتصوير.

ما اتجرّبش:

- ما اتجرّبش على موبايل أو تابلت حقيقي، ولا مع طفل.
- الأصوات ما اتسمعتش في الجلسة دي.
- `npm run check` ما اتشغّلش.

### الملفات الجاهزة على Drive

https://drive.google.com/drive/folders/1r6wgDd2W85mY1ZKUkaiFm59mE9ezNMmh

- `play-and-learn-v1.0.0.zip` نسخة كاملة

---

## English

### What this is

A learning web app for children under three: animals, words, songs and stories, with a large simple interface and sound. It is a progressive web app that runs in the browser with no server.

The image above is a real run in Chrome: the home screen.

### What works

- A home screen with the activity entries and large buttons suited to small children.
- Content in `src/data/`: animals (`animals.js`), words (`words.js`), songs (`songs.js`) and stories (`stories.js`).
- Audio through `src/audio.js`, and Arabic and English through `src/i18n.js`.
- A progressive web app (`manifest.webmanifest`) with ready icons.

### How to run

```bash
python3 -m http.server 8080     # then open http://localhost:8080/index.html
node tools/serve.mjs 8080       # the project server (refuses browser requests in some modes)
npm run check                   # checks
```

Or open `index.html` directly in a browser.

### What was tested and what was not

Tested here on December 12, 2026:

- Served the project from a local server, opened `index.html` in headless Chrome and captured it. The image above is that run.
- The project's own `tools/serve.mjs` answered with `browser requests are not allowed` in this mode, so a plain local server was used for the screenshot.

Not tested:

- Not tested on a real phone or tablet, and not with a child.
- The audio was not listened to in this session.
- `npm run check` was not run.

### Files on Drive

https://drive.google.com/drive/folders/1r6wgDd2W85mY1ZKUkaiFm59mE9ezNMmh

- `play-and-learn-v1.0.0.zip`: the full build
