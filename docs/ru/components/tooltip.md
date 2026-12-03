# Tooltip (подсказка)

Текстовая подсказка, появляющаяся при нажатии / долгом нажатии на целевой
элемент.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">Это текст подсказки</span>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tooltip content="Это текст подсказки" placement="top">
  <lh-button size="small">Подсказка сверху</lh-button>
</lh-tooltip>
```

Нажатие и долгое нажатие проходят через один и тот же механизм-предохранитель
видимости; корень триггера зафиксирован как inline-block, сжимаясь до ширины
содержимого.

## Максимальная ширина

```xml
<lh-tooltip content="При длинном тексте сжатие и перенос строк через max-width." max-width="160"></lh-tooltip>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текст | string | — |
| placement | Сторона появления (12 сторон share) | string | `top` |
| trigger | Способ запуска (на платформе: click / долгое нажатие; hover деградирует до нажатия) | string | `click` |
| max-width | Максимальная ширина | string / number | — |
| disabled | Отключено | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| visible-change | Изменение видимости (одно событие, без разделения show/hide) | `{ visible }` |

::: tip Платформенные ограничения
effect зафиксирован как dark (как в uniapp); задержки видимости действуют
только для hover/focus в H5, click срабатывает мгновенно.
:::
