# شارة Badge

شارة تظهر في زاوية المحتوى العلوية: رقم أو نقطة أو نص.

<div class="sim-frame">
  <div style="display: flex; gap: 24px; padding-top: 12px;">
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">رسالة</button>
      <span class="lh-badge__content">12</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">سقف الرقم</button>
      <span class="lh-badge__content">99+</span>
    </span>
    <span class="lh-badge">
      <button class="lh-button lh-button--default lh-button--small">نقطة</button>
      <span class="lh-badge__content"></span>
    </span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-badge value="12"><lh-button size="small">رسالة</lh-button></lh-badge>
<lh-badge value="120" max="99"><lh-button size="small">سقف الرقم</lh-button></lh-badge>
<lh-badge is-dot><lh-button size="small">نقطة</lh-button></lh-badge>
<lh-badge content="جديد"><lh-button size="small">نص</lh-button></lh-badge>
```

## اللون الدلالي والإخفاء

```xml
<lh-badge value="3" type="success"><lh-tag>success</lh-tag></lh-badge>
<lh-badge value="0" show-zero><lh-tag>show-zero</lh-tag></lh-badge>
```

عندما تكون القيمة 0 تُخفى الشارة افتراضيًا، و`show-zero` يسمح بعرضها؛
و`hidden` يُخفيها بشكل غير مشروط.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| type | اللون الدلالي (default / primary / success / warning / danger / info) | string | `danger` |
| value | قيمة الشارة (الأرقام تتجاوز max فتعرض `max+`؛ والسلاسل تُعرض كما هي) | string / number | — |
| size | الحجم (small / large؛ السلسلة الفارغة هي الافتراضي) | string | — |
| max | قيمة سقف الرقم | number | `99` |
| is-dot | هيئة النقطة | boolean | `false` |
| hidden | إخفاء الشارة | boolean | `false` |
| show-zero | ما إذا كان يُعرض عندما تكون القيمة 0 | boolean | `false` |
| content | نص مخصّص (أولوية على value) | string | — |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى الذي تحمله الشارة |

## تراجعات الجهاز

- إزاحة `offset` مؤجّلة (لا توجد قناة إزاحة موضعيّة مستقرة على الجهاز،
  وتُعرض الشارة بالتموضع الافتراضي؛ وهذا يتوافق مع مصفوفة قدرات المنصة في
  `docs/guide/platform.md`)
