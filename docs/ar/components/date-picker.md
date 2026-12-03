# منتقي التاريخ DatePicker

اختيار التاريخ: اللوحة مرسومة ذاتيًا بثلاث عروض view (شبكة أيام في 7
أعمدة ⇄ 12 خانة للشهور ⇄ 12 خانة للسنوات، والنقر على العنوان ينزل مستوىً
مستوىً)، تحملها `lh-root-portal` + قياس بإطارين + قناع شفاف داخل الصفحة.
توليد التقويم / التنسيق عبر دوال share core النقية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">إلى</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">تاريخ الانتهاء</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">نوفمبر 2026</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">الأحد</span>
        <span class="lh-date-picker-panel__weekday">الاثنين</span>
        <span class="lh-date-picker-panel__weekday">الثلاثاء</span>
        <span class="lh-date-picker-panel__weekday">الأربعاء</span>
        <span class="lh-date-picker-panel__weekday">الخميس</span>
        <span class="lh-date-picker-panel__weekday">الجمعة</span>
        <span class="lh-date-picker-panel__weekday">السبت</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">اليوم</span>
        <span class="lh-date-picker-panel__btn">تأكيد</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

الإرسال على خطوتين: الاختيار داخل اللوحة يُخزَّن مؤقتًا، ولا يُرسَل إلا عند
النقر على «تأكيد» (موافق لـ plus / uniapp)؛ وضعا الشهر / السنة ينتقيان
ويُغلقان عند النقر مباشرة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المربوطة (Date / ثنائي المجال / null) | Date \| Date[] \| null | `null` |
| mode | الوضع `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | الحجم | string | `''` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `true` |
| placeholder | العنصر النائب (عند عدم التمرير يُولَّد وفق format) | string | `''` |
| format | صيغة العرض (`yyyy` / `MM` / `dd` رموز ثابتة العرض) | string | `yyyy-MM-dd` |
| readonly | للقراءة فقط | boolean | `false` |
| range-separator | فاصل المجال | string | `至` |

## تراجعات المنصة

- يتوافق `datetime` / `range` مع سجل العائلة P-08 كاحتياطي للنوع فقط (يُؤكَّد
  عدم الكتابة فوقه عند تمرير قيمة مجال من الخارج)؛ و `cellClassName` /
  `disabledDate` / `minDate` / `maxDate` هي props من نوع دالة / Date، ولا
  يمكن تمريرها عبر properties، فهي غير مُدخَلة
- التنقّل بلوحة المفاتيح غير مُدخَل (لا أحداث للوحة المفاتيح في MP)؛ ونصوص
  الشريط السفلي تأتي من share locales (`datepicker.today` /
  `datepicker.confirm`)، وتُبدَّل عبر `<lh-config-provider locale="en-US">`
  أو `setLhConfig({ locale })`، وعند عدم مطابقة اللغة يُرجَع الاحتياطي الصيني
