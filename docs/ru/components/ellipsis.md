# Ellipsis усечение текста

Усечение текста: для нескольких строк приоритет у CSS `line-clamp` (количество строк задаётся CSS-переменной `--lh-ellipsis-rows`), `position="middle"` использует JS-усечение (`truncateMiddle`, единообразно на всех платформах). Поддерживает разворачивание/сворачивание, усечение по середине и сценарии с пользовательским action (для однострочного усечения всё ещё применяется ellipsis компонента Text).

> **Отличия платформы (регистрация)**: на данной платформе специфик нет — позиция end идёт через поддерживаемый WXSS `-webkit-line-clamp`, позиция middle — через JS-усечение `truncateMiddle` из share core; усечение и пересчёт состояния полностью переиспользуют чистые функции share core.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui — это кроссплатформенное семейство библиотек компонентов, два направления, восемь репозиториев</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui — это кроссплатформенное семейство библиотек компонентов, два направления, восемь репозиториев</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui — это… десять сайтов документации готовы</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui — это кроссплатформенное семейство библиотек компонентов…<span style="color:#2b4c7c;font-size:12px;">Развернуть</span></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Управляемое разворачивание

Свойство `expanded` передано — режим управляемый; событие `change` срабатывает
при каждом нажатии на action, и потребитель может на его основе записывать
`expanded` обратно:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| content | Текстовое содержимое | `string` | `''` |
| rows | Количество видимых строк в свёрнутом виде (>= 1; некорректные значения нормализуются до 1) | `number` | `1` |
| expandable | Рендерить action разворачивания / сворачивания | `boolean` | `false` |
| expanded | Развёрнутое состояние (управляемое; если не передано, управляется внутренне) | `boolean` | — |
| action-text | Текст action (если не передано, берётся из i18n ellipsis.expand / collapse) | `string` | `''` |
| position | Позиция усечения: end — CSS line-clamp; middle — однострочное JS-усечение | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Метка доступности (если не передано — первые 40 символов содержимого) | `string` | `''` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| change | Изменение развёрнутого состояния (при каждом нажатии на action) | `{ expanded: boolean }` |
| clickaction | Нажатие на action (срабатывает одновременно с change) | `{}` |

## Доступность

action — отдельный узел `text` (`aria-role="button"`), `aria-expanded` синхронизируется с развёрнутым состоянием; корневой узел `aria-role="text"` + `aria-label`, по умолчанию первые 40 символов содержимого.
