# قائمة التنقل Menu

قائمة تنقّل توفَّر للصفحات والوظائف.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">مساحة العمل</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>مكتبة المكوّنات</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">دفعة التنقل</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي (عمودي مضمَّن)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">مساحة العمل</lh-menu-item>
  <lh-sub-menu index="1" title="مكتبة المكوّنات">
    <lh-menu-item index="1-2">المكوّنات الأساسية</lh-menu-item>
    <lh-menu-item index="1-3">عرض البيانات</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">دفعة التنقل</lh-menu-item>
</lh-menu>
```

## أفقي (لوحة منزلقة)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">الصفحة الرئيسية</lh-menu-item>
  <lh-sub-menu index="components" title="المكوّنات">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

تحمل القوائم الفرعية في الحالة الأفقية / المطوية لوحتها المنزلقة عبر
`lh-root-portal` (محاذاة القياس بإطارين غير متزامنين مع computePosition
في share)، ويتولّى القناع الشفاف داخل الصفحة الإغلاق عند النقر خارجه.

## Menu.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | index العنصر النشط (متحكَّم به، يُعاد عبر `bind:update:model-value`) | string | — |
| mode | الوضع (`horizontal` / `vertical`) | string | `vertical` |
| collapse | طيّ (القوائم الفرعية تتحول إلى لوحة منزلقة) | boolean | `false` |
| default-openeds | قائمة index للقوائم الفرعية المفتوحة افتراضياً | string[] | `[]` |
| openeds | قائمة الفتح المتحكَّم بها (تُفعَّل عند عدم كونها فارغة) | string[] | `[]` |
| unique-opened | إبقاء قائمة فرعية واحدة مفتوحة فقط | boolean | `false` |

## Menu-item / Sub-menu.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| index | معرّف فريد (مطلوب) | string | — |
| title | العنوان (sub-menu) | string | — |
| disabled | تعطيل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر العنصر النشط | `{ value }` |
| select | العنصر المختار | `{ index, indexPath }` |
| update:openeds | تغيّر قائمة الفتح (الوضع المتحكَّم به) | `{ value }` |
| open / close | توسيع / طيّ القائمة الفرعية | `{ index, indexPath }` |

::: tip تأجيل مؤقت على المنصة
القائمة الفرعية المتداخلة (sub-menu داخل sub-menu) غير مدعومة مؤقتاً: لا
يستطيع relations في التطبيق الصغير التصريح بنهايتي parent و child معاً
للهدف نفسه في الوقت ذاته. توسّع التعليق (hover) في H5 فقط، وهذا الطرف
يستخدم النقر للتبديل حصراً.
:::
