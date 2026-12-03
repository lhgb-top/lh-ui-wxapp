# MenuItemGroup (группа меню)

Контейнер группы меню (чисто демонстрационный): заголовок группы + список
пунктов меню внутри группы, используется совместно с `lh-menu`; заголовок можно
задать атрибутом `title` или слотом `title`.

<div class="sim-frame">
  <div style="width: 240px;">
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Тематика</div>
    <div style="padding: 8px 16px; background: var(--lh-primary-color-bg, rgba(43,76,124,0.08)); color: var(--lh-primary-color, #2B4C7C);">Тушь</div>
    <div style="padding: 8px 16px;">Даньцин (живопись красками)</div>
    <div style="font-size: 12px; color: var(--lh-text-secondary, #8A8A8A); padding: 8px 12px;">Техника</div>
    <div style="padding: 8px 16px;">Гунби (тонкая кисть)</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-menu model-value="{{active}}" bind:select="onSelect">
  <lh-menu-item-group title="Тематика">
    <lh-menu-item index="ink">Тушь</lh-menu-item>
    <lh-menu-item index="danqing">Даньцин (живопись красками)</lh-menu-item>
  </lh-menu-item-group>
  <lh-menu-item-group>
    <view slot="title">Заголовок слота</view>
    <lh-menu-item index="gongbi">Гунби (тонкая кисть)</lh-menu-item>
  </lh-menu-item-group>
</lh-menu>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| title | Заголовок группы (можно также слотом title) | `string` | `''` |

## Slots

| Имя | Описание |
| --- | --- |
| default | Пункты меню в группе (lh-menu-item / lh-sub-menu) |
| title | Заголовок группы (переопределяет атрибут title) |

## Доступность

- Контейнер списка `aria-role="group"`; заголовок — обычный текстовый узел
