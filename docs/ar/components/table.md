# جدول Table

شكل المنصة الصغيرة (مواءمة لفرع MP في uniapp): طبقة خارجية `scroll-view`
(scroll-x) لتمرير الجدول بأكمله أفقيًا ← عرض داخلي ثابت العرض ← رأس
الجدول + جسم الجدول `scroll-view` (scroll-y). الرؤوس متعددة المستويات
والتمرير الافتراضي تمرّ جميعها عبر دوال share core النقية.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">الاسم</span>
        <span class="lh-table__cell" style="flex: 1;">المدينة</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">العمر</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">أحمد</span>
        <span class="lh-table__cell" style="flex: 1;">بكين</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">محمد</span>
        <span class="lh-table__cell" style="flex: 1;">شنغهاي</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">علي</span>
        <span class="lh-table__cell" style="flex: 1;">شنتشن</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'الاسم', width: 120 },
      {
        prop: 'info',
        label: 'مجموعة المعلومات',
        children: [
          { prop: 'age', label: 'العمر', width: 100, sortable: true },
          { prop: 'city', label: 'المدينة', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: 'أحمد', age: 30, city: 'بكين' }],
  },
})
```

ضبط `columns.children` يُنتج رؤوس متعددة المستويات (تداخل غير محدود،
ويُقسَّم رأس الجدول إلى صفوف وفق المستوى ويتموضع عبر grid)؛ العمود
`sortable` يُرتَّب بنقر رأس الجدول (دون ترتيب ← تصاعدي ← تنازلي ← دون
ترتيب، تكرارًا)؛ العمود `filters` يُعرِض مُشغِّل التصفية (إرسال على
خطوتين: مسودة ثم تأكيد).

## التمرير الافتراضي

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

عند ضبط `height` يُفعَّل التمرير الافتراضي (يجسم phantom يملأ الارتفاع
الإجمالي + نافذة translateY، وارتفاع الصف ثابت `row-height`، وفتح
النافذة عبر `computeRange` من share)، وهو مناسب لمئات أو آلاف الصفوف.

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| data | بيانات الصفوف | array | `[]` |
| columns | إعدادات الأعمدة (`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | ارتفاع جسم الجدول (عند ضبطه يُفعَّل التمرير الافتراضي؛ الرقم يعني px، والسلسلة تعني طول CSS. يُصرَّح عن properties بـ `type: null` لأي نوع، فيقبل الأرقام والسلاسل) | number \| string | `null` |
| max-height | أقصى ارتفاع في الوضع غير الافتراضي (بنفس النهج أعلاه) | number \| string | `null` |
| row-height | ارتفاع صف التمرير الافتراضي | number | `48` |
| stripe | تخطيط كبير (يضيف القالب صنف `--even` وفق الفهرس) | boolean | `false` |
| border | حدود الخلايا | boolean | `false` |
| size | الحجم `small` / `default` / `large` | string | `default` |
| row-key | اسم حقل مفتاح الصف | string | `id` |
| default-sort-prop | عمود الفرز الافتراضي | string | `''` |
| default-sort-order | اتجاه الفرز الافتراضي | string | — |
| default-filtered-values | حالة التصفية الافتراضية (المفتاح هو prop العمود) | object | `{}` |
| filtered-values | حالة التصفية المُحكَمة (قيمة غير null تُفعِّل التحكم) | object | `null` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| sort-change | تغيّر الفرز | `{ prop, order }` |
| filter-change | تغيّر التصفية | `{ prop, values }` |
| update:filtered-values | تغيّر حالة التصفية | `{ value }` |
| row-click | النقر على الصف | `{ row }` |

## تراجعات المنصة

- الأعمدة الثابتة sticky مُزالة (صنف `fixed` المُعدِّل لا يزال يُخرَج، لكن
  الإزاحة المُضمَّنة غير موثوقة على الطرف، بنفس نهج فرع uniapp MP)؛
  وسحب عرض العمود (resizable) والتنقّل بلوحة المفاتيح غير مُدخَلَين
- `sorter` / `formatter` / `filterMethod` دوال، ولا يمكن تمريرها عبر
  properties، فهي غير مُدخَلة (الفرز يمرّ عبر المقارنة الافتراضية في share،
  والتصفية لديها احتياطي بالتطابق التام على prop)
- في الوضع المُحكَم، تمرير كائن غير null إلى `filtered-values` يُفعِّل
  التحكم (تُطلِق التصفية `update:filtered-values` فقط، وبعد إعادة الكتابة
  يحرّك observer العرض)، وإلا تُهيَّأ الحالة الداخلية عبر
  `default-filtered-values`؛ والمنفذ `slot` لتخصيص الخلية غير مُدخَل
  (نص الخلية يأتي عبر `getCellValue`)؛ ويتطلّب التمرير الأفقي أن تكون
  كل الأعمدة الطرفية قابلة للتحويل إلى px (عند وجود أعمدة بلا عرض أو
  بنسبة مئوية يصبح العرض الداخلي غير محدد، وقد لا يعمل التمرير الأفقي،
  وهو قيد مُسجَّل للمنصة)
- النصوص تأتي من share locales (`table.empty` / `table.filterReset` /
  `table.filterConfirm`)، وتُبدَّل عبر `<lh-config-provider locale="en-US">`
  أو `setLhConfig({ locale })`، وعند عدم مطابقة اللغة يُرجَع الاحتياطي
  الصيني
- موضع لوحة التصفية يُقاس مرّة واحدة عند الفتح فقط، ولا يُعاد وضعه مع
  تمرير الصفحة أو تغيّر الأبعاد (لا توجد قناة موحَّدة لمراقبة أبعاد
  التمرير على الطرف، بنفس نهج dropdown)؛ وعند فشل قياس اللوحة تُغلَق
  تلقائيًا مع تنبيه، تجنُّبًا لحالة عدم الاتساق «القناع موجود واللوحة
  غير مرئية»
