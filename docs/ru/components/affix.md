# Закрепление

Закрепляет элементы страницы в пределах видимой области.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">Закреплено сверху</span>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование (прокрутка на уровне страницы)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>Закреплено сверху</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scroll-top` передаётся пользователем компонента (прокрутка страницы —
через `onPageScroll`, scroll-view — через `detail.scrollTop` из `bindscroll`).
Измерение позиции идёт через createSelectorQuery: в фиксированном состоянии
измеряется плейсхолдер, в обычном — сам элемент (чтобы избежать обратной связи
с зависанием).

## Закрепление снизу

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

При `offset-bottom > 0` включается режим закрепления снизу (приоритет над offset-top).

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| offset-top | Отступ от верхнего края | number | `0` |
| offset-bottom | Отступ от нижнего края (>0 — закрепление снизу) | number | `0` |
| target | Метка контейнера прокрутки (на платформе не работает, только для выравнивания API) | string | — |
| scroll-top | Подставляемое значение прокрутки (управляет режимом) | number | `0` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| change | Изменение состояния закрепления | `{ fixed }` |

::: tip Платформенные ограничения
Путь оптимизации через IntersectionObserver в MP не поддерживается, повсюду
используется scroll-управляемое измерение; `target` (селектор контейнера
прокрутки для H5) на платформе не работает.
:::
