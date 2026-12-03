# Нижняя панель вкладок

Навигация внизу приложения: последовательность вкладок, заданная `items`
(значок + текст + бейдж / точка); активный элемент управляемый
(`model-value`, с ограничением выхода за границы). `fixed` по умолчанию
`true` (z-index 1050 — выше navbar, ниже floating-panel), `placeholder` по
умолчанию `true` — резервирует место, предотвращая схлопывание,
`safe-area-inset-bottom` по умолчанию `true` оставляет нижнюю безопасную зону.
Маршрутизация не встроена: при переключении генерируются `select` +
`update:model-value`, а вызов `wx.switchTab` и т. п. потребитель выполняет в
обработчике.

> **Платформенные различия (регистрация)**: значки рендерятся как классы
> глифов iconfont (шаблоны MP не поддерживают SVG, тот же подход, что у
> lh-icon); для значка активного состояния `activeIcon` по умолчанию
> используется `icon`; геометрия placeholder реализована на данной платформе
> (представление `.lh-tabbar__placeholder` высотой 50px — то же значение, что
> у токена share styles).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>Главная</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>Обзор</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>Сообщения</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>Профиль</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (бейджи и точки позиционируются абсолютно)</p>

## Базовое использование

`items` — список вкладок, `model-value` — индекс активной (управляемый, с
ограничением выхода за границы):

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Главная', icon: 'home' },
      { text: 'Обзор', icon: 'find', activeIcon: 'find-fill' },
      { text: 'Сообщения', icon: 'message', dot: true },
      { text: 'Профиль', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('Переключено на', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## Бейджи и точки

`badge` — числовой бейдж (`>99` отображается `99+`), `dot` — точка-индикатор;
при одновременной передаче приоритет у `badge`:

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Сообщения', icon: 'message', badge: 120 },
    { text: 'Лента', icon: 'find', dot: true },
  ]}}"
/>
```

## Отключённые элементы

Элемент `disabled` становится серым и не реагирует на нажатие (`select` не
генерируется):

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Главная', icon: 'home' },
    { text: 'Отключено', icon: 'user', disabled: true },
  ]}}"
/>
```

## Нефиксированный режим

При `fixed="{{false}}"` рендерится в обычном потоке (без placeholder);
`safe-area-inset-bottom` управляет отступом нижней безопасной зоны:

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Индекс активной вкладки (управляемый, ограничивается при выходе за границы) | number | `0` |
| items | Список вкладок (см. ниже) | array | `[]` |
| fixed | Фиксация внизу | boolean | `true` |
| placeholder | Заполнитель при fixed, предотвращающий схлопывание | boolean | `true` |
| safe-area-inset-bottom | Отступ нижней безопасной зоны | boolean | `true` |

### Элементы items

| Поле | Описание | Тип |
| --- | --- | --- |
| text | Текст вкладки | string |
| icon | Имя значка (имя глифа iconfont) | string |
| activeIcon | Имя значка активного состояния (по умолчанию используется icon) | string |
| dot | Точка-индикатор (взаимоисключающе с badge, приоритет у badge) | boolean |
| badge | Числовой бейдж (>99 отображается 99+; при true отображается точка) | number / true |
| disabled | Отключить элемент (серый, не реагирует на нажатие) | boolean |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| select | Переключение вкладки (не генерируется для отключённых элементов и при повторном выборе активной) | `{ index, item }` |
| update:model-value | Изменение индекса активной вкладки (управляемый канал) | `{ value }` |
