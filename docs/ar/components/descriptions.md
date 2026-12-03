# قائمة الوصف Descriptions

عرض المعلومات للقراءة فقط في مجموعات بتنسيق جدولي: وسم + محتوى، مع دعم
أعمدة متعددة وامتداد الأعمدة.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">معلومات الحساب</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">اسم المستخدم</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">الدور</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">المشرف</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-descriptions
  title="معلومات الحساب"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'اسم المستخدم', value: 'lhgb' },
      { label: 'الدور', value: 'المشرف' },
      { label: 'المستودع', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## مع إطار

```xml
<lh-descriptions title="مع إطار" column="2" border items="{{items}}"></lh-descriptions>
```

تُفصَل العناصر إلى صفوف بتطبيع `span` (الافتراضي 1، ويُضبَط عند تجاوز عرض
الأعمدة)، ويُملَأ ما نقص في الصف الأخير تلقائيًا.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان | string | — |
| column | عدد الأعمدة في الصف | number | `3` |
| border | إظهار الإطار | boolean | `false` |
| items | قائمة العناصر (`label` / `value` / `span`) | array | `[]` |

## حقول Items

| الحقل | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| label | وسم العنصر | string | — |
| value | محتوى العنصر | string / number | — |
| span | عدد الأعمدة المشغولة (الافتراضي 1، ويُضبَط عند تجاوز column) | number | — |
