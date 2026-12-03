# Поле ввода

Поле ввода с плавающей меткой (взаимодействие соответствует Material 3 floating label, поведение согласовано между всеми платформами).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Имя пользователя</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Введите имя пользователя">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Примечание</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Отключённое состояние" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input label="Имя пользователя" placeholder="Введите имя пользователя" value="{{value}}" bind:input="onInput"></lh-input>
```

Управляемое использование: в коллбэке `bind:input` значение записывается обратно (семантика совпадает с v-model во vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Положение label

```xml
<lh-input label="Эл. почта" label-position="top"></lh-input>
<lh-input label="Код подтверждения" label-position="left"></lh-input>
```

Поддерживаются `float` (по умолчанию, плавающая) / `top` / `left` / `right` / `bottom`.

## Подсчёт символов

```xml
<lh-input label="Примечание" maxlength="{{20}}" show-word-limit></lh-input>
```

## Очистка / Отключение / Пароль

```xml
<lh-input label="Поиск" clearable></lh-input>
<lh-input label="Пароль" password></lh-input>
<lh-input label="Только чтение" value="Не редактируется" disabled></lh-input>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Введённое значение (управляемое) | string | `''` |
| type | Нативный тип input (text/number/idcard/digit) | string | `text` |
| size | Размер | string | Глобальная настройка или `medium` |
| label | Текст метки | string | — |
| label-position | Положение метки | string | `float` |
| placeholder | Текст плейсхолдера | string | — |
| password | Режим пароля | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| clearable | С очисткой | boolean | `false` |
| show-word-limit | Показывать подсчёт символов | boolean | `false` |
| maxlength | Максимальная длина (-1 — без ограничений) | number | — |
| minlength | Минимальная длина (для отображения в статистике) | number | — |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:input | Ввод | `{ value }` |
| bind:change | Изменение значения (то же, что и input) | `{ value }` |
| bind:focus | Фокус | — |
| bind:blur | Потеря фокуса | — |
| bind:clear | Нажатие на кнопку очистки | — |
