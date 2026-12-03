# تنبيه Alert

عرض ثابت لمعلومات التحذير: أيقونة دلالية وعنوان ووصف وعملية إغلاق اختيارية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">تنبيه بالمعلومات</div>
        <div class="lh-alert__description">هذا تنبيه من النوع info.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">تنبيه بالنجاح</div>
        <div class="lh-alert__description">اكتملت العملية بنجاح.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-alert type="info" title="تنبيه بالمعلومات" description="هذا تنبيه من النوع info."></lh-alert>
<lh-alert type="success" title="تنبيه بالنجاح"></lh-alert>
<lh-alert type="warning" title="تنبيه تحذيري"></lh-alert>
<lh-alert type="danger" title="تنبيه بخطأ"></lh-alert>
```

## الأيقونة والنمط البسيط

```xml
<lh-alert type="info" show-icon title="بأيقونة"></lh-alert>
<lh-alert type="success" show-icon plain title="بسيط + أيقونة"></lh-alert>
```

## قابل للإغلاق

```xml
<lh-alert type="warning" closable title="تنبيه قابل للإغلاق" bind:close="onAlertClose"></lh-alert>
```

بعد النقر على عقدة الإغلاق يُخفي المكوّن نفسه داخليًا ويُطلِق حدث `close`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع الدلالي (`info` / `success` / `warning` / `danger`) | string | `info` |
| title | العنوان (عند وجوده يُضاف `--with-title`) | string | — |
| closable | قابل للإغلاق (يرسم عقدة الإغلاق) | boolean | `false` |
| show-icon | عرض الأيقونة الدلالية | boolean | `false` |
| plain | نمط بسيط | boolean | `false` |
| close-label | نص الوصول الخاص بعقدة الإغلاق | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الوصف |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| close | يُطلَق عند النقر على عقدة الإغلاق (ويُخفي المكوّن نفسه داخليًا في الوقت نفسه) | — |
