# Штрих-код

Отображение штрих-кода: текст проходит через собственный кодировщик share core
(автоматический выбор подмножества CODE128 A/B/C + контрольный знак
взвешенной суммой mod 103; EAN-13 с тремя наборами кодирования L/G/R и
контрольным знаком, **без сторонних зависимостей**, собственная реализация по
стандарту), кодируется в массив модулей и рисуется на canvas — для сценариев
этикеток товаров, билетов, сканирования. Полностью управляемый, без событий:
рендеринг полностью определяется `value`.

> **Платформенные отличия (зарегистрировано)**: на данной платформе используется
> **форма canvas 2d** — шаблоны мини-программы не поддерживают SVG (SVG-форма
> стилей share barcode ориентирована на web), массив модулей выдаётся функцией
> `encodeBarcode` из share core, после чего `drawBarcodeToCanvas` рисует его
> прямо на `<canvas type="2d">` (способ получения контекста тот же, что у
> lh-qrcode: SelectorQuery `.node()` + dpr резервного буфера); ширина холста =
> количество модулей × 2px (целая ширина модуля гарантирует чёткие, считываемые
> края полос). **Деградация при пустом состоянии / ошибке кодирования**: при
> пустом `value` или ошибке кодирования (CODE128 вне ASCII / несовпадение
> контрольного знака EAN13) срабатывает защита `try/catch` на уровне компонента,
> холст очищается с выводом предупреждения, рендеринг не блокируется.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value: <code>lh-ui</code> (CODE128, автоматический выбор подмножества A/B/C)</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (рисунок — лишь структурная схема)</p>

## Базовое использование

`value` — кодируемое содержимое (CODE128 поддерживает ASCII 0-127, автоматический
выбор подмножества A/B/C):

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

При `type="EAN13"` значение `value` — 12 или 13 цифр: для 12 цифр контрольный
знак добавляется автоматически, для 13 цифр при неудачной проверке выбрасывается
ошибка и применяется деградация (пустое состояние, рендеринг не блокируется):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Читаемый текст

`show-text` выводит под штрих-кодом читаемый текст (для EAN-13 — 13 цифр с
дополненным контрольным знаком, для CODE128 — исходная строка), моноширинный
шрифт несётся токеном styles:

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Высота полос и тихие зоны

`height` — высота полос в px (высота canvas, по умолчанию 64), `margin` —
количество модулей тихих зон слева и справа (по умолчанию 10):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Цвет переднего плана / фона

`color` — цвет полос, `bg-color` — цвет фона. Canvas не может потреблять
токены `var(--lh-*)`; при отсутствии значения откат идёт на буквальную палитру,
одноимённую с токеном styles:

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## Пустое состояние / ошибка кодирования

При пустом `value` или ошибке кодирования (CODE128 с символами вне ASCII,
включая китайские, / несовпадение контрольного знака EAN13) компонент
очищает холст и выводит предупреждение, не выбрасывая ошибку:

```xml
<lh-barcode value="" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Кодируемое содержимое (для EAN13 — 12 или 13 цифр) | string | `''` |
| type | Стандарт кодирования (`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | Высота полос, px (высота canvas) | number | `64` |
| margin | Количество модулей тихих зон слева и справа | number | `10` |
| color | Цвет переднего плана (цвет полос; при отсутствии откат к тёмному `#1D2129`) | string | `''` |
| bg-color | Цвет фона (при отсутствии откат к светлому `#FFFFFF`) | string | `''` |
| show-text | Читаемый текст снизу | boolean | `false` |

## Доступность

Корневой узел `aria-role="img"` + имя доступности `aria-label` (при отсутствии
текста откат к `value`). Компонент не генерирует событий.
