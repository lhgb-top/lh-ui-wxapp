# Ввод тегов

Ввод набора текстовых значений в виде тегов: отправка / удаление полностью проходят через
чистые функции share core (`insertInputTag` / `removeInputTag` / `getInputTagClassNames` — единый источник истины).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Тушь</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Живопись</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="После ввода нажмите кнопку завершения на клавиатуре">
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="После ввода нажмите кнопку завершения на клавиатуре"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['Тушь'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## Клавиша отправки

`trigger` задаёт способ отправки: `enter` (по умолчанию, кнопка завершения на виртуальной клавиатуре), `comma` (отправка при вводе
запятой), `space` (отправка при вводе пробела):

```xml
<lh-input-tag trigger="comma" placeholder="После ввода введите запятую"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="После ввода введите пробел"></lh-input-tag>
```

## Лимит / Дубликаты / Только чтение / Отключение

```xml
<lh-input-tag max="{{3}}" placeholder="Не более 3 тегов"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Только чтение']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Отключено']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущие теги | string[] | `[]` |
| trigger | Клавиша отправки `enter` / `comma` / `space` | string | `enter` |
| placeholder | Плейсхолдер | string | `''` |
| max | Лимит количества тегов (неположительное значение — без ограничений) | number | `0` |
| allow-duplicate | Разрешить дубликаты тегов | boolean | `false` |
| readonly | Только чтение (не рендерит поле ввода и кнопку закрытия) | boolean | `false` |
| disabled | Отключено | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:model-value | Изменение тегов | `{ value }` |
| change | Изменение тегов | `{ value }` |
| add | Отправка одного тега | `{ tag }` |
| remove | Удаление одного тега | `{ tag }` |

## Платформенные особенности

- Клавиатурная навигация / удаление последнего тега через backspace не реализованы: у MP `<input>` нет событий клавиш,
  enter идёт через `bindconfirm` (кнопка завершения на виртуальной клавиатуре), comma / space определяются по последнему
  символу введённого значения; удаление тега — по нажатию на `__tag-close`
- Переходные анимации не привязаны; aria-атрибуты не подключаются (канал атрибутов доступности MP)
