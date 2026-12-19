# اختبار سرعة الكتابة العربية | Infinite Maze Studios

تطبيق ويب تفاعلي لقياس سرعة الكتابة العربية مصمم وفق دليل الهوية البصرية لـ **Infinite Maze Studios**، يضم 5 قصص أدبية قصيرة بلا حركات، ومشاهد ورقية ثلاثية الأبعاد (`2.5D`) مخصصة لكل جملة مع حركة كاميرا، بالإضافة إلى وضع الكلمات العشوائية بالتصور الورقي.

## هيكل المشروع

```text
infinite-maze-arabic-typing/
├── index.html                    # الصفحة الرئيسية
├── styles/
│   └── main.css                  # الهوية البصرية ونظام الطبقات الورقية 2.5D
├── js/
│   ├── data.js                   # القصص الخمس (بلا حركات) و30 كلمة تخيلية
│   ├── scenes.js                 # 21 مشهداً ورقياً مخصصاً لكل جملة
│   └── app.js                    # محرك القياس، الكاميرا، الصوت، والسجل
├── assets/
│   └── favicon.svg               # شعار المتاهة الهندسي
├── .nojekyll                     # تعطيل Jekyll لسرعة النشر المباشر
└── .github/workflows/deploy.yml  # نشر تلقائي عبر GitHub Actions
```

## طريقة التشغيل على GitHub Pages

1. أنشئ مستودعاً جديداً (Repository) على GitHub.
2. ارفع جميع ملفات هذا المجلد إلى فرع `main` (تأكد أن `index.html` في الجذر).
3. من إعدادات المستودع اذهب إلى **Settings → Pages**:
   - تحت **Build and deployment → Source** اختر **GitHub Actions** (سيعمل ملف `deploy.yml` تلقائياً عند كل `push`)،
   - أو اختر **Deploy from a branch** وحدد فرع `main` ومجلد `/ (root)` ثم اضغط **Save**.
4. خلال دقيقة سيصبح التطبيق متاحاً على الرابط:
   `https://<username>.github.io/<repo-name>/`

## التشغيل المحلي

لا يحتاج المشروع إلى `npm install` أو أي خطوات بناء؛ يكفي فتح `index.html` مباشرة في المتصفح أو تشغيل أي خادم محلي بسيط:

```bash
python3 -m http.server 8000
```
