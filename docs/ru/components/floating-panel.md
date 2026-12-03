# Плавающая панель

Плавающая панель снизу: высота прилипает к уровню-якорю, перетаскивание за ручку в шапке (или за всю область содержимого) следует за пальцем, при отпускании происходит прилипание к ближайшему уровню. Подходит для панелей фильтрации, дополнительной информации, нижних действий и подобных сценариев.

> **Отличия платформы (регистрация)**: `position: fixed` корневого узла предоставляется стилями share
> `.lh-floating-panel` (bottom: 0, left/right: 0), высота задаётся инлайновым
> style (px уровня прилипания); во время перетаскивания добавляется `--dragging`, отключающий
> переход высоты для следования за пальцем (переход из стилей share управляется
> переключателем состояния перетаскивания, ведомым JS). В мини-программе есть только
> touch-события (без pointer), `touches[0].clientY` пересчитывается в высоту панели через
> `computeDragHeight` из share; в wxml нельзя вызывать функции, поэтому высота уровней /
> имена классов / метки доступности вычисляются на уровне логики
> `createLhFloatingPanelViewState` и передаются в шаблон напрямую. Высота области просмотра
> берётся из `wx.getWindowInfo().windowHeight` (с резервом `getSystemInfoSync`);
> управляемый режим в приоритете: изменение `model-value` пересчитывает высоту панели.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">Содержимое страницы</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>Уровень 0 · высота 60px (якоря по умолчанию [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">Перетаскивание вверх увеличивает высоту · вниз уменьшает · при отпускании прилипает к ближайшему уровню</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (иллюстрация показывает только структуру)</p>

## Базовое использование

Якоря по умолчанию `[60, '40%']` (40% пересчитывается в px по высоте области просмотра), `model-value` управляет
текущим уровнем прилипания (управляемый, по умолчанию 0). Перетаскивайте за ручку в шапке — высота следует за пальцем; при отпускании происходит прилипание к ближайшему уровню и
широковещательно рассылаются `change` / `heightChange`:

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>Содержимое</view>
</lh-floating-panel>
```

## Пользовательские якоря

`anchors` — это числовые px или строки `'процентов'` (пересчёт по высоте области просмотра), по возрастанию с удалением дубликатов;
пустой массив откатывается к значениям по умолчанию `[60, '40%']`:

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` — содержимое панели; `header` переопределяет стандартную ручку (если не передано, рендерится
`lh-floating-panel__handle`):

```xml
<lh-floating-panel>
  <view slot="header">Перетащите здесь</view>
  <view>Содержимое</view>
</lh-floating-panel>
```

## Перетаскивание только за шапку

При `content-draggable=false` область содержимого становится обычным прокручиваемым контейнером, перетаскивание возможно только за ручку в шапке:

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## Безопасная зона и отключение

`safe-area-inset-bottom` (по умолчанию true) добавляет нижний отступ `--safe-area`;
`disabled` отключает перетаскивание (панель фиксируется на текущем уровне):

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| `update:model-value` | Запись управляемого уровня после прилипания при отпускании | `{ value: index }` |
| `change` | Изменение уровня прилипания (возникает при отпускании) | `{ index }` |
| `heightChange` | Изменение высоты панели (возникает при отпускании) | `{ height }` |

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| anchors | Массив высот прилипания (числа px или 'проценты'; пустой массив откатывается к `[60, '40%']`) | `Array<number \| string>` | `[]` |
| model-value | Индекс текущего уровня прилипания (управляемый, при выходе за границы ограничивается) | `number \| null` | `0` |
| content-draggable | Область содержимого перетаскивается (при false — только шапка) | `boolean` | `true` |
| safe-area-inset-bottom | Нижний отступ безопасной зоны | `boolean` | `true` |
| disabled | Отключить перетаскивание | `boolean` | `false` |

## Доступность

Корневой узел `aria-role="region"` + `aria-label` (с резервом «Плавающая панель, уровень i / N»).
