# الخط الزمني Timeline

عرض تدفّق المعلومات الزمني عموديًا: تتكوّن كل عقدة من نقطة وطابع زمني
ومحتوى.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">إصدار 0.1.0</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">تسليم دفعة عرض البيانات M-w6</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">إصدار 0.1.0</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">تسليم دفعة عرض البيانات M-w6</lh-timeline-item>
</lh-timeline>
```

## الأنواع الدلالية والعقد المجوّفة

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">بداية المسار الرئيسي</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">نجح التحقق</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">تنبيه تحديد المعدل</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">اكتمل التراجع</lh-timeline-item>
</lh-timeline>
```

## الوضع المتناوب

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="جانب ١">العنصر الأول على جانب</lh-timeline-item>
  <lh-timeline-item timestamp="جانب ٢">العنصر الثاني على الجانب الآخر</lh-timeline-item>
</lh-timeline>
```

الجانب المتناوب يُحسَب بواسطة الحاوية تلقائيًا عبر relations (الفهارس
الفردية على الجانب الآخر)، ويُزال محور العقدة الأخيرة تلقائيًا.

## Timeline.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| mode | وضع التخطيط (`left` / `alternate`) | string | `left` |

## Timeline-item.props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| timestamp | نص الطابع الزمني | string | — |
| type | النوع الدلالي للعقدة (`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | عقدة مجوّفة | boolean | `false` |

## Timeline-item.slots

| المنفذ | الوصف |
| --- | --- |
| default | محتوى العقدة |
| dot | محتوى النقطة المخصَّص |
