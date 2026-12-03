# Тег

Метки для маркировки и выбора.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap;">
    <span class="lh-tag lh-tag--primary">Метка</span>
    <span class="lh-tag lh-tag--success">Успех</span>
    <span class="lh-tag lh-tag--warning">Предупреждение</span>
    <span class="lh-tag lh-tag--danger">Опасность</span>
    <span class="lh-tag lh-tag--primary lh-tag--round">Скруглённая</span>
    <span class="lh-tag lh-tag--primary lh-tag--hit">Контурная</span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tag type="primary">Метка</lh-tag>
<lh-tag type="success">Успех</lh-tag>
<lh-tag type="warning">Предупреждение</lh-tag>
<lh-tag type="danger">Опасность</lh-tag>
```

## Закрываемые

```xml
<lh-tag closable type="primary" bind:close="onClose">Закрываемая</lh-tag>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип | string | `default` |
| size | Размер | string | Глобальная настройка или `medium` |
| closable | Закрываемая | boolean | `false` |
| disabled | Отключено (не вызывает close) | boolean | `false` |
| round | Скруглённая | boolean | `false` |
| hit | Контурное исполнение | boolean | `false` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое тега (текст) |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| bind:close | Нажатие на кнопку закрытия | — |
