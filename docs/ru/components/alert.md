# Предупреждение

Статичное отображение предупреждающей информации: семантическая иконка,
заголовок, описание и опциональное действие закрытия.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Информационное сообщение</div>
        <div class="lh-alert__description">Это предупреждение типа info.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Успех</div>
        <div class="lh-alert__description">Операция успешно завершена.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-alert type="info" title="Информационное сообщение" description="Это предупреждение типа info."></lh-alert>
<lh-alert type="success" title="Успех"></lh-alert>
<lh-alert type="warning" title="Предупреждение"></lh-alert>
<lh-alert type="danger" title="Ошибка"></lh-alert>
```

## Иконка и простой стиль

```xml
<lh-alert type="info" show-icon title="С иконкой"></lh-alert>
<lh-alert type="success" show-icon plain title="Простой + иконка"></lh-alert>
```

## Закрываемый

```xml
<lh-alert type="warning" closable title="Закрываемое предупреждение" bind:close="onAlertClose"></lh-alert>
```

После клика по узлу закрытия компонент скрывает себя и генерирует событие `close`.

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Семантический тип (`info` / `success` / `warning` / `danger`) | string | `info` |
| title | Заголовок (при наличии добавляется `--with-title`) | string | — |
| closable | Закрываемый (рендерит узел закрытия) | boolean | `false` |
| show-icon | Показывать семантическую иконку | boolean | `false` |
| plain | Простой стиль | boolean | `false` |
| close-label | Текст доступности для узла закрытия | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое описания |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| close | Генерируется при клике по узлу закрытия (компонент одновременно скрывает себя) | — |
