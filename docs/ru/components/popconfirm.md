# Popconfirm (всплывающее подтверждение)

При нажатии на элемент появляется всплывающее подтверждение для операций
среднего риска, требующих немедленного подтверждения.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">Удалить эту запись?</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-popconfirm
  title="Удалить эту запись?"
  confirm-text="Удалить"
  cancel-text="Передумать"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">Удалить</lh-button>
</lh-popconfirm>
```

Слой выносятся через root-portal + измерение за два кадра (переворот стороны
через share computePosition), а закрытие по нажатию вне панели обрабатывается
прозрачной маской на странице (**закрытие по маске не генерирует cancel**).

## Семантические типы

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Содержимое подтверждения | string | — |
| type | Семантический тип (`info` / `warning` / `danger`) | string | `warning` |
| placement | Сторона появления (12 сторон share) | string | `top` |
| trigger | Способ запуска (hover / focus на платформе деградирует до нажатия) | string | `click` |
| visible | Видимость (управляемая) | boolean | `false` |
| disabled | Отключено | boolean | `false` |
| show-icon | Показывать семантическую иконку | boolean | `true` |
| confirm-text | Текст кнопки подтверждения | string | `确定` |
| cancel-text | Текст кнопки отмены | string | `取消` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Триггер |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:visible | Изменение видимости | `{ value }` |
| confirm | Нажатие подтверждения | — |
| cancel | Нажатие отмены (закрытие по маске не генерирует) | — |
| show / hide | Появление / скрытие | — |
