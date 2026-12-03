# Значок

Мини-программы не поддерживают `<svg>`, значки используют **iconfont-шрифт** (base64 встроен, самодостаточен, без зависимости от файлов шрифтов).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Перед использованием подключите iconfont в `app.wxss` (WXSS `@import` не раскрывает имена npm-пакетов, поэтому подключать нужно относительно
> `miniprogram_npm`, см. [документацию по установке](/ru/guide/installation)):
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## Размер

Если `size` — число, оно рендерится в px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Цвет

Цвет задаётся инлайновым `style` (в WXSS нет семантики наследования currentColor, передать цвет через класс нельзя):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| name | Имя значка (список `LH_ICON_SVGS_CONST` из share) | string | — |
| size | Размер (число в px) | number / string | Наследуется размер шрифта |
| color | Цвет (значение CSS color) | string | Наследуется цвет |

## Описание

Исходники значков лежат в `@lh-ui/share` в `src/core/icon/svgs.ts` и компилируются в base64 ttf скриптом `build:iconfont`
этого репозитория; для добавления нового значка измените share и запустите сборку заново.
