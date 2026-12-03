# Поиск

Поле поиска: оболочка с семантикой поиска над input (форма + клавиша поиска +
отмена). Срабатывание с дебаунсом (несколько вводов в окне объединяются в одну
запись `modelValue`), имена классов и видимость кнопки очистки полностью
определяются чистой логикой `@lh-ui/share/lib/core/search/logic`; ввод
осуществляется нативным input (`confirm-type="search"`, `bindconfirm` отображается
на событие `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Введите ключевое слово</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Платформенные различия (регистрация)**: клавишу поиска берёт на себя нативный
> input через `confirm-type="search"` + `bindconfirm` (на трёх web-платформах это
> клавиша Enter); в состояниях только чтение / отключено кнопка очистки также не
> отображается (единообразно выводится чистыми функциями).

## Базовое использование

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Введите ключевое слово"
  aria-label="Поиск товаров"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Прямоугольная форма и кнопка отмены

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Отмена" bindcancel="onCancel" />
```

Кнопка отмены рендерится, только если в `cancel-text` передана непустая строка
(нажатие вызывает событие `cancel`).

## Отключение и только чтение

```xml
<lh-search model-value="Фиксированное слово" disabled="{{true}}" />
<lh-search model-value="Только чтение" readonly="{{true}}" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Поисковый запрос (управляемый) | `string` | `''` |
| placeholder | Текст плейсхолдера | `string` | `''` |
| shape | Форма | `"round" \| "square"` | `'round'` |
| clearable | Показывать кнопку очистки при наличии значения | `boolean` | `true` |
| disabled | Отключено | `boolean` | `false` |
| readonly | Только чтение (фокус возможен, ввод — нет) | `boolean` | `false` |
| max-length | Максимальная длина ввода (0 = без обрезки) | `number` | `0` |
| cancel-text | Текст кнопки отмены (не передан / пустая строка = не отрисовывается) | `string` | `''` |
| aria-label | Имя доступности (если не передано, берётся placeholder / значение) | `string` | `''` |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| input | Поисковый запрос изменился (запись после объединения дебаунсом; путь v-model) | `{ value }` |
| search | Отправка поиска (нативный input confirm-type=search) | `{ value }` |
| cancel | Нажатие на кнопку отмены | — |
| clear | Нажатие на кнопку очистки (после очистки записывается пустая строка) | — |
| focus | Фокус | — |
| blur | Потеря фокуса (перед потерей фокуса сбрасывается ожидающее значение дебаунса) | — |

## Доступность

Корневой узел `aria-role="searchbox"`, при отсутствии `aria-label` резерв берётся
по цепочке `aria-label > placeholder > значение`; у кнопки очистки собственный
`aria-label="Очистить"`.
