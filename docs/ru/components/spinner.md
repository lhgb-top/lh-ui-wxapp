# Spinner (вращающийся индикатор)

Лёгкий вращающийся индикатор загрузки: view + кольцо через border (на стороне
мини-программы нет SVG).

<div class="sim-frame">
  <div style="display: flex; gap: 24px; align-items: center; padding-top: 12px;">
    <span class="lh-spinner lh-spinner--small" style="width: 16px; height: 16px;"></span>
    <span class="lh-spinner lh-spinner--medium" style="width: 24px; height: 24px;"></span>
    <span class="lh-spinner lh-spinner--large" style="width: 32px; height: 32px; color: #6a8eff;"></span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-spinner></lh-spinner>
```

## Размер

```xml
<lh-spinner size="mini"></lh-spinner>
<lh-spinner size="small"></lh-spinner>
<lh-spinner size="medium"></lh-spinner>
<lh-spinner size="large"></lh-spinner>
<lh-spinner size="x-large"></lh-spinner>
```

## Цвет

```xml
<lh-spinner color="#6a8eff"></lh-spinner>
```

Если `color` не передан, используется цвет текста (наследование `currentColor`),
индикатор можно совмещать с текстом.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| size | Размер (`mini` / `small` / `medium` / `large` / `x-large`) | string | `medium` |
| color | Цвет (пустая строка — наследовать цвет текста) | string | — |
