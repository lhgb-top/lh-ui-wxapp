# Водяной знак

Водяной знак: мозаичный слой поверх защищаемого содержимого
(`pointer-events:none` + защита от выделения). Два режима — текст и
изображение.

> **Платформенные различия (регистрация)**: на данной платформе используется
> единая форма **мозаики на CSS-сетке** (как в uniapp, без canvas tile) —
> ячейки-представления сетки + мозаика через transform rotate, расчёт
> положения мозаики выполняется чистой функцией share core
> `layoutWatermarkCells`, размеры контейнера измеряются в области видимости
> компонента через createSelectorQuery; на трёх web-платформах — мозаика фона
> dataURL из canvas.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">Защищаемое содержимое</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">семейство lh-ui</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">семейство lh-ui</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-watermark content="семейство lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Защищаемое содержимое: водяной знак накладывается поверх этой области, не блокируя взаимодействие.</text>
  </view>
</lh-watermark>
```

## Изображение в качестве водяного знака и полноэкранный режим

`image` имеет приоритет над `content`; `fullscreen` покрывает область
просмотра (позиционирование fixed):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текст водяного знака (несколько строк разделяются `\n`); действует, если image не передан | `string` | `''` |
| image | Адрес изображения водяного знака; при передаче имеет приоритет над content | `string` | `''` |
| opacity | Общая непрозрачность (0-1) | `number` | `0.15` |
| rotate | Угол поворота ячейки мозаики | `number` | `-22` |
| gap-x | Горизонтальный интервал px | `number` | `100` |
| gap-y | Вертикальный интервал px (если не передан, берётся gap-x) | `number` | — |
| font-size | Размер шрифта текста px (если не передан, берётся токен watermark.fontSize) | `number` | — |
| font-color | Цвет текста (если не передан, берётся токен color.text.primary) | `string` | — |
| z-index | Уровень слоя водяного знака (если не передан, берётся zIndex.normal) | `number` | — |
| fullscreen | true — покрытие всего экрана; false — абсолютное позиционирование относительно ближайшего позиционированного родителя | `boolean` | `false` |
| disabled | Отключение водяного знака (слой водяного знака не рендерится) | `boolean` | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Защищаемое содержимое (водяной знак накладывается поверх) |

## Доступность

Слой водяного знака `aria-hidden="true"`; корневой узел
`aria-role="region"` + `aria-label`.
