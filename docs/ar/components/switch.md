# مفتاح Switch

شكل مرسوم ذاتيًا (يصعب توحيد أنماط `<switch>` المدمج عبر الأطراف، لذا رُسم ذاتيًا
ليكون متّسقًا بصريًا مع كل طرف).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-switch checked="{{checked}}" bind:change="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## مع النص / الحالات

```xml
<lh-switch active-text="تشغيل" inactive-text="إيقاف"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| checked | حالة التحديد (متحكَّم بها) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| loading | أثناء التحميل (يُعطّل النقر، ويعرض أيقونة دوّارة) | boolean | `false` |
| size | الحجم | string | إعدادات عامة أو `medium` |
| active-text | نص التشغيل | string | — |
| inactive-text | نص الإيقاف | string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:change | التبديل | `{ checked }` |
