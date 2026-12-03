# مجموعة خانات الاختيار CheckboxGroup

حاوية تجميع خانات الاختيار: تحتفظ المجموعة داخليًا بمجموعة القيم المحددة
(عبر `model-value` المتحكَّم به)، ويُبلِّغ النقر على العنصر الفرعي المجموعة عبر
relations الأصلية في WeChat، ليقوم بعدها بتوزيع حالة التحديد / التعطيل على
مستوى المجموعة / الحجم على مستوى المجموعة بشكل موحد، فلم يعد على طبقة page
الحفاظ يدويًا على مصفوفة values. عند عدم كتابة وسم للمجموعة، يظل استخدام
`lh-checkbox` في وضع «التحكم الفردي» دون أي تغيير.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">رسم الحبر (محدد داخل المجموعة)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">دانتشينغ</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">عنصر معطّل على مستوى المجموعة</span>
    </label>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<view class="demo-note">القيمة الحالية: {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="رسم الحبر" value="ink"></lh-checkbox>
  <lh-checkbox label="دانتشينغ" value="danqing"></lh-checkbox>
  <lh-checkbox label="الرسم الحر (معطّل)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

الإسناد الخارجي للقيمة ككل (تحديد الكل / عكس التحديد / تعبئة النموذج) يتم بتغيير `values` مباشرة، وتقوم المجموعة بالمزامنة مع العناصر الفرعية:

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | مجموعة القيم المحددة (متحكَّم بها) | `unknown[]` | `[]` |
| disabled | تعطيل على مستوى المجموعة (يتراكم مع العنصر الفرعي، ولا يزال disabled الخاص بالعنصر ساريًا باستقلاله) | `boolean` | `false` |
| size | الحجم على مستوى المجموعة (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | اسم النموذج الأصلي (placeholder للعقد) | `string` | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | النقر على عنصر فرعي أدى إلى تغيّر المجموعة | `{ values }` |

## إمكانية الوصول

- غلاف المجموعة `aria-role="group"`؛ ويُرسم علامة تحديد العنصر الفرعي عبر العنصر الزائف `.lh-checkbox__box::after`

## بروتوكول relations (تسجيل التنفيذ على المنصة)

- تُعلن المجموعة ارتباط descendant مع `../lh-checkbox/lh-checkbox`؛ ويُعلن العنصر الفرعي ارتباط ancestor
- عند attached يفحص العنصر الفرعي المجموعة عكسيًا لسحب الحالة الأولية؛ وعند linked توزّع المجموعة على العناصر الفرعية (ازدواج احتياطي، idempotent)
- المصدر الحقيقي لحساب مجموعة التحديد هو share core (`toggleCheckboxValue` تحديث غير قابل للتغيير)
