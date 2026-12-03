# زر Button

زر العمليات الشائع، يحتفظ الوسم الأصلي `<button>` بإرسال النموذج والقدرات
المفتوحة الخاصة بـ WeChat.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">الزر الرئيسي</button>
    <button class="lh-button lh-button--success lh-button--medium">نجاح</button>
    <button class="lh-button lh-button--warning lh-button--medium">تحذير</button>
    <button class="lh-button lh-button--danger lh-button--medium">خطر</button>
    <button class="lh-button lh-button--default lh-button--medium">زر افتراضي</button>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-button type="primary">الزر الرئيسي</lh-button>
<lh-button type="success">نجاح</lh-button>
<lh-button type="warning">تحذير</lh-button>
<lh-button type="danger">خطر</lh-button>
```

## التعطيل والتحميل

```xml
<lh-button disabled>معطّل</lh-button>
<lh-button loading>جارٍ التحميل</lh-button>
```

## كتلي / زاوية دائرية / دائري / بسيط

```xml
<lh-button block>زر كتلي</lh-button>
<lh-button round>زاوية دائرية</lh-button>
<lh-button circle>دائري</lh-button>
<lh-button plain>بسيط</lh-button>
```

## القدرات المفتوحة الخاصة بـ WeChat

`open-type` يُمرَّر عبر الوسم `<button>` المدمج (getUserInfo / getPhoneNumber /
share وغيرها)، ويُستلم ردّ الاستدعاء عبر `bind:opentypeevent` مع الـ detail
الأصلي:

```xml
<lh-button open-type="getuserinfo" bind:opentypeevent="onOpenType">الحصول على معلومات المستخدم</lh-button>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | النوع (default / primary / success / warning / danger / info) | string | `default` |
| size | الحجم (mini / small / medium / large / x-large) | string | التكوين العام أو `medium` |
| plain | زر بسيط | boolean | `false` |
| block | تخطيط كتلي | boolean | `false` |
| round | زاوية دائرية | boolean | `false` |
| circle | دائري | boolean | `false` |
| loading | حالة التحميل | boolean | `false` |
| disabled | معطّل | boolean | `false` |
| open-type | القدرات المفتوحة الخاصة بـ WeChat (تمريرها إلى الزر المدمج) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى الزر (النص) |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:click | النقر (لا يُطلَق عند التعطيل / التحميل) | — |
| bind:opentypeevent | ردّ القدرات المفتوحة الخاصة بـ WeChat | detail الحدث الأصلي |
