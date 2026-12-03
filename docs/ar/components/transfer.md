# نقل Transfer

لوحتان (المصدر / الهدف) لكلٍّ منهما رأس تحديد كلي + بحث + قائمة
`scroll-view`، وأزرار نقل ثنائية الاتجاه في المنتصف. التقسيم / التحديد /
التحديد الكلي / النقل / التصفية كلها عبر دوال share core النقية؛
ويُضمَّن صندوق التحديد `lh-checkbox` من هذا المستودع.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>قائمة المصدر</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">العنصر الأول</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">العنصر الثاني (معطّل)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">العنصر الثالث</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>قائمة الهدف</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">العنصر الرابع</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: 'خيار ١' }, { key: '2', label: 'خيار ٢' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` قائمة مفاتيح المصدر (مُحكَمة)، وبعد النقل تُعاد عبر
`update:model-value` / `change`.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | البيانات الكاملة (`{key, label, disabled?}`) | array | `[]` |
| model-value | قائمة مفاتيح المصدر (مُحكَمة) | array | `[]` |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر قائمة مفاتيح المصدر | `{ value }` |
| change | اكتمال النقل | `{ value, direction }` |

## تراجعات المنصة

- التنقّل بلوحة المفاتيح غير مُدخَل
- عناوين اللوحتين تأتي من share locales (`transfer.sourceTitle` /
  `transfer.targetTitle`)، وتُبدَّل عبر `<lh-config-provider locale="en-US">`
  أو `setLhConfig({ locale })`، وعند عدم مطابقة اللغة يُرجَع الاحتياطي
  الصيني؛ ونصا العنصر النائب والحالة الفارغة مثبَّتان بالصينية
- حالة التحديد الكلي غير المحدَّدة: يحملها الخاص `indeterminate` في
  `lh-checkbox` (حالة some تُعرَض بتنسيق نصف التحديد `--indeterminate`)
