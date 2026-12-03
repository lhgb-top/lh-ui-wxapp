# Перенос

Двухпанельный перенос (слева исходный список / справа список назначения), у
каждой панели заголовок с «выбрать все» + поиск + список `scroll-view`, между
ними — кнопки двустороннего перемещения. Разделение / отметка / «выбрать
все» / перемещение / фильтрация — полностью через чистые функции share core;
внутри флажков встроен `lh-checkbox` из этого репозитория.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>Исходный список</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Вариант 1</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Вариант 2 (отключён)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Вариант 3</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>Список назначения</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Вариант 4</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: 'Вариант 1' }, { key: '2', label: 'Вариант 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` — список ключей левой (исходной) панели; после перемещения
возвращается через `update:model-value` / `change`.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Полные данные (`{key, label, disabled?}`) | array | `[]` |
| model-value | Список ключей левой (исходной) панели (управляемый) | array | `[]` |
| disabled | Отключено | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:model-value | Изменение списка исходных ключей | `{ value }` |
| change | Перемещение завершено | `{ value, direction }` |

## Платформенная деградация

- Клавиатурная навигация не поддерживается
- Заголовки панелей идут через share locales (`transfer.sourceTitle` /
  `transfer.targetTitle`), переключаются через
  `<lh-config-provider locale="en-US">` или `setLhConfig({ locale })`; при
  отсутствии перевода — откат на китайский; тексты плейсхолдера / пустого
  состояния зафиксированы на китайском
- Состояние «выбрано не всё» у флажка «выбрать все»: реализуется свойством
  `indeterminate` компонента `lh-checkbox` (для состояния some рендерится
  полувыбранный стиль `--indeterminate`)
