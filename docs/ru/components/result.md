# Результат

Страница с результатом: значок состояния + заголовок + подзаголовок + дополнительная
зона (слот по умолчанию); имена классов и значки по умолчанию полностью определяются
чистыми функциями share core (единый источник — `getResultClassNames` /
`getResultIconName`).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">Отправлено успешно</div>
      <div class="lh-result__subtitle">Ваша заявка отправлена, проверка займёт до 3 рабочих дней</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">Ошибка отправки</div>
      <div class="lh-result__subtitle">Сбой сети, повторите попытку позже</div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-result
  status="success"
  title="Отправлено успешно"
  sub-title="Ваша заявка отправлена, проверка займёт до 3 рабочих дней"
>
  <lh-button type="primary" bind:click="onBack">На главную</lh-button>
</lh-result>
```

## Четыре состояния

```xml
<lh-result status="success" title="Успех"></lh-result>
<lh-result status="warning" title="Внимание"></lh-result>
<lh-result status="info" title="Информация"></lh-result>
<lh-result status="error" title="Ошибка"></lh-result>
```

Если `icon` не передан, значок по умолчанию подставляется по состоянию
(check / warning / error / info, единый источник — share `getResultIconName`).

## Пользовательский значок

В `icon` передаётся имя глифа из icon-map (пустая строка = без значка):

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="Пользовательский значок"></lh-result>
<lh-result status="success" icon="" title="Без значка"></lh-result>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| status | Состояние `success` / `warning` / `info` / `error` | string | `info` |
| icon | Пользовательский значок (глиф из icon-map; пустая строка = без значка) | string | — |
| icon-size | Размер значка (px) | number | `64` |
| title | Заголовок | string | `''` |
| sub-title | Подзаголовок | string | `''` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Дополнительная зона (кнопки действий и т. п.) |

## Платформенная деградация

- Значки поддерживаются только в виде глифов iconfont (доступное в MP подмножество
  набора значков share); пользовательский `icon` должен быть именем глифа из
  icon-map, иначе отрисуется пустой глиф.
- Атрибуты aria не подключаются (в MP нет канала атрибутов доступности).
