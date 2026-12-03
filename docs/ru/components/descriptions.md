# Описания

Групповой показ информации только для чтения в табличной раскладке: метка +
содержимое, с поддержкой нескольких столбцов и объединения столбцов.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">Информация об аккаунте</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Имя пользователя</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Роль</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">Мейнтейнер</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-descriptions
  title="Информация об аккаунте"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: 'Имя пользователя', value: 'lhgb' },
      { label: 'Роль', value: 'Мейнтейнер' },
      { label: 'Репозиторий', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## С рамкой

```xml
<lh-descriptions title="С рамкой" column="2" border items="{{items}}"></lh-descriptions>
```

Элементы переносятся по нормализованному `span` (по умолчанию 1, при
превышении ширины столбцов значение ограничивается), последний неполный ряд
заполняется автоматически.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок | string | — |
| column | Количество столбцов в строке | number | `3` |
| border | Показывать рамку | boolean | `false` |
| items | Список элементов (`label` / `value` / `span`) | array | `[]` |

## Поля Items

| Поле | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| label | Метка элемента | string | — |
| value | Содержимое элемента | string / number | — |
| span | Число занимаемых столбцов (по умолчанию 1, при превышении column ограничивается) | number | — |
