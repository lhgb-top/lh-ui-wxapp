# وسم Tag

وسم يُستخدم للتمييز والاختيار.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">وسم</span>
    <span class="lh-tag lh-tag--success">نجاح</span>
    <span class="lh-tag lh-tag--warning">تحذير</span>
    <span class="lh-tag lh-tag--danger">خطر</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">زوايا دائرية</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">محدَّد بحد</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-tag type="primary">وسم</lh-tag>
<lh-tag type="success">نجاح</lh-tag>
<lh-tag type="warning">تحذير</lh-tag>
<lh-tag type="danger">خطر</lh-tag>
```

## قابل للإغلاق

```xml
<lh-tag closable type="primary" bind:close="onClose">قابل للإغلاق</lh-tag>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع | string | `default` |
| size | الحجم | string | التكوين العام أو `medium` |
| closable | قابل للإغلاق | boolean | `false` |
| disabled | تعطيل (لا يُطلِق close) | boolean | `false` |
| round | زوايا دائرية | boolean | `false` |
| hit | شكل محدَّد بحد | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الوسم (النص) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:close | النقر على زر الإغلاق | — |
