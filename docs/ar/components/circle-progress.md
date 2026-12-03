# CircleProgress تقدّم دائري

عرض تقدّم دائري: دائرة المسار + قوس التقدّم + نص النسبة المئوية داخل الحلقة،
يخدم سيناريوهات مثل تقدّم المهام واستهلاك الحصص ونسبة التحميل. خالص التحكم
وبدون أحداث: التقدّم مدفوع بالكامل عبر `model-value`.

> **اختلاف المنصة (مسجَّل)**: هذا الطرف بصيغة **canvas 2d** — قوالب التطبيق
> الصغير لا تدعم SVG (صيغة SVG في share circle-progress موجّهة لأطراف web)،
> فتُرسَم دائرة المسار وقوس التقدّم مباشرة على `<canvas type="2d">` عبر
> `drawCircleTrack` / `drawCircleArc` من share core (طريقة الحصول على السياق
> مطابقة لـ lh-chart: SelectorQuery مع `.node()` + تخزين احتياطي لـ dpr)؛
> ويُغطَّى النص داخل الحلقة بعنصر view بتموضع مطلق (`lh-circle-progress__text`)
> ليبقى النص حادًا بطبيعته. ولا يستطيع wxml استدعاء الدوال، فيُحسَب النص /
> أسماء الأصناف / سمات الإتاحة مسبقًا في طبقة logic عبر
> `createLhCircleProgressViewState` ويُمرَّر مباشرة إلى القالب. أما `format`
> فهو خاصية دالة، والتطبيق الصغير لا يدعم خاصيات الدوال، **فهي غير منفَّذة على
> هذا الطرف** — ويقوم المُستخدِم بكتابة قيمة text بنفسه (مثل تحويلها إلى slot
> أو تغليف المكوّن)، والنص الافتراضي هو النسبة المئوية مقرَّبة.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="حلقة التقدّم 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="حلقة تقدّم متدرّجة 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الرسم أعلاه توضيح هيكلي فقط)</p>

## الاستخدام الأساسي

`model-value` هي نسبة مئوية بين 0 و 100 (تُضبَط القيم السالبة / الزائرة عن 100 عبر `clampPercent` في share):

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## مجموعة الألوان المتدرّجة

عند تمرير مصفوفة في `color` تُعتبر نهايتاها طرفي التدرّج (تدرّج خطي على canvas 2d باتجاه قطري):

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## الحجم / الحدّ / اللون المخصّص

`size` هو قطر الحلقة (عرض وارتفاع canvas)، و `stroke-width` هو عرض الحدّ؛
أما `track-color` فلون المسار المخصّص، وعند عدم تمريره يُستعمل اللون الاحتياطي
على الطرف (نفس مصدر رموز styles):

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## عكس اتجاه العقارب / زاوية البداية

`clockwise` افتراضيًا مع اتجاه عقارب الساعة؛ و `start-angle` يتخذ اتجاه الساعة 12 كصفر درجة، باتجاه عقارب الساعة موجبًا:

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## بدون نص

`show-text=false` يضيف المُعدِّل `--no-text` (WXSS يخفي طبقة النص):

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## شكل نهاية الحدّ

`linecap` يقبل `butt` / `round` / `square`، والافتراضي `round`:

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | نسبة التقدّم 0-100 (متحكَّم بها، تُضبَط إلى [0, 100]) | `number \| null` | `0` |
| size | حجم الحلقة px (القطر، عرض وارتفاع canvas) | `number \| null` | `120` |
| stroke-width | عرض الحدّ px | `number \| null` | `6` |
| color | لون التقدّم: لون واحد أو مصفوفة ألوان متدرّجة (طرفا المصفوفة هما طرفا التدرّج؛ عند عدم التمرير يُستعمل اللون الرئيسي الاحتياطي) | `string \| string[]` | `''` |
| track-color | لون المسار (عند عدم التمرير يُستعمل لون المسار الاحتياطي) | `string` | `''` |
| clockwise | مع اتجاه عقارب الساعة | `boolean` | `true` |
| start-angle | زاوية البداية (درجات، 0 = اتجاه الساعة 12، عقارب الساعة موجبة) | `number \| null` | `0` |
| show-text | إظهار نص النسبة المئوية الافتراضي | `boolean` | `true` |
| format | مُنسِّق النص (**التطبيق الصغير لا يدعم خاصيات الدوال، فهو غير منفَّذ على هذا الطرف**، placeholder لمواءمة العقد) | `null` | `null` |
| linecap | شكل نهاية الحدّ (butt / round / square) | `string` | `'round'` |
| label | اسم الإتاحة (عند عدم التمرير يُستعمل نص النسبة المئوية احتياطًا) | `string` | `''` |

## إمكانية الوصول

العقدة الجذر `aria-role="progressbar"` مع دلالات مجال القيم `aria-valuenow` /
`aria-valuemin=0` / `aria-valuemax=100`؛ ويوفّر `label` اسمًا قابلاً للوصول
(مثل «تقدّم الرفع»)، وعند عدم تمريره يُستعمل نص النسبة المئوية احتياطًا. ولا
يُنتج المكوّن أي أحداث.
