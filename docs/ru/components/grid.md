# Сетка

CSS Grid сетка на 24 колонок: контейнер `lh-row` + колонки `lh-col`.

> Отличия платформы: адаптивные брейкпоинты (xs~xl) не предоставляются — в мини-программах нет matchMedia (на конце uniapp для MP также фиксированная деградация до xs); `gutter` (отступ между колонками) пока отложен (на конце uniapp он опускается через provide/inject, а в мини-программе такого механизма нет).

<div class="sim-frame">
  <div class="lh-row" style="row-gap: 8px;">
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#3a5a8c;color:#fff;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
    <div class="lh-col"><div style="background:#e8edf5;color:#3a5a8c;border-radius:6px;padding:10px 8px;font-size:12px;text-align:center;margin-bottom:8px;">span 8</div></div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8"><view>span 8</view></lh-col>
</lh-row>
```

## Смещение и выравнивание колонок

```xml
<lh-row>
  <lh-col span="8"><view>span 8</view></lh-col>
  <lh-col span="8" offset="8"><view>offset 8</view></lh-col>
</lh-row>

<lh-row justify="space-between" align="middle">
  <lh-col span="6"><view>…</view></lh-col>
  <lh-col span="6"><view>…</view></lh-col>
</lh-row>
```

## Row Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| justify | Расположение по главной оси (start / center / end / space-between / space-around) | string | `start` |
| align | Выравнивание по поперечной оси (top / middle / bottom) | string | `top` |
| wrap | Перенос строк | boolean | `true` |

## Col Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| span | Количество занимаемых колонок (24-колоночная сетка, 0 = не занимать колонки, только позиционирование) | number | `24` |
| offset | Количество колонок смещения слева | number | `0` |
| push | Количество колонок сдвига вправо | number | `0` |
| pull | Количество колонок сдвига влево | number | `0` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Для row — содержимое контейнера сетки, для col — содержимое колонки (оба компонента используют слот по умолчанию) |
