# اختيار شجري TreeSelect

مُشغِّل select + لوحة `lh-tree` مُضمَّنة (يحملها `lh-root-portal` + قياس
بإطارين + قناع شفاف داخل الصفحة). لا يملك share core وحدة tree-select،
وهذا المكوّن تركيب لاصق مُسجَّل: كل منطق الشجرة النقي يُستهلك في lh-tree
من دوال core/tree النقية، وهذا المكوّن بلا نسخ (مواءمة مع طرف uniapp
لشكل plus).

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">الدليل الأول / الدليل الفرعي ١-٢</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: 'عقدة مستوى أول ١', children: [{ key: '1-1', label: 'عقدة مستوى ثانٍ ١-١' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

في الاختيار المنفرد، النقر على العقدة يختارها ويُغلق اللوحة؛ وفي
الاختيار المتعدد (`multiple`) تُعرَض صناديق التحديد وتكون القيمة مصفوفة
مفاتيح مختارة (تسلسل الأب والابن). ويعرض المُشغِّل القيمة المختارة
بتسلسل label المفاتيح المختارة مفصولة بالفاصل «、».

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الشجرة | array | `[]` |
| model-value | القيمة الحالية (منفرد string / متعدد string[]) | string \| string[] | `null` |
| multiple | اختيار متعدد | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| placeholder | العنصر النائب | string | `''` |

## تراجعات المنصة

- تُدارة اللوحة عبر `wx:if`: عند كل فتح تُعاد تركيب الشجرة المُضمَّنة،
  بالقيمة الحالية كقيمة ابتدائية لـ `default-*-keys` (الشجرة على الطرف
  في حالة غير مُحكَمة)؛ ونص العنصر النائب مثبَّت افتراضيًا بالصينية
