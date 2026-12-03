# Выбор цвета

Выбор цвета: панель насыщенности + ползунки оттенка и прозрачности
(сенсорное перетаскивание с немедленной фиксацией) + палитра пресетов + ввод
hex/rgb. Цветовые преобразования и имена классов — всё через чистые функции
share core (`parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb`,
единый источник).

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## Прозрачность / палитра пресетов

`show-alpha` включает ползунок прозрачности (шахматный фон); `predefine`
принимает массив пресетов (строки hex / rgb, разбираются функцией share
`parseColorString`, недопустимые цвета пропускаются):

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## Формат вывода

`format` поддерживает `hex` (по умолчанию) и `rgb`; поле ввода в панели
фиксирует значение в два шага (нажатие клавиши «готово» / потеря фокуса),
при недопустимом вводе — откат к текущему значению:

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## Сенсорное перетаскивание

Панель насыщенности и ползунки изоморфны ветке uniapp MP: touchstart
фиксирует ось и предварительно измеряет, touchmove пересчитывает по
`touches[0]` относительно прямоугольника трека с немедленной фиксацией,
touchend завершает сессию.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущий цвет (строка hex / rgb, пустая строка — не выбран) | string | `''` |
| format | Формат вывода `hex` / `rgb` | string | `hex` |
| show-alpha | Ползунок прозрачности | boolean | `false` |
| predefine | Палитра пресетов (массив строк hex / rgb) | array | `[]` |
| size | Размер `small` / `medium` / `large` | string | `medium` |
| disabled | Отключено | boolean | `false` |
| clearable | Можно очистить | boolean | `false` |
| placeholder | Текст-плейсхолдер при отсутствии выбора | string | `''` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:model-value | Изменение цвета (немедленно при перетаскивании / при фиксации ввода и образца) | `{ value }` |
| change | Изменение цвета | `{ value }` |
| clear | Очистка | — |
| visible-change | Видимость панели | `{ visible }` |

## Платформенная деградация

- Фон панели насыщенности — сплошной hsl текущего оттенка (как в ветке
  uniapp MP; двухслойного градиента «по горизонтали белый → чистый цвет, по
  вертикали прозрачный → чёрный» в правилах share styles нет, на платформе
  визуал самостоятельно не добавляется — ожидается дополнения со стороны
  share)
- Тонкая настройка с клавиатуры (паттерн slider APG) не подключена: в MP нет
  клавиатурных событий, ориентир — перетаскивание / образцы цвета / ввод
- Атрибуты aria не подключены (в MP нет канала атрибутов доступности)
