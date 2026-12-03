# Диаграмма

Лёгкий компонент диаграмм: линейный / с областями / столбчатый / круговой / кольцевый —
пять форм в одном, отрисовка собственным кодом на canvas 2d, без сторонних
графических библиотек. Расчёт масштабов, геометрия и определение попаданий
выполняются каркасом framework-agnostic чистых функций share
(`core/chart`); тот же геометрический результат в будущем на web-стороне
сможет напрямую рендерить SVG.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (рисунок — лишь структурная схема)</p>

## Базовое использование

`type` переключает тип диаграммы, `data` имеет структуру `{ labels, series }`
(изоморфная форма uCharts):

```xml
<!-- Линия -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- Столбцы (стопка stack) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- Области -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- Круговая -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- Кольцевая (или pie + inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['Пн', 'Вт', 'Ср', 'Чт'],
      series: [
        { name: 'Посещения', data: [120, 200, 150, 80] },
        { name: 'Заказы', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['Сине-белый фарфор', 'Зелёный сосны', 'gamboge', 'Киноварь'],
      series: [{ name: 'Доля ремёсел', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## Сглаживание линий

`smooth` использует монотонную кубическую кривую Безье (Fritsch–Carlson,
монотонные данные без перелёта):

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## Стопка

`stack` складывает столбцы / области по категориям (отрицательные значения
включаются в стопку как 0; для сравнения положительных и отрицательных
используйте групповую форму):

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## Кольцевая диаграмма

`type="donut"` (внутренний радиус по умолчанию 0.6) или `type="pie"` с
`inner-radius` (доля 0-1):

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## Взаимодействие

- **Сенсорная подсказка**: касание / перетаскивание по диаграмме попадает в
  точки данных, всплывает WXSS-слой подсказки; столбчатая диаграмма показывает
  значение одного ряда, линейная — все ряды по категории (перекрёстная линия),
  круговая — значение сектора и его долю. При отпускании срабатывает событие
  `select` (`detail: { label, seriesName, value, x, y }`).
- **Легенда**: нажатие на элемент легенды переключает видимость ряда
  (столбцы / линии) или сектора (круговая), с автоматической перерисовкой.
- **Анимация появления**: `animated` управляет ростом столбцов / прорисовкой
  линий / обходом секторов (canvas requestAnimationFrame, 450 мс).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## Пустое состояние

При отсутствии рядов или полностью пустых данных выводится текст-заглушка
(`empty-text`, по умолчанию «Нет данных»):

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="Нет данных для диаграммы"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип диаграммы (`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | Данные (`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | Высота холста (px, ширина следует за контейнером) | number | `320` |
| animated | Анимация появления | boolean | `true` |
| show-legend | Показывать легенду (переключение видимости нажатием) | boolean | `true` |
| show-tooltip | Слой подсказки при касании | boolean | `true` |
| smooth | Сглаживание линий для line | boolean | `false` |
| stack | Стопка для bar / area | boolean | `false` |
| inner-radius | Доля внутреннего радиуса pie (0 — сплошной / 0.6 — кольцо; donut по умолчанию 0.6, берётся меньшее с этим свойством) | number | `0` |
| empty-text | Текст пустого состояния | string | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| select | Срабатывает при отпускании касания, попавшего в точку данных | `{ label, seriesName, value, x, y }` |

::: tip Платформенная деградация
- Шаблоны мини-программы не поддерживают SVG: источник стилей chart в share
  ориентирован на web-SVG-форму, на данной платформе тот же геометрический
  результат потребляется через `<canvas type="2d">` + Path2D
  (кроссплатформенная изоморфность).
- canvas не может напрямую читать CSS-переменные: цвета темы (светлая / тёмная,
  пресеты) разрешаются в конкретные значения через computedStyle скрытого
  зонда, при неудаче — откат к палитре того же источника.
- Токен скругления столбцов `--lh-chart-bar-radius` в v1 не участвует в
  отрисовке canvas (столбцы прямоугольные).
- Поддержка canvas 2d в движке Skyline требует проверки на реальном
  устройстве; рекомендуется использовать режим WebView.
:::
