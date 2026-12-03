# Карусель

Горизонтальная карусель: обёртка над нативным `swiper` (жесты не пишутся
вручную), отображение autoplay / interval / circular + единый сбор обратного
вызова change, собственнорисованные dots (bottom — в потоке документа /
overlay — поверх). Математика порядка страниц использует
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Страница 1
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Платформенные отличия (зарегистрировано)**: в нативном WXML WeChat нет
> scoped-слотов, поэтому страницы задаются пользователем в слоте по умолчанию
> **прямым вложением нативных `swiper-item`** (прозрачная передача), а
> количество страниц передаётся через `count` для собственнорисованных dots —
> в отличие от трёх web-платформ («автоматический подсчёт страниц по
> нескольким потомкам в слоте по умолчанию») и uniapp («данные в items»);
> `show-arrow` — форма для web-десктопа, на данной платформе не рендерится.

## Базовое использование

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Страница 1</view></swiper-item>
  <swiper-item><view class="page">Страница 2</view></swiper-item>
  <swiper-item><view class="page">Страница 3</view></swiper-item>
</lh-carousel>
```

## Автопрокрутка и без зацикливания

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Страница 1</view></swiper-item>
  <swiper-item><view class="page">Страница 2</view></swiper-item>
  <swiper-item><view class="page">Страница 3</view></swiper-item>
</lh-carousel>
```

## Управляемая (model-value)

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Индекс текущей страницы (управляемый; если не передан — неуправляемый режим) | `number` | — |
| count | Количество страниц (для собственнорисованных dots; содержимое страниц — напрямую вложенные swiper-item в слоте по умолчанию) | `number` | `0` |
| autoplay | Интервал автопрокрутки, мс (0 / не передано = без автопрокрутки) | `number` | `0` |
| loop | Зацикливание (отображается на circular swiper) | `boolean` | `true` |
| indicator | Форма индикатора | `"dots" \| "none"` | `'dots'` |
| indicator-position | Положение индикатора | `"bottom" \| "overlay"` | `'bottom'` |
| height | Высота, px | `number` | `200` |
| show-arrow | Стрелки влево/вправо для web-десктопа (на данной платформе не рендерится, место в контракте сохранено) | `boolean` | `false` |
| disabled | Отключено (серое отображение и остановка автопрокрутки) | `boolean` | `false` |
| aria-label | Имя доступности (при отсутствии — озвучивание номера страницы) | `string` | — |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| change | Переключение страницы (автопрокрутка / жест пальцем / программный current — единый канал) | `{ value }` |
| input | Обратная запись управляемого индекса (срабатывает вместе с change, когда передан model-value) | `{ value }` |

## Slots

| Имя | Описание |
| --- | --- |
| default (по умолчанию) | Содержимое страниц карусели: прямое вложение нативных `swiper-item`, по одному на страницу |

## Доступность

- Корневой элемент `aria-role="region"` + `aria-roledescription="carousel"`,
  имя доступности берётся из `aria-label` или из текста озвучивания номера
  страницы; у каждой точки dots — `aria-label="n / total"`
