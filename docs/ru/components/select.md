# Выпадающий список

Выпадающий выбор: триггер (текст / очистка / стрелка) + всплывающий слой
(носитель `lh-root-portal`, позиционирование с измерением за два кадра) +
прозрачная маска внутри страницы (закрытие по нажатию вне панели). Варианты
размещаются в `scroll-view` внутри панели, при `filterable` в панели также
присутствует поле фильтрации.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">Вариант 1</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">Выберите</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Вариант 1', value: '1' },
      { label: 'Вариант 2', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение | any | — |
| options | Варианты (`{label, value, disabled?}`) | array | `[]` |
| size | Размер | string | `''` |
| disabled | Отключено | boolean | `false` |
| clearable | С очисткой | boolean | `false` |
| placeholder | Плейсхолдер | string | `''` |
| filterable | С фильтрацией | boolean | `false` |
| placement | Сторона появления | string | `bottom` |

## Платформенная деградация

- Переходные анимации не привязаны (состояния появления и скрытия определяются
  напрямую переключением visible).
- Клавиатурная навигация не подключается (в MP нет событий клавиатуры).
