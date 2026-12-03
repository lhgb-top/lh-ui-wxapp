# Обратный отсчёт

Обратный отсчёт в реальном времени: на основе разницы с настенными часами
(не плывёт при переключении в фон), поддерживает два режима —
контролируемый прямой показ и неконтролируемый самоход, токены форматирования
`DD / HH / mm / ss / S`. Чистая логика потребляется из
`@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Контролируемый прямой показ

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // обратный вызов обнуления
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Оставшиеся миллисекунды (контролируемый прямой показ: компонент не идёт сам) | `number` | — |
| time | Неконтролируемая общая длительность, мс (после монтирования идёт автоматически через auto-start) | `number` | — |
| format | Строка форматирования (токены `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Автоматический запуск после монтирования в неконтролируемом режиме | `boolean` | `true` |
| millisecond | Покадровое обновление (рекомендуется при отображении разряда миллисекунд) | `boolean` | `false` |
| disabled | Отключено (серый вид и пауза отсчёта) | `boolean` | `false` |
| aria-label | Имя доступности (при отсутствии берётся форматированный текст) | `string` | — |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| change | Изменение оставшихся миллисекунд (пошаговый обратный вызов в неконтролируемом режиме) | `{ value }` |
| finish | Обратный отсчёт дошёл до нуля | — |

## Доступность

- Корневой элемент `aria-role="timer"`, доступное имя берётся из `aria-label`
  или из форматированного текста
