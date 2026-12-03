# علامة مائية Watermark

علامة مائية: طبقة مُبلَّطة تغطي المحتوى المحمي (`pointer-events:none` +
منع التحديد). وضعان: نص وصورة.

> **اختلاف المنصة (مُسجَّل)**: يستخدم هذا الطرف بشكل موحَّد شكل **تبليط
> شبكة CSS** (بنفس نهج uniapp، بلا canvas tile) — خلايا شبكة view +
> تحويل rotate للتبليط، ويحسب تحويل مواضع التبليل الدالةُ النقية
> `layoutWatermarkCells` من share core، ويُقاس حجم الحاوية عبر
> createSelectorQuery في نطاق المكوّن؛ أما أطراف الويب الثلاثة
> فتبليط خلفية canvas dataURL.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">المحتوى المحمي</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">عائلة lh-ui</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">عائلة lh-ui</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-watermark content="عائلة lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>المحتوى المحمي: تتراكم العلامة المائية فوق هذه المنطقة دون حجب التفاعل.</text>
  </view>
</lh-watermark>
```

## العلامة المائية بالصورة وملء الشاشة

`image` له الأولوية على `content`؛ و`fullscreen` يغطي منفذ العرض
(وضع fixed):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | نص العلامة المائية (أسطر متعددة مفصولة بـ `\n`)؛ يسري عندما لا يكون image ممرَّرًا | `string` | `''` |
| image | عنوان صورة العلامة المائية؛ عند تمريره له الأولوية على content | `string` | `''` |
| opacity | التعتيم الكلي (0-1) | `number` | `0.15` |
| rotate | زاوية دوران الخانة | `number` | `-22` |
| gap-x | المسافة الأفقية px | `number` | `100` |
| gap-y | المسافة العمودية px (عند عدم التمرير تأخذ gap-x) | `number` | — |
| font-size | حجم خط النص px (عند عدم التمرير يأخذ رمز watermark.fontSize) | `number` | — |
| font-color | لون النص (عند عدم التمرير يأخذ رمز color.text.primary) | `string` | — |
| z-index | مستوى طبقة العلامة المائية (عند عدم التمرير يأخذ zIndex.normal) | `number` | — |
| fullscreen | true يغطي الشاشة كاملة؛ false يتموضع مطلقًا بالنسبة لأقرب أب متموضع | `boolean` | `false` |
| disabled | إيقاف العلامة المائية (لا تُرسَم طبقة العلامة) | `boolean` | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى المحمي (تتراكم العلامة المائية فوقه) |

## إمكانية الوصول

طبقة العلامة المائية `aria-hidden="true"`؛ والعقدة الجذر `aria-role="region"`
+ `aria-label`.
