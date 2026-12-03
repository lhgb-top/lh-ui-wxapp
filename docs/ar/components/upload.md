# رفع الملفات Upload

رفع الملفات: النقر على منطقة التشغيل يفتح الاختيار الأصلي (حارس وجود
`wx.chooseMedia`، مع التراجع إلى `chooseImage` / `chooseVideo` في
المكتبات الأساسية القديمة)، وقائمة الملفات مرسومة ذاتيًا (الاسم / الحجم /
شريط التقدّم / الحالة / الإزالة). تطبيع accept وفحوصات الحجم / العدد /
النوع كلها عبر دوال share core النقية.

<div class="sim-frame">
  <div class="lh-upload">
    <div class="lh-upload__trigger">
      <span class="lh-button lh-button--primary lh-button--medium">اضغط للرفع</span>
      <div class="lh-upload__hint">يمكن رفع ملفات image/* فقط، وبحد أقصى 5MB</div>
    </div>
    <div class="lh-upload__list">
      <div class="lh-upload__file lh-upload__file--success">
        <span class="lh-upload__file-name">صورة تجريبية.png</span>
        <span class="lh-upload__file-size">128KB</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file">
        <span class="lh-upload__file-name">جارٍ الرفع.mp4</span>
        <div class="lh-upload__progress">
          <div class="lh-upload__progress-bar" style="width: 62%;"></div>
        </div>
        <span class="lh-upload__file-remove">×</span>
      </div>
      <div class="lh-upload__file lh-upload__file--fail">
        <span class="lh-upload__file-name">ملف ضخم.mov</span>
        <span class="lh-upload__file-error">الملف يتجاوز حد الحجم</span>
        <span class="lh-upload__file-remove">×</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-upload accept="{{['image/*']}}" multiple="{{true}}" max-count="{{3}}" bind:change="onChange"></lh-upload>
```

```ts
Page({
  onChange(event: { detail?: { files?: unknown[] } }) {
    console.log('files', event.detail?.files)
  },
})
```

عندما يكون `action` غير فارغ يُستخدَم `wx.uploadFile` المُدمَج (multipart،
ويحرّك التقدّمَ `onProgressUpdate`)؛ وعندما يكون فارغًا يُطلِق `change`
فقط ليتولى المستخدم الرفع بنفسه.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| multiple | تحديد متعدد | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| accept | الأنواع المقبولة (`.png` / `image/*` / `image/png`) | array | `[]` |
| max-size | الحد الأقصى للحجم (بايت) | number | `5242880` |
| max-count | الحد الأقصى للعدد (0 يعني بلا حد) | number | `0` |
| action | عنوان الرفع (إن كان فارغًا يتولى المستخدم الرفع بنفسه) | string | `''` |
| name | اسم حقل النموذج للملف | string | `file` |
| header | ترويسات طلب إضافية | object | `null` |
| form-data | حقول نموذج إضافية | object | `null` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر قائمة الملفات | `{ files }` |
| success | نجاح رفع ملف واحد | `{ file }` |
| error | فشل رفع ملف واحد | `{ file, reason }` |
| remove | إزالة ملف | `{ uid }` |

## تراجعات المنصة

- السحب والإفلات `drag` غير مُدخَل (لا يوجد سحب HTML5 في MP)؛ وprop
  الدالة `request` في طرف uniapp لا يمكن تمريره عبر properties (ربط
  بيانات WXML يدعم البيانات البسيطة فقط)، فأُستبدِل بـ props تصريحية
  `action` / `name` / `header` / `form-data` لتشغيل الرفع المُدمَج
- القائمة البيضاء للنطاقات: يجب تسجيل نطاق `action` الهدف ضمن نطاقات
  uploadFile القانونية في «نطاقات الخادم» بمنصة WeChat العامة، وإلا
  يُحجَب الطلب على الجهاز الحقيقي؛ وقواعد accept غير الإعلامية تُخطَّط
  إلى أقرب نوع إعلامي ثم يُرفَض احتياطيًا عبر `isFileRejected` من share؛
  والنصوص مثبَّتة بالصينية
