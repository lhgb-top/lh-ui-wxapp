# Потянуть для обновления

Обновление вытягиванием: конечный автомат жестов pulling → loosing → loading →
success; пересчёт смещения и конечный автомат полностью потребляют чистую
логику `@lh-ui/share/lib/core/pull-refresh/logic`. Носителем прокрутки на этом
конце выступает собственный scroll-view компонента (пропы серии
`refresher-enabled`, жесты не пишутся вручную).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Запись 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Запись 2</div>
    <div style="padding: 10px 0;">Запись 3</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Платформенные отличия (зарегистрировано)**: uniapp/wxapp используют
> отображение событий scroll-view refresher; на платформе alipay refresher
> нет, деградация до страничного `onPullDownRefresh` (зарегистрирован вариант
> использования на уровне страницы); на трёх web-платформах — жесты касания.

## Базовое использование

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">Запись {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## Пользовательская шапка

Именованный слот `head` заменяет подсказку с текстом по умолчанию:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Потяните, чтобы обновить</text></view>
  <view>Содержимое</view>
</lh-pull-refresh>
```

## Отключение

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Идёт обновление (управляемое) | `boolean` | `false` |
| head-height | Высота шапки / порог срабатывания в px (отображается на refresher-threshold) | `number` | `50` |
| pulling-text | Подсказка при вытягивании (если не передано — из языкового пакета pullRefresh.pulling) | `string` | `''` |
| loosing-text | Подсказка при отпускании (если не передано — из языкового пакета pullRefresh.loosing) | `string` | `''` |
| loading-text | Подсказка во время обновления (если не передано — из языкового пакета pullRefresh.loading) | `string` | `''` |
| success-text | Подсказка об успехе (если не передано — из языкового пакета pullRefresh.success) | `string` | `''` |
| disabled | Отключить вытягивание (refresher-enabled=false) | `boolean` | `false` |
| aria-label | Имя доступности | `string` | `''` |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| input | Изменение состояния обновления (при срабатывании отписывается true; путь v-model) | `{ value }` |
| refresh | Достижение верха и запуск обновления (сторона использования после получения данных ставит model-value=false) | — |

## Slots

| Имя | Описание |
| --- | --- |
| default | Содержимое страницы |
| head | Пользовательская шапка |

## Доступность

Корневой узел `aria-busy` отражает идущее обновление; если `aria-label` не
передан, он пуст.
