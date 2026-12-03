# إحصائية Statistic

عرض القيم الإحصائية: العنوان، والبادئة، والقيمة المنسَّقة بالدقة، واللاحقة.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">المستخدمون النشطون</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">حجم المبيعات</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">عشرة آلاف</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">عرض غير حقيقي · اعتمد معاينة أدوات المطوّر للنتيجة الفعلية</p>

## الاستخدام الأساسي

```xml
<lh-statistic title="المستخدمون النشطون" value="1234567"></lh-statistic>
<lh-statistic title="حجم المبيعات" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## الأرقام الكبيرة جدًا

عند تمرير `value` كسلسلة أرقام خالصة يسلك مسار التنسيق النصي، فلا يفقد الدقة حتى
عند تجاوز `Number.MAX_SAFE_INTEGER`:

```xml
<lh-statistic title="عدد معرفات Snowflake" value="9007199254740993"></lh-statistic>
```

## Props

| الخاصية | الوصف | النوع | الافتراضي |
| --- | --- | --- | --- |
| title | العنوان (سطر فوق القيمة) | string | — |
| value | القيمة الإحصائية (السلسلة تستوعب الأرقام الكبيرة جدًا) | string / number | `0` |
| precision | دقة القيمة (عدد المنازل العشرية) | number | `0` |
| separator | فاصل الآلاف (سلسلة فارغة = بدون تجميع) | string | `,` |
| prefix | البادئة (مثل ¥) | string | — |
| suffix | اللاحقة (مثل الوحدة) | string | — |
