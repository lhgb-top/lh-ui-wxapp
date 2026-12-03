# Интервал

Согласованные отступы между компонентами: предустановленные значения сопоставляются
с токенами spacing, также поддерживаются пиксельные значения.

<div class="sim-frame">
  <div class="lh-space lh-space--horizontal lh-space--medium" style="margin-bottom: 16px;">
    <button class="lh-button lh-button--default lh-button--small">А</button>
    <button class="lh-button lh-button--default lh-button--small">Б</button>
    <button class="lh-button lh-button--default lh-button--small">В</button>
  </div>
  <div class="lh-space lh-space--vertical lh-space--large">
    <button class="lh-button lh-button--primary lh-button--small">Вертикаль large</button>
    <button class="lh-button lh-button--default lh-button--small">Вертикаль large</button>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-space size="small">
  <lh-button size="small">Кнопка 1</lh-button>
  <lh-button size="small">Кнопка 2</lh-button>
</lh-space>
```

## Вертикальное направление и пользовательские отступы

```xml
<lh-space direction="vertical" size="large">
  <lh-button>Первый пункт</lh-button>
  <lh-button>Второй пункт</lh-button>
</lh-space>

<!-- Число пикселей / массив [горизонталь, вертикаль] (литерал WXML передаётся напрямую, без data) -->
<lh-space size="{{12}}">…</lh-space>
<lh-space size="{{[8, 16]}}">…</lh-space>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| direction | Направление размещения (horizontal / vertical) | string | `horizontal` |
| size | Отступ: `small` / `medium` / `large` / число пикселей / [горизонталь, вертикаль] | string / number / number[] | `medium` |
| wrap | Перенос строк (только для горизонтального направления) | boolean | `true` |
| alignment | Выравнивание (start / center / end / baseline) | string | `start` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое с отступами (отступ применяется к каждому дочернему узлу) |
