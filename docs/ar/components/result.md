# صفحة النتيجة Result

صفحة التغذية الراجعة بالنتائج: أيقونة الحالة + العنوان + العنوان الفرعي + المنطقة الإضافية (الفتحة الافتراضية)، وأسماء الأصناف والأيقونات
الافتراضية كلها تعمل عبر دوال share core النقية (`getResultClassNames` /
`getResultIconName` كمصدر أصلي).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">تم الإرسال بنجاح</div>
      <div class="lh-result__subtitle">تم إرسال طلبك، ويُتوقع إكمال المراجعة خلال 3 أيام عمل</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">فشل الإرسال</div>
      <div class="lh-result__subtitle">خطأ في الشبكة، يرجى المحاولة لاحقًا</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-result
  status="success"
  title="تم الإرسال بنجاح"
  sub-title="تم إرسال طلبك، ويُتوقع إكمال المراجعة خلال 3 أيام عمل"
>
  <lh-button type="primary" bind:click="onBack">العودة إلى الصفحة الرئيسية</lh-button>
</lh-result>
```

## الحالات الأربع

```xml
<lh-result status="success" title="نجاح"></lh-result>
<lh-result status="warning" title="تنبيه"></lh-result>
<lh-result status="info" title="معلومات"></lh-result>
<lh-result status="error" title="خطأ"></lh-result>
```

عند عدم تمرير `icon` يتم الرجوع إلى أيقونة افتراضية وفق الحالة (check / warning / error / info،
share `getResultIconName` كمصدر أصلي).

## أيقونة مخصّصة

يأخذ `icon` اسم رمز من icon-map (سلسلة فارغة = بلا أيقونة):

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="أيقونة مخصّصة"></lh-result>
<lh-result status="success" icon="" title="بلا أيقونة"></lh-result>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| status | الحالة `success` / `warning` / `info` / `error` | string | `info` |
| icon | اسم أيقونة مخصّصة (رمز داخل icon-map؛ سلسلة فارغة = بلا أيقونة) | string | — |
| icon-size | حجم خط الأيقونة (px) | number | `64` |
| title | العنوان | string | `''` |
| sub-title | العنوان الفرعي | string | `''` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المنطقة الإضافية (أزرار العمليات وما إلى ذلك) |

## التخفيض على المنصة

- الأيقونات تدعم فقط رموز iconfont (المجموعة الفرعية المتاحة في MP لمجموعة أيقونات share)،
  ويجب أن يكون `icon` المخصّص اسم رمز داخل icon-map، وإلا سيُرسم كرمز فارغ
- لا يتم ربط سمات aria (قناة سمات إمكانية الوصول في MP غير متاحة)
