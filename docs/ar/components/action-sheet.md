# ورقة الإجراءات ActionSheet

قائمة بطاقات سفلية بزوايا دائرية: قائمة `items` (العناصر المتجاورة من نفس `group`
تُجمَّع في مجموعة، مع تعطيل ولون خطر ووصف ثانوي) + عنوان علوي (اختياري) + زر إلغاء
(السلسلة الفارغة الصريحة تُخفيه). الإظهار والإخفاء مُتحكَّم بهما (`model-value`،
بنفس منظور dialog)؛ الطبقة المغطّية تتبع نظام overlay الخاص بالمنصة (شبه شفافة
بملء الشاشة، وقفل التمرير `catchtouchmove` مثل dialog).

> **اختلاف المنصة (مُسجَّل)**: الطبقة المغطّية `.lh-action-sheet__overlay` رقعةٌ
> مضمَّنة وقت البناء (أنماط share ترسم جسم اللوحة فقط، والطبقة المغطّاة يحميها نظام
> overlay لكل منصة)؛ انتقالات الدخول والخروج يحملها تحويل الـ modifier `--visible`
> (المصدر الحقيقي لأنماط share)؛ القيمة الافتراضية لـ `cancel-text` تأتي من share
> locales (`actionSheet.cancel`، وعند عدم التوافق تُحتاط بـ «إلغاء»).

<div class="sim-frame">
  <!-- صنف overlay ذو موضع fixed، ويُخفَّض في المحاكي إلى موضع مطلق محلي -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">اختر عملية</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">التقاط صورة</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">الاختيار من الألبوم</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">حذف</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">إلغاء</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

يتحكّم `model-value` في الإظهار والإخفاء؛ عند اختيار عنصر يُطلَق `select` +
`update:model-value`، وزر الإلغاء يُطلِق `cancel` + `update:model-value`،
والنقر على الطبقة المغطّاة (تحكمه بوابة `close-on-click-mask`) يُطلِق
`update:model-value`:

```xml
<lh-button type="primary" bind:click="open">فتح ورقة الإجراءات</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="اختر عملية"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'التقاط صورة' },
      { name: 'الاختيار من الألبوم' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('الاختيار', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('إلغاء')
  },
})
```

## التجميع والتعطيل

تُجمَّع العناصر المتجاورة من نفس `group` في مستوى واحد (خط فاصل بين المجموعات)،
ويتزايد `index` بشكل متواصل عبر المجموعات بدءًا من 0؛ العنصر `disabled` يُرمَّز
باللون الرمادي ولا يستجيب؛ `color: 'danger'` يستخدم اللون الخطر:

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'حفظ الصورة', group: 'العمليات' },
    { name: 'مشاركة', group: 'العمليات' },
    { name: 'حذف', group: 'العمليات', color: 'danger' },
    { name: 'غير قابل للنقر', disabled: true },
  ]}}"
/>
```

## الوصف الثانوي واللون المخصّص

`subname` سطرٌ ثانوي رمادي؛ عند تمرير قيمة لونية حرفية في `color` تقع مضمَّنةً
في عقدة النص (`'danger'` يستخدم الـ modifier):

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'حفظ', subname: 'الحفظ في الألبوم المحلي' },
    { name: 'تثبيت في الأعلى', color: '#B87800' },
  ]}}"
/>
```

## زر الإلغاء

القيمة الافتراضية لـ `cancel-text` تعرض «إلغاء» (احتياطي locales)، والسلسلة
الفارغة الصريحة تُخفيه:

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="خروج" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | الإظهار والإخفاء (مُتحكَّم فيه) | boolean | `false` |
| items | قائمة عناصر الإجراء (راجع الجدول التالي) | array | `[]` |
| title | العنوان العلوي | string | `''` |
| cancel-text | نص زر الإلغاء (سلسلة فارغة تُخفيه؛ والافتراضي يحتاط بـ «إلغاء» من locales) | string | — |
| close-on-click-mask | الإغلاق عند النقر على الطبقة المغطّاة | boolean | `true` |
| safe-area-inset-bottom | مساحة آمنة سفلية | boolean | `true` |

### عناصر items

| الحقل | الوصف | النوع |
| --- | --- | --- |
| name | اسم العرض | string |
| subname | وصف ثانوي (سطر رمادي) | string |
| disabled | تعطيل العنصر (رمادي غير قابل للنقر) | boolean |
| color | لون النص (`'danger'` اصطلاح اللون الخطر، أو قيمة لونية حرفية) | string |
| group | مفتاح التجميع (نفس المفتاح متجاورةً = مجموعة) | string |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| select | اختيار عنصر إجراء (العناصر المعطّلة لا تُطلِقه) | `{ index, item }` |
| cancel | النقر على زر الإلغاء | — |
| update:model-value | تغيّر الإظهار والإخفاء (قناة التحكم: اختيار / إلغاء / إغلاق الطبقة) | `{ value }` |
