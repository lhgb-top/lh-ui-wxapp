# InputNumber (عدّاد)

إدخال رقمي: عنصر تحكّم `+/-` + مسودة إدخال لوحة المفاتيح. قيود النطاق
والخطو تسلك الدوال النقية لـ share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المربوطة | number \| null | `null` |
| min | الحد الأدنى | number | `-Infinity` |
| max | الحد الأقصى | number | `Infinity` |
| step | الخطوة | number | `1` |
| step-strictly | قبول مضاعفات الخطوة فقط | boolean | `false` |
| precision | دقة القيمة العددية | number | — |
| disabled | تعطيل | boolean | `false` |
| size | الحجم | string | `''` |
| controls | عرض عنصري التحكّم +/- | boolean | `true` |
| placeholder | عنصر نائب | string | `''` |

## تراجعات المنصة

- تُرفَع مسودة الإدخال عند فقد التركيز / Enter، بالإرسال على خطوتين كما
  في uniapp
