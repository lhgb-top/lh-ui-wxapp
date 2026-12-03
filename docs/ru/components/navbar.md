# Верхняя панель навигации

Навигация верхнего уровня приложения: заголовок по центру + левые / правые
действия (текст и иконка могут отображаться одновременно). При фиксированном
размещении наверху (`fixed`) автоматически добавляется заполнитель против
западания (высота заполнителя 44px, совпадает с токеном styles). События
`left-click` / `right-click` генерируются внутренним `catchtap`, а сторона
использования в обратном вызове сама выполняет `wx.navigateBack` и другие
навигационные действия.

> **Платформенные отличия (зарегистрировано)**: `fixed` и геометрия заполнителя
> реализованы на этом конце (модификатор `--fixed` из share styles +
> представление-заполнитель `.lh-navbar__placeholder`); `placeholder` по
> умолчанию следует за `fixed` (нормализуется функцией share `resolveNavbarProps`).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>Назад</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Библиотека компонентов lh-ui</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>Настройки</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

`title` — заголовок по центру; `left-text` / `left-icon` и `right-text` /
`right-icon` — при непустом значении любого из них рендерится соответствующая
зона действий:

```xml
<lh-navbar title="Библиотека компонентов lh-ui" left-text="Назад" left-icon="arrow-left" />
```

## События левых / правых действий

Зона действий через `catchtap` генерирует `left-click` / `right-click`
(пустой detail):

```xml
<lh-navbar
  title="Подробнее"
  left-text="Назад"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## Фиксация наверху и заполнитель

`fixed` фиксирует панель наверху (z-index 1000, ниже floating-panel и стека
попапов), `placeholder` по умолчанию следует за `fixed` (заполнитель против
западания); явный `placeholder="{{false}}` отключает заполнитель
(управляйте вёрсткой самостоятельно):

```xml
<lh-navbar title="Фиксация наверху" fixed="{{true}}" />
<!-- Эквивалентно -->
<lh-navbar title="Фиксация наверху" fixed="{{true}}" placeholder="{{true}}" />
```

## Разделительная линия снизу

`bordered` по умолчанию `true` (разделительная линия снизу);
`bordered="{{false}}"` отключает её:

```xml
<lh-navbar title="Без разделительной линии" bordered="{{false}}" />
```

## Пользовательский слот заголовка

Если `title` не передан, заголовок несёт слот по умолчанию:

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>Пользовательский заголовок</text>
  </view>
</lh-navbar>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок по центру | string | `''` |
| left-text | Текст левой кнопки (может отображаться вместе с left-icon) | string | `''` |
| left-icon | Имя левой иконки (имя глифа iconfont) | string | `''` |
| right-text | Текст правой кнопки (может отображаться вместе с right-icon) | string | `''` |
| right-icon | Имя правой иконки (имя глифа iconfont) | string | `''` |
| bordered | Разделительная линия снизу | boolean | `true` |
| fixed | Фиксация наверху | boolean | `false` |
| placeholder | Заполнитель при fixed против западания (по умолчанию совпадает с fixed) | boolean | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Зона заголовка (действует, когда title не передан) |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| left-click | Нажатие на левое действие (рендерится по условию showLeft) | — |
| right-click | Нажатие на правое действие (рендерится по условию showRight) | — |
