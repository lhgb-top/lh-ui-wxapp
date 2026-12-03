# بطاقة Card

حاوية بطاقة تجمع المعلومات، تدعم العنوان والهيكل العظمي للتحميل وحالة النقر.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">ملاحظات المناظر</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">كأنّنا فَرَاشاتٌ تحوم بين السماء والأرض، لا نملك من هذا الوجود إلا غبارًا.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-card title="ملاحظات المناظر">
  <text>كأنّنا فَرَاشاتٌ تحوم بين السماء والأرض، لا نملك من هذا الوجود إلا غبارًا.</text>
</lh-card>
```

## قابل للنقر ومنفذ footer

```xml
<lh-card title="بطاقة قابلة للنقر" clickable bind:click="onCardTap">
  <text> يؤدّي الضغط على البطاقة كاملةً إلى إطلاق حدث click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">منفذ footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## حالة التحميل

عند `loading` تُشغل منطقة المحتوى بهيكل عظمي من ثلاثة أسطر (حركة لمعان
المسح من المصدر الأصلي لأنماط share):

```xml
<lh-card title="جارٍ التحميل" loading></lh-card>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | عنوان البطاقة (يمكن للمنفذ المُسمّى header إضافة محتوى آخر) | string | — |
| shadow | توقيت ظل العرض (always / hover / never؛ ولا يوجد hover في البرنامج المصغر، فيُعرض مستوى hover كما لو كان always) | string | `always` |
| clickable | البطاقة كاملة قابلة للنقر (يُطلِق click عند النقر) | boolean | `false` |
| loading | حالة التحميل: تشغل منطقة المحتوى بهيكل عظمي | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى البطاقة |
| extra | منطقة إضافية على جانب صف العنوان (تتطلب استخدام title) |
| footer | منطقة الإجراءات السفلية للبطاقة |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:click | النقر على البطاقة كاملةً (يُطلَق فقط عندما يكون clickable) | — |

## تراجعات الجهاز

- يُعرض مستوى `shadow=hover` كما لو كان `always` (لا يوجد دلالة hover في MP،
  ويُعرض الظل عند التحويم بشكل دائم؛ وهذا يتوافق مع مصفوفة قدرات المنصة في
  `docs/guide/platform.md`)؛ ودلالات لوحة المفاتيح غير مُدمجة
