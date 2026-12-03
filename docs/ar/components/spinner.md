# Spinner (مؤشر دوّار)

مؤشر تحميل دوّار خفيف: حلقة من view + border (لا يوجد SVG على منصة البرنامج المصغّر).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-spinner></lh-spinner>
```

## الحجم

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## اللون

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

عند عدم تمرير `color` يتبع لون النص (وراثة `currentColor`)، ويمكن خلطه مع النص.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| size | الحجم (`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | اللون (سلسلة فارغة تتبع لون النص) | string | — |
