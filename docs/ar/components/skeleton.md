# هيكل Skeleton

عناصر رسومية نائبة تُعرض قبل جهوزية البيانات (أسطر نص / صورة ملف شخصي / كتل مخصّصة)،
وتُستبدل بالمحتوى الحقيقي عند جهوزيتها.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

عندما يكون `loading` بقيمة `false` تُعرض الفتحة الافتراضية (المحتوى الحقيقي):

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>محتوى حقيقي</view>
</lh-skeleton>
```

## عنصر صورة الملف الشخصي والحركة

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## كتل العنصر النائب المستقلّة

يمكن استخدام `lh-skeleton-item` مستقلًا عن الحاوية وتجميعه حسب الحاجة (العرض/الارتفاع
مضمَّن يدويًا):

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| loading | هل يُعرض الهيكل (false يُعرض الفتحة الافتراضية) | boolean | `true` |
| rows | عدد أسطر النص (يُقصَّر الصف الأخير تلقائيًا إلى 60%) | number | `3` |
| avatar | إظهار عنصر صورة الملف الشخصي | boolean | `false` |
| animated | تفعيل حركة shimmer | boolean | `true` |

## Skeleton-item.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| variant | شكل كتلة العنصر النائب (`text` / `rect` / `circle`) | string | `text` |
| animated | تفعيل حركة shimmer | boolean | `true` |
