# Ползунок

Ползунок: перетаскивание касанием + нажатие на дорожку с размещением на ближайшем
делении; проценты и заливка — через чистые функции share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение | number | `null` |
| min | Минимум | number | `0` |
| max | Максимум | number | `100` |
| step | Шаг | number | `1` |
| disabled | Отключено | boolean | `false` |
| range | Интервальный режим (на платформе не подключён) | boolean | `false` |
| show-input | Показывать поле ввода (на платформе не подключён) | boolean | `false` |
| size | Размер | string | `''` |
| marks | Метки делений | object | `null` |

## Платформенная деградация

- Во время перетаскивания `model-value` не записывается обратно, фиксация
  происходит при отпускании (локальное зеркало сопровождает перетаскивание).
- Измерение дорожки предварительно прогревается до первого взаимодействия
  (кэш асинхронного SelectorQuery).
- `range` / `show-input` / `marks` на платформе не подключены (в MP нет
  надёжной связи двух ползунков с полем ввода).
