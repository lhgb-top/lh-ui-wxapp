# Календарь

Сетка 7 колонок из чистых view (42 ячейки, разбитых по неделям; истинный
источник — share `generateCalendarDays`), перелистывание месяцев —
`shiftCalendarMonth`. Три режима выбора: single / range (начало и конец
фиксируются двумя нажатиями) / multiple; режим input — триггер-поле +
свёрнутая встроенная панель.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">Ноябрь 2026</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">Вс</span>
            <span class="lh-calendar__weekday">Пн</span>
            <span class="lh-calendar__weekday">Вт</span>
            <span class="lh-calendar__weekday">Ср</span>
            <span class="lh-calendar__weekday">Чт</span>
            <span class="lh-calendar__weekday">Пт</span>
            <span class="lh-calendar__weekday">Сб</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущий выбор (single — Date, range и multiple — Date[]. Привязка в wxml сериализует Date, внутри компонента используется толерантный разбор: `Date` / числовой таймстамп / строка `yyyy-MM-dd`[ `HH:mm`], см. платформенную деградацию; в properties объявлено `type: null` — любой тип) | Date \| number \| string \| Date[] | `null` |
| selection | Режим выбора `single` / `range` / `multiple` | string | `single` |
| range | Ограничение диапазона выбираемых дат (даты вне диапазона отключены) | array | `null` |
| mode | Форма отображения `panel` — постоянно / `input` — разворачивается по нажатию | string | `panel` |
| panels | Количество одновременно отображаемых месячных панелей | number | `1` |
| placeholder | Плейсхолдер для режима input | string | `''` |
| close-on-select | Автоматически ли сворачивать панель после выбора в режиме input | boolean | `true` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:model-value | Изменение выбора | `{ value }` |
| change | Изменение выбора | `{ value }` |

## Платформенная деградация

- Именованные слоты `header` / `cell` не реализованы (в MP нет scoped-слотов)
- Клавиатурная навигация не реализована (в MP нет событий клавиатуры);
  интерфейсные тексты зафиксированы на китайском
- Подход к `model-value`: привязка данных в wxml сериализует `Date`
  (таймстамп / строка `yyyy-MM-dd`), внутри компонента используется
  толерантный разбор (`Date` / числовой таймстамп / строка
  `yyyy-MM-dd`[ `HH:mm`]), нераспознанные значения откатываются к привязке
  «сегодня» (тот же зарезервированный подход P-08, что и у date-picker);
  выбранное состояние и текст отображения проходят через тот же разбор,
  остальные сериализованные формы вызывающая сторона должна предварительно
  преобразовать в одну из трёх указанных
