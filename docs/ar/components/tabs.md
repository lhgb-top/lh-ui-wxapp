# علامات التبويب Tabs

فصل مناطق محتوى مرتبطة ببعضها لكنها تنتمي إلى فئات كبيرة مختلفة.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>المستخدمون</text></div>
      <div class="lh-tabs__tab"><text>الأدوار</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">محتوى إدارة المستخدمين</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="المستخدمون">محتوى إدارة المستخدمين</lh-tab-pane>
  <lh-tab-pane name="b" label="الأدوار">محتوى إعدادات الأدوار</lh-tab-pane>
  <lh-tab-pane name="c" label="الصلاحيات" disabled>محتوى الصلاحيات</lh-tab-pane>
</lh-tabs>
```

يحمل رأس التبويب `scroll-view` (scroll-x) لمنع الفيضان؛ ويُرسَم اللوح
دائمًا ويُخفى عبر `hidden`. وتُجمَع سجلّات التبويب بواسطة `lh-tab-pane`
عبر relations (إذ يُبلِغ تغيّر label الحاوية لإعادة الجمع).

## البطاقة وقابلية الإغلاق

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

بعد إطلاق `tab-remove` يتولى المستخدم إزالة عقدة `lh-tab-pane` المقابلة.

## Tabs.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| model-value | اسم اللوح النشط (مُحكَم، يُعاد عبر `bind:update:model-value`) | string | — |
| type | النمط (`line` / `card`) | string | `line` |
| closable | اللوح قابل للإغلاق | boolean | `false` |
| addable | قابل للإضافة | boolean | `false` |
| tab-position | موضع رأس التبويب (`top` / `bottom`) | string | `top` |

## Tab-pane.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| name | اسم اللوح (معرّف فريد) | string | — |
| label | نص رأس التبويب | string | — |
| disabled | تعطيل (الرأس غير قابل للنقر) | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:model-value | تغيّر اللوح النشط | `{ value }` |
| tab-change | تغيّر اللوح النشط | `{ name }` |
| tab-remove | النقر على زر الإغلاق | `{ name }` |
| tab-add | النقر على زر الإضافة | — |

::: tip ملاحظات المنصة
التنقّل بلوحة المفاتيح (roving tabindex) غير مُدخَل؛ و`lazy` /
`before-leave` / `editable` / `border-card` من plus غير مقدَّمة (موافقة
لقرار النقل في uniapp).
:::
