# Сворачиваемая панель

Сворачиваемая панель для группировки областей контента. Переключение активных
ключей / режим аккордеона / имена классов элементов — всё через чистые
функции share core (`toggleCollapseKey` / `getCollapseItemClassNames`,
единый источник).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Согласованность Consistency</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">Совпадает с реальной жизнью: согласована с жизненными процессами и логикой, следует привычному языку и понятиям пользователя.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Обратная связь Feedback</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="Согласованность Consistency" name="1">
    Совпадает с реальной жизнью: следует привычному языку и понятиям пользователя.
  </lh-collapse-item>
  <lh-collapse-item title="Обратная связь Feedback" name="2">
    Управляемая обратная связь: благодаря стилям интерфейса и анимации взаимодействия пользователь ясно ощущает свои действия.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('Изменение активных ключей:', event.detail?.value ?? [])
  },
})
```

Неконтролируемый режим: при непустом `model-value` действует контролируемый
режим, иначе внутреннее состояние инициализируется значением
`default-active-keys`; переключение одновременно вызывает
`update:model-value` и `change`.

## Аккордеон

При включении `accordion` одновременно остаётся активным только один элемент
(допускается полное сворачивание):

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="Первый элемент" name="1">Содержимое 1</lh-collapse-item>
  <lh-collapse-item title="Второй элемент" name="2">Содержимое 2</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` — резервный текст заголовка (приоритет у слота `title`); `name` —
уникальный ключ элемента, при отсутствии используется откат к порядковому
номеру relations; `disabled` отключает переключение.

## Props —— Collapse

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Контролируемые активные ключи (одно значение или массив; контролируемый режим при непустом значении) | string / number / array | `[]` |
| accordion | Аккордеон (одновременно активен только один элемент, допустим ноль) | boolean | `false` |
| default-active-keys | Начальные активные ключи (начальное значение внутреннего состояния в неконтролируемом режиме) | array | `[]` |

## Props —— CollapseItem

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (резервный текст для слота title) | string | `''` |
| disabled | Отключено (переключение невозможно) | boolean | `false` |
| name | Уникальный ключ (при отсутствии откат к порядковому номеру relations) | string / number | — |

## Events —— Collapse

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| update:model-value | Изменение активных ключей | `{ value }` |
| change | Изменение активных ключей | `{ value }` |

## Events —— CollapseItem

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| bind:click | Нажатие на заголовок (в отключённом состоянии не срабатывает) | `{ key }` |

## Slots —— CollapseItem

| Слот | Описание |
| --- | --- |
| default | Сворачиваемое содержимое |
| title | Заголовок (откат к prop title) |

## Платформенная деградация

- Анимация перехода высоты не подключена: в share приём `grid-template-rows`
  0fr/1fr обеспечивает переход высоты без JS-измерений, на платформе область
  содержимого просто открывается и закрывается через `wx:if` (без анимации),
  а модификатор поворота стрелки всё же применяется
- Атрибуты aria не подключены (в MP нет канала атрибутов доступности)
