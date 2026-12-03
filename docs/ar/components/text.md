# نص Text

تنسيق النص: المستوى (h1~h6 / p / caption)، واللون الدلالي، والمُعدِّلات
المنطقية، والاقتطاع والنسخ، كلها عبر دوال share core النقية
(`getTextClassNames` / `getEllipsisStyle` هما المصدر الأصلي).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">روح الرسم بالحبر · عنوان المستوى الأول</span>
    <span class="lh-text lh-text--h2">عنوان المستوى الثاني</span>
    <span class="lh-text lh-text--h3">عنوان المستوى الثالث</span>
    <span class="lh-text lh-text--p">النص الأساسي (p، المستوى الافتراضي)</span>
    <span class="lh-text lh-text--caption">نص توضيحي صغير (caption)</span>
    <span class="lh-text lh-text--secondary">نص ثانوي</span>
    <span class="lh-text lh-text--success">نص نجاح</span>
    <span class="lh-text lh-text--strong">عريض</span>
    <span class="lh-text lh-text--mark">تمييز</span>
    <span class="lh-text lh-text--code">شكل الكود</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-text level="h2">عنوان المستوى الثاني</lh-text>
<lh-text>النص الأساسي (المستوى p افتراضيًا)</lh-text>
<lh-text level="caption">نص توضيحي صغير</lh-text>
```

## الألوان الدلالية والمُعدِّلات المنطقية

```xml
<lh-text type="secondary">نص ثانوي</lh-text>
<lh-text type="success">نص نجاح</lh-text>
<lh-text type="warning">نص تحذير</lh-text>
<lh-text type="danger">نص خطر</lh-text>

<lh-text strong="{{true}}">عريض</lh-text>
<lh-text italic="{{true}}">مائل</lh-text>
<lh-text underline="{{true}}">تحته خط</lh-text>
<lh-text mark="{{true}}">تمييز</lh-text>
<lh-text code="{{true}}">شكل الكود</lh-text>
<lh-text disabled="{{true}}">معطّل</lh-text>
```

## اقتطاع النص

`ellipsis` بقيمة `true` للاقتطاع في سطر واحد، وبقيمة عددية لعدد الأسطر
في الاقتطاع متعدد الأسطر (الحد 10، وما فوق يُحدَّد وفق نهج
`getEllipsisRows` في share):

```xml
<lh-text ellipsis="{{true}}">اقتطاع سطر واحد: هذا النص طويل، وبعد تجاوز عرض الحاوية يُختَتم بعلامة الحذف.</lh-text>
<lh-text ellipsis="{{2}}">اقتطاع سطرين: هذا النص طويل، وبعد تجاوز سطرين يُختَتم بعلامة الحذف.</lh-text>
```

## قابلية النسخ

عند تفعيل `copyable` يُرسَم زر النسخ (ردّ الاتصال `bind:copy` يستلم النص
المكتوب فعليًا):

```xml
<lh-text copyable="{{true}}" copy-text="النص المراد نسخه" bind:copy="onCopy">
  نص مع زر النسخ
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('تم النسخ:', event.detail?.text ?? '')
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| level | مستوى التنسيق `h1`~`h6` / `p` / `caption` | string | `p` |
| type | اللون الدلالي `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | عريض | boolean | `false` |
| italic | مائل | boolean | `false` |
| underline | تحته خط | boolean | `false` |
| mark | تمييز | boolean | `false` |
| code | شكل الكود | boolean | `false` |
| ellipsis | اقتطاع: `true` لسطر واحد، والعدد لعدد الأسطر (الحد 10) | boolean / number | `false` |
| copyable | قابل للنسخ | boolean | `false` |
| copy-label | نص زر النسخ | string | `复制` |
| copy-text | محتوى النسخ (مصدر النسخ على الطرف، انظر تراجعات المنصة) | string | `''` |
| disabled | تعطيل (لا يُرسَم زر النسخ) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:copy | نجاح النسخ (يُطلَق بعد الكتابة الفعلية إلى الحافظة) | `{ text }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى النص |

## تراجعات المنصة

- عند عدم تمرير `copy-text` يُرجَع إلى سلسلة فارغة مع تنبيه: لا تملك
  المنصة الصغيرة قدرة على كشف نص المنفذ، فنص المنفذ الافتراضي لا يصل
  إلى طبقة المنطق، و`copy-text` هو المصدر الوحيد الموثوق لمحتوى النسخ
  على الطرف
- تفاعلا expand / الطي غير مُدخَلَين (لا قدرة على قياس محتوى slot)
- مُعدِّلات الاقتطاع / التسطير تقع عبر رقعة بناء على عقدة نص
  `.lh-text__content` (عرض MP لا يملك قدرة على تزيين النص واقتطاعه)؛
  وأسلوب الاقتطاع متعدد الأسطر يُنتَج بواسطة `getEllipsisStyle` من share
  (`-webkit-line-clamp`)
- خصائص aria غير مُدخَلة (لا توجد قناة لخصائص إمكانية الوصول في MP)
