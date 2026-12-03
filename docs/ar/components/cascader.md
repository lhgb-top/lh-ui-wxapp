# اختيار متسلسل Cascader

اختيار متسلسل: كل عمود عبارة عن `scroll-view` (لا يدعم view في MP التمرير
عند التجاوز بشكل موثوق)، ويُدار مسار التوسيع بواسطة `expandedValues`
الداخلي؛ وعند `filterable` تكون الطبقة المنبثقة قائمة نتائج بحث. وتسير نصوص
المسار / البحث / استعادة المسار جميعها عبر دوال share core النقية.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">الصين / قوانغدونغ / شنتشن</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">الصين / قوانغدونغ</span>
      <span class="lh-cascader__tag">الصين / تشجيانغ</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: 'تشجيانغ',
        children: [{ value: 'hangzhou', label: 'هانغتشو', children: [{ value: 'xihu', label: 'بحيرة شيخو' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | القيمة المرتبطة (مع emit-path تكون مصفوفة المسار) | array | `[]` |
| options | البيانات المتسلسلة | array | `[]` |
| size | الحجم | string | `''` |
| disabled | معطّل | boolean | `false` |
| clearable | قابل للإفراغ | boolean | `true` |
| placeholder | عنصر نائب | string | `''` |
| readonly | للقراءة فقط | boolean | `false` |
| show-all-levels | عرض المسار كاملًا | boolean | `true` |
| check-strictly | اختيار أي مستوى (دون إلزام الورقة) | boolean | `false` |
| emit-path | إرجاع المسار كاملًا (false يُرجِع المستوى الأخير فقط) | boolean | `true` |
| separator | فاصل المسار | string | `/` |
| multiple | اختيار متعدد (يبدّل النقر على عنصر الورقة في اللوحة حالة التحديد دون إغلاق اللوحة؛ وتُرسَل قيمة مصفوفة المستوى الأخير؛ ويعرض المشغّل وسومًا) | boolean | `false` |
| cascading | التوسيع عند التحويم (يُتراجَع على الجهاز إلى التوسيع بالنقر) | boolean | `true` |
| collapse-tags | طيّ الوسوم الزائدة (يُبسَّط على الجهاز إلى عرض كامل) | boolean | `false` |
| filterable | قابل للترشيح | boolean | `false` |
| item-config | تخطيط حقول مخصّص | object | — |
| placement | جهة الانبثاق | string | `bottom` |

## تراجعات الجهاز

- توسيع `cascading` عند التحويم موجود في H5 فقط، وعلى الجهاز التوسيع بالنقر
  دائمًا
- تفاعل الاختيار المتعدد مماثل لـ uniapp: يبدّل النقر على عنصر الورقة في
  اللوحة حالة التحديد (دون إغلاق اللوحة)، ويعرض المشغّل وسومًا (الإزالة
  عبر ✕ على الوسم)، وعند تفعيل `collapse-tags` تُطوى الوسوم إلى وسم واحد +
  عدّاد `+N`؛ وتُحمل حالة تحديد عناصر اللوحة عبر الـ modifier `--active`
  (في uniapp عبر checkbox، بينما يُعبَّر عنها هنا بصنف نمط)
