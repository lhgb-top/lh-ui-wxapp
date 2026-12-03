# Автодополнение

Поле ввода с подсказками, фильтрующимися по мере ввода: фильтрация — чистая
функция share core (`filterSuggestions`, истинный источник); панель подсказок
несётся `lh-root-portal` + измерение за два кадра + прозрачная маска на странице.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="Тушь" placeholder="Введите ключевое слово">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">Стиль тушь</div>
    <div class="lh-autocomplete__option">Тушь и краски</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Введите ключевое слово"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Стиль тушь', value: 'ink' },
      { label: 'Сине-зелёный пейзаж', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('Выбранное значение для отправки:', event.detail?.value)
  },
})
```

Контракт share: `label` — это текст отображения и подстановки в поле ввода,
`value` — отправляемое значение. После выбора в поле ввода подставляется
label, `model-value` / `change` отправляют value, `select` несёт и то, и другое.

## Условия фильтрации

При выключенном `case-sensitive` регистр не учитывается; при включённом `trim`
перед фильтрацией удаляются пробелы в начале и конце строки запроса
(истинный источник — share `filterSuggestions`). Пустой запрос возвращает
все варианты.

## Развёртывание при фокусе

При включённом (по умолчанию) `open-on-focus` панель подсказок разворачивается
при фокусе; после выключения — только при вводе.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущее значение (в режиме ввода — строка запроса; после выбора — value варианта) | string | `''` |
| options | Варианты (label для отображения и подстановки, value для отправки; может быть disabled) | array | `[]` |
| case-sensitive | Чувствительность фильтра к регистру | boolean | `false` |
| trim | trim строки запроса перед фильтрацией | boolean | `true` |
| placeholder | Плейсхолдер | string | `''` |
| disabled | Отключено | boolean | `false` |
| open-on-focus | Развёртывание панели подсказок при фокусе | boolean | `true` |
| placement | Сторона появления | string | `bottom` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:model-value | Изменение значения (генерируется при вводе; при выборе отправляется value) | `{ value }` |
| change | Изменение значения | `{ value }` |
| select | Выбор варианта подсказки | `{ value, option }` |
| visible-change | Появление/скрытие панели | `{ visible }` |

## Платформенная деградация

- Клавиатурная навигация (подсветка вверх/вниз, Esc, Enter для выбора) не
  реализована: у input в MP нет событий клавиш, выбор варианта происходит по клику
- highlight, следующий за жестом, не реализован; атрибуты aria не реализованы
  (канал accessibility-атрибутов в MP)
- Функциональный prop `fetch-suggestions` не реализован: фильтрация всегда идёт
  по статическому списку options + share `filterSuggestions`
- Прозрачная маска на странице `__mask` и контейнер прокрутки списка подсказок
  `__options` — патчи времени сборки (в uniapp записаны в инлайновых стилях SFC,
  см. регистрацию в AGENTS.md, красная линия 2)
