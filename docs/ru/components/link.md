# Ссылка

Текстовая ссылка: семантические цвета и форма подчёркивания определяются чистыми
функциями share core (источник истины `getLinkClassNames`). Навигационной
семантики `href` на платформе нет, нажатие единообразно обрабатывается через
`bind:click` на стороне бизнес-уровня.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">Обычная ссылка</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">Основная</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">Успех</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">Предупреждение</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">Опасность</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">Информация</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">Постоянное подчёркивание</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">Отключено</span></span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-link bind:click="onClick">Подробнее</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'Нажатие на ссылку (обрабатывается бизнес-уровнем)', icon: 'none' })
  },
})
```

## Семантические типы

```xml
<lh-link type="primary" bind:click="onClick">Основная</lh-link>
<lh-link type="success" bind:click="onClick">Успех</lh-link>
<lh-link type="warning" bind:click="onClick">Предупреждение</lh-link>
<lh-link type="danger" bind:click="onClick">Опасность</lh-link>
<lh-link type="info" bind:click="onClick">Информация</lh-link>
```

## Форма подчёркивания

```xml
<lh-link type="primary" underline="always">Постоянное подчёркивание</lh-link>
<lh-link type="primary" underline="none">Без подчёркивания</lh-link>
<lh-link type="primary" underline="hover">По умолчанию (на платформе нет наведения)</lh-link>
```

## Отключение

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">Отключённая ссылка</lh-link>
```

В отключённом состоянии `bind:click` не срабатывает.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Семантический тип `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | Форма подчёркивания `always` / `hover` / `none` | string | `hover` |
| disabled | Отключено | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:click | Нажатие (в отключённом состоянии не срабатывает) | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Текст ссылки |
| prefix | Место под переднюю иконку |
| suffix | Место под заднюю иконку |

## Платформенная деградация

- `href` / `target` не подключаются: в MP нет тега `a` с навигационной семантикой,
  нажатие единообразно обрабатывается через событие `bind:click` на стороне
  бизнес-уровня (как и в ветке uniapp MP)
- Форма подчёркивания hover на платформе не работает (нет семантики наведения):
  форма hover по умолчанию рендерится без подчёркивания, а модификаторы
  `always` / `none` попадают на текстовый узел `.lh-link__text` через
  сборочный патч (у view нет возможности рендерить текстовое украшение)
- Атрибуты aria не подключаются (в MP нет канала атрибутов доступности)
