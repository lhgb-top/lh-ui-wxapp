# Highlight تمييز النص

تمييز كلمات النص الأساسية: يُقطَّع `content` وفق `keywords` (شكلان: مصفوفة
أو سلسلة واحدة) إلى أجزاء مطابقة / أجزاء عادية، وتُعلَّم الأجزاء المطابقة بـ
`lh-highlight__mark` (ألوان رموز العائلة + semibold)، بينما تُعرض الأجزاء
العادية كنص صرف. يخدم سيناريوهات تمييز نتائج البحث ووسم المعلومات الأساسية.

> **اختلاف المنصة (مُسجَّل)**: لا تخصيص لهذه المنصة — التقسيم / عدّ المطابقات /
> الاقتطاع / تطبيع حالة الأحرف كلها تُعيد استخدام الدوال النقية لـ share core
> (`splitByKeywords` وغيرها)؛ و wxml لا يستطيع استدعاء الدوال، لذا يُحسَب
> تسلسل الأجزاء (`segments`) مسبقًا في طبقة logic عبر
> `createLhHighlightViewState` ثم يُمرَّر مباشرة إلى القالب للعرض. والمطابقة
> تتطابق حساب طولي تنازلي (الأطول أولًا، تفاديًا لقطع الكلمات الأطول بالكلمات
> الأقصر).

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui عائلةٌ عابرة</span><span class="lh-highlight__mark">مكتبة المكوّنات</span><span>بنية السلالتين</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>عند عدم وجود كلمات مطابقة يُحتفظ بالنص الصرف (--plain)</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>كلمات البحث</span><span class="lh-highlight__mark">مميَّزة</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', 'مكتبة المكوّنات']}}" />
<!-- الشكل أحادي السلسلة مكافئ -->
<lh-highlight content="{{longText}}" keywords="مكتبة المكوّنات" />
```

## حساسية حالة الأحرف

افتراضيًا غير حسّاس لحالة الأحرف (مقارنة المطابقة تطبَّع بأحرف صغيرة، بينما
تحافظ الأجزاء المطابقة على حالة النص الأصلي)؛ وعند تفعيل `case-sensitive`
يكون التطابق صارمًا:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## نمط المطابقة المخصّص

يُضاف `highlight-class` بعد `lh-highlight__mark` في الجزء المطابق،
ويعمل `highlight-style` كنمط مضمّن للجزء المطابق:

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['موقع التوثيق']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## اقتطاع المحتوى

عند تجاوز `max-length` يُقطَع المحتوى وتُضاف علامة حذف (تظل الكلمات الأساسية
مشاركة في التقسيم بعد الاقتطاع)؛ وعدم التمرير أو تمرير `null` يعني عدم
الاقتطاع:

```xml
<lh-highlight content="{{longText}}" keywords="{{['مكتبة المكوّنات']}}" max-length="{{12}}" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص | `string` | `''` |
| keywords | الكلمات الأساسية (شكلان: مصفوفة أو سلسلة واحدة) | `string \| string[]` | `[]` |
| case-sensitive | حساسية حالة الأحرف (الافتراضي: مطابقة بأحرف صغيرة مطبَّعة) | `boolean` | `false` |
| highlight-class | صنف مخصّص لعلامة المطابقة (يُضاف بعد `lh-highlight__mark`) | `string` | `''` |
| highlight-style | نمط مضمّن مخصّص لعلامة المطابقة | `string` | `''` |
| max-length | الطول الأقصى للمحتوى (عند التجاوز يُقطَع مع علامة حذف؛ `null` يعني عدم الاقتطاع) | `number \| null` | `null` |
| highlight-label | label إمكانية الوصول (عند عدم التمرير يؤخذ ملخص أول 40 حرفًا من المحتوى المعروض) | `string` | `''` |

## إمكانية الوصول

العقدة الجذر `aria-role="text"` + `aria-label`: label المخصّص
(`highlight-label`) مقدَّم، والافتراضي يأخذ ملخص أول 40 حرفًا من المحتوى
المعروض (بعد الاقتطاع). المكوّن لا ينتج أي أحداث.
