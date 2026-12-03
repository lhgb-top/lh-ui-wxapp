# Выдвижная панель

Плавающий слой, выдвигающийся с края экрана, для детальных операций.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">Маска</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">Правая панель</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button bind:click="open">Открыть выдвижную панель</lh-button>
<lh-drawer model-value="{{visible}}" title="Заголовок" bind:update:model-value="onClose">
  <view>Содержимое выдвижной панели</view>
  <view slot="footer">Нижние кнопки</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` контролируемый, изменения передаются обратно через
`update:model-value`. Переходы входа и выхода обеспечиваются конечным
автоматом на фазовых классах + setTimeout (300 мс, выровнено с длительностью
share scss).

## Направление и размер

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

Направления `right` / `left` / `top` / `bottom`; размер: для лева/права —
ширина, для верха/низа — высота, число преобразуется в px.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Видимость (контролируемая) | boolean | `false` |
| title | Заголовок | string | — |
| direction | Направление | string | `right` |
| size | Размер панели | string / number | `30%` |
| mask-closable | Закрытие по нажатию на маску | boolean | `true` |
| show-close | Показывать кнопку закрытия | boolean | `true` |
| lock-scroll | Блокировка прокрутки насквозь | boolean | `true` |
| close-on-esc | Закрытие по ESC (на платформе нет ESC, объявление игнорируется) | boolean | `true` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Тело выдвижной панели |
| footer | Низ |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:model-value | Изменение видимости | `{ value }` |
| open | Открытие (model-value false→true) | — |
| close | Закрытие | `{ reason }` |
