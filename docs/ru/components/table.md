# Таблица

MP-форма (выравнивание с MP-ветвью uniapp): внешний `scroll-view` (scroll-x)
обеспечивает горизонтальную прокрутку всей таблицы → внутренний view
фиксированной ширины → заголовок + тело `scroll-view` (scroll-y).
Многоуровневые заголовки и виртуальная прокрутка полностью реализованы
чистыми функциями share core.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">Имя</span>
        <span class="lh-table__cell" style="flex: 1;">Город</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">Возраст</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Чжан Сань</span>
        <span class="lh-table__cell" style="flex: 1;">Пекин</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">Ли Сы</span>
        <span class="lh-table__cell" style="flex: 1;">Шанхай</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Ван У</span>
        <span class="lh-table__cell" style="flex: 1;">Шэньчжэнь</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Название', width: 120 },
      {
        prop: 'info',
        label: 'Группа сведений',
        children: [
          { prop: 'age', label: 'Возраст', width: 100, sortable: true },
          { prop: 'city', label: 'Город', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: 'Чжан Сань', age: 30, city: 'Пекин' }],
  },
})
```

Конфигурация `columns.children` даёт многоуровневые заголовки (неограниченная
вложенность, строки заголовка располагаются по уровням через grid); столбец
`sortable` сортируется по нажатию на заголовок (цикл: нет → asc → desc →
нет); столбец `filters` показывает триггер фильтра (двухшаговая отправка:
черновик → подтверждение).

## Виртуальная прокрутка

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

После задания `height` включается виртуальная прокрутка (фантом в теле
растягивает общую высоту + окно со смещением translateY, фиксированная высота
строк `row-height`, окно открывается функцией share `computeRange`) —
подходит для сотен и тысяч строк.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| data | Данные строк | array | `[]` |
| columns | Конфигурация столбцов (`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | Высота тела таблицы (при задании включается виртуальная прокрутка; число — px, строка — CSS-длина; properties объявлен как `type: null` — произвольный тип, можно передавать и число, и строку) | number \| string | `null` |
| max-height | Максимальная высота в невиртуальном режиме (тот же подход) | number \| string | `null` |
| row-height | Высота строки при виртуальной прокрутке | number | `48` |
| stripe | Полосатость (шаблон добавляет класс `--even` по индексу) | boolean | `false` |
| border | Границы ячеек | boolean | `false` |
| size | Размер `small` / `default` / `large` | string | `default` |
| row-key | Имя поля ключа строки | string | `id` |
| default-sort-prop | Столбец сортировки по умолчанию | string | `''` |
| default-sort-order | Направление сортировки по умолчанию | string | — |
| default-filtered-values | Состояние фильтрации по умолчанию (ключи — prop столбцов) | object | `{}` |
| filtered-values | Управляемое состояние фильтрации (управляемый режим при не-null) | object | `null` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| sort-change | Изменение сортировки | `{ prop, order }` |
| filter-change | Изменение фильтрации | `{ prop, values }` |
| update:filtered-values | Изменение состояния фильтрации | `{ value }` |
| row-click | Нажатие на строку | `{ row }` |

## Платформенная деградация

- Фиксированные столбцы sticky убраны (модификатор `fixed` по-прежнему
  выводится, но инлайн-смещение на платформе ненадёжно — тот же подход, что в
  MP-ветви uniapp); перетаскивание ширины столбцов (resizable) и клавиатурное
  пошаговое перемещение не поддерживаются
- `sorter` / `formatter` / `filterMethod` — функции, их нельзя передать
  через properties, не поддерживаются (сортировка идёт через сравнение по
  умолчанию в share, фильтрация — по точному совпадению prop)
- Управляемый `filtered-values`: передача не-null объекта включает
  управляемый режим (фильтрация только генерирует
  `update:filtered-values`, после записи представление обновляется
  наблюдателем), иначе внутреннее состояние инициализируется
  `default-filtered-values`; пользовательские ячейки через слот `slot` не
  поддерживаются (текст ячейки — через `getCellValue`); для горизонтальной
  прокрутки все листовые столбцы должны быть выражены в px (при наличии
  столбцов без ширины или в процентах внутренний блок не имеет фиксированной
  ширины, горизонтальная прокрутка может не работать — зарегистрированное
  платформенное ограничение)
- Тексты идут через share locales (`table.empty` / `table.filterReset` /
  `table.filterConfirm`), переключаются через
  `<lh-config-provider locale="en-US">` или `setLhConfig({ locale })`; при
  отсутствии перевода — откат на китайский
- Позиционирование панели фильтра измеряется один раз при открытии и не
  пересчитывается при прокрутке / изменении размеров (на платформе нет
  единого канала слежения за прокруткой, тот же подход, что у dropdown); при
  неудаче измерения панель автоматически закрывается с предупреждением, чтобы
  избежать состояния «маска есть, а панели нет»
