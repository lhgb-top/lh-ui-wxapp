# InputNumber (счётчик)

Числовой ввод: элементы управления `+/-` + черновик ввода с клавиатуры. Ограничение диапазона и шаг проходят через чистые функции share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение | number \| null | `null` |
| min | Минимальное значение | number | `-Infinity` |
| max | Максимальное значение | number | `Infinity` |
| step | Шаг | number | `1` |
| step-strictly | Допускается ввод только значений, кратных шагу | boolean | `false` |
| precision | Точность числа | number | — |
| disabled | Отключено | boolean | `false` |
| size | Размер | string | `''` |
| controls | Показывать элементы управления +/- | boolean | `true` |
| placeholder | Плейсхолдер | string | `''` |

## Платформенные особенности

- Черновик ввода фиксируется при потере фокуса / нажатии Enter — двухэтапная отправка, как в uniapp
