# مسار التنقل Breadcrumb

يعرض مسار الصفحة الحالية، ويتيح العودة سريعًا إلى أي مستوى سابق.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">الصفحة الرئيسية</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">المكوّنات</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">مسار التنقل</span></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">الصفحة الرئيسية</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">المكوّنات</lh-breadcrumb-item>
  <lh-breadcrumb-item>مسار التنقل</lh-breadcrumb-item>
</lh-breadcrumb>
```

عندما يكون `to` غير فارغ وليس العنصر الأخير يُعرض كرابط قابل للنقر،
وينتقل النقر عبر `wx.navigateTo`.

## الطيّ

يتحكّم `max-items` في الحد الأقصى للعناصر المعروضة (عند تجاوزه تُطوى
العناصر الوسطى ويُعرض زر علامة الحذف، وعند النقر يتم التوسيع):

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>المستوى الأول</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>المستوى السادس (الحالي)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| separator | الفاصل | string | `/` |
| max-items | الحد الأقصى للعناصر المعروضة (`< 2` لا يُطوي) | number | `0` |

## Breadcrumb-item.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| to | مسار صفحة الانتقال (يبدأ بـ `/`؛ ويُعرض رابطًا إذا لم يكن العنصر الأخير) | string | — |

## Breadcrumb-item.slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى العنصر |
