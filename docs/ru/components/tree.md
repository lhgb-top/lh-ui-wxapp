# Дерево

Плоское отображение: `flattenTree` разворачивает дерево в видимый список по
ключам развёртки, отступы задаются инлайн-padding (`level × 18 + 8`).
Каскадная отметка (связка родитель-потомок / check-strictly) — через чистые
функции share core. Виртуализированный режим — на `scroll-view` + окно с
фиксированной высотой строки 34px.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">Каталог 1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Подкаталог 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">Подкаталог 1-2 (отмечен)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Каталог 2 (отключён)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'Узел 1-го уровня 1', children: [{ key: '1-1', label: 'Узел 2-го уровня 1-1' }] },
      { key: '2', label: 'Узел 1-го уровня 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Данные дерева (`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | Показывать флажки | boolean | `false` |
| multiple | Множественный выбор (нажатие на узел переключает выделение, а не заменяет его) | boolean | `false` |
| expand-on-click-node | Разворачивание / сворачивание при нажатии на нелистовой узел | boolean | `false` |
| default-expanded-keys | Ключи, развёрнутые по умолчанию | array | `[]` |
| default-selected-keys | Ключи, выбранные по умолчанию | array | `[]` |
| default-checked-keys | Ключи, отмеченные по умолчанию | array | `[]` |
| expanded-keys | Управляемые ключи развёртки (управляемый режим при не-null) | array | `null` |
| selected-keys | Управляемые ключи выделения (управляемый режим при не-null) | array | `null` |
| checked-keys | Управляемые ключи отметки (управляемый режим при не-null) | array | `null` |
| check-strictly | Связка отметки родитель-потомок отключена | boolean | `false` |
| disabled | Полностью отключено | boolean | `false` |
| virtual | Виртуализация для больших объёмов данных | boolean | `false` |
| virtual-height | Высота scroll-view при виртуализации (px) | number | `300` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| select | Изменение выделения | `{ key, selectedKeys }` |
| check | Изменение отметки | `{ key, checkedKeys }` |
| expand | Изменение развёртки | `{ key, expanded, expandedKeys }` |
| node-click | Нажатие на узел | `{ key }` |

## Платформенная деградация

- `lazy` (ленивая загрузка) и обработчик `load` не поддерживаются (функции
  нельзя передать через properties)
- Управляемый режим: передача не-null массива в `expanded-keys` /
  `selected-keys` / `checked-keys` включает управляемый режим (переключение
  только генерирует события `update:expanded-keys` и т. п., после записи
  представление обновляется наблюдателем); если не передавать (null),
  внутреннее состояние инициализируется `default-*-keys` (неуправляемый
  подход); именованный слот `node` не поддерживается (метку отрисовывает
  шаблон); клавиатурная навигация не поддерживается
