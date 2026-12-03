# Tooltip (تلميح)

تلميح نصي ينبثق عند النقر / الضغط المطوَّل على العنصر الهدف.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">هذا نص تلميح</span>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-tooltip content="هذا نص تلميح" placement="top">
  <lh-button size="small">تلميح علوي</lh-button>
</lh-tooltip>
```

يمرّ النقر والضغط المطوَّل عبر حارس الإظهار/الإخفاء نفسه؛ ويتموضع جذر
المُشغِّل inline-block ثابتًا وينكمش إلى عرض المحتوى.

## الحد الأقصى للعرض

```xml
<lh-tooltip content="عند طول النص يُضغَط ويُلتف عبر max-width." max-width="160"></lh-tooltip>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| content | النص | string | — |
| placement | موضع الانبثاق (12 موضعًا من share) | string | `top` |
| trigger | طريقة التشغيل (على الطرف: click / ضغط مطوَّل؛ وhover يتراجع إلى نقرة) | string | `click` |
| max-width | الحد الأقصى للعرض | string / number | — |
| disabled | تعطيل | boolean | `false` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُشغِّل |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| visible-change | تغيّر الإظهار/الإخفاء (حدث واحد، غير مقسَّم إلى show/hide) | `{ visible }` |

::: tip ملاحظات المنصة
effect مثبَّت على dark (مثل طرف uniapp)؛ ولا يسري تأخير الإظهار/الإخفاء
إلا مع hover/focus في H5، بينما يستجيب click فورًا.
:::
