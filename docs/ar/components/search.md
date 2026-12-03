# بحث Search

مربع البحث: غلاف دلالي للبحث مُطبَّق على input (الشكل + مفتاح البحث + الإلغاء). تشغيل
بإلغاء الارتداد (تُدمج المدخلات المتعددة داخل النافذة في كتابة واحدة لـ `modelValue`)،
وتستهلك أسماء الأصناف وإظهار/إخفاء المسح كلها المنطق النقي في
`@lh-ui/share/lib/core/search/logic`؛ أما الإدخال فهو input أصلي
(`confirm-type="search"`، ويُعرَّف `bindconfirm` إلى حدث `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">اكتب كلمة مفتاحية</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

> **اختلاف المنصة (مسجَّل)**: يُعالَج مفتاح البحث عبر `confirm-type="search"` +
> `bindconfirm` الخاص بـ input الأصلي (في أطراف web الثلاثة يكون مفتاح Enter)؛
> ولا يظهر زر المسح في حالة القراءة فقط / التعطيل كذلك (اشتقاق الدوال النقية متّسق).

## الاستخدام الأساسي

```xml
<lh-search
  model-value="{{value}}"
  placeholder="اكتب كلمة مفتاحية"
  aria-label="البحث عن منتج"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## الزاوية القائمة وزر الإلغاء

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="إلغاء" bindcancel="onCancel" />
```

لا يُعرض زر الإلغاء إلا عند تمرير سلسلة غير فارغة في `cancel-text` (يشغّل حدث `cancel`
عند النقر عليه).

## التعطيل والقراءة فقط

```xml
<lh-search model-value="كلمة ثابتة" disabled="{{true}}" />
<lh-search model-value="كلمة للقراءة فقط" readonly="{{true}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | كلمة البحث (متحكَّم بها) | `string` | `''` |
| placeholder | نص العنصر النائب | `string` | `''` |
| shape | الشكل | `"round" \| "square"` | `'round'` |
| clearable | إظهار زر المسح عند وجود قيمة | `boolean` | `true` |
| disabled | تعطيل | `boolean` | `false` |
| readonly | للقراءة فقط (قابل للتركيز دون إدخال) | `boolean` | `false` |
| max-length | أقصى طول للإدخال (0 = بدون اقتطاع) | `number` | `0` |
| cancel-text | نص زر الإلغاء (دون تمرير / سلسلة فارغة = لا يُعرض) | `string` | `''` |
| aria-label | اسم إمكانية الوصول (عند عدم التمرير يُلجأ إلى placeholder / القيمة) | `string` | `''` |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| input | تغيُّر كلمة البحث (تُكتب بعد دمج الارتداد؛ مسار v-model) | `{ value }` |
| search | إرسال البحث (input أصلي confirm-type=search) | `{ value }` |
| cancel | النقر على زر الإلغاء | — |
| clear | النقر على زر المسح (تُعاد كتابة سلسلة فارغة بعد المسح) | — |
| focus | التركيز | — |
| blur | فقدان التركيز (يُدفع أي قيمة معلَّقة من الارتداد قبل فقدان التركيز) | — |

## إمكانية الوصول

العقدة الجذر `aria-role="searchbox"`، وعند عدم تمرير `aria-label` يُلجأ بالترتيب
`aria-label > placeholder > القيمة`؛ وزر المسح يحمل `aria-label="清除"` مستقلًا.
