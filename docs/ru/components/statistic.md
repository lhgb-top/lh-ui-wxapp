# Статистика

Отображение статистических значений: заголовок, префикс, число,
отформатированное с заданной точностью, и суффикс.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">Активные пользователи</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1 234 567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">Сумма сделок</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102 400,50</span>
        <span class="lh-statistic__suffix">млн</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-statistic title="Активные пользователи" value="1234567"></lh-statistic>
<lh-statistic title="Сумма сделок" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## Очень большие числа

Если в `value` передана строка из одних цифр, используется строковое
форматирование: даже при превышении `Number.MAX_SAFE_INTEGER` точность не
теряется:

```xml
<lh-statistic title="Счётчик snowflake ID" value="9007199254740993"></lh-statistic>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (строка над числом) | string | — |
| value | Статистическое значение (строка может вместить очень большое число) | string / number | `0` |
| precision | Точность числа (количество знаков после запятой) | number | `0` |
| separator | Разделитель тысяч (пустая строка — без группировки) | string | `,` |
| prefix | Префикс (например, ¥) | string | — |
| suffix | Суффикс (например, единица измерения) | string | — |
