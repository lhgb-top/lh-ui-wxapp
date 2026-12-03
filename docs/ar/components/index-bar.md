# شريط الفهرس IndexBar

شريط فهرس بأسلوب دفتر العناوين: فهرس أحرف + تحديد موضع لمجموعات الارتكاز.
تحسبات تنشيط scroll-spy (`resolveActiveIndex`) وحسابات اللمس
(`hitIndexBar`) تستهلك جميعها المنطق النقي من
`@lh-ui/share/lib/core/index-bar/logic`. حامل التمرير على هذا المنص عبارة
عن مكوّن scroll-view يُعرَض ذاتيًا (تحديد موضع الارتكاز عبر
`scroll-into-view` + scroll-spy مدفوع بـ `bindscroll`؛ ويتم قياس الارتكازات
عبر createSelectorQuery بنطاق المكوّن).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">أحمد</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">أمين</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">باسم</div>
      <div style="padding:10px 0;">بلال</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

> **اختلاف المنصة (مُسجَّل)**: يُوحَّد تحديد موضع الارتكاز على هذا المنص عبر
> scroll-into-view، ويتم قياس الارتكازات عبر createSelectorQuery (بنطاق
> المكوّن)؛ أما تطبيقات web الثلاثة فتستخدم DOM scrollTo؛ و uniapp يستخدم
> حامل scroll-view أيضًا؛ وللمنص alipay وثائقه الخاصة.

## الاستخدام الأساسي

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## لون التمييز المخصّص

```xml
<lh-index-bar index-list="{{['أ', 'ب', 'ج']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="أ"><lh-index-bar-item>أحمد</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="ب"><lh-index-bar-item>باسم</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="ج"><lh-index-bar-item>جمال</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index-list | مصفوفة عناصر الفهرس (عند عدم التمرير افتراضي 26 عنصرًا A-Z؛ المصفوفة الفارغة تُعرض دون شريط جانبي) | `string[] \| null` | A-Z |
| sticky | تثبيت ترويسة مجموعة الارتكاز في الأعلى (مُسجَّل: يحافظ هذا المنص على مقاربة CSS) | `boolean` | `true` |
| sticky-offset-top | إزاحة التثبيت العلوي px (لاشغال شريط التنقّل) | `number` | `0` |
| highlight-color | لون تمييز الفهرس النشط (عند عدم التمرير يؤخذ رمز indexBar.highlightColor) | `string` | — |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | النقر / اللمس على عنصر فهرس الشريط الجانبي | `{ index: string }` |

## Slots

| المنفذ | الوصف | المعاملات |
| --- | --- | --- |
| default | محتوى المجموعات (أزواج lh-index-bar-group / lh-index-bar-item) | — |
| item | عرض عنصر فهرس مخصّص | `index` |

## LhIndexBarGroup Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | مفتاح فهرس المجموعة (يوازي عناصر indexList، إلزامي) | `string` | — |

## LhIndexBarItem Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| disabled | تعطيل (تباين مخفّض) | `boolean` | `false` |

## إمكانية الوصول

العقدة الجذر `aria-role="navigation"` + `aria-label="شريط الفهرس"`.
