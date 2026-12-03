# Быстрый старт

## Минимальная страница

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "Главная",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">Нажми</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## Императивные сервисы (message / loading)

Mini Programs не умеют динамически монтировать узлы, поэтому императивные сервисы используют **паттерн компонента-точки монтирования**: достаточно разместить host-компоненты в wxml страницы (их отсутствие не вызывает ошибок — лишь срабатывает `console.warn` в режиме разработки):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('Сохранено')
  },
  onSubmit() {
    showLhLoading({ text: 'Отправка' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## Выравнивание имён props и событий

Имена props и событий каждого компонента синхронизированы один к одному с редакциями vue3 / react / uniapp (единственный источник контракта — `src/core/<component>/types.ts` из `@lh-ui/share`); миграция между платформами требует лишь изменения синтаксиса шаблона. Соглашения:

- Атрибуты всегда в **kebab-case** (`label-position`, `show-word-limit`), как принято в шаблонах Mini Program
- События всегда **bind:&lt;name&gt;** (`bind:click`, `bind:change`, `bind:close`)
- Логические атрибуты следуют стилю Mini Program (`disabled`, `plain` — наличие означает true)
