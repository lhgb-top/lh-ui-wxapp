# مجموعة اختيارات منفردة RadioGroup

حاوية تجميع الاختيار المنفرد: تحتفظ المجموعة بالقيمة المختارة حالياً
(`model-value` مُتحكَّم به)، ويُبلَّغ نقر العنصر الفرعي عن تبديل المجموعة
عبر relations الأصلية في WeChat، ثُمّ تُوزِّع المجموعة حالة الاختيار /
التعطيل على مستوى المجموعة / الحجم على مستوى المجموعة بشكل موحّد. عند عدم
كتابة تصنيف للمجموعة، يبقى استخدام «تمرير model-value عبر طبقة page»
الخاص بـ `lh-radio` كما هو دون أي تغيير.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">الرسم بالحبر (مختار حالياً)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">دانتشينغ</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">عنصر معطّل على مستوى المجموعة</span>
    </label>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<view class="demo-note">القيمة الحالية: {{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="الرسم بالحبر" value="ink"></lh-radio>
  <lh-radio label="دانتشينغ" value="danqing"></lh-radio>
  <lh-radio label="الرسم الحر (معطّل)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المختارة حالياً (متحكَّم بها) | `unknown` | `undefined` |
| disabled | تعطيل على مستوى المجموعة (يتراكم مع العناصر الفرعية) | `boolean` | `false` |
| size | الحجم على مستوى المجموعة (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | اسم النموذج الأصلي (موقع عقد) | `string` | `''` |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| change | تغيّر القيمة المختارة (لا يُطلَق عند تكرار اختيار العنصر نفسه) | `{ value }` |

## إمكانية الوصول

- غلاف المجموعة `aria-role="radiogroup"`؛ ويُرسَم علامة الاختيار بالعنصر
  الزائف `.lh-radio__box::after`

## بروتوكول relations (تسجيل التنفيذ على المنصة)

مُماثل في البنية لـ lh-checkbox-group: تُصنِّف المجموعة descendant ويُصنِّف
العنصر الفرعي ancestor، ويبحث العنصر الفرعي عند linked لسحب الحالة
الابتدائية، وتُوزِّع المجموعة عند linked (بشكل مُتماثل idempotent)؛
والمصدر الأصلي لحكم الاختيار هو share core (`isRadioChecked`، مقارنة
بالمعامل Object.is).
