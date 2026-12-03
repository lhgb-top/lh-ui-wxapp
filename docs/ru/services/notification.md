# Notification уведомление

Глобальные напоминания-уведомления, всплывающие в четырёх углах страницы.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">Сохранено успешно</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

Разместите на странице один компонент-точку монтирования, чтобы использовать императивный сервис:

```xml
<!-- Достаточно одной в wxml страницы -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'Системное уведомление',
  content: 'Это уведомление',
  type: 'info',
})
// Закрыть раньше срока
handle.close()
```

## Семантические сокращённые методы

```ts
openLhNotification.success('Сохранено успешно')
openLhNotification.info('Заголовок информации')
openLhNotification.warning('Память почти заполнена')
openLhNotification.danger('Синхронизация не удалась')
// error требует явной передачи type (как в uniapp)
openLhNotification({ title: 'Ошибка', type: 'error' })
```

## Позиция и постоянство

```ts
openLhNotification({ title: 'Снизу слева', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

Четыре угловые позиции: `top-right` (по умолчанию) / `top-left` / `bottom-right` / `bottom-left`; `duration: 0` никогда не закрывается автоматически — только вручную.

## Глобальная конфигурация

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок (обязательно) | string | — |
| content | Содержимое | string | — |
| type | Семантический тип | string | `info` |
| duration | Время автозакрытия (0 = никогда) | number | Глобальная конфигурация (по умолчанию `4500`) |
| position | Позиция | string | `top-right` |
| show-close | Показывать кнопку закрытия | boolean | `true` |
| onClick | Колбэк клика (клик по карточке только вызывает колбэк и не закрывает) | function | — |
| onClose | Колбэк закрытия | function | — |

::: tip Механизм платформы
Синхронизировано с императивными сервисами message / loading этого репозитория: store на уровне модуля +
pub-sub через набор listener'ов; таймер автозакрытия живёт на экземпляре-host'е и очищается при отсоединении
(чтобы setData и колбэки не задерживались после ухода со страницы). Если host не смонтирован, вызовы сервиса
выдают предупреждение в режиме разработки.
:::
