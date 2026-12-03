# Ellipsis اقتطاع النص

اقتطاع النص: يُعتمَد CSS `line-clamp` متعدد الأسطر أولًا (عدد الأسطر يحرّكه متغيّر
CSS `--lh-ellipsis-rows`)، بينما يسلك `position="middle"` اقتطاع JS
(`truncateMiddle`، موحَّد عبر كل الأطراف). يخدم سيناريوهات التوسيع / الطيّ
واقتطاع الوسط وإجراءات action المخصّصة (الاقتطاع الأحادي البحت لا يزال يستخدم
ellipsis الخاص بمكوّن Text).

> **اختلاف المنصة (مُسجَّل)**: لا تخصيص لهذه المنصة — موضع end يسلك
> `-webkit-line-clamp` المدعوم في WXSS، وموضع middle يسلك اقتطاع JS
> `truncateMiddle` من share core؛ تُعاد استخدام الدوال النقية لـ share core
> بالكامل في الاقتطاع وحساب الحالة.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui عائلةٌ من مكتبات المكوّنات عابرة الأطراف، بنية السلالتين، وثمانية مستودعات</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui عائلةٌ من مكتبات المكوّنات عابرة الأطراف، بنية السلالتين، وثمانية مستودعات</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui عائل…توثيق عشرة مواقع متكاملة</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui عائلةٌ من مكتبات المكوّنات عابرة الأطراف…<span style="color:#2b4c7c;font-size:12px;">توسيع</span></div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## التوسيع المتحكَّم به

تُصبح الخاصية `expanded` مُتحكَّم بها بمجرد تمريرها؛ ويُطلَق حدث `change` عند
كل نقرة على action، ويمكن لجانب الاستخدام بناءً على ذلك إعادة كتابة `expanded`:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | محتوى النص | `string` | `''` |
| rows | عدد الأسطر المرئية عند الطيّ (>= 1؛ تُطبَّع القيم غير الصالحة إلى 1) | `number` | `1` |
| expandable | عرض إجراء التوسيع / الطيّ | `boolean` | `false` |
| expanded | حالة التوسيع (مُتحكَّم بها؛ عند عدم التمرير تُدار داخليًا) | `boolean` | — |
| action-text | نص الإجراء (عند عدم التمرير يُحتاط بـ i18n ellipsis.expand / collapse) | `string` | `''` |
| position | موضع الاقتطاع: end يسلك CSS line-clamp؛ middle يسلك اقتطاع JS أحادي السطر | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | label إمكانية الوصول (عند عدم التمرير يؤخذ ملخص أول 40 حرفًا من المحتوى) | `string` | `''` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| change | تغيّر حالة التوسيع (عند كل نقرة على action) | `{ expanded: boolean }` |
| clickaction | النقر على action (يُطلَق في الوقت ذاته مع change) | `{}` |

## إمكانية الوصول

إنّ action عقدة `text` مستقلّة (`aria-role="button"`)، ويتزامن `aria-expanded`
مع حالة التوسيع؛ والعقدة الجذر `aria-role="text"` + `aria-label` يأخذ افتراضيًا
ملخص أول 40 حرفًا من المحتوى.
