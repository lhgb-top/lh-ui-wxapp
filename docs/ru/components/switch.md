# Переключатель

Отрисовка собственными видами (встроенные стили `<switch>` сложно привести к
единообразию на всех платформах, поэтому используется собственная отрисовка,
визуально согласованная с остальными платформами).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-switch checked="{{checked}}" bind:change="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## С текстом / состояния

```xml
<lh-switch active-text="Вкл" inactive-text="Выкл"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| checked | Отмеченное состояние (управляемое) | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| loading | Загрузка (нажатия отключены, показывается вращающийся значок) | boolean | `false` |
| size | Размер | string | Глобальная настройка или `medium` |
| active-text | Текст включённого состояния | string | — |
| inactive-text | Текст выключенного состояния | string | — |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:change | Переключение | `{ checked }` |
