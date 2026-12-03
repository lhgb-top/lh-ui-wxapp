# Упоминания

Поле ввода @-упоминаний: контекст упоминания / фильтрация кандидатов / запись
выбора — всё проходит через чистые функции share core (источники истины
`getMentionContext` / `insertMention` / `filterMentionOptions`).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Пожалуйста, @Чжан Сань, проверьте">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">Чжан Сань</div>
    <div class="lh-mentions__option lh-mentions__option--selected">Ли Сы</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">Чжао Лю (отключено)</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="Введите @, чтобы вызвать список участников"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: 'Чжан Сань', value: 'zhangsan' },
      { label: 'Ли Сы', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('Выбран:', event.detail?.option)
  },
})
```

Введите `@` в конце текста, чтобы вызвать панель кандидатов; продолжайте ввод,
чтобы отфильтровать кандидатов. Контракт share: в текст записывается
`prefix + label + пробел` (читаемое человеком `@Чжан Сань`), а машинный
идентификатор `value` передаётся через событие `select`.

## Многострочный режим

С включённым `multiline` поле ввода принимает форму textarea:

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущий текст (включая @-фрагмент) | string | `''` |
| options | Кандидаты (label для отображения и записи, value — машинный идентификатор; может быть disabled) | array | `[]` |
| prefix | Символ триггера | string | `@` |
| placeholder | Плейсхолдер | string | `''` |
| disabled | Отключено | boolean | `false` |
| multiline | Многострочный (форма textarea) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:model-value | Изменение текста | `{ value }` |
| change | Изменение текста | `{ value }` |
| select | Выбор кандидата | `{ option }` |
| visible-change | Появление/скрытие панели | `{ visible }` |

## Платформенная деградация

- Позиция курсора не читается: bindinput элемента `<input>` в MP не несёт
  позицию курсола, курсором всегда считается конец текста — поддерживается
  только форма «триггер @ в конце текста», срабатывание @ из середины текста
  не поддерживается (тот же подход, что в ветке uniapp MP)
- Клавиатурная навигация не подключается (в MP нет событий клавиатуры);
  атрибуты aria не подключаются (в MP нет канала атрибутов доступности)
- Прозрачная маска `__mask` и контейнер прокрутки списка подсказок `__options`
  — сборочный патч (в uniapp это инлайновые стили SFC, см. регистрацию в
  AGENTS.md, красная линия 2)
