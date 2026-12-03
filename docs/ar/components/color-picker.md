# منتقي الألوان ColorPicker

اختيار اللون: لوحة التشبّع + شريط التدرّج للصبغة / الشفافية (إرسال فوري عند
اللمس والسحب) + لوحة ألوان مسبقة + إدخال hex/rgb. تحويلات الألوان / أسماء
الأصناف كلها تسير عبر دوال share core النقية (`parseColorString` /
`formatColor` / `rgbToHsv` / `hsvToRgb` كمصدر حقيقي).

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## الشفافية / لوحة الألوان المسبقة

يفعل `show-alpha` شريط الشفافية (خلفية رقعة الشطرنج)؛ و `predefine` يستقبل
مصفوفة الألوان المسبقة (سلاسل hex / rgb، تُحلَّل عبر `parseColorString` في
share، وتُتجاوز الألوان غير الصالحة):

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## صيغة الإخراج

يدعم `format` كلًّا من `hex` (الافتراضي) و `rgb`؛ ويُرسِل حقل الإدخال داخل
اللوحة على خطوتين (زر الإنجاز في لوحة المفاتيح / فقدان التركيز)، وتعود
المدخلات غير الصالحة إلى القيمة الحالية:

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## اللمس والسحب

لوحة التشبّع / الشريط متطابقان مع فرع uniapp MP: touchstart يسجّل المحور
ويقيس مسبقًا، و touchmove يحوّل موقع `touches[0]` نسبةً إلى مستطيل المسار
ويُرسل فورًا، و touchend يُنهي الجلسة.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | اللون الحالي (سلسلة hex / rgb، والسلسلة الفارغة تعني عدم الاختيار) | string | `''` |
| format | صيغة الإخراج `hex` / `rgb` | string | `hex` |
| show-alpha | شريط الشفافية | boolean | `false` |
| predefine | لوحة الألوان المسبقة (مصفوفة سلاسل hex / rgb) | array | `[]` |
| size | الحجم `small` / `medium` / `large` | string | `medium` |
| disabled | تعطيل | boolean | `false` |
| clearable | قابل للمسح | boolean | `false` |
| placeholder | نص العنصر النائب عند عدم الاختيار | string | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر اللون (سحب فوري / عند إرسال الإدخال أو النقر على اللون) | `{ value }` |
| change | تغيّر اللون | `{ value }` |
| clear | مسح | — |
| visible-change | إظهار / إخفاء اللوح | `{ visible }` |

## تراجعات المنصة

- خلفية لوحة التشبّع هي لون صرف hsl للصبغة الحالية (نفس فرع uniapp MP؛
  التدرّج المزدوج «أبيض→لون أفقيًا، شفاف→أسود رأسيًا» لا توجد له قاعدة في
  share styles، فلا تُضاف رؤية على المنصة من تلقاء نفسها، ويُترك لـ share
  لإضافته بشكل موحّد)
- الضبط الدقيق بلوحة المفاتيح (نمط slider في APG) غير مُدخَل: لا أحداث للوحة
  المفاتيح في MP، والاعتماد على السحب / النقر على اللون / الإدخال
- سمات aria غير مُدخَلة (قناة سمات الإتاحة في MP)
