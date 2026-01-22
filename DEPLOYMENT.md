# 🚀 دليل النشر الشامل

## خطوات النشر على GitHub

### 1️⃣ تحضير المشروع

```bash
# تأكد أنك في مجلد المشروع
cd hospital-indicators-system

# تهيئة Git (إذا لم يكن مهيأ)
git init

# إضافة جميع الملفات
git add .

# عمل Commit أول
git commit -m "Initial commit - Hospital Indicators System v33.0.0"
```

### 2️⃣ إنشاء Repository على GitHub

1. اذهب إلى [GitHub](https://github.com)
2. اضغط على "New Repository" (الزر الأخضر)
3. املأ المعلومات:
   - **Repository name**: `hospital-indicators-system`
   - **Description**: `نظام متابعة مؤشرات مستشفى بلسمر العام`
   - **Visibility**: اختر Public أو Private
   - ❌ لا تختر "Initialize with README" (لأن عندنا README)
4. اضغط "Create repository"

### 3️⃣ ربط المشروع بـ GitHub

```bash
# استبدل YOUR_USERNAME باسم المستخدم الخاص بك
git remote add origin https://github.com/YOUR_USERNAME/hospital-indicators-system.git

# تغيير الفرع إلى main
git branch -M main

# رفع الملفات
git push -u origin main
```

### 4️⃣ التأكد من الرفع

- افتح رابط Repository على GitHub
- تأكد من ظهور جميع الملفات
- تحقق من ظهور README.md بشكل صحيح

---

## خطوات النشر على Vercel

### الطريقة 1️⃣: من GitHub (موصى بها)

#### الخطوة 1: إنشاء حساب Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. اضغط "Sign Up"
3. اختر "Continue with GitHub"
4. وافق على الصلاحيات

#### الخطوة 2: استيراد المشروع
1. من لوحة Vercel، اضغط "Add New Project"
2. اختر "Import Git Repository"
3. ابحث عن `hospital-indicators-system`
4. اضغط "Import"

#### الخطوة 3: إعدادات المشروع
```
Project Name: hospital-indicators-system
Framework Preset: Other
Root Directory: ./
Build Command: (اتركه فارغاً)
Output Directory: (اتركه فارغاً)
Install Command: (اتركه فارغاً)
```

#### الخطوة 4: النشر
1. اضغط "Deploy"
2. انتظر 1-2 دقيقة
3. ستحصل على رابط مثل: `https://hospital-indicators-system.vercel.app`

#### الخطوة 5: التأكد من العمل
- افتح الرابط
- اختبر:
  - ✅ الصفحة الرئيسية
  - ✅ صفحة تسجيل الدخول
  - ✅ صفحة المدير
  - ✅ صفحة الموظف
  - ✅ صفحة النماذج المخصصة

---

### الطريقة 2️⃣: من CLI

#### الخطوة 1: تثبيت Vercel CLI
```bash
npm install -g vercel
```

#### الخطوة 2: تسجيل الدخول
```bash
vercel login
```

#### الخطوة 3: النشر
```bash
# من مجلد المشروع
vercel

# للنشر على الإنتاج مباشرة
vercel --prod
```

#### الخطوة 4: متابعة التعليمات
```
? Set up and deploy "~/hospital-indicators-system"? [Y/n] Y
? Which scope do you want to deploy to? [اختر حسابك]
? Link to existing project? [N]
? What's your project's name? hospital-indicators-system
? In which directory is your code located? ./
```

---

## إعدادات Vercel المتقدمة

### 1. إعداد Domain مخصص

1. من لوحة Vercel، اذهب إلى Project Settings
2. اختر "Domains"
3. اضغط "Add Domain"
4. أدخل الدومين (مثل: `indicators.hospital.com`)
5. اتبع تعليمات إعداد DNS

### 2. إعداد Environment Variables

```bash
# من لوحة Vercel
Settings → Environment Variables

# أو من CLI
vercel env add VARIABLE_NAME
```

### 3. إعداد Analytics

```bash
# من لوحة Vercel
Analytics → Enable

# سيعطيك إحصائيات:
- عدد الزيارات
- الأداء
- الأخطاء
```

---

## التحديثات المستقبلية

### من GitHub (تلقائي)
```bash
# عند عمل push جديد
git add .
git commit -m "Update: وصف التحديث"
git push

# Vercel سينشر تلقائياً!
```

### من CLI
```bash
# من مجلد المشروع
vercel --prod
```

---

## استكشاف الأخطاء

### ❌ خطأ: "Failed to deploy"

**الحل:**
1. تحقق من ملف `vercel.json`
2. تأكد من عدم وجود ملفات معطوبة
3. جرب:
```bash
vercel --debug
```

### ❌ خطأ: "Files not loading"

**الحل:**
1. تحقق من مسارات الملفات في HTML
2. تأكد من:
   - `css/styles.css` ✅
   - `/css/styles.css` ❌
3. استخدم مسارات نسبية دائماً

### ❌ خطأ: "API not working"

**الحل:**
1. تحقق من `vercel.json`
2. تأكد من routing:
```json
{
  "routes": [
    {
      "src": "/tables/(.*)",
      "dest": "/api/tables/$1"
    }
  ]
}
```

---

## المراقبة والصيانة

### 1. مراقبة الأداء
```bash
# من Vercel Dashboard
Analytics → Performance
```

### 2. مراقبة الأخطاء
```bash
# من Vercel Dashboard
Logs → Real-time Logs
```

### 3. النسخ الاحتياطي
```bash
# تلقائياً على GitHub
# يمكنك الرجوع لأي commit قديم
git log
git checkout [commit-id]
```

---

## قائمة التحقق النهائية

قبل النشر، تأكد من:

- [x] ✅ جميع الملفات موجودة
- [x] ✅ لا توجد مسارات مطلقة
- [x] ✅ الصور والملفات في الأماكن الصحيحة
- [x] ✅ `.gitignore` محدث
- [x] ✅ `vercel.json` موجود
- [x] ✅ `package.json` موجود
- [x] ✅ `README.md` محدث
- [x] ✅ اختبار جميع الصفحات محلياً
- [x] ✅ التأكد من عمل النماذج
- [x] ✅ اختبار رفع الملفات

---

## روابط مهمة

- 📚 [Vercel Documentation](https://vercel.com/docs)
- 🔧 [Vercel CLI Reference](https://vercel.com/docs/cli)
- 💬 [Vercel Community](https://github.com/vercel/vercel/discussions)
- 📖 [GitHub Documentation](https://docs.github.com)

---

## الدعم

إذا واجهت أي مشاكل:

1. **تحقق من Logs:**
```bash
vercel logs [deployment-url]
```

2. **استشر الوثائق:**
- Vercel: https://vercel.com/docs
- GitHub: https://docs.github.com

3. **اطلب المساعدة:**
- Vercel Support: support@vercel.com
- GitHub Support: support@github.com

---

🎉 **مبروك! مشروعك جاهز للنشر!**

الخطوات التالية:
1. ارفع على GitHub ✅
2. انشر على Vercel ✅
3. شارك الرابط مع الفريق ✅
4. راقب الأداء ✅

بالتوفيق! 🚀
