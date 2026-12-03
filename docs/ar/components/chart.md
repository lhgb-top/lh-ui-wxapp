# مخطط Chart

مكوّن رسوم بيانية خفيف: خمسة أنماط في واحد (خطي / مساحي / أعمدة / دائري / حلقي)،
مرسوم يدويًا على canvas 2d دون أي اعتماد على مكتبة رسوم خارجية. حساب المقاييس
والهندسة واكتشاف الإصابات كلها تسير عبر الدوال النقية في share
(`core/chart`)، فيمكن لأطراف web مستقبلًا رسم نفس الهندسة كـ SVG مباشرة.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الرسم أعلاه توضيح هيكلي فقط)</p>

## الاستخدام الأساسي

يبدّل `type` نوع الرسم البياني، و `data` بنية `{ labels, series }` (بنية uCharts المتطابقة):

```xml
<!-- خطي -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- أعمدة (stack مكدس) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- مساحي -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- دائري -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- حلقي (أو pie مع inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'],
      series: [
        { name: 'الزيارات', data: [120, 200, 150, 80] },
        { name: 'الطلبات', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['الخزف الأزرق', 'أخضر الصنوبر', 'الأصفر العشبي', 'الزنجفر'],
      series: [{ name: 'نسبة الحرف', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## تنعيم الخط

يستخدم `smooth` منحنى بيزير التكعيبي الرتيب (Fritsch–Carlson، فالبيانات الرتيبة لا تتجاوز القيم):

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## التكديس

يجعل `stack` الأعمدة / المساحات تتكدس حسب الفئة (تُحتسب القيم السالبة كصفر داخل التكديس؛ للمقارنة بين الموجب والسالب استخدم النمط المجموع):

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## الرسم الحلقي

`type="donut"` (نصف القطر الداخلي الافتراضي 0.6)، أو `type="pie"` مع `inner-radius` (نسبة 0-1):

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## التفاعل

- **تلميح اللمس**: لمس / سحب الرسم البياني يصيب نقطة بيانات فتنبثق طبقة تلميح WXSS؛
  ويعرض مخطط الأعمدة قيمة السلسلة الواحدة، أما الخطي فيعرض جميع السلاسل حسب
  الفئة (بمنوال الخط المتقاطع)، ويعرض الدائري قيمة القطاع ونسبته. وعند رفع
  الإصبع يُطلَق الحدث `select` (`detail: { label, seriesName, value, x, y }`).
- **الوسم**: النقر على عنصر الوسم يبدّل إظهار / إخفاء السلسلة (أعمدة / خطي) أو
  القطاع (دائري) مع إعادة الرسم تلقائيًا.
- **حركة الدخول**: يتحكم `animated` في نمو الأعمدة / رسم الخط / مسح القطاعات
  (canvas requestAnimationFrame، 450ms).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## حالة البيانات الفارغة

عند غياب السلاسل أو فراغ جميع البيانات يُعرض نص مُعلِّم (`empty-text` الافتراضي «لا توجد بيانات»):

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="لا توجد بيانات إحصائية"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | نوع الرسم (`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | البيانات (`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | ارتفاع اللوحة (px، والعرض يتبع الحاوية) | number | `320` |
| animated | حركة الدخول | boolean | `true` |
| show-legend | إظهار الوسم (قابل للنقر لتبديل الإظهار / الإخفاء) | boolean | `true` |
| show-tooltip | طبقة التلميح عند اللمس | boolean | `true` |
| smooth | تنعيم الخط في مخطط line | boolean | `false` |
| stack | نمط التكديس لـ bar / area | boolean | `false` |
| inner-radius | نسبة نصف القطر الداخلي لـ pie (0 مصمت / 0.6 حلقي؛ donut افتراضته 0.6 ويُؤخذ الأصغر مع هذه الخاصية) | number | `0` |
| empty-text | نص حالة البيانات الفارغة | string | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | يُطلَق عند رفع الإصبع بعد إصابة نقطة بيانات باللمس | `{ label, seriesName, value, x, y }` |

::: tip ملاحظات المنصة
- قوالب التطبيق الصغير لا تدعم SVG: مصدر أنماط chart في share موجّه لشكل SVG
  على web، وهذا الطرف يستهلك نفس الهندسة عبر `<canvas type="2d">` + Path2D
  (متساوي عبر الأطراف).
- لا يستطيع canvas قراءة متغيّرات CSS مباشرة: تُحلَّل ألوان السمة (الفاتح /
  الداكن / الإعدادات المسبقة) عبر computedStyle لعرض مخفي تحقيقي إلى ألوان
  محددة، وعند فشل التحليل يُرجَع إلى لوحة ألوان من نفس المصدر.
- رمز زاوية العمود `--lh-chart-bar-radius` لا يشارك في رسم canvas في v1
  (زوايا الأعمدة قائمة).
- في محرّك Skyline يحتاج دعم canvas 2d إلى اختبار على جهاز حقيقي؛ ويُوصى
  باستخدام وضع WebView.
:::
