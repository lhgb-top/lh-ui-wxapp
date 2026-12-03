# Радиокнопка

Правило отметки (единый источник — share `isRadioChecked`): `model-value` равен `value` данного пункта по `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Вариант A (отмечено)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Вариант B</span>
    </label>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-radio label="Вариант A" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="Вариант B" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Значение данного пункта | any | — |
| label | Текст метки | string | — |
| disabled | Отключено | boolean | `false` |
| model-value | Текущее отмеченное значение | any | — |
| type | Семантический тип (модификатор класса) | string | `primary` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Текст метки (резервный; приоритет у prop label, при наличии обоих дописывается после label) |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:change | Выбор пункта | `{ value }` |
