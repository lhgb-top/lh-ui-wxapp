# توقيع Signature

لوحة التوقيع: يُعرض مسار القلم بلمسات عبر تنعيم بيزير التربيعي (رسم تزايدي) لحظيًا،
مع دعم التراجع والمسح والممحاة وتصدير صورة مؤقتة، لخدمة سيناريوهات توقيع النماذج
بخط اليد وإيصالات التأكيد وغيرها. بصيغة canvas 2d، ويُحرَّك المسار عبر دوال
share core/signature النقية.

> **اختلاف المنصة (مسجَّل)**: هذه المنصة بصيغة **canvas 2d** — فالبرامج المصغّرة تمتلك
> أحداث touch فقط (لا pointer)، ويمثّل `touches[0].clientX/Y` إحداثيات إطار العرض،
> وتطرح طبقة المكوّن إزاحة تخطيط اللوحة أوّلًا لتسوية الإحداثيات إلى نظام إحداثيات اللوحة
> (السياق ctx مُعاير بمضاعف dpr، ويتم تحويل البكسلات المادية عبر ctx.scale، بنفس منهج
> lh-chart / lh-qrcode)؛ ولا يستطيع wxml استدعاء الدوال، لذا يُحسب ارتفاع اللوحة /
> الحالة الفارغة / وسوم إمكانية الوصول مسبقًا عبر `createLhSignatureViewState` في طبقة
> logic ويُمرَّر مباشرة إلى القالب. **مخرج التصدير**: لا يوجد `toDataURL` متزامن في
> canvas 2d، ويتم التصدير غير المتزامن في `toDataURL(type?, quality?)` على جانب الجهاز
> عبر `wx.canvasToTempFilePath`، وتعود النتيجة عبر حدث `export` على شكل
> `{ url, tempFilePath }` (تنبيه عند الفشل دون رمي خطأ).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        يرجى التوقيع
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">عرض الخط 3 · الارتفاع 200 · خط مرشد</span>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الرسم أعلاه للتوضيح البنيوي فقط)</p>

## الاستخدام الأساسي

عرض الخط الافتراضي 3 وارتفاع اللوحة 200 (العرض 100% يحدّده الحاوي الأب). وتُستدعى طرق
المكوّن عبر `selectComponent`: `undo()` للتراجع، `clear()` للمسح، `isEmpty()` لاختبار
الفراغ، `toDataURL(type?, quality?)` للتصدير:

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // التراجع عن آخر جرة قلم
sig.clear()                     // مسح اللوحة
sig.isEmpty()                   // هل هي فارغة
sig.toDataURL('image/png', 1)   // تصدير غير متزامن → يستقبل bind:export الرابط
```

## الخط المرشد

يُفعّل `guideline` خطًا مرجعيًا متقطعًا (يقع عند 2/3 ارتفاع اللوحة باتجاه الأسفل،
موافقًا لعادة التوقيع بالصينية):

```xml
<lh-signature guideline />
```

## لون القلم / عرض الخط / لون الخلفية المخصّصة

لا يستطيع canvas استهلاك رموز `var(--lh-*)`، وعند عدم التمرير يُلجأ إلى لوحة ألوان
حرفية من نفس مصدر رموز share styles (لون القلم `#1D2129`، والخلفية `#FFFFFF`):

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## الارتفاع

`height` هو ارتفاع اللوحة بالبكسل (الافتراضي 200، وتُلجأ القيم غير الصالحة إلى 200):

```xml
<lh-signature height="{{ 120 }}" />
```

## الممحاة

يُفعّل `eraser` وضع المسح: تمحو الجرات اللاحقة المسارات الموجودة أسفلها عبر التركيب
`destination-out` (ويُعاد تشغيل التراجع / إعادة الرسم وفق وضع التركيب):

```xml
<lh-signature eraser />
```

## التعطيل

`disabled` يُعطّل الرسم (يُضاف المزيل `--disabled`، ولا يستجيب للمس):

```xml
<lh-signature disabled />
```

## الأحداث

| الحدث | الوصف | detail |
| --- | --- | --- |
| `start` | بداية الجرة (touchstart) | `{ point: { x, y } }` (إحداثيات اللوحة) |
| `signing` | سير الجرة (touchmove) | `{ point: { x, y } }` |
| `end` | رفع القلم (touchend) | `{ point: { x, y } }` (آخر نقطة) |
| `export` | اكتمال تصدير `toDataURL` | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## الطرق

| الطريقة | الوصف | الإرجاع |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | تصدير صورة مؤقتة (غير متزامن، تُمرَّر النتيجة عبر حدث `export`؛ يدعم type الصيغ `image/png` / `image/jpeg`) | `void` |
| `clear()` | مسح اللوحة | `void` |
| `undo()` | التراجع عن آخر جرة (لقطة فارغة = no-op) | `void` |
| `isEmpty()` | هل اللوحة فارغة | `boolean` |

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| pen-color | لون القلم (عند عدم التمرير يُلجأ إلى اللون الداكن `#1D2129`) | `string` | `''` |
| line-width | عرض الخط (القيم غير الصالحة تُلجأ إلى 3) | `number \| null` | `3` |
| background-color | لون الخلفية (عند عدم التمرير يُلجأ إلى اللون الفاتح `#FFFFFF`) | `string` | `''` |
| disabled | تعطيل الرسم | `boolean` | `false` |
| guideline | الخط المرجعي المساعد | `boolean` | `false` |
| height | ارتفاع اللوحة px (القيم غير الصالحة تُلجأ إلى 200) | `number \| null` | `200` |
| eraser | وضع الممحاة | `boolean` | `false` |

## إمكانية الوصول

العقدة الجذر `aria-role="img"` + `aria-label="签名"`؛ والعنصر النائب للحالة الفارغة
`lh-signature__placeholder` (يُعرض «يرجى التوقيع» عندما لا توجد جرات قلم). المكوّن ذو
حالة داخلية، ولا يحتوي prop متحكَّمًا به: يُحرَّك المسار بالكامل عبر اللمس.
