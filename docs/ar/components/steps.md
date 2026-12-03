# خطوات Steps

شريط تنقّل يوجّه المستخدم لإكمال المهمة وفق العملية.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">إدخال المعلومات</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">تأكيد المعلومات</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">اكتمال الدفع</view></div></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="إدخال المعلومات" description="الحقول الإلزامية"></lh-step>
  <lh-step title="تأكيد المعلومات" description="مراجعة الطلب"></lh-step>
  <lh-step title="اكتمال الدفع" description="بانتظار الشحن"></lh-step>
</lh-steps>
```

يُزال خط اتصال العنصر الأخير في الصف عند التفاف الاتجاه الأفقي عبر `--line-last`
(يُبلِّغ كل عنصر فرعي عن قياسه ذاتيًا، ويتحوّل عند فشل القياس إلى عدم الإرفاق).

## الاتجاه العمودي

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="إنشاء المشروع" description="2026-11-03"></lh-step>
  <lh-step title="تسليم النسخة الأولى" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| current | رقم الخطوة الحالية (يبدأ من 0) | number | `0` |
| direction | الاتجاه (`horizontal` / `vertical`) | string | `horizontal` |
| clickable | إمكانية النقر على الخطوات للتبديل | boolean | `false` |
| status | تجاوز حالة الخطوة الحالية (`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان | string | — |
| description | نص الوصف | string | — |
| icon | أيقونة مخصّصة (رمز نصي؛ الافتراضي `✓` / `✕` / الرقم التسلسلي) | string | — |

## Steps.events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:current | يُعاد عند التبديل القابل للنقر | `{ value }` |
| change | يُطلَق عند التبديل القابل للنقر | `{ current }` |
