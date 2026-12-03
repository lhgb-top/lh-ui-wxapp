# ConfigProvider (настройка)

В мини-программе нет provide/inject, глобальная конфигурация строится на
**одиночном JS-модуле + излучении событий** (того же происхождения, что и
чистый эмиттер событий LhLocale в share).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">mode="dark" обёртка: класс .dark переключает тёмные токены по каскаду</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Основная кнопка</button>
    <button class="lh-button lh-button--default lh-button--medium">Кнопка по умолчанию</button>
  </div>
  <div class="lh-tag lh-tag--primary">Тег в тёмной теме</div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools (переключатель темы в правом верхнем углу позволяет сравнить со светлой)</p>

## JS-конфигурация (рекомендуется)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // резерв глобального размера
      zIndex: 2000,        // базовый уровень всплывающих слоёв
      locale: 'zh-CN',     // язык
      theme: 'cerblue',    // имя пресета темы
    })
  },
})
```

Читать или подписываться на изменения из любого места:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('Конфигурация изменена', next)
})
```

## Визуальная обёртка (тёмная тема)

Тёмные токены применяются каскадно через класс `.dark`. Достаточно обернуть
в компонент-обёртку, чтобы переключить светлую и тёмную тему для всего
поддерева:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Метод / свойство | Описание |
| --- | --- |
| `setLhConfig(patch)` | Сливает обновление конфигурации и уведомляет слушателей |
| `getLhConfig()` | Возвращает текущую конфигурацию (представление только для чтения) |
| `onLhConfigChange(fn)` | Подписывается на изменения, возвращает функцию отписки |

## ConfigProvider Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| mode | Режим темы (light / dark) | string | `light` |
| locale | Язык (BCP-47, например `zh-CN` / `en-US`; при непустом значении записывается в одиночный config и связывается с share lhlocale, компоненты с подключёнными текстами переключаются немедленно) | string | `''` |

Две равнозначные формы внедрения языка:

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

Компоненты с подключёнными текстами (table / date-picker / time-picker /
transfer / pagination) автоматически перерисовываются при изменении языка;
компоненты без текстов сохраняют китайский откат.

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое страницы, которое нужно обернуть (в визуальном режиме тёмная тема каскадно применяется к поддереву) |
