# Флажок

Форма с собственной отрисовкой (визуально единая со всеми платформами),
отметка рисуется iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Отмечено</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Не отмечено</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Отключено</span>
    </label>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование (одиночный контроль)

```xml
<lh-checkbox label="Согласен с пользовательским соглашением" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Множественный выбор в списке (коллекция поддерживается вручную)

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> На этапе P1 появится компонент `lh-checkbox-group`, который возьмёт на себя
> семантику коллекции (вровень с form-компонентами других платформ).

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Значение этого элемента (собирается в режиме коллекции) | any | — |
| label | Текст метки | string | — |
| disabled | Отключено | boolean | `false` |
| checked | Контролируемое состояние отмеченности | boolean | `false` |
| indeterminate | Неопределённое состояние (модификатор `--indeterminate`, сценарий «выбрать всё»; приоритет над checked при отрисовке) | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Подстановка текста метки (приоритет у prop label, при наличии обоих добавляется после label) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| bind:change | Переключение | `{ checked, value }` |
