# Шаги

Навигационная полоса, направляющая пользователя по шагам процесса для выполнения задачи.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">Заполнение информации</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">Подтверждение информации</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">Оплата завершена</view></div></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="Заполнение информации" description="Обязательные поля формы"></lh-step>
  <lh-step title="Подтверждение информации" description="Проверка заказа"></lh-step>
  <lh-step title="Оплата завершена" description="Ожидание отправки"></lh-step>
</lh-steps>
```

У последнего элемента в строке при горизонтальном переносе соединительная линия
снимается через `--line-last` (дочерние элементы сообщают собственные размеры,
при неудачном измерении откат — класс не навешивается).

## Вертикальное направление

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="Создание проекта" description="2026-11-03"></lh-step>
  <lh-step title="Первый релиз" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| current | Номер текущего шага (с 0) | number | `0` |
| direction | Направление (`horizontal` / `vertical`) | string | `horizontal` |
| clickable | Шаги можно переключать нажатием | boolean | `false` |
| status | Переопределение статуса текущего шага (`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок | string | — |
| description | Текст описания | string | — |
| icon | Пользовательский значок (текстовый глиф; по умолчанию `✓` / `✕` / порядковый номер) | string | — |

## Steps.events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:current | Возврат значения при переключении нажатием | `{ value }` |
| change | Срабатывает при переключении нажатием | `{ current }` |
