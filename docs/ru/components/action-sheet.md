# ActionSheet панель действий

Нижнее меню в виде карточки со скруглёнными углами: список `items` (соседние элементы с одинаковым `group` образуют группу, отключение, опасный цвет,
вторичное описание) + заголовок сверху (опционально) + кнопка отмены (явная пустая строка скрывает её). Видимость управляется
(`model-value`, тот же подход, что у dialog); маска идёт через собственную
overlay-систему платформы (полупрозрачный экран, блокировка прокрутки
`catchtouchmove` как у dialog).

> **Платформенные отличия (зарегистрировано)**: маска `.lh-action-sheet__overlay` — встроенный патч
> времени сборки (стили share описывают только панель, маску несёт overlay-система
> каждой платформы); переходы появления/скрытия выполняются через transform
> модификатора `--visible` (истинный источник — стили share);
> `cancel-text` по умолчанию берётся из share locales (`actionSheet.cancel`, при промахе
> откат к строке `取消`).

<div class="sim-frame">
  <!-- класс overlay имеет fixed-позиционирование, в симуляторе деградирует до локальной абсолютной позиции -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">Выбрать действие</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">Снять фото</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Выбрать из галереи</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">Удалить</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Отмена</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

`model-value` управляет видимостью; при выборе пункта генерируются `select` + `update:model-value`,
при нажатии кнопки отмены — `cancel` + `update:model-value`, при клике по маске
(управляется через `close-on-click-mask`) — `update:model-value`:

```xml
<lh-button type="primary" bind:click="open">Открыть панель действий</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="Выбрать действие"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Снять фото' },
      { name: 'Выбрать из галереи' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('Выбрано', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('Отмена')
  },
})
```

## Группировка и отключение

Соседние элементы с одинаковым `group` объединяются в один уровень (разделитель
между группами), сквозной `index` возрастает с 0; элементы `disabled`
затемняются и не реагируют; `color: 'danger'` даёт опасный цвет:

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Сохранить изображение', group: 'Действия' },
    { name: 'Поделиться', group: 'Действия' },
    { name: 'Удалить', group: 'Действия', color: 'danger' },
    { name: 'Недоступно', disabled: true },
  ]}}"
/>
```

## Вторичное описание и пользовательский цвет

`subname` — серый текст второй строки; при передаче в `color` буквенного
значения цвета оно инлайн применяется к узлу с текстом
(`'danger'` идёт через модификатор):

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Сохранить', subname: 'Сохранить в локальную галерею' },
    { name: 'Закрепить', color: '#B87800' },
  ]}}"
/>
```

## Кнопка отмены

`cancel-text` по умолчанию отображает «Отмена» (откат locales), явная пустая
строка скрывает её:

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="Выйти" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Видимость (управляемая) | boolean | `false` |
| items | Список пунктов действий (см. таблицу ниже) | array | `[]` |
| title | Заголовок сверху | string | `''` |
| cancel-text | Текст кнопки отмены (пустая строка скрывает, по умолчанию откат locales на «Отмена») | string | — |
| close-on-click-mask | Закрывать по клику на маску | boolean | `true` |
| safe-area-inset-bottom | Отступ снизу в безопасной зоне | boolean | `true` |

### Элемент items

| Поле | Описание | Тип |
| --- | --- | --- |
| name | Отображаемое имя | string |
| subname | Вторичное описание (серый текст второй строки) | string |
| disabled | Отключить пункт (затемнён, не кликается) | boolean |
| color | Цвет текста (`'danger'` — соглашение опасного цвета, либо буквальное значение цвета) | string |
| group | Ключ группы (соседние элементы с одним ключом образуют группу) | string |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| select | Выбор пункта действия (отключённые пункты не генерируют событие) | `{ index, item }` |
| cancel | Нажатие кнопки отмены | — |
| update:model-value | Изменение видимости (управляемый канал: выбор / отмена / закрытие по маске) | `{ value }` |
