# منتقي الوقت TimePicker

اختيار الوقت: ثلاثة أعمدة للساعات / الدقائق / الثواني من `scroll-view`
(يُرسَم عمود الثواني فقط عندما يحتوي `format` على `ss`)، ويتموضع
`scroll-into-view` كمرساة عند العنصر المختار حاليًا؛ يحمله `lh-root-portal`
+ قياس بإطارين + قناع شفاف داخل الصفحة. توليد الأعمدة / التنسيق / فحص
الصلاحية كلها عبر دوال share core النقية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">ساعة</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">دقيقة</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">ثانية</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">تأكيد</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

الإرسال على خطوتين: الاختيار داخل العمود يُخزَّن مباشرة (دون إغلاق
اللوحة)، ويُرسَل عند النقر على «تأكيد».

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المربوطة (Date؛ null يعني عدم الاختيار) | Date \| null | `null` |
| size | الحجم | string | `''` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `true` |
| placeholder | العنصر النائب (عند عدم التمرير يُولَّد وفق format) | string | `''` |
| format | صيغة الوقت (لا يُعرَض عمود الثواني إلا باحتوائها ss) | string | `HH:mm:ss` |
| readonly | للقراءة فقط | boolean | `false` |
| start | ساعة البداية (تُحسَب تقاطعًا مع المجال 0~23) | number | `0` |
| end | ساعة النهاية | number | `24` |
| step-hour | خطوة عمود الساعات | number | `1` |
| step-minute | خطوة عمود الدقائق | number | `1` |
| step-second | خطوة عمود الثواني | number | `1` |

## تراجعات المنصة

- `arrowControl` للخطو بالأسهم والتنقّل بلوحة المفاتيح غير مُدخَل (لا
  أحداث للوحة المفاتيح في MP؛ ويُترَك التمرير للتمرير الأصلي في
  scroll-view)
- `disabledHours` / `disabledMinutes` / `disabledSeconds` هي props من
  نوع دالة، ولا يمكن تمريرها عبر properties، فهي غير مُدخَلة (ويظل مجال
  الساعات `start` / `end` ساريًا)
- نصوص الشريط السفلي تأتي من share locales (`timepicker.now` /
  `timepicker.confirm`)، وتُبدَّل عبر `<lh-config-provider locale="en-US">`
  أو `setLhConfig({ locale })`، وعند عدم مطابقة اللغة يُرجَع الاحتياطي
  الصيني
