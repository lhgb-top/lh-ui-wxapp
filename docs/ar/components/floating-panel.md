# لوحة عائمة FloatingPanel

لوحة عائمة سفلية: يلتصق ارتفاعها بدرجات ارتكاز، ويتبع السحب مقبض الرأس
(أو منطقة المحتوى بالكامل) اليد، وعند الإفلات تلتحق بأقرب درجة. تخدم
سيناريوهات لوحات التصفية وتفاصيل التكميل والإجراءات السفلية.

> **اختلاف المنصة (مُسجَّل)**: `position: fixed` للعقدة الجذر يوفّره share
> styles عبر `.lh-floating-panel` (bottom: 0 و left/right: 0)، ويحمل
> الارتفاعَ نمطٌ مضمّن (px درجة الارتكاز)؛ وأثناء السحب يُضاف `--dragging`
> لإيقاف انتقال الارتفاع عن متابعة اليد (انتقال share styles مفوّض إلى مفتاح
> حالة السحب المدفوع بـ JS). التطبيق الصغير لديه أحداث touch فقط (لا pointer)،
> فيحوّل `touches[0].clientY` عبر دالة share `computeDragHeight` إلى ارتفاع
> اللوحة؛ و wxml لا يستطيع استدعاء الدوال، لذا تُحسَب ارتفاعات الدرجات /
> أسماء الأصناف / labels إمكانية الوصول مسبقًا في طبقة logic عبر
> `createLhFloatingPanelViewState` وتُمرَّر مباشرة إلى القالب. ارتفاع إطار
> العرض مأخوذ من `wx.getWindowInfo().windowHeight` (باحتياط
> `getSystemInfoSync`)، والتحكّم مقدَّم: يتسبّب تغيّر `model-value` في إعادة
> حساب ارتفاع اللوحة.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">محتوى الصفحة</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>الدرجة 0 · الارتفاع 60px (درجة الارتكاز الافتراضية [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">السحب لأعلى يرفع · السحب لأسفل يخفض · الإفلات يلتصق بأقرب درجة</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الرسم أعلاه توضيح بنيوي فقط)</p>

## الاستخدام الأساسي

درجة الارتكاز الافتراضية `[60, '40%']` (تُحوَّل 40% إلى px وفق ارتفاع إطار
العرض)، ويتحكّم `model-value` في درجة الارتكاز الحالية (مُتحكَّم بها، افتراضي 0).
يتبع سحب مقبض الرأس اليد، وعند الإفلات تلتحق اللوحة بأقرب درجة وتبث
`change` / `heightChange`:

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>المحتوى</view>
</lh-floating-panel>
```

## درجات الارتكاز المخصّصة

`anchors` مصفوفة من قيم px أو سلاسل 'نسبة مئوية' (تُحوَّل وفق ارتفاع إطار
العرض)، مرتّبة تصاعديًا ومُزالة التكرار؛ المصفوفة الفارغة ترجع إلى الافتراضي
`[60, '40%']`:

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` هو محتوى اللوحة؛ و`header` يستبدل المقبض الافتراضي (عند عدم تمريره
يُعرض `lh-floating-panel__handle`):

```xml
<lh-floating-panel>
  <view slot="header">اسحب من هنا</view>
  <view>المحتوى</view>
</lh-floating-panel>
```

## السحب من الرأس فقط

عند `content-draggable=false` تكون منطقة المحتوى حاوية تمرير صرفة، ويقتصر
السحب على مقبض الرأس:

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## المنطقة الآمنة والتعطيل

`safe-area-inset-bottom` (افتراضي true) يضيف مساحة `--safe-area` سفلية؛
و`disabled` يُعطّل السحب (تُثبَّت اللوحة عند الدرجة الحالية):

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| `update:model-value` | إعادة كتابة درجة الارتكاز المُتحكَّم بها بعد الإفلات والالتصاق | `{ value: index }` |
| `change` | تغيّر درجة الارتكاز (ينتج عند الإفلات) | `{ index }` |
| `heightChange` | تغيّر ارتفاع اللوحة (ينتج عند الإفلات) | `{ height }` |

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| anchors | مصفوفة ارتفاعات الارتكاز (قيم px أو 'نسبة مئوية'؛ الفارغة ترجع إلى الافتراضي `[60, '40%']`) | `Array<number \| string>` | `[]` |
| model-value | فهرس درجة الارتكاز الحالية (مُتحكَّم به، يُحجَز عند تجاوز النطاق) | `number \| null` | `0` |
| content-draggable | منطقة المحتوى قابلة للسحب (عند false يقتصر الأمر على الرأس) | `boolean` | `true` |
| safe-area-inset-bottom | مساحة آمنة سفلية | `boolean` | `true` |
| disabled | تعطيل السحب | `boolean` | `false` |

## إمكانية الوصول

العقدة الجذر `aria-role="region"` + `aria-label` (احتياطي: «لوحة عائمة، الدرجة i / N»).
