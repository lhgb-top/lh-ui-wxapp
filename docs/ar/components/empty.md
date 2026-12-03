# فارغ Empty

حالة فارغة: رسمة أيقونة + وصف + منطقة إجراءات.

> اختلاف المنصة: الرسمة الافتراضية بنمط الحبر هي svg، والتطبيق الصغير لا يدعم
> `<svg>` — فتُختزَل إلى رسمة أيقونة iconfont؛ والرسمة المخصّصة تسلك prop اسمها
> `image`. أمّا رسمة slot الافتراضي في طرفَي vue3 / uniapp فغير مدعومة لأن
> التطبيق الصغير لا يستطيع كشف محتوى slot.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">لا يوجد شيء هنا</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-empty description="لا يوجد شيء هنا"></lh-empty>
```

## الصورة المخصّصة ومنطقة الإجراءات

```xml
<lh-empty image="https://…/empty.png" description="لم يتم العثور على نتائج ذات صلة">
  <lh-button slot="actions" size="small" type="primary">العودة إلى الرئيسية</lh-button>
</lh-empty>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| description | نص وصف الحالة الفارغة | string | — |
| image | عنوان URL لصورة مخصّصة (بديلة عن رسمة الأيقونة الافتراضية) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| actions | منطقة الإجراءات السفلية (مجموعة الأزرار) |
