# Установка

## Предварительные требования

- WeChat DevTools (рекомендуется сборка Stable)
- Base Library Mini Program ≥ 3.5.0

## Установка через npm

Установите в корне проекта Mini Program (каталог, содержащий `project.config.json`):

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

Затем в меню WeChat DevTools: **Инструменты → Build npm**, чтобы сгенерировать `miniprogram_npm/`.

## Импорт темы и иконок

Импортируйте токены и iconfont в `app.wxss`. **Особенность платформы**: `@import` в WXSS не разрешает имена npm-пакетов (сопоставление «имя пакета → `miniprogram_npm`» применяется только к js/json из `usingComponents`), поэтому в wxss нужно использовать относительные пути. Поскольку `app.wxss` и `miniprogram_npm` находятся в miniprogramRoot, пути единообразно записываются как `./miniprogram_npm/...`:

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> Среда выполнения `@lh-ui/share`, от которой зависят компоненты, разрешается в формате cjs в ходе того же прохода Build npm — ручной импорт не требуется.

## Импорт компонентов по требованию

Объявите `usingComponents` в `.json` страницы или компонента (по требованию по своей природе; неиспользуемые страницы не увеличивают размер пакета):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## Глобальная конфигурация (необязательно)

Задайте глобальный размер / тему / язык в `app.ts` (синхронизировано с ConfigProvider каждой платформы):

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
