# CheckboxGroup (группа флажков)

Контейнер группы флажков: внутри группы поддерживается коллекция выбранных
значений (контролируемый `model-value`), нажатие на дочерний элемент
сообщается группе через нативные relations WeChat, а группа единообразно
рассылает состояние отмеченности / групповое отключение / групповой размер —
на уровне страницы больше не нужно вручную поддерживать массив values. Если
групповая метка не используется, «одиночный контролируемый» режим `lh-checkbox`
полностью остаётся в силе.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Тушь (отмечено в группе)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Даньцин</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Группово отключённый элемент</span>
    </label>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<view class="demo-note">Текущее значение: {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="Тушь" value="ink"></lh-checkbox>
  <lh-checkbox label="Даньцин" value="danqing"></lh-checkbox>
  <lh-checkbox label="Сеи (отключено)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

Присвоение значения целиком извне (выделить всё / инвертировать выбор /
заполнение формы) — просто измените `values`, группа синхронно разошлёт
дочерние элементы:

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Коллекция выбранных значений (контролируемая) | `unknown[]` | `[]` |
| disabled | Групповое отключение (накладывается на дочерние элементы, их собственный disabled действует независимо) | `boolean` | `false` |
| size | Групповой размер (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Имя нативной формы (заглушка контракта) | `string` | `''` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| change | Нажатие на дочерний элемент изменило коллекцию | `{ values }` |

## Доступность

- Оболочка группы `aria-role="group"`; отметка дочернего элемента рисуется
  псевдоэлементом `.lh-checkbox__box::after`

## Протокол relations (регистрация реализации на платформе)

- Группа объявляет связь descendant с `../lh-checkbox/lh-checkbox`; дочерние
  элементы объявляют ancestor
- При attached дочерний элемент опрашивает группу для начального состояния;
  при linked группа рассылает дочерним (двойная подстраховка, идемпотентно)
- Единый источник расчёта коллекции выбора — share core
  (`toggleCheckboxValue`, иммутабельное обновление)
