# شريط علامات التبويب السفلي Tabbar

تنقّل سفلي على مستوى التطبيق: سلسلة عناصر تبويب يحرّكها `items` (أيقونة +
نص + شارة / نقطة)، والعنصر النشط مُحكَم (`model-value` مع clamp عند تجاوز
المدى). `fixed` افتراضي `true` (z-index 1050، أعلى من navbar وأقل من
floating-panel)، و`placeholder` افتراضي `true` لاحتلال المسافة ومنع
الانهيار، و`safe-area-inset-bottom` افتراضي `true` لترك مساحة الأمان
السفلية. لا يدمج التنقل بالمسار: عند التبديل يُطلَق `select` +
`update:model-value`، وعلى المستخدم استدعاء `wx.switchTab` وغيرها داخل
ردّ الاتصال.

> **اختلاف المنصة (مُسجَّل)**: تُرسَم الأيقونات كفئات رموز iconfont (قوالب
> المنصة الصغيرة لا تدعم SVG، بنفس نهج lh-icon)؛ وأيقونة الحالة النشطة
> `activeIcon` ترجع افتراضيًا إلى `icon`؛ وتُطبَّق هندسة العنصر النائب على
> هذا الطرف (عرض `.lh-tabbar__placeholder` بارتفاع 50px مساوٍ لقيمة رمز
> share styles).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>الرئيسية</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>اكتشف</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>الرسائل</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>حسابي</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الشارة والنقطة في مواضع مطلقة)</p>

## الاستخدام الأساسي

`items` قائمة عناصر التبويب، و`model-value` فهرس العنصر النشط (مُحكَم،
مع clamp عند تجاوز المدى):

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'الرئيسية', icon: 'home' },
      { text: 'اكتشف', icon: 'find', activeIcon: 'find-fill' },
      { text: 'الرسائل', icon: 'message', dot: true },
      { text: 'حسابي', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('تم التبديل إلى', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## الشارة والنقطة

`badge` شارة رقمية (`>99` تُعرَض `99+`)، و`dot` تنبيه بنقطة؛ عند تمريرهما
معًا يكون `badge` له الأولوية:

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'الرسائل', icon: 'message', badge: 120 },
    { text: 'النشاط', icon: 'find', dot: true },
  ]}}"
/>
```

## العناصر المعطّلة

العنصر `disabled` يُرمَّد ولا يتفاعل مع النقر (لا يُطلِق `select`):

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'الرئيسية', icon: 'home' },
    { text: 'معطّل', icon: 'user', disabled: true },
  ]}}"
/>
```

## الوضع غير المثبَّت

عند `fixed="{{false}}"` يُرسَم ضمن تدفق المستند (بدون عنصر نائب)؛ ويتحكم
`safe-area-inset-bottom` في مساحة الأمان السفلية:

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | فهرس العنصر النشط (مُحكَم، مع clamp عند تجاوز المدى) | number | `0` |
| items | قائمة عناصر التبويب (انظر الجدول التالي) | array | `[]` |
| fixed | تثبيت في الأسفل | boolean | `true` |
| placeholder | احتلال المسافة عند fixed لمنع الانهيار | boolean | `true` |
| safe-area-inset-bottom | مساحة الأمان السفلية | boolean | `true` |

### حقول items

| الحقل | الوصف | النوع |
| --- | --- | --- |
| text | نص عنصر التبويب | string |
| icon | اسم الأيقونة (اسم رمز iconfont) | string |
| activeIcon | اسم أيقونة الحالة النشطة (افتراضيًا يُستخدَم icon) | string |
| dot | تنبيه بنقطة (متنافٍ مع badge، وbadge له الأولوية) | boolean |
| badge | شارة رقمية (`>99` تُعرَض `99+`؛ وعند true تُعرَض نقطة) | number / true |
| disabled | تعطيل العنصر (مُرمَّد وغير قابل للنقر) | boolean |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | تبديل التبويب (العناصر المعطّلة والتنشيط المتكرر لا يُطلِقانه) | `{ index, item }` |
| update:model-value | تغيّر الفهرس النشط (قناة مُحكَمة) | `{ value }` |
