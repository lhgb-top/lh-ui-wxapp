# لوحة قابلة للطي Collapse

طيّ مناطق المحتوى عبر ألواح قابلة للطي. تبديل المفاتيح النشطة / الأكورديون /
أصناف العناصر كلها تسير عبر دوال share core النقية (`toggleCollapseKey` /
`getCollapseItemClassNames` كمصدر حقيقي).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">الاتساق Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">متسق مع الحياة الواقعية: اتساق مع عمليات الحياة الواقعية ومنطقها، مع اتباع لغة المستخدم المعتادة ومفاهيمه.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">التغذية الراجعة Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="الاتساق Consistency" name="1">
    متسق مع الحياة الواقعية: اتباع لغة المستخدم المعتادة ومفاهيمه.
  </lh-collapse-item>
  <lh-collapse-item title="التغذية الراجعة Feedback" name="2">
    تغذية راجعة تحكّمية: إدراك المستخدم لعملياته بوضوح عبر شكل الواجهة وتأثيرات التفاعل.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('تغيّرت المفاتيح النشطة:', event.detail?.value ?? [])
  },
})
```

السلوك غير المتحكَّم به: عندما لا يكون `model-value` فارغًا يعمل التحكم، وإلا
تُهيَّأ الحالة الداخلية عبر `default-active-keys`؛ ويُطلِق التبديل
`update:model-value` و `change` معًا.

## الأكورديون

عند تفعيل `accordion` يُحتفظ بعنصر نشط واحد فقط في الوقت نفسه (ويُسمح بطيّ الكل):

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="العنصر الأول" name="1">المحتوى الأول</lh-collapse-item>
  <lh-collapse-item title="العنصر الثاني" name="2">المحتوى الثاني</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` هو النص الاحتياطي للعنوان (أولوية لفتحة `title`)؛ و `name` هو المفتاح
الفريد للعنصر، وعند عدم تمريره يُؤخذ ترتيب relations احتياطًا؛ و `disabled`
يُعطِّل التبديل.

## Props —— Collapse

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | المفاتيح النشطة المتحكَّم بها (قيمة مفردة أو مصفوفة؛ يعمل التحكم عندما تكون غير فارغة) | string / number / array | `[]` |
| accordion | أكورديون (عنصر نشط واحد فقط في كل مرة، ويُسمح بصفر عناصر مفتوحة) | boolean | `false` |
| default-active-keys | المفاتيح النشطة الأولية (قيمة بداية الحالة الداخلية في السلوك غير المتحكَّم به) | array | `[]` |

## Props —— CollapseItem

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (النص الاحتياطي لفتحة title) | string | `''` |
| disabled | تعطيل (لا يمكن التبديل) | boolean | `false` |
| name | المفتاح الفريد (عند عدم التمرير يُؤخذ ترتيب relations احتياطًا) | string / number | — |

## Events —— Collapse

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّرت المفاتيح النشطة | `{ value }` |
| change | تغيّرت المفاتيح النشطة | `{ value }` |

## Events —— CollapseItem

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| bind:click | النقر على الرأس (لا يُطلَق في حالة التعطيل) | `{ key }` |

## Slots —— CollapseItem

| المنفذ | الوصف |
| --- | --- |
| default | المحتوى القابل للطي |
| title | العنوان (احتياطي title prop) |

## تراجعات المنصة

- انتقال الارتفاع غير مُدخَل: يستخدم share حيلة `grid-template-rows` بقيمتي
  0fr/1fr لانتقال الارتفاع بدون JS لقياس الارتفاع، أما على المنصة فيُفتَح
  منطقة المحتوى وتُغلَق مباشرةً عبر `wx:if` (بدون حركة)، مع إبقاء الصنف
  المُعدِّل لتدوير السهم
- سمات aria غير مُدخَلة (قناة سمات الإتاحة في MP)
