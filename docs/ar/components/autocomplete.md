# الإكمال التلقائي Autocomplete

حقل إدخال يطابق الاقتراحات عند الكتابة: التصفية عبر دوال share core النقية
(`filterSuggestions` المصدر الحقيقي)؛ لوحة الاقتراحات تحملها `lh-root-portal`
+ القياس بإطارين + طبقة تغطية شفافة داخل الصفحة.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="الحبر" placeholder="أدخل كلمة مفتاحية">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">نمط الحبر</div>
    <div class="lh-autocomplete__option">فن الحبر</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="أدخل كلمة مفتاحية"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'نمط الحبر', value: 'ink' },
      { label: 'مناظر الجبال الخضراء', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('القيمة المرسلة للمختار:', event.detail?.value)
  },
})
```

عقد share: `label` هو نص العرض وإعادة تعبئة الإدخال، و`value` هو قيمة الإرسال —
بعد الاختيار يُعاد تعبئة حقل الإدخال بـ label، بينما يرسل `model-value` /
`change` القيمة value، ويحمل `select` الاثنين معًا.

## معايير التصفية

عند إيقاف `case-sensitive` لا يكون التطابق حساسًا لحالة الأحرف؛ وعند تفعيل
`trim` تُزال الفراغات البيضاء من طرفي نص الاستعلام قبل التصفية (المصدر
الحقيقي `filterSuggestions` في share). نص الاستعلام الفارغ يُرجِع جميع الخيارات.

## التوسيع عند التركيز

عندما يكون `open-on-focus` مفعّلًا (افتراضيًا) تتوسع لوحة الاقتراحات بمجرد
التركيز؛ وعند إيقافه لا تتوسع إلا عند الكتابة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة الحالية (أثناء الإدخال هي نص الاستعلام؛ وبعد الاختيار قيمة الخيار) | string | `''` |
| options | الخيارات (label للعرض وإعادة التعبئة، value للإرسال؛ ويمكن تعطيلها) | array | `[]` |
| case-sensitive | تصفية حساسة لحالة الأحرف | boolean | `false` |
| trim | إزالة فراغات طرفي نص الاستعلام قبل التصفية | boolean | `true` |
| placeholder | عنصر نائب | string | `''` |
| disabled | معطّل | boolean | `false` |
| open-on-focus | توسيع لوحة الاقتراحات عند التركيز | boolean | `true` |
| placement | جهة الانبثاق | string | `bottom` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر القيمة (يُطلَق بمجرد الكتابة؛ وعند الاختيار يُرسل value) | `{ value }` |
| change | تغيّر القيمة | `{ value }` |
| select | اختيار اقتراح | `{ value, option }` |
| visible-change | إظهار اللوحة وإخفاؤها | `{ visible }` |

## تراجعات الجهاز

- التنقّل بلوحة المفاتيح (تمرير التظليل لأعلى/أسفل / Esc / Enter للاختيار)
  غير مُدمج: مدخل MP لا يحمل أحداث لوحة المفاتيح، والنقر على خيار يعني اختياره
- تتبّع التظليل لحركة الإيماءة غير مُدمج؛ وخصائص aria غير مُدمجة (قناة خصائص
  الوصول في MP)
- الـ prop الدالّي `fetch-suggestions` غير مُدمج: التصفية تمر جميعها بقائمة
  options الثابتة + `filterSuggestions` في share
- طبقة التغطية الشفافة داخل الصفحة `__mask` وحاوية تمرير قائمة الاقتراحات
  `__options` هي رقع وقت البناء (في uniapp مكتوبة ضمن الأنماط السطرية في SFC،
  راجع تسجيل الخط الأحمر 2 في AGENTS.md)
