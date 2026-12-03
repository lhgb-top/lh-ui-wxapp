# Подпись

Холст для подписи: росчерк пера сглаживается квадратичными кривыми Безье
(инкрементальная отрисовка) и отображается в реальном времени; поддерживаются
отмена, очистка, ластик и экспорт во временное изображение — для сценариев
рукописной подписи в формах, подтверждающих квитанций и тому подобного.
Форма canvas 2d, росчерк управляется чистыми функциями share core/signature.

> **Платформенные различия (регистрация)**: на данной платформе используется
> **форма canvas 2d** — в мини-программе есть только сенсорные события touch
> (pointer отсутствует), `touches[0].clientX/Y` — это координаты области
> просмотра, поэтому на уровне компонента сначала вычитается смещение холста
> макета и выполняется нормализация к системе координат холста (ctx уже
> масштабирован по dpr, пересчёт физических пикселей берёт на себя ctx.scale —
> тот же подход, что у lh-chart / lh-qrcode); wxml не может вызывать функции,
> поэтому высота холста / пустое состояние / метки доступности вычисляются
> заранее на уровне logic в `createLhSignatureViewState` и передаются прямо в
> шаблон. **Порядок экспорта**: у canvas 2d нет синхронного `toDataURL`, на
> платформе `toDataURL(type?, quality?)` выполняет асинхронный экспорт через
> `wx.canvasToTempFilePath`, результат возвращается через событие `export` в
> виде `{ url, tempFilePath }` (при неудаче выдаётся предупреждение, ошибку не
> выбрасывает).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        Пожалуйста, распишитесь
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">Толщина линии 3 · высота 200 · направляющая линия</span>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (рисунок выше — структурная схема)</p>

## Базовое использование

По умолчанию толщина линии 3, высота холста 200 (ширина 100% определяется
родительским контейнером). Методы компонента вызываются через `selectComponent`:
`undo()` — отмена, `clear()` — очистка, `isEmpty()` — проверка на пустоту,
`toDataURL(type?, quality?)` — экспорт:

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // Отменить последний росчерк
sig.clear()                     // Очистить холст
sig.isEmpty()                   // Пусто ли
sig.toDataURL('image/png', 1)   // Асинхронный экспорт → url приходит в bind:export
```

## Направляющая линия

`guideline` включает базовую пунктирную линию (на отметке 2/3 высоты холста, в
нижней части — в соответствии с традицией китайской подписи):

```xml
<lh-signature guideline />
```

## Пользовательские цвет пера / толщина линии / цвет фона

canvas не может использовать токены `var(--lh-*)`; если значения не переданы,
происходит откат к литеральной палитре, одноимённой с токенами share styles
(перо `#1D2129`, фон `#FFFFFF`):

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## Высота

`height` — высота холста в px (по умолчанию 200, при некорректном значении
откат к 200):

```xml
<lh-signature height="{{ 120 }}" />
```

## Ластик

`eraser` включает режим стирания: последующие росчерки через композицию
`destination-out` стирают ранее нанесённые штрихи под траекторией
(undo / перерисовка воспроизводятся в режиме композиции):

```xml
<lh-signature eraser />
```

## Отключение

`disabled` запрещает рисование (добавляется модификатор `--disabled`, сенсор
не реагирует):

```xml
<lh-signature disabled />
```

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| `start` | Начало росчерка (touchstart) | `{ point: { x, y } }` (координаты холста) |
| `signing` | Ведение росчерка (touchmove) | `{ point: { x, y } }` |
| `end` | Завершение росчерка (touchend) | `{ point: { x, y } }` (последняя точка) |
| `export` | Завершение экспорта `toDataURL` | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## Методы

| Метод | Описание | Параметр |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | Экспорт во временное изображение (асинхронно, результат возвращается через событие `export`; type поддерживает `image/png` / `image/jpeg`) | `void` |
| `clear()` | Очистить холст | `void` |
| `undo()` | Отменить последний росчерк (для пустого снимка — no-op) | `void` |
| `isEmpty()` | Пуст ли холст | `boolean` |

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| pen-color | Цвет пера (если не передан, откат к тёмному `#1D2129`) | `string` | `''` |
| line-width | Толщина линии (при некорректном значении откат к 3) | `number \| null` | `3` |
| background-color | Цвет фона (если не передан, откат к светлому `#FFFFFF`) | `string` | `''` |
| disabled | Отключить рисование | `boolean` | `false` |
| guideline | Базовая направляющая линия | `boolean` | `false` |
| height | Высота холста, px (при некорректном значении откат к 200) | `number \| null` | `200` |
| eraser | Режим ластика | `boolean` | `false` |

## Доступность

Корневой узел `aria-role="img"` + `aria-label="Подпись"`; плейсхолдер пустого
состояния `lh-signature__placeholder` (при отсутствии росчерка показывает
«Пожалуйста, распишитесь»). Компонент имеет внутреннее состояние, управляемых
prop нет: росчерк полностью управляется касаниями.
