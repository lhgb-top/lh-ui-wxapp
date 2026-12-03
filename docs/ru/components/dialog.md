# Диалог

Масштабный диалог с маской на уровне страницы. Прокрутка насквозь
блокируется перехватом `catchtouchmove` (в мини-программе нет DOM-решения).

> В мини-программе нет клавиши ESC, `close-on-press-escape` объявлен
> (для выравнивания API), но на платформе не действует.

<div class="sim-frame">
  <!-- Класс overlay имеет фиксированное позиционирование, в симуляторе оно понижено до локального абсолютного -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Подсказка</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">Удалить эту запись?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Отмена</button>
        <button class="lh-button lh-button--primary lh-button--small">Подтвердить</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button type="primary" bind:click="open">Открыть</lh-button>

<lh-dialog visible="{{visible}}" title="Подсказка" bind:close="onClose">
  <view>Область содержимого</view>
  <view slot="footer">
    <lh-button bind:click="onClose">Отмена</lh-button>
    <lh-button type="primary" bind:click="onConfirm">Подтвердить</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| visible | Показывать | boolean | `false` |
| title | Заголовок | string | — |
| width | Ширина (число дополняется px) | number / string | — |
| top | Смещение от верхнего края | string | — |
| lock-scroll | Блокировка прокрутки (маска catchtouchmove) | boolean | `true` |
| close-on-click-modal | Закрытие по нажатию на маску | boolean | `true` |
| close-on-press-escape | Закрытие по ESC (игнорируется на платформе) | boolean | `true` |
| position | Позиция | string | `center` |
| z-index | Уровень (при отсутствии объявление не выводится) | number | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Область содержимого |
| footer | Область действий (ряд кнопок) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| bind:open | Открытие (срабатывает, когда visible меняется с false на true) | — |
| bind:close | Закрытие | `{ reason }` (modalClick / close) |
