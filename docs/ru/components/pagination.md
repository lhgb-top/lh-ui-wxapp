# Постраничная навигация

Когда данных слишком много, используйте постраничную навигацию, чтобы разбить их.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-pagination lh-pagination--full">
    <view class="lh-pagination__btn lh-pagination__btn--prev"><text>‹</text></view>
    <view class="lh-pagination__pages">
      <view class="lh-pagination__btn lh-pagination__page">1</view>
      <view class="lh-pagination__btn lh-pagination__page lh-pagination__page--active">2</view>
      <view class="lh-pagination__btn lh-pagination__page">3</view>
      <span class="lh-pagination__ellipsis">•••</span>
      <view class="lh-pagination__btn lh-pagination__page">10</view>
    </view>
    <view class="lh-pagination__btn lh-pagination__btn--next"><text>›</text></view>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-pagination
  total="100"
  current="{{current}}"
  bind:update:current="onPageChange"
  bind:change="onPageChange"
></lh-pagination>
```

```ts
Page({
  data: { current: 3 },
  onPageChange(event) { this.setData({ current: event.detail.current }) },
})
```

## Полный функционал

```xml
<lh-pagination
  total="500"
  show-total
  show-size-changer
  show-jumper
  bind:size-change="onSizeChange"
></lh-pagination>
```

Переключение количества записей несёт встроенный `picker` (режим selector);
поле перехода на страницу — «редактирование черновика + разовая отправка по
confirm/blur».

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| total | Общее количество записей | number | `0` |
| page-size | Количество записей на странице | number | `10` |
| current | Текущая страница (управляемая, передаётся обратно через `bind:update:current`) | number | `1` |
| page-sizes | На выбор: количество записей на странице | number[] | `[10, 20, 30, 40]` |
| show-total | Показывать общее количество записей | boolean | `false` |
| show-size-changer | Показывать переключатель количества записей | boolean | `false` |
| show-jumper | Показывать поле перехода на страницу | boolean | `false` |
| simple | Лаконичный режим | boolean | `false` |
| disabled | Отключено | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:current | Изменение текущей страницы | `{ value }` |
| change | Изменение текущей страницы | `{ current, pageSize }` |
| update:page-size | Изменение количества записей на странице | `{ value }` |
| size-change | Изменение количества записей на странице | `{ pageSize }` |
