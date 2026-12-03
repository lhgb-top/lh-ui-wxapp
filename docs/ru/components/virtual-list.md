# Виртуальный список

Виртуальный список фиксированной высоты: `scroll-view` как порт прокрутки +
фантом, растягивающий общую высоту + окно со смещением translateY (share
`computeRange` как единый источник). `item-size` — декларативная
фиксированная высота (режим динамической высоты на платформе не
поддерживается, см. «Платформенная деградация»).

<div class="sim-frame">
  <div class="lh-virtual-list" style="height: 144px; overflow: hidden;">
    <div class="lh-virtual-list__phantom" style="position: relative;">
      <div class="lh-virtual-list__window">
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Элемент 0</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Элемент 1</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Элемент 2</div>
        <div class="lh-virtual-list__item" style="height: 36px; line-height: 36px;">Элемент 3</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-virtual-list data="{{items}}" height="{{320}}" item-size="{{48}}"></lh-virtual-list>
```

```ts
Page({
  data: {
    items: Array.from({ length: 500 }, (_, i) => ({
      key: i,
      text: 'Элемент списка ' + (i + 1),
    })),
  },
})
```

Текст элемента берётся из поля `text` элемента data (откат к `String(item)`).

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Источник данных (текст элемента — из поля text, откат String(item)) | array | `[]` |
| height | Высота контейнера (число — px) | number \| string | `300` |
| item-size | Высота элемента в режиме фиксированной высоты | number | `40` |
| overscan | Количество запасных элементов (overscan) | number | `2` |

## Платформенная деградация

- Динамическая высота `itemSize` не поддерживается: функции нельзя передать
  через properties, на платформе поддерживается только декларативная
  фиксированная высота `item-size` (в MP нет ResizeObserver, тот же подход,
  что в MP-ветви uniapp)
- Пользовательский шаблон элемента через слот default не поддерживается: в
  MP нет слотов области видимости, внутри элемента недоступны данные index /
  item, текст элемента берётся из поля text
