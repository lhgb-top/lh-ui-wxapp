# Индексная панель

Панель индексов в стиле адресной книги: буквенный индекс справа + навигация по якорям групп. Вычисление активного индекса scroll-spy
(`resolveActiveIndex`) и обработка касаний (`hitIndexBar`) полностью потребляют
чистую логику `@lh-ui/share/lib/core/index-bar/logic`. Носителем прокрутки на данной платформе служит
собственный scroll-view компонента (`scroll-into-view` для навигации по якорям + `bindscroll` для
scroll-spy; измерение якорей идёт через createSelectorQuery в области действия компонента).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Алиса</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Артур</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Борис</div>
      <div style="padding:10px 0;">Богдан</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

> **Отличия платформы (регистрация)**: на данной платформе навигация по якорям единообразно идёт через scroll-into-view, а измерение якорей — через
> createSelectorQuery (в области действия компонента); на трёх web-концах — DOM scrollTo; на
> uniapp носителем тоже служит scroll-view; про alipay см. его документацию.

## Базовое использование

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Пользовательский цвет подсветки

```xml
<lh-index-bar index-list="{{['А', 'Б', 'В']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="А"><lh-index-bar-item>А1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="Б"><lh-index-bar-item>Б1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="В"><lh-index-bar-item>В1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index-list | Массив элементов индекса (если не передано, по умолчанию 26 элементов A-Z; пустой массив рендерится без боковой панели) | `string[] \| null` | A-Z |
| sticky | Прилипание заголовка группы-якоря (регистрация: на данной платформе сохраняется CSS-подход) | `boolean` | `true` |
| sticky-offset-top | Отступ прилипания в px (для перекрытия панелью навигации) | `number` | `0` |
| highlight-color | Цвет подсветки активного индекса (если не передано, берётся токен indexBar.highlightColor) | `string` | — |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| select | Нажатие / касание элемента индекса в боковой панели | `{ index: string }` |

## Slots

| Слот | Описание | Параметр обратной связи |
| --- | --- | --- |
| default | Содержимое групп (пара lh-index-bar-group / lh-index-bar-item) | — |
| item | Пользовательский рендер элемента индекса | `index` |

## LhIndexBarGroup Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| index | Ключ индекса группы (выравнивается с элементом indexList, обязателен) | `string` | — |

## LhIndexBarItem Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| disabled | Отключено (с пониженным контрастом) | `boolean` | `false` |

## Доступность

Корневой узел `aria-role="navigation"` + `aria-label="Индексная панель"`.
