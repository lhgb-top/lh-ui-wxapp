# Каскадный выбор

Каскадный выбор: каждый столбец — отдельный `scroll-view` (у view в MP нет
надёжной прокрутки при переполнении), развёрнутый путь управляется внутренним
`expandedValues`; при `filterable` внутри слоя расположен список результатов
поиска. Тексты пути / поиск / восстановление пути — полностью через чистые
функции share core.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">Китай / Гуандун / Шэньчжэнь</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">Китай / Гуандун</span>
      <span class="lh-cascader__tag">Китай / Чжэцзян</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: 'Чжэцзян',
        children: [{ value: 'hangzhou', label: 'Ханчжоу', children: [{ value: 'xihu', label: 'Сиху' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Привязанное значение (при emit-path — массив пути) | array | `[]` |
| options | Каскадные данные | array | `[]` |
| size | Размер | string | `''` |
| disabled | Отключено | boolean | `false` |
| clearable | Очищаемое | boolean | `true` |
| placeholder | Плейсхолдер | string | `''` |
| readonly | Только для чтения | boolean | `false` |
| show-all-levels | Показывать полный путь | boolean | `true` |
| check-strictly | Выбор любого уровня (лист не обязателен) | boolean | `false` |
| emit-path | Возвращать полный путь (false — только последний уровень) | boolean | `true` |
| separator | Разделитель пути | string | `/` |
| multiple | Множественный выбор (нажатие на листовой элемент панели переключает отметку, панель не закрывается; значением отдаётся массив последних уровней; в триггере отображаются теги) | boolean | `false` |
| cascading | Развёртывание при наведении (на платформе деградирует до развёртывания по нажатию) | boolean | `true` |
| collapse-tags | Свёртывание лишних тегов (на платформе упрощено до полного отображения) | boolean | `false` |
| filterable | Фильтрация | boolean | `false` |
| item-config | Пользовательское отображение полей | object | — |
| placement | Сторона появления | string | `bottom` |

## Платформенная деградация

- Развёртывание при наведении `cascading` — только для H5, на платформе
  повсюду развёртывание по нажатию
- Взаимодействие множественного выбора совпадает с uniapp: нажатие на листовой
  элемент панели переключает отметку (панель не закрывается), в триггере
  отображаются теги (удаление через ✕ на теге), при включённом `collapse-tags`
  свёртывание до 1 тега + счётчик `+N`; состояние отметки элементов панели
  несётся модификатором `--active` (в uniapp это checkbox, на платформе
  выражается классом стиля)
