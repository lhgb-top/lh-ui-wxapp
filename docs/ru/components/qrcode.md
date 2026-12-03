# QR-код

Отображение QR-кода: текст проходит через собственный чисто-JS кодер
(полная цепочка ISO/IEC 18004: байтовый режим UTF-8 → коррекция ошибок
Рида-Соломона → выбор лучшей из 8 масок → информация о формате / версии;
поддерживаются все версии 1-40, **ноль сторонних зависимостей**), кодируется
в матрицу модулей и рисуется на canvas; обслуживает сценарии обмена ссылками,
билетов, кодов входа и т.п. Полностью управляемый, без событий: рендеринг
целиком определяется `value`.

> **Платформенные отличия (зарегистрировано)**: на этом конце —
> **форма canvas 2d**: шаблоны мини-программы не поддерживают SVG (форма
> SVG / img в стилях share qrcode ориентирована на web-платформу), а матрица
> модулей, полученная функцией share core `encodeQrcode`, отрисовывается
> функцией `drawQrcodeToCanvas` непосредственно на `<canvas type="2d">`
> (способ получения контекста тот же, что у lh-chart / lh-circle-progress:
> SelectorQuery `.node()` + резервное хранилище dpr); wxml не может вызывать
> функции, поэтому размер холста / метка доступности предварительно
> рассчитываются слоем logic `createLhQrcodeViewState` и передаются напрямую
> в шаблон. **Деградация при пустом состоянии / превышении ёмкости**: при
> пустом `value` или тексте, превышающем ёмкость v40-H (кодер выбрасывает
> ошибку), слой компонента защищается через `try/catch`, очищает холст
> (`clearRect`) и выдаёт предупреждение, не блокируя рендеринг.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value: <code>https://www.lhgb.top</code></div>
        <div>Уровень коррекции ошибок: M (по умолчанию)</div>
        <div>Версия: авто (5 байт → v1)</div>
        <div>Тихая зона: 4 модуля (минимум по спецификации)</div>
        <div>Кодер: собственный чистый JS, ноль сторонних зависимостей</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (иллюстрация показывает только структуру)</p>

## Базовое использование

`value` — кодируемый текст (UTF-8, поддерживает китайский). Уровень коррекции
ошибок по умолчанию `M`, версия автоматически выбирается минимально
вместительная, тихая зона по умолчанию 4 модуля:

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## Уровень коррекции ошибок

`level` может быть `L` / `M` / `Q` / `H`: чем выше уровень, тем сильнее
устойчивость к загрязнению (матрица при том же содержимом плотнее):

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## Фиксированная версия

`version` — 1-40 (0 = автоматически выбрать минимально вместительную
версию). При фиксированной версии содержимое, не достигающее ёмкости, также
рендерится по указанной версии:

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## Тихая зона

`margin` — количество модулей тихой зоны (минимум по спецификации 4, по
умолчанию 4):

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## Цвета переднего плана и фона

`color` — цвет модулей, `bg-color` — цвет фона. canvas не может потреблять
токены `var(--lh-*)`; если ничего не передано, откат идёт на литеральную
палитру, одноимённую с токенами share styles:

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## Размер

`size` — ширина и высота холста в px (по умолчанию 120), пиксельный размер
модуля масштабируется пропорционально размеру:

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## Пустое состояние / превышение ёмкости

При пустом `value` или тексте, превышающем ёмкость v40-H (около 1.2КБ
UTF-8), компонент очищает холст и выдаёт предупреждение, не выбрасывая
ошибку:

```xml
<lh-qrcode value="" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| value | Кодируемый текст (UTF-8, поддерживает китайский; пустая строка = пустое состояние, холст очищается) | `string` | `''` |
| level | Уровень коррекции ошибок (L / M / Q / H) | `string` | `'M'` |
| version | Версия 1-40 (0 = автоматически выбрать минимально вместительную; некорректное значение откатывается к 0) | `number \| null` | `0` |
| margin | Количество модулей тихой зоны (минимум по спецификации 4; некорректное значение откатывается к 4) | `number \| null` | `4` |
| color | Цвет переднего плана (цвет модулей; если не передано, откат к тёмному `#1D2129`) | `string` | `''` |
| bg-color | Цвет фона (если не передано, откат к светлому `#FFFFFF`) | `string` | `''` |
| size | Размер холста в px (ширина и высота canvas) | `number \| null` | `120` |
| label | Имя доступности (если не передано, используется значение value) | `string` | `''` |

## Доступность

Корневой узел `aria-role="img"` + имя доступности `aria-label`; `label`
задаёт пользовательское имя (например, «QR-код сайта lh-ui»), при отсутствии
используется `value`. Компонент не генерирует события.
