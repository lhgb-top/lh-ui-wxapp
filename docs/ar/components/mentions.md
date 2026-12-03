# إشارات Mentions

حقل إدخال الإشارات @: سياق الإشارة / تصفية المرشحين / إعادة كتابة الاختيار،
كلها تمرّ عبر دوال share core النقية (المصادر الأصلية `getMentionContext` /
`insertMention` / `filterMentionOptions`).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="يرجى @زانغ سان المراجعة">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">زانغ سان</div>
    <div class="lh-mentions__option lh-mentions__option--selected">لي سي</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">تشاو ليو (معطّل)</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="اكتب @ لاستدعاء قائمة الأعضاء"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: 'زانغ سان', value: 'zhangsan' },
      { label: 'لي سي', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('تم الاختيار: ', event.detail?.option)
  },
})
```

عند إدخال `@` في نهاية النص يظهر لوحة المرشحين؛ والاستمرار في الكتابة
يُصفّي المرشحين. عقد share: ما يُعاد كتابته في النص هو
`prefix + label + مسافة` (شكل مقروء `@زانغ سان`)، أمّا المعرف الآلي
`value` فيُمرَّر عبر حدث `select`.

## متعدد الأسطر

عند تفعيل `multiline` يكون حقل الإدخال على شكل textarea:

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | النص الحالي (يشمل مقاطع @) | string | `''` |
| options | الأعضاء المرشحون (label للعرض وإعادة الكتابة، value معرف آلي؛ يمكن disabled) | array | `[]` |
| prefix | محرف التشغيل | string | `@` |
| placeholder | عنصر نائب | string | `''` |
| disabled | تعطيل | boolean | `false` |
| multiline | متعدد الأسطر (شكل textarea) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر النص | `{ value }` |
| change | تغيّر النص | `{ value }` |
| select | اختيار عضو مرشح | `{ option }` |
| visible-change | إظهار/إخفاء اللوحة | `{ visible }` |

## تراجعات المنصة

- لا يمكن قراءة موضع المؤشر: لا يحمل bindinput الخاص بـ `<input>` في MP
  موضع المؤشر، ويُعتبر المؤشر دائمًا في نهاية النص — لا يُدعَم سوى شكل
  «تشغيل @ في نهاية النص»، ولا يُدعَم تشغيل @ في موضع وسطي من المؤشر
  (نفس نهج فرع uniapp MP)
- الملاحة بلوحة المفاتيح غير مُدخَلة (لا أحداث لوحة مفاتيح في MP)؛ خصائص
  aria غير مُدخَلة (قناة خصائص إمكانية الوصول في MP)
- القناع الشفاف داخل الصفحة `__mask` وحاوية تمرير قائمة الاقتراحات
  `__options` هما رقعة بناء (كُتبت في uniapp ضمن الأنماط المضمَّنة في SFC،
  انظر التسجيل في الخط الأحمر 2 من AGENTS.md)
