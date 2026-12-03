# رابط Link

رابط نصي: اللون الدلالي وشكل التسطير يمرّان عبر دوال share core النقية
(المصدر الأصلي `getLinkClassNames`). لا يوجد معنى تنقّل `href` في هذا
الطرف، ويُحال النقر موحّدًا عبر `bind:click` إلى طبقة العمل.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">رابط افتراضي</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">رئيسي</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">نجاح</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">تحذير</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">خطر</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">معلومات</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">تسطير دائم</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">معطّل</span></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-link bind:click="onClick">عرض التفاصيل</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'تم النقر على الرابط (يُحال إلى طبقة العمل)', icon: 'none' })
  },
})
```

## النوع الدلالي

```xml
<lh-link type="primary" bind:click="onClick">رئيسي</lh-link>
<lh-link type="success" bind:click="onClick">نجاح</lh-link>
<lh-link type="warning" bind:click="onClick">تحذير</lh-link>
<lh-link type="danger" bind:click="onClick">خطر</lh-link>
<lh-link type="info" bind:click="onClick">معلومات</lh-link>
```

## شكل التسطير

```xml
<lh-link type="primary" underline="always">تسطير دائم</lh-link>
<lh-link type="primary" underline="none">بدون تسطير</lh-link>
<lh-link type="primary" underline="hover">الافتراضي (لا توجد حالة تعليق على هذا الطرف)</lh-link>
```

## التعطيل

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">رابط معطّل</lh-link>
```

الحالة المعطّلة لا تُطلِق `bind:click`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع الدلالي `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | شكل التسطير `always` / `hover` / `none` | string | `hover` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:click | النقر (لا يُطلَق في الحالة المعطّلة) | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | نص الرابط |
| prefix | موضع الأيقونة الأمامية |
| suffix | موضع الأيقونة الخلفية |

## تراجعات المنصة

- `href` / `target` غير مُدخَلَين: لا يوجد في MP وسماً `a` يحمل معنى التنقّل،
  ويُحال النقر موحّدًا عبر حدث `bind:click` إلى طبقة العمل (نفس نهج uniapp MP)
- شكل التسطير عند التعليق (hover) لا يسري على هذا الطرف (لا يوجد معنى للتعليق):
  يُعرض شكل hover الافتراضي بدون تسطير، وتُطبَّق الصنفان المعدِّلان `always` /
  `none` عبر رقعة بناء على عقدة نص `lh-link__text` (لا تملك الخاصية view
  قدرة عرض لزخرفة النص)
- خصائص aria غير مُدخَلة (قناة خصائص إمكانية الوصول في MP)
