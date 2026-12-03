# تقويم Calendar

شبكة من 7 أعمدة مرسومة بالكامل بواسطة view (42 خانة مقسّمة حسب الأسابيع،
المصدر الحقيقي `generateCalendarDays` في share)، وتقليب الشهور عبر
`shiftCalendarMonth`. ثلاثة أوضاع اختيار: مفرد / فترة (نقرتان تحدّدان البداية
والنهاية) / متعدد؛ وصيغة input هي مشغّل + لوحة داخلية قابلة للطي.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">نوفمبر 2026</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">الأحد</span>
            <span class="lh-calendar__weekday">الاثنين</span>
            <span class="lh-calendar__weekday">الثلاثاء</span>
            <span class="lh-calendar__weekday">الأربعاء</span>
            <span class="lh-calendar__weekday">الخميس</span>
            <span class="lh-calendar__weekday">الجمعة</span>
            <span class="lh-calendar__weekday">السبت</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | الاختيار الحالي (مفرد Date / ومع range و multiple يكون Date[]؛ إنّ ربط wxml يُسلِّخ Date، فيُحلِّلها المكوّن باحتمال داخلي: `Date` / طابع زمني رقمي / سلسلة `yyyy-MM-dd`[` HH:mm`]،
راجع تراجعات الجهاز؛ ويُصرَّح عن الخاصية في properties بـ `type: null` لأي نوع) | Date \| number \| string \| Date[] | `null` |
| selection | وضع الاختيار `single` / `range` / `multiple` | string | `single` |
| range | قيد نطاق التواريخ القابلة للاختيار (التواريخ خارج النطاق معطّلة) | array | `null` |
| mode | هيئة العرض `panel` ثابت / `input` يتم التوسيع بالنقر | string | `panel` |
| panels | عدد لوحات الشهور المعروضة في الوقت نفسه | number | `1` |
| placeholder | النص النائب لصيغة input | string | `''` |
| close-on-select | ما إذا كانت اللوحة تُطوى تلقائيًا بعد الاختيار في صيغة input | boolean | `true` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر الاختيار | `{ value }` |
| change | تغيّر الاختيار | `{ value }` |

## تراجعات الجهاز

- المنافذ المُسمّاة `header` / `cell` غير مُدمجة (لا توجد منافذ نطاقية في MP)
- التنقّل بلوحة المفاتيح غير مُدمج (لا توجد أحداث لوحة مفاتيح في MP)؛
  والنصوص ثابتة بالصينية
- معايير تسامح `model-value`: إن ربط البيانات في wxml يُسلِّخ `Date`
  (طابع زمني / سلسلة `yyyy-MM-dd`)، ويُحلِّلها المكوّن باحتمال داخلي
  (`Date` / طابع زمني رقمي / سلسلة `yyyy-MM-dd`[` HH:mm`])، وتُحتاط القيم
  غير المتعرَّف عليها بالرجوع إلى مرساة «اليوم» (بما يتوافق مع الموقف
  المُحتاط P-08 لـ date-picker)؛ وحالة الاختيار ونص العرض يمرّان عبر هذا
  التحليل أيضًا، وعلى المستخدم تحويل الأشكال الأخرى من التسليخ إلى إحدى
  الأشكال الثلاثة السابقة بنفسه
