# Вкладки

Разделение областей содержимого, связанных по смыслу, но относящихся к разным
категориям.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>Пользователи</text></div>
      <div class="lh-tabs__tab"><text>Роли</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">Содержимое управления пользователями</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="Пользователи">Содержимое управления пользователями</lh-tab-pane>
  <lh-tab-pane name="b" label="Роли">Содержимое настройки ролей</lh-tab-pane>
  <lh-tab-pane name="c" label="Права" disabled>Содержимое прав</lh-tab-pane>
</lh-tabs>
```

Заголовок вкладок размещён в `scroll-view` (scroll-x) для предотвращения
переполнения; панели рендерятся постоянно, видимость переключается через
`hidden`. Записи вкладок регистрируются и собираются элементами `lh-tab-pane`
через relations (изменение label уведомляет контейнер о повторном сборе).

## Карточный вид и закрытие

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

После срабатывания `tab-remove` потребитель удаляет соответствующий узел
`lh-tab-pane`.

## Tabs.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| model-value | Имя активной панели (управляемое, возвращается через `bind:update:model-value`) | string | — |
| type | Стиль (`line` / `card`) | string | `line` |
| closable | Вкладки закрываемые | boolean | `false` |
| addable | Можно добавлять | boolean | `false` |
| tab-position | Положение заголовка вкладок (`top` / `bottom`) | string | `top` |

## Tab-pane.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| name | Имя панели (уникальный идентификатор) | string | — |
| label | Текст заголовка вкладки | string | — |
| disabled | Отключено (заголовок не реагирует на нажатия) | boolean | `false` |

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| update:model-value | Изменение активной панели | `{ value }` |
| tab-change | Изменение активной панели | `{ name }` |
| tab-remove | Нажатие на кнопку закрытия | `{ name }` |
| tab-add | Нажатие на кнопку добавления | — |

::: tip Платформенные ограничения
Клавиатурная навигация (roving tabindex) не поддерживается; `lazy` /
`before-leave` / `editable` / `border-card` из plus не предоставляются
(совпадает с решением по переносу в uniapp).
:::
