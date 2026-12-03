# Сегментированный переключатель

Сегментированный переключатель с единичным выбором: нормализация вариантов и определение выбора выполняются чистыми функциями share core.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">День</span>
    <span class="lh-segmented__option">Неделя</span>
    <span class="lh-segmented__option">Месяц</span>
    <span class="lh-segmented__option">Год</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение | string \| number | — |
| options | Варианты (`{label, value, disabled?}`) | array | `[]` |
| disabled | Отключено | boolean | `false` |
| size | Размер | string | `''` |
