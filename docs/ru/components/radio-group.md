# RadioGroup (группа радиокнопок)

Контейнер группы одиночного выбора: внутри группы поддерживается текущее
выбранное значение (управляемое `model-value`), нажатие на дочерний элемент
докладывается группе через нативные relations WeChat, а группа единообразно
рассылает состояние выбора / групповое отключение / групповой размер. Если
не задавать метку группы, вариант использования `lh-radio` с «пробросом
model-value уровня page» полностью сохраняется.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Тушь (текущий выбор)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Даньцин (живопись красками)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Элемент, отключённый на уровне группы</span>
    </label>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<view class="demo-note">Текущее значение: {{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="Тушь" value="ink"></lh-radio>
  <lh-radio label="Даньцин (живопись красками)" value="danqing"></lh-radio>
  <lh-radio label="Сеи (свободная кисть, отключено)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Текущее выбранное значение (управляемое) | `unknown` | `undefined` |
| disabled | Групповое отключение (накладывается на дочерние элементы) | `boolean` | `false` |
| size | Групповой размер (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Имя нативной формы (заглушка контракта) | `string` | `''` |

## Events

| Событие | Описание | detail |
| --- | --- | --- |
| change | Изменение выбранного значения (повторный выбор того же элемента не срабатывает) | `{ value }` |

## Доступность

- Оболочка группы `aria-role="radiogroup"`; отметка выбора рисуется
  псевдоэлементом `.lh-radio__box::after`

## Протокол relations (регистрация реализации на платформе)

Изоморфен lh-checkbox-group: группа объявляет descendant, дочерние элементы
объявляют ancestor; дочерний элемент при attach обращается назад за
начальным состоянием, группа при linked рассылает (идемпотентно);
источником истины определения выбора — share core (`isRadioChecked`,
сравнение через Object.is).
