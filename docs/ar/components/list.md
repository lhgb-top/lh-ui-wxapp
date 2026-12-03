# قائمة List

تحميل تلقائي عند الوصول إلى الأسفل (تدفّق صفحتي): حامل التمرير هو `scroll-view`
(`scroll-y` + `lower-threshold` + `bindscrolltolower`)؛ تستهلك آلة الحالة
وبوابة الوصول إلى الأسفل مكتبة `@lh-ui/share/lib/core/list/logic`؛
مؤشر loading مضمَّن `lh-spinner`، ورسائل finished / error تأتي من حزم لغات share.

<div class="sim-frame">
  <div style="height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px;">
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">المنظر الطبيعي أولاً</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">الطيور والزهور ثانياً</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; border-bottom: 1px solid #e5e6eb;">الأشخاص ثالثاً</div>
    <div style="min-height: 48px; padding: 0 16px; display: flex; align-items: center; color: #86909c;">لا يوجد المزيد</div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

> **اختلاف المنصة (مُسجَّل)**: حامل التمرير هو `scroll-view` يُصدِّره المكوّن
> نفسه (prop `height` تحدّد ارتفاع الحاوية)؛ أمّا سيناريوهات التمرير على
> مستوى الصفحة فيقودها المستخدم بنفسه عبر `onReachBottom` الخاصة بالصفحة
> (العمل المُتحكَّم به للمكوّن). `empty-text` وفتحة empty لا تسري على هذا
> الطرف لأنه لا يمكن الحصول على عدد المحتويات (لا يستطيع وقت تشغيل التطبيق
> الصغير الوصول إلى قائمة العقد الفرعية للفتحة الافتراضية)؛ إن أردت حالة
> الفراغ فاستخدم `finished` مع `lh-empty` تُصدِّرها بنفسك.

## الاستخدام الأساسي

```xml
<lh-list
  height="{{240}}"
  loading="{{loading}}"
  finished="{{finished}}"
  error="{{error}}"
  bindload="onLoadMore"
>
  <view wx:for="{{items}}" wx:key="*this" class="row">
    <text>{{item}}</text>
  </view>
</lh-list>
```

```ts
Page({
  data: { items: ['المنظر الطبيعي أولاً', 'الطيور والزهور ثانياً'], loading: false, finished: false, error: false },
  onLoadMore() {
    if (this.data.loading || this.data.finished || this.data.error) return
    this.setData({ loading: true })
    setTimeout(() => {
      // عند جلب البيانات: أضِف العناصر واضبط loading=false؛ عند الانتهاء اضبط finished=true؛ عند الفشل اضبط error=true
      this.setData({ items: this.data.items.concat(['الأشخاص ثالثاً']), loading: false })
    }, 800)
  },
})
```

## إعادة المحاولة عند الفشل

حالة `error` تعرض في الأسفل «فشل التحميل، انقر لإعادة المحاولة»، وبعد النقر
يكتب المكوّن قيمة `update:error` ويُطلِق `load` من جديد (ليسحب المستخدم البيانات).

```xml
<lh-list height="{{200}}" error="{{error}}" bindload="onLoadMore">
  <view wx:for="{{items}}" wx:key="*this" class="row"><text>{{item}}</text></view>
</lh-list>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| loading | تحميل جارٍ (يُعرض في الأسفل محتوى فتحة loading، ولا يُعاد تكرار الوصول إلى الأسفل أثناءه) | `boolean` | `false` |
| finished | اكتمل التحميل بالكامل (يُعرض في الأسفل «لا يوجد المزيد»، ويُوقف الاستماع للوصول إلى الأسفل) | `boolean` | `false` |
| error | فشل التحميل (يُعرض في الأسفل مدخل إعادة المحاولة، والنقر يُطلِق load من جديد) | `boolean` | `false` |
| offset | عتبة الوصول إلى الأسفل px (تُ map إلى lower-threshold في scroll-view) | `number` | `100` |
| immediate-check | فحص فوري بعد التركيب (عند امكانية وصول الشاشة الأولى إلى الأسفل يُطلَق load مباشرة) | `boolean` | `true` |
| height | ارتفاع حاوية التمرير px (0 = غير محدَّد، ويُترك للقيود التي يفرضها المستخدم) | `number` | `0` |
| empty-text | نص حالة الفراغ (لا يسري على هذا الطرف، ويُحتفظ به كموقع عقد فقط) | `string` | — |
| aria-label | اسم إمكانية الوصول | `string` | — |

## Events

| الحدث | الوصف | detail |
| --- | --- | --- |
| load | الوصول إلى الأسفل (أو نجاح الفحص الفوري عند التركيب): بعد أن يسحب المستخدم البيانات يُحدَّث loading/finished/error | — |
| update:error | يُكتب رجوعًا عند النقر على إعادة المحاولة في حالة error (`{ value: false }`) | `{ value }` |

## Slots

| المنفذ | الوصف |
| --- | --- |
| default (الافتراضي) | محتوى عناصر القائمة |
| loading | تنبيه أثناء التحميل (افتراضي `lh-spinner`) |
| finished | تنبيه الوصول إلى الأسفل (افتراضي «لا يوجد المزيد» من حزمة اللغة) |
| error | تنبيه الفشل (افتراضي «فشل التحميل، انقر لإعادة المحاولة»، والنقر يُطلِق load من جديد) |

## إمكانية الوصول

العقدة الجذر `aria-role="feed"`، وعند عدم تمرير `aria-label` يقوم
`getListAria` في share core بتوليد إعلان احتياطي حسب الحالة (تحميل جارٍ /
 الوصول إلى الأسفل / إعادة محاولة الفشل).
