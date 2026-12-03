# الرمز الشريطي Barcode

عرض الرمز الشريطي: يُرمِّز النصَّ مُرمِّزٌ ذاتي المنشأ من share core (اختيار
تلقائي لأفضل مجموعة فرعية من CODE128 A/B/C + بتة تحقق بمجموع موزون mod 103؛
ويشمل EAN-13 ثلاث مجموعات تشفير L/G/R مع بتة تحقق، **دون أي تبعية خارجية**،
تنفيذ ذاتي للبيانات القياسية) إلى مصفوفة عدد الوحدات ثم يُرسم على canvas،
ويخدم مشاهد بطاقات البضائع والتذاكر ومسح الأكواد. تحكم كامل دون أحداث: يُدار
العرض بالكامل بواسطة `value`.

> **اختلاف المنصة (مُسجَّل)**: هذه المنصة تستخدم **صيغة canvas 2d** — قوالب
> البرنامج المصغر لا تدعم SVG (صيغة SVG لأنماط barcode في share موجَّهة لجانب
> الويب)، بعد أن تُنتِج share core مصفوفة عدد الوحدات عبر `encodeBarcode`،
> يُرسم مباشرةً على `<canvas type="2d">` عبر `drawBarcodeToCanvas` (طريقة
> جلب السياق مطابقة لـ lh-qrcode: SelectorQuery `.node()` + dpr بتخزين خلفي)؛
> وعرض اللوحة = عدد الوحدات × 2px (عرض وحدة صحيح يضمن حوافّ شرائط واضحة قابلة
> للمسح). **تراجع الحالة الفارغة / فشل الترميز**: عند فراغ `value` أو فشل
> الترميز (CODE128 يتجاوز ASCII / عدم تطابق بتة تحقق EAN13) يحمي المكوّن
> نفسه بـ `try/catch` على مستوى المكوّن، فيُفرِّغ اللوحة ويُنذر دون أن يُعيق
> العرض.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>القيمة: <code>lh-ui</code> (CODE128 يختار المجموعة الفرعية A/B/C تلقائيًا)</div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الصورة أعلاه للتوضيح البنيوي فقط)</p>

## الاستخدام الأساسي

`value` هو محتوى الترميز (يدعم CODE128 المحارف ASCII 0-127، مع اختيار تلقائي
للمجموعة الفرعية A/B/C):

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

عند `type="EAN13"` يكون `value` رقمًا من 12 أو 13 خانة: الـ 12 خانة تُكمَّل
تلقائيًا ببتة تحقق، والـ 13 خانة التي تفشل في التحقق تُطلِق خطأً وتُتراجَع (حالة
فارغة دون إعاقة العرض):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## الأرقام القابلة للقراءة

`show-text` يعرض نصًا مقروءًا أسفل الرمز الشريطي (في EAN-13 رقمًا من 13 خانة
مع إكمال بتة التحقق، وفي CODE128 النص الأصلي)، والخط ثابت العرض محمولٌ من
أدوات styles:

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## ارتفاع الشريط والمنطقة الصامتة

`height` هو ارتفاع الشريط px (ارتفاع canvas، افتراضي 64)، و`margin` هو عدد
وحدات المنطقة الصامتة على الجانبين (افتراضي 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## لون المقدمة / الخلفية

`color` هو لون الشرائط، و`bg-color` هو لون الخلفية. لا يستطيع canvas استهلاك
رموز `var(--lh-*)`، وعند عدم تمريرها يُحتاط بلوحة ألوان حرفية من نفس مصدر
رموز share styles:

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## الحالة الفارغة / فشل الترميز

عند فراغ `value` أو فشل الترميز (CODE128 يحوي أحرفًا صينية تتجاوز ASCII / عدم
تطابق بتة تحقق EAN13)، يُفرِّغ المكوّن اللوحة ويُنذر دون إطلاق خطأ:

```xml
<lh-barcode value="" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | محتوى الترميز (EAN13 رقم من 12 أو 13 خانة) | string | `''` |
| type | منظومة الترميز (`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | ارتفاع الشريط px (ارتفاع canvas) | number | `64` |
| margin | عدد وحدات المنطقة الصامتة على الجانبين | number | `10` |
| color | لون المقدمة (لون الشرائط، وعند عدم تمريره يُحتاط باللون الداكن `#1D2129`) | string | `''` |
| bg-color | لون الخلفية (عند عدم تمريره يُحتاط باللون الفاتح `#FFFFFF`) | string | `''` |
| show-text | الأرقام القابلة للقراءة في الأسفل | boolean | `false` |

## إمكانية الوصول

العقدة الجذرية `aria-role="img"` + `aria-label` اسمًا يمكن الوصول إليه (عند
عدم تمرير نص يُحتاط بـ `value`). لا يُنتِج المكوّن أي أحداث.
