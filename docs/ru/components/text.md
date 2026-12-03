# Текст

Типографика текста: уровень (h1~h6 / p / caption), семантические цвета,
булевые модификаторы, усечение и копирование — всё через чистые функции
share core (`getTextClassNames` / `getEllipsisStyle` как единый источник).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">Дух туши · Заголовок 1-го уровня</span>
    <span class="lh-text lh-text--h2">Заголовок 2-го уровня</span>
    <span class="lh-text lh-text--h3">Заголовок 3-го уровня</span>
    <span class="lh-text lh-text--p">Основной текст (p, уровень по умолчанию)</span>
    <span class="lh-text lh-text--caption">Вспомогательный мелкий текст (caption)</span>
    <span class="lh-text lh-text--secondary">Второстепенный текст</span>
    <span class="lh-text lh-text--success">Текст успеха</span>
    <span class="lh-text lh-text--strong">Полужирный</span>
    <span class="lh-text lh-text--mark">Выделенная метка</span>
    <span class="lh-text lh-text--code">Оформление кода</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-text level="h2">Заголовок 2-го уровня</lh-text>
<lh-text>Основной текст (уровень p по умолчанию)</lh-text>
<lh-text level="caption">Вспомогательный мелкий текст</lh-text>
```

## Семантические цвета и булевые модификаторы

```xml
<lh-text type="secondary">Второстепенный текст</lh-text>
<lh-text type="success">Текст успеха</lh-text>
<lh-text type="warning">Текст предупреждения</lh-text>
<lh-text type="danger">Текст опасности</lh-text>

<lh-text strong="{{true}}">Полужирный</lh-text>
<lh-text italic="{{true}}">Курсив</lh-text>
<lh-text underline="{{true}}">Подчёркнутый</lh-text>
<lh-text mark="{{true}}">Выделенная метка</lh-text>
<lh-text code="{{true}}">Оформление кода</lh-text>
<lh-text disabled="{{true}}">Отключено</lh-text>
```

## Усечение текста

`ellipsis`: `true` — однострочное усечение, число — количество строк
многострочного усечения (лимит 10, свыше ограничивается по правилу share
`getEllipsisRows`):

```xml
<lh-text ellipsis="{{true}}">Однострочное усечение: этот текст достаточно длинный и по превышении ширины контейнера обрезается многоточием.</lh-text>
<lh-text ellipsis="{{2}}">Двухстрочное усечение: этот текст достаточно длинный и по превышении двух строк обрезается многоточием.</lh-text>
```

## Копирование

При включении `copyable` рендерится кнопка копирования (в обработчике
`bind:copy` доступен фактически записанный текст):

```xml
<lh-text copyable="{{true}}" copy-text="Текст для копирования" bind:copy="onCopy">
  Текст с кнопкой копирования
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('Скопировано:', event.detail?.text ?? '')
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| level | Типографический уровень `h1`~`h6` / `p` / `caption` | string | `p` |
| type | Семантический цвет `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | Полужирный | boolean | `false` |
| italic | Курсив | boolean | `false` |
| underline | Подчёркивание | boolean | `false` |
| mark | Выделенная метка | boolean | `false` |
| code | Оформление кода | boolean | `false` |
| ellipsis | Усечение: `true` — однострочное, число — количество строк (лимит 10) | boolean / number | `false` |
| copyable | Копируемый | boolean | `false` |
| copy-label | Текст кнопки копирования | string | `复制` |
| copy-text | Содержимое копирования (источник копирования на платформе, см. «Платформенная деградация») | string | `''` |
| disabled | Отключено (кнопка копирования не рендерится) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:copy | Успешное копирование (срабатывает после фактической записи в буфер обмена) | `{ text }` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое текста |

## Платформенная деградация

- Если `copy-text` не передан, откат к пустой строке с предупреждением: в MP
  нет возможности определить текст слота, текст слота по умолчанию не доходит
  до логического уровня, `copy-text` — единственный надёжный источник
  содержимого копирования на платформе
- expand / сворачивание не поддерживаются (нет возможности измерить
  содержимое слота)
- Модификаторы усечения / подчёркивания применяются патчем на этапе сборки к
  текстовому узлу `.lh-text__content` (у view в MP нет возможностей
  оформления текста и усечения); инлайн-стиль многострочного усечения
  формируется функцией share `getEllipsisStyle` (`-webkit-line-clamp`)
- Атрибуты aria не поддерживаются (в MP нет канала атрибутов доступности)
