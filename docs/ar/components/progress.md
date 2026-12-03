# شريط التقدم Progress

يعرض تقدّم العملية: مسار خطّي + نص النسبة المئوية.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## الحالة

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

عند بلوغ `percentage` القيمة 100 يُعتبر تلقائياً `success`.

## لون مخصّص وسماكة خط

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| percentage | نسبة التقدّم (0-100، تُجمَّد تلقائياً) | number | `0` |
| type | النوع (`circle` يتدهور على هذا الطرف إلى `line`) | string | `line` |
| status | الحالة (`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | لون شريط التقدّم (سلسلة نصية؛ والشكل الدالّي غير مدعوم على هذا الطرف) | string | — |
| stroke-width | سماكة الخط (px) | number | `6` |
| width | عرض لوحة الرسم الدائرية (لا يُستهلك في شكل line) | number | `126` |
| show-text | عرض النص | boolean | `true` |

::: tip تراجعات المنصة
لا تدعم قوالب التطبيق الصغير SVG، فيتدهور `type="circle"` إلى عرض خطّي
(مثل طرف uniapp في التطبيق الصغير)؛ وتنسيق النص المخصّص (`format`) واللون
الدالّي (`color`) غير مدعومين لأن ربط البيانات لا يمكنه تمرير الدوال.
:::
