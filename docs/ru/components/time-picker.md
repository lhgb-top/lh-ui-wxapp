# Выбор времени

Выбор времени: три колонки часов / минут / секунд на `scroll-view` (колонка
секунд рендерится, только если `format` содержит `ss`), позиционирование
через якорь `scroll-into-view` на текущий выбранный элемент; носитель
`lh-root-portal` + двухкадровое измерение + прозрачная маска внутри страницы.
Генерация колонок / форматирование / проверка корректности — через чистые
функции share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Час</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Мин</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Сек</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">Подтвердить</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Двухшаговая отправка: выбор в колонке применяется сразу (панель не
закрывается), отправка — нажатием «Подтвердить».

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение (Date; null — не выбрано) | Date \| null | `null` |
| size | Размер | string | `''` |
| disabled | Отключено | boolean | `false` |
| clearable | Очищаемое | boolean | `true` |
| placeholder | Плейсхолдер (если не передан, формируется по format) | string | `''` |
| format | Формат времени (секунды отображаются только при наличии ss) | string | `HH:mm:ss` |
| readonly | Только для чтения | boolean | `false` |
| start | Начальный час (пересекается с диапазоном 0~23) | number | `0` |
| end | Конечный час | number | `24` |
| step-hour | Шаг колонки часов | number | `1` |
| step-minute | Шаг колонки минут | number | `1` |
| step-second | Шаг колонки секунд | number | `1` |

## Платформенная деградация

- `arrowControl` (пошаговое перемещение стрелками) и клавиатурная навигация
  не поддерживаются (в MP нет клавиатурных событий; прокрутка отдана
  нативному scroll-view)
- `disabledHours` / `disabledMinutes` / `disabledSeconds` — функциональные
  props, их нельзя передать через properties, не поддерживаются (диапазон
  часов `start` / `end` всё ещё действует)
- Тексты нижней панели идут через share locales (`timepicker.now` /
  `timepicker.confirm`), переключаются через
  `<lh-config-provider locale="en-US">` или `setLhConfig({ locale })`; при
  отсутствии перевода — откат на китайский
