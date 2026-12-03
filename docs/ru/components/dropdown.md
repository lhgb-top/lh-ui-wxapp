# Выпадающее меню

Сворачивает действия или меню в выпадающее меню.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">Выпадающее меню ▾</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">Выпадающее меню ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">Действие 1</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>Действие 2</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>Действие 3</lh-dropdown-item>
  </view>
</lh-dropdown>
```

Слот по умолчанию несёт триггер; пункты меню помещаются в именованный слот
`menu`. Меню вынесено в `lh-root-portal` (двухкадровое асинхронное измерение,
выровненное с share computePosition), прозрачная маска внутри страницы
обрабатывает закрытие по нажатию вне меню.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## Способ срабатывания

```xml
<!-- hover / focus на платформе деградирует до переключения по нажатию -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu выполняется через longpress -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| trigger | Способ срабатывания (`click` / `hover` / `contextmenu`) | string | `click` |
| placement | Положение всплытия (12 позиций share) | string | `bottom-start` |
| visible | Видимость (контролируемая, передаётся обратно через `bind:update:visible`) | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| hide-on-click | Автоматическое закрытие после нажатия на пункт меню | boolean | `true` |
| popper-class | Дополнительный класс всплывающего слоя | string | — |
| max-height | Максимальная высота меню | string / number | — |

## Dropdown-item.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| command | Значение команды (всплывает при нажатии) | string / number | — |
| disabled | Отключено | boolean | `false` |
| divided | Показывать разделитель | boolean | `false` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:visible | Изменение видимости | `{ value }` |
| command | Нажатие на пункт меню | `{ command }` |
| visible-change | Изменение видимости | `{ visible }` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |
| menu | Содержимое меню (lh-dropdown-item) |

::: tip Платформенные ограничения
При выходе триггера из видимой области меню автоматически не сворачивается
(нет единого канала слежения за прокруткой и изменением размеров); переходы
входа и выхода не привязаны.
:::
