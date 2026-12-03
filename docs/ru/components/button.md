# Кнопка

Привычная кнопка действия: нативный тег `<button>` сохраняет отправку формы и
открытые возможности WeChat.

<div class="sim-frame">
  <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
    <button class="lh-button lh-button--primary lh-button--medium">Основная кнопка</button>
    <button class="lh-button lh-button--success lh-button--medium">Успех</button>
    <button class="lh-button lh-button--warning lh-button--medium">Предупреждение</button>
    <button class="lh-button lh-button--danger lh-button--medium">Опасность</button>
    <button class="lh-button lh-button--default lh-button--medium">Кнопка по умолчанию</button>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-button type="primary">Основная кнопка</lh-button>
<lh-button type="success">Успех</lh-button>
<lh-button type="warning">Предупреждение</lh-button>
<lh-button type="danger">Опасность</lh-button>
```

## Отключение и состояние загрузки

```xml
<lh-button disabled>Отключена</lh-button>
<lh-button loading>Загрузка</lh-button>
```

## Блочная / скруглённая / круглая / простая

```xml
<lh-button block>Блочная кнопка</lh-button>
<lh-button round>Скруглённая</lh-button>
<lh-button circle>Круглая</lh-button>
<lh-button plain>Простая</lh-button>
```

## Открытые возможности WeChat

`open-type` пробрасывается встроенному `<button>` (getUserInfo /
getPhoneNumber / share и др.), обратный вызов с исходным detail приходит
через `bind:opentypeevent`:

```xml
<lh-button open-type="getuserinfo" bind:opentypeevent="onOpenType">Получить информацию о пользователе</lh-button>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| type | Тип (default / primary / success / warning / danger / info) | string | `default` |
| size | Размер (mini / small / medium / large / x-large) | string | Глобальная конфигурация или `medium` |
| plain | Простая кнопка | boolean | `false` |
| block | Блочная вёрстка | boolean | `false` |
| round | Скруглённая | boolean | `false` |
| circle | Круглая | boolean | `false` |
| loading | Состояние загрузки | boolean | `false` |
| disabled | Отключена | boolean | `false` |
| open-type | Открытая возможность WeChat (пробрасывается встроенному button) | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое кнопки (текст) |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| bind:click | Нажатие (отключённая / в состоянии загрузки не срабатывает) | — |
| bind:opentypeevent | Обратный вызов открытой возможности WeChat | detail нативного события |
