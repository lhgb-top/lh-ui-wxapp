# CircleProgress кольцевой индикатор

Кольцевой индикатор прогресса: круг-трек + дуга прогресса + текст процента
внутри кольца; подходит для хода задач, использования квоты, доли загрузки и
других сценариев. Полностью контролируемый, без событий: прогресс всецело
определяется `model-value`.

> **Платформенные отличия (зарегистрировано)**: на данной платформе используется
> **форма canvas 2d** — шаблоны мини-программы не поддерживают SVG
> (SVG-форма circle-progress из share ориентирована на web-сторону); круг-трек
> и дуга прогресса рисуются функциями share core `drawCircleTrack` /
> `drawCircleArc` прямо на `<canvas type="2d">` (способ получения контекста
> тот же, что у lh-chart: SelectorQuery `.node()` + резервное хранение dpr);
> текст внутри кольца накладывается абсолютно позиционированным view
> (`lh-circle-progress__text`), что обеспечивает естественную чёткость текста.
> wxml не может вызывать функции, поэтому текст / имена классов / атрибуты
> доступности предварительно рассчитываются слоем logic
> `createLhCircleProgressViewState` и передаются прямо в шаблон. `format` —
> свойство-функция, мини-программы не поддерживают свойства-функции,
> **на данной платформе не реализовано** — форматирование текста
> предусматривается на стороне использования через своё значение text
> (например, через slot или обёртку из одного компонента), текст по умолчанию —
> округлённый процент.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Кольцевой индикатор 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Градиентный кольцевой индикатор 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (рисунок — лишь структурная схема)</p>

## Базовое использование

`model-value` — процент 0-100 (отрицательные и превосходящие 100 значения
ограничиваются share `clampPercent`):

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## Градиентная цветовая группа

При передаче массива в `color` его концы служат концами градиента (линейный
градиент canvas 2d, по диагонали):

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## Размер / обводка / свой цвет

`size` — диаметр кольца (ширина и высота canvas), `stroke-width` — толщина
обводки; `track-color` задаёт свой цвет трека, при отсутствии используется
платформенный резервный цвет (того же источника, что и токены styles):

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## Против часовой стрелки / начальный угол

`clockwise` по умолчанию направлен по часовой стрелке; `start-angle`
отсчитывается от положения «12 часов», положительное направление — по часовой
стрелке:

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## Без текста

`show-text=false` добавляет модификатор `--no-text` (WXSS скрывает слой
текста):

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## Форма концов обводки

`linecap` может быть `butt` / `round` / `square`, по умолчанию `round`:

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Процент прогресса 0-100 (контролируемый, ограничивается к [0, 100]) | `number \| null` | `0` |
| size | Размер кольца, px (диаметр, ширина и высота canvas) | `number \| null` | `120` |
| stroke-width | Толщина обводки, px | `number \| null` | `6` |
| color | Цвет прогресса: один цвет или массив для градиента (концы служат концами градиента; при отсутствии — резервный основной цвет) | `string \| string[]` | `''` |
| track-color | Цвет трека (при отсутствии — резервный цвет трека) | `string` | `''` |
| clockwise | По часовой стрелке | `boolean` | `true` |
| start-angle | Начальный угол (градусы, 0 = положение «12 часов», положительное направление — по часовой стрелке) | `number \| null` | `0` |
| show-text | Показывать текст процента по умолчанию | `boolean` | `true` |
| format | Форматер текста (**мини-программы не поддерживают свойства-функции, на данной платформе не реализовано**, заглушка для выравнивания контракта) | `null` | `null` |
| linecap | Форма концов обводки (butt / round / square) | `string` | `'round'` |
| label | Доступное имя (при отсутствии откат к тексту процента) | `string` | `''` |

## Доступность

Корневой узел `aria-role="progressbar"` + семантика диапазона
`aria-valuenow` / `aria-valuemin=0` / `aria-valuemax=100`; `label` задаёт
доступное имя (например, «Прогресс загрузки»), при отсутствии используется
откат к тексту процента. Компонент не генерирует событий.
