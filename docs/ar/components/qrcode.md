# رمز QR

عرض رمز QR: يمرّ النص عبر مُرمِّز JS خالص مطوَّر ذاتياً (سلسلة ISO/IEC 18004
الكاملة: وضع بايتات UTF-8 → تصحيح أخطاء Reed-Solomon → اختيار أفضل قناع
من بين 8 → معلومات التنسيق / الإصدار، ودعم كامل للإصدارات 1-40، **بدون
أي تبعية خارجية**) لترميزه إلى مصفوفة وحدات ثُمّ رسمه على canvas، ليخدم
سيناريوهات مشاركة الروابط والتذاكر وأكواد تسجيل الدخول وغيرها. مُتحكَّم به
بالكامل وبلا أحداث: يُقاد العرض بالكامل عبر `value`.

> **اختلاف المنصة (مُسجَّل)**: هذا الطرف بصيغة **canvas 2d** — لا تدعم قوالب
> التطبيق الصغير SVG (شكلا SVG / img في أنماط share qrcode مخصّصان لطرف
> web)، وتُنتج مصفوفة الوحدات عبر `encodeQrcode` في share core ثُمّ تُرسَم
> مباشرةً على `<canvas type="2d">` عبر `drawQrcodeToCanvas` (طريقة الحصول
> على السياق مطابقة لـ lh-chart / lh-circle-progress: SelectorQuery
> `.node()` + dpr مع تخزين احتياطي)؛ ولأن wxml لا يستطيع استدعاء الدوال،
> فإن أبعاد اللوحة / تسميات إمكانية الوصول يُحسبُها مسبقاً
> `createLhQrcodeViewState` في طبقة logic ثُمّ تُمرَّر إلى القالب مباشرةً.
> **حالة الفراغ / التدهور عند تجاوز السعة**: عند كون `value` فارغاً أو
> تجاوز النص سعة v40-H (يُرمي المُرمِّز خطأً) تحرس طبقة المكوّن عبر
> `try/catch`، فتُفرَّغ اللوحة (`clearRect`) ويُطلَق تنبيه دون حظر العرض.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value：<code>https://www.lhgb.top</code></div>
        <div>مستوى تصحيح الأخطاء: M (الافتراضي)</div>
        <div>الإصدار: تلقائي (5 بايت → v1)</div>
        <div>المنطقة الصامتة: 4 وحدات (الحد الأدنى وفق spec)</div>
        <div>المُرمِّز: JS خالص مطوَّر ذاتياً، بدون تبعية خارجية</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية (الصورة أعلاه توضيحية للبنية فقط)</p>

## الاستخدام الأساسي

`value` هو النص المُرمَّز (UTF-8، ويدعم الصينية). مستوى تصحيح الأخطاء
افتراضياً `M`، ويُختار الإصدار تلقائياً بأنه الأصغر الذي يتّسع للمحتوى،
والمنطقة الصامتة افتراضياً 4 وحدات:

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## مستوى تصحيح الأخطاء

يأخذ `level` إحدى `L` / `M` / `Q` / `H`، وكلما ارتفع المستوى زادت القدرة
على تحمّل الأوساخ (وتكون المصفوفة للمحتوى نفسه أكثر كثافة):

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## إصدار ثابت

`version` بين 1-40 (0 = اختيار تلقائي لأصغر إصدار يتّسع للمحتوى). عند
تثبيت الإصدار يُعرَض المحتوى الذي يقل عن السعة بالإصدار المحدَّد أيضاً:

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## المنطقة الصامتة

`margin` هو عدد وحدات المنطقة الصامتة (الحد الأدنى وفق spec هو 4،
والافتراضي 4):

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## لون المقدمة / الخلفية

`color` هو لون الوحدات، و`bg-color` هو لون الخلفية. لا يستطيع canvas
استهلاك رموز `var(--lh-*)`، وعند عدم تمريرهما يُرجَّع إلى لوحة ألوان
حرفية من المصدر نفسه كرموز أنماط share:

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## الحجم

`size` هو عرض وارتفاع اللوحة px (افتراضياً 120)، وبيكسلات وحدة الوحدة
تتغيّر بنسبة تتناسب مع الحجم:

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## حالة الفراغ / تجاوز السعة

عند كون `value` فارغاً أو تجاوز النص سعة v40-H (حوالي 1.2KB بصيغة
UTF-8)، تُفرِّغ المكوّن اللوحة وتُطلِق تنبيهاً دون رمي خطأ:

```xml
<lh-qrcode value="" />
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| value | النص المُرمَّز (UTF-8 يدعم الصينية؛ سلسلة فارغة = حالة فراغ تُفرِّغ اللوحة) | `string` | `''` |
| level | مستوى تصحيح الأخطاء (L / M / Q / H) | `string` | `'M'` |
| version | الإصدار 1-40 (0 = اختيار تلقائي لأصغر إصدار يتّسع؛ القيم غير الصحيحة تُرجَّع إلى 0) | `number \| null` | `0` |
| margin | عدد وحدات المنطقة الصامتة (الحد الأدنى وفق spec 4؛ القيم غير الصحيحة تُرجَّع إلى 4) | `number \| null` | `4` |
| color | لون المقدمة (لون الوحدات، عند عدم تمريره يُرجَّع إلى اللون الداكن `#1D2129`) | `string` | `''` |
| bg-color | لون الخلفية (عند عدم تمريره يُرجَّع إلى اللون الفاتح `#FFFFFF`) | `string` | `''` |
| size | أبعاد اللوحة px (عرض وارتفاع canvas) | `number \| null` | `120` |
| label | اسم إمكانية الوصول (عند عدم تمريره يُؤخَذ من value كقيمة احتياطية) | `string` | `''` |

## إمكانية الوصول

العقدة الجذر `aria-role="img"` + `aria-label` كاسم سهل الوصول؛ ويوفّر
`label` اسماً مخصّصاً (مثل «رمز QR لموقع lh-ui الرسمي»)، وعند عدم تمريره
يُستخدم `value` كقيمة احتياطية. لا يُنتج المكوّن أي أحداث.
