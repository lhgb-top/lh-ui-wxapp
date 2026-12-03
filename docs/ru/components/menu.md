# Меню навигации

Список меню, обеспечивающий навигацию по страницам и функциям.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">Рабочее место</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>Библиотека компонентов</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">Группа навигации</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование (вертикальный встроенный)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">Рабочее место</lh-menu-item>
  <lh-sub-menu index="1" title="Библиотека компонентов">
    <lh-menu-item index="1-2">Базовые компоненты</lh-menu-item>
    <lh-menu-item index="1-3">Отображение данных</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">Группа навигации</lh-menu-item>
</lh-menu>
```

## Горизонтальный режим (выпадающая панель)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">Главная</lh-menu-item>
  <lh-sub-menu index="components" title="Компоненты">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

Подменю в горизонтальном / свёрнутом режиме выносятся в выпадающую панель
через `lh-root-portal` (выравнивание с share computePosition методом измерения
за два кадра), а закрытие по нажатию вне панели обрабатывается прозрачной
маской на странице.

## Menu.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | index активного элемента (управляемое, передаётся обратно через `bind:update:model-value`) | string | — |
| mode | Режим (`horizontal` / `vertical`) | string | `vertical` |
| collapse | Свёрнуто (подменю превращается в выпадающую панель) | boolean | `false` |
| default-openeds | Список index подменю, открытых по умолчанию | string[] | `[]` |
| openeds | Управляемый список открытых (включается при непустом значении) | string[] | `[]` |
| unique-opened | Держать открытым только одно подменю | boolean | `false` |

## Menu-item / Sub-menu.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Уникальный идентификатор (обязательный) | string | — |
| title | Заголовок (sub-menu) | string | — |
| disabled | Отключено | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:model-value | Изменение активного элемента | `{ value }` |
| select | Выбранный элемент | `{ index, indexPath }` |
| update:openeds | Изменение списка открытых (управляемый режим) | `{ value }` |
| open / close | Развёртывание / свёртывание подменю | `{ index, indexPath }` |

::: tip Временно не поддерживается на платформе
Вложенные sub-menu (sub-menu внутри sub-menu) пока не поддерживаются: relations
мини-программы не позволяют одновременно объявить обе стороны — parent и child —
для одной цели. Развёртывание по наведению только на H5, на этой платформе
всегда переключение по нажатию.
:::
