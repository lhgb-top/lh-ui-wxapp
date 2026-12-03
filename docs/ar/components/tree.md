# شجرة Tree

عرض مسطَّح: يُسطِّح `flattenTree` وفق مفاتيح التوسيع إلى قائمة مرئية،
وتحمل الإزاحةَ padding مضمَّن (level × 18 + 8). تسلسل التحديد (ربط الأب
والابن / check-strictly) عبر دوال share core النقية. وضع التخيّل
`scroll-view` + فتح نافذة بارتفاع صف ثابت 34px.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">الدليل الأول</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">الدليل الفرعي ١-١</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">الدليل الفرعي ١-٢ (مُؤشَّر)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">الدليل الثاني (معطّل)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'عقدة مستوى أول ١', children: [{ key: '1-1', label: 'عقدة مستوى ثانٍ ١-١' }] },
      { key: '2', label: 'عقدة مستوى أول ٢' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الشجرة (`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | إظهار صناديق التحديد | boolean | `false` |
| multiple | اختيار متعدد (النقر على العقدة يبدِّل الاختيار بدل الاستبدال) | boolean | `false` |
| expand-on-click-node | التوسيع/الطي عند النقر على عقدة غير طرفية | boolean | `false` |
| default-expanded-keys | مفاتيح التوسيع الافتراضية | array | `[]` |
| default-selected-keys | مفاتيح الاختيار الافتراضية | array | `[]` |
| default-checked-keys | مفاتيح التأشير الافتراضية | array | `[]` |
| expanded-keys | مفاتيح التوسيع المُحكَمة (قيمة غير null تُفعِّل التحكم) | array | `null` |
| selected-keys | مفاتيح الاختيار المُحكَمة (قيمة غير null تُفعِّل التحكم) | array | `null` |
| checked-keys | مفاتيح التأشير المُحكَمة (قيمة غير null تُفعِّل التحكم) | array | `null` |
| check-strictly | لا تسلسل للتأشير بين الأب والابن | boolean | `false` |
| disabled | تعطيل كامل | boolean | `false` |
| virtual | تخيّل للبيانات الضخمة | boolean | `false` |
| virtual-height | ارتفاع scroll-view في وضع التخيّل (px) | number | `300` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | تغيّر الاختيار | `{ key, selectedKeys }` |
| check | تغيّر التأشير | `{ key, checkedKeys }` |
| expand | تغيّر التوسيع | `{ key, expanded, expandedKeys }` |
| node-click | النقر على العقدة | `{ key }` |

## تراجعات المنصة

- التحميل الكسول `lazy` وردّ الاتصال `load` غير مُدخَلَين (الدوال لا يمكن
  تمريرها عبر properties)
- الوضع المُحكَم: تمرير مصفوفة غير فارغة إلى `expanded-keys` /
  `selected-keys` / `checked-keys` يُفعِّل التحكم (يُطلِق التبديل أحداث
  `update:expanded-keys` وغيرها فقط، وبعد إعادة الكتابة يحرّك observer
  العرض)؛ وعند عدم التمرير (null) تُهيَّأ الحالة الداخلية عبر
  `default-*-keys` (نهج غير مُحكَم)؛ والمنفذ المُسمَّى `node` غير مُدخَل
  (تُرسَم التسمية ذاتيًا)؛ والتنقّل بلوحة المفاتيح غير مُدخَل
