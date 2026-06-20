# تحدي قطر (Tahaddi Qatar) 🇶🇦

منصة اختبارات معرفية تفاعلية عن قطر — التراث، الأكل، كأس العالم ٢٠٢٢، المعالم، اللهجة المحلية، والحياة الحديثة. متاحة كتطبيق ويب تقدمي (PWA) يعمل على الموبايل والديسكتوب، بمافي ذلك وضع التحدي الجماعي بين الأصدقاء عبر كود غرفة.

A bilingual-friendly (Arabic RTL UI), installable trivia quiz app about Qatar — heritage, food, the 2022 World Cup, landmarks, dialect, and modern life. Includes solo play and live multiplayer rooms.

## ✨ المزايا (Features)

- ٦ تصنيفات أسئلة مع أكثر من ٦٠ سؤالاً
- وضع فردي (Solo) مع نقاط ونتائج
- وضع جماعي حي (Live multiplayer rooms) بكود من ٤ أحرف — يدعم حتى ١٢ لاعبًا
- قابل للتثبيت كتطبيق (PWA) على الموبايل والديسكتوب
- يعمل دون إنترنت في الوضع الفردي بعد أول زيارة (service worker)
- تصميم متجاوب بالكامل، واجهة عربية RTL

## 📁 بنية الملفات (File structure)

```
.
├── index.html              # التطبيق كامل (HTML + CSS + JS في ملف واحد)
├── firebase-config.js      # إعدادات Firebase لتشغيل الغرف الجماعية (تحتاج تعديل)
├── manifest.json           # PWA manifest
├── sw.js                   # Service worker (التخزين المؤقت / العمل دون إنترنت)
├── database.rules.json     # قواعد أمان Firebase Realtime Database (للرجوع إليها)
├── icons/
│   ├── icon-192.png
│   └── icon-512.png
├── LICENSE
└── .gitignore
```

## 🚀 النشر على GitHub Pages (Deploying)

1. أنشئ مستودعًا (repository) جديدًا على GitHub ورفّع كل هذه الملفات إلى الفرع `main` (حافظ على بنية المجلدات كما هي، خصوصًا مجلد `icons/`).
2. اذهب إلى **Settings → Pages**.
3. تحت "Build and deployment"، اختر **Source: Deploy from a branch**، والفرع `main`، والمجلد `/ (root)`.
4. اضغط **Save**. بعد دقيقة أو دقيقتين سيكون موقعك متاحًا على رابط مثل:
   `https://your-username.github.io/your-repo-name/`

في هذه المرحلة، **الوضع الفردي يعمل فورًا بدون أي إعداد إضافي**. لتفعيل الغرف الجماعية، تابع الخطوات أدناه.

## 🔥 تفعيل الغرف الجماعية (Firebase setup for multiplayer)

اللعب الجماعي يحتاج قاعدة بيانات حية لمشاركة حالة الغرفة بين اللاعبين. نستخدم **Firebase Realtime Database** لأن خطته المجانية (Spark) كافية تمامًا لهذا التطبيق ولا تحتاج بطاقة بنكية.

1. اذهب إلى [console.firebase.google.com](https://console.firebase.google.com) وسجّل الدخول بحساب Google.
2. اضغط **Add project**، أعطه اسمًا (مثلاً `tahaddi-qatar`)، وأكمل الإنشاء (يمكنك تعطيل Google Analytics، غير ضروري هنا).
3. من القائمة الجانبية، اختر **Build → Realtime Database** ثم **Create Database**.
   - اختر أي منطقة قريبة منك.
   - اختر **Start in test mode** (سيسمح بالقراءة/الكتابة لأي شخص لمدة ٣٠ يومًا — يمكنك بعدها استخدام القواعد الدائمة الموجودة في `database.rules.json` من تبويب **Rules**).
4. من القائمة الجانبية، اضغط أيقونة الترس ⚙️ بجانب "Project Overview" → **Project settings**.
5. انزل إلى قسم **Your apps** واضغط أيقونة الويب `</>` لتسجيل تطبيق ويب جديد. اعطه اسمًا واضغط **Register app** (لا تحتاج Firebase Hosting).
6. سيظهر لك كائن `firebaseConfig` يحتوي على مفاتيحك (`apiKey`, `authDomain`, `databaseURL`, إلخ).
7. افتح ملف `firebase-config.js` في المستودع، واستبدل القيم الوهمية (`YOUR_API_KEY` وغيرها) بالقيم الحقيقية التي ظهرت لك.
8. احفظ الملف وارفعه (commit/push) إلى GitHub — سيُحدَّث الموقع المنشور تلقائيًا خلال دقيقة أو دقيقتين.

بعد هذه الخطوات، "تحدَّ أصدقاءك" و "إنشاء غرفة" سيعملان بشكل حقيقي وحي بين أي عدد من الزوار لموقعك.

> **ملاحظة أمان:** مفاتيح Firebase الموجودة في `firebaseConfig` (apiKey وغيرها) مصممة ليتم كشفها للمتصفح — هذا طبيعي ومتوقع من Google، وليست أسرارًا يجب إخفاؤها. الحماية الحقيقية تأتي من **قواعد الأمان (Security Rules)** في قاعدة البيانات، لا من إخفاء هذه المفاتيح.

### عن قواعد الأمان (`database.rules.json`)

الملف المرفق يسمح بالقراءة والكتابة لأي شخص في مساري `rooms/` و `answers/` فقط — وهذا مقصود ومناسب لتطبيق اختبارات بسيط بدون حسابات مستخدمين أو بيانات حساسة، وأكواد الغرف عشوائية من ٤ أحرف (تتجدد باستمرار). إذا أردت تشديد القواعد أكثر مستقبلاً (مثلاً ربطها بتسجيل دخول Firebase Auth)، يمكنك تعديل هذا الملف ولصقه في تبويب **Rules** بقاعدة البيانات.

## 🧪 التجربة محليًا (Local testing)

لا تحتاج أي أدوات بناء (build tools) — هذا تطبيق ثابت بالكامل. لتجربته محليًا قبل الرفع:

```bash
# من داخل مجلد المشروع
python3 -m http.server 8000
# ثم افتح http://localhost:8000 في المتصفح
```

(فتح `index.html` مباشرة بنقرة مزدوجة قد يمنع تسجيل service worker بسبب قيود `file://` في بعض المتصفحات — استخدم خادمًا محليًا بسيطًا كما أعلاه للتجربة الكاملة.)

## 🛠️ التقنيات المستخدمة (Tech stack)

- HTML / CSS / JavaScript خام (بدون framework)
- خطوط Google Fonts: IBM Plex Sans Arabic, Changa
- Firebase Realtime Database (للغرف الجماعية فقط)
- Service Worker + Web App Manifest (PWA)

## 📄 الترخيص (License)

MIT — انظر ملف [LICENSE](LICENSE).
