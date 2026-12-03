# قائمة افتراضية VirtualList

قائمة افتراضية بارتفاع ثابت: `scroll-view` يحمل منفذ التمرير + يجسم
phantom يملأ الارتفاع الإجمالي + نافذة translateY لفتح النافذة
(`computeRange` من share هو المصدر الأصلي). `item-size` تصريحي بارتفاع
ثابت (وضع الارتفاع الديناميكي غير مُدخَل على الطرف، انظر التراجعات).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">عنصر 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">عنصر 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">عنصر 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">عنصر 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'عنصر القائمة ' + (i + 1),
    })),
  },
})
```

نص العنصر يأخذ الحقل `text` من عنصر data (مع احتياطي `String(item)`).

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | مصدر البيانات (يأخذ نص العنصر الحقل text، احتياطي String(item)) | array | `[]` |
| height | ارتفاع الحاوية (الرقم يعني px) | number \| string | `300` |
| item-size | ارتفاع العنصر في الوضع ثابت الارتفاع | number | `40` |
| overscan | عدد العناصر الإضافية المعروضة مسبقًا | number | `2` |

## تراجعات المنصة

- الارتفاع الديناميكي لـ `itemSize` غير مُدخَل: الدوال لا يمكن تمريرها
  عبر properties، وعلى الطرف يُدعَم `item-size` التصريحي الثابت فقط (لا
  ResizeObserver في MP، بنفس نهج فرع uniapp MP)
- تخصيص قالب العنصر عبر المنفذ default غير مُدخَل: لا تملك MP منافذ
  مُحدَّدة النطاق، فلا يمكن الوصول إلى بيانات index / item داخل العنصر،
  ونص العنصر يأخذ الحقل text
