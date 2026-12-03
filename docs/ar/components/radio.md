# زر اختيار Radio

قاعدة التحديد (المصدر الأصلي share `isRadioChecked`): يساوي `model-value` قيمة `value` للعنصر باستخدام `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">الخيار أ (محدد)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">الخيار ب</span>
    </label>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-radio label="الخيار أ" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="الخيار ب" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | قيمة هذا العنصر | any | — |
| label | نص التصنيف | string | — |
| disabled | تعطيل | boolean | `false` |
| model-value | قيمة التحديد الحالية | any | — |
| type | النوع الدلالي (مزيل الفئة) | string | `primary` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | احتياطي لنص التصنيف (يُقدَّم label prop أولاً، وعند كتابتهما معًا يُلحق بعد label) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:change | تحديد عنصر | `{ value }` |
