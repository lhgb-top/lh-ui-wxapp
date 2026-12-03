# Якорь

Переход к заданной позиции на странице.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-anchor">
    <div class="lh-anchor__list">
      <div class="lh-anchor__item"><div class="lh-anchor__link lh-anchor__link--active">Раздел 1</div></div>
      <div class="lh-anchor__item"><div class="lh-anchor__link" style="padding-left: 12px;">Раздел 2</div></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-anchor items="{{items}}" scroll-top="{{scrollTop}}" offset="20"
  bind:change="onAnchorChange" bind:click="onAnchorClick"></lh-anchor>
<view id="section-1">Содержимое раздела 1</view>
<view id="section-2">Содержимое раздела 2</view>
```

```ts
Page({
  data: { scrollTop: 0, items: [{ id: 'section-1', title: 'Раздел 1' }] },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Клик по якорю: если передан `target`, генерируется событие
`update:scrollIntoView`, которое пользователь привязывает к `scroll-into-view`
scroll-view; если не передано — откат через `wx.pageScrollTo({ selector })`.
Узлы-якори находятся на странице пользователя, измерение идёт через
page-level SelectorQuery.

## Вложенность

`items` поддерживает вложенность через `children` (отступ по уровню
расставляется автоматически):

```ts
items: [{ id: 'a', title: 'A', children: [{ id: 'a1', title: 'A1' }] }]
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| items | Список якорей (`id` / `title` / `children`) | array | `[]` |
| target | Метка целевого scroll-view (при передаче идёт через событийный контракт) | string | — |
| scroll-top | Подставляемое значение прокрутки | number | `0` |
| offset | Отступ от верхнего края | number | `0` |
| direction | Направление расположения | string | `vertical` |
| smooth | Плавная прокрутка (для page-level отката) | boolean | `true` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| change | Изменение активного якоря | `{ id }` |
| click | Клик по ссылке-якорю | `{ id }` |
| update:scrollIntoView | Контракт позиционирования прокрутки (привязывается к scroll-into-view) | `{ id }` |
