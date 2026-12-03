# قائمة منسدلة Dropdown

طيّ الإجراءات أو القوائم داخل قائمة منسدلة.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">قائمة منسدلة ▾</span>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">قائمة منسدلة ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">الإجراء الأول</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>الإجراء الثاني</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>الإجراء الثالث</lh-dropdown-item>
  </view>
</lh-dropdown>
```

تحمل الفتحة الافتراضية المُطلِق؛ وتوضع عناصر القائمة داخل الفتحة المسماة
`menu`. وتُحمَل القائمة عبر `lh-root-portal` (قياس غير متزامن بإطارين موافق
لـ share computePosition)، ويتولى القناع الشفاف داخل الصفحة إغلاق النقر
الخارجي.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## طريقة الإطلاق

```xml
<!-- يُرتَّب hover / focus على المنصة إلى تبديل بالنقر -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- يحمل longpress حدث contextmenu -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| trigger | طريقة الإطلاق (`click` / `hover` / `contextmenu`) | string | `click` |
| placement | جهة الانبثاق (12 جهة في share) | string | `bottom-start` |
| visible | ما إذا كان يُعرض (متحكَّم به، يُعاد عبر `bind:update:visible`) | boolean | `false` |
| disabled | تعطيل | boolean | `false` |
| hide-on-click | إغلاق تلقائي بعد النقر على عنصر القائمة | boolean | `true` |
| popper-class | أصناف إضافية للطبقة المنبثقة | string | — |
| max-height | أقصى ارتفاع للقائمة | string / number | — |

## Dropdown-item.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| command | قيمة الأمر (تُطلَق للأعلى عند النقر) | string / number | — |
| disabled | تعطيل | boolean | `false` |
| divided | إظهار خط فاصل | boolean | `false` |

## Events

| الحدث | الوصف | معامل الاستدعاء |
| --- | --- | --- |
| update:visible | تغيّر الإظهار / الإخفاء | `{ value }` |
| command | النقر على عنصر القائمة | `{ command }` |
| visible-change | تغيّر الإظهار / الإخفاء | `{ visible }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default | المُطلِق |
| menu | محتوى القائمة (lh-dropdown-item) |

::: tip ملاحظات المنصة
لا يُطوى المُطلِق تلقائيًا عند خروجه من إطار العرض (لا توجد قناة موحّدة لمراقبة التمرير / تغيّر المقاسات)؛ ولا يُربَط انتقال الدخول والخروج.
:::
