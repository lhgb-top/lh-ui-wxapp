# Popover (всплывающее окно)

При нажатии / наведении на элемент появляется всплывающее окно, несущее более
богатое содержимое.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">Заголовок</div>
      <div class="lh-popover__content">Это содержимое всплывающего окна.</div>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-popover title="Заголовок" placement="top">
  <lh-button size="small">Нажмите, чтобы открыть</lh-button>
  <view slot="content">Это содержимое всплывающего окна.</view>
</lh-popover>
```

Триггер находится в слоте по умолчанию; содержимое всплывающего окна — в
именном слоте `content`. Слой выносится через root-portal + измерение за два
кадра (переворот стороны + стрелка указывает на центр триггера).

## Сторона / ширина / стрелка

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| placement | Сторона появления (12 сторон share) | string | `top` |
| trigger | Способ запуска (hover / focus на платформе деградирует до нажатия) | string | `click` |
| width | Ширина вынесенного слоя | string / number | — |
| title | Заголовок | string | — |
| visible | Видимость (управляемая) | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| arrow | Показывать стрелку | boolean | `true` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |
| content | Содержимое всплывающего окна |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:visible | Изменение видимости | `{ value }` |
| show / hide | Появление / скрытие | — |
