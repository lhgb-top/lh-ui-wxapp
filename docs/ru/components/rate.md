# Оценка

Звёздная оценка: выбор целыми звёздами, текст и отображение значения — через чистые функции share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 балла</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение (количество звёзд) | number | `0` |
| max | Максимальное количество звёзд | number | `5` |
| allow-half | Половина звезды (на платформе деградирует до выбора целых звёзд, см. ниже) | boolean | `false` |
| readonly | Только чтение | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| character | Пользовательский символ | string | `★` |
| show-score | Показывать текст с оценкой | boolean | `false` |
| score-template | Шаблон оценки (плейсхолдер `{score}`) | string | `{score}` |

## Платформенная деградация

- Половинные звёзды `allow-half` на платформе деградируют до целых: сенсорные события
  MP не дают надёжного определения попадания в полпикселя, поэтому выбор всегда
  приходится на целую звезду (такая же деградация, как в ветви MP на стороне uniapp).
