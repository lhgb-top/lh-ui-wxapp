# مفتاح مقسم Segmented

تحكم مجزّأ أحادي الاختيار: يتم تطبيع الخيارات وحكم الاختيار عبر دوال share core النقية.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">يوم</span>
    <span class="lh-segmented__option">أسبوع</span>
    <span class="lh-segmented__option">شهر</span>
    <span class="lh-segmented__option">سنة</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المرتبطة | string \| number | — |
| options | الخيارات (`{label, value, disabled?}`) | array | `[]` |
| disabled | تعطيل | boolean | `false` |
| size | الحجم | string | `''` |
