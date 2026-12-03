# Выбор даты

Выбор даты: панель представляет собой три собственных представления на view
(сетка дат 7 столбцов ⇄ 12 клеток месяцев ⇄ 12 клеток лет, нажатие на заголовок
углубляет уровень), носитель `lh-root-portal` + двухкадровое измерение +
прозрачная маска внутри страницы. Генерация календаря и форматирование —
через чистые функции share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">до</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">Дата окончания</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">2026 г., ноябрь</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">Вс</span>
        <span class="lh-date-picker-panel__weekday">Пн</span>
        <span class="lh-date-picker-panel__weekday">Вт</span>
        <span class="lh-date-picker-panel__weekday">Ср</span>
        <span class="lh-date-picker-panel__weekday">Чт</span>
        <span class="lh-date-picker-panel__weekday">Пт</span>
        <span class="lh-date-picker-panel__weekday">Сб</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">Сегодня</span>
        <span class="lh-date-picker-panel__btn">Подтвердить</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Фиксация в два шага: выбор в панели попадает в буфер, и лишь нажатие
«Подтвердить» фиксирует его (как в plus / uniapp); в режимах месяц / год
выбор фиксируется нажатием с немедленным закрытием.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение (Date / пара интервала / null) | Date \| Date[] \| null | `null` |
| mode | Режим `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | Размер | string | `''` |
| disabled | Отключено | boolean | `false` |
| clearable | Можно очистить | boolean | `true` |
| placeholder | Плейсхолдер (при отсутствии генерируется по format) | string | `''` |
| format | Формат отображения (токены фиксированной ширины `yyyy` / `MM` / `dd`) | string | `yyyy-MM-dd` |
| readonly | Только для чтения | boolean | `false` |
| range-separator | Разделитель интервала | string | `至` |

## Платформенная деградация

- `datetime` / `range` согласованы с семейным журналом P-08: тип только
  резервируется (подтверждено, что при передаче интервала извне он не
  перезаписывается); `cellClassName` / `disabledDate` / `minDate` / `maxDate` —
  props-функции / props типа Date, их нельзя передать через properties,
  не подключаются
- Клавиатурная навигация не подключена (в MP нет клавиатурных событий);
  тексты нижней панели берутся из share locales
  (`datepicker.today` / `datepicker.confirm`) и переключаются через
  `<lh-config-provider locale="en-US">` или `setLhConfig({ locale })`,
  при отсутствии перевода — откат к китайскому
