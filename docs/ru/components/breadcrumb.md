# Хлебные крошки

Показывают путь к текущей странице и позволяют быстро вернуться на любой
из предыдущих уровней.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Главная</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Компоненты</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">Хлебные крошки</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">Главная</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">Компоненты</lh-breadcrumb-item>
  <lh-breadcrumb-item>Хлебные крошки</lh-breadcrumb-item>
</lh-breadcrumb>
```

При непустом `to` и не на последнем элементе пункт рендерится как кликабельная
ссылка, клик идёт через `wx.navigateTo`.

## Свёртывание

`max-items` задаёт максимальное число отображаемых пунктов (при превышении
средние пункты сворачиваются и показывается кнопка с многоточием, клик
разворачивает их):

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>Уровень 1</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>Уровень 6 (текущий)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| separator | Разделитель | string | `/` |
| max-items | Максимальное число отображаемых пунктов (`< 2` — без свёртывания) | number | `0` |

## Breadcrumb-item.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| to | Путь к странице перехода (начинается с `/`; рендерится ссылкой не на последнем пункте) | string | — |

## Breadcrumb-item.slots

| Слот | Описание |
| --- | --- |
| default | Содержимое пункта |
