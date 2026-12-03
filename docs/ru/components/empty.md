# Пусто

Плейсхолдер пустого состояния: графическая иллюстрация + описание + область действий.

> Отличия платформы: стандартная иллюстрация в стиле тушь имеет svg-форму, а мини-программы не поддерживают `<svg>` — деградация до iconfont-иллюстрации; своя иллюстрация задаётся через prop `image`. Иллюстрация через слот по умолчанию (как на концах vue3 / uniapp) не поддерживается, так как мини-программа не может определить содержимое слота.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">Здесь пусто</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-empty description="Здесь пусто"></lh-empty>
```

## Пользовательское изображение и область действий

```xml
<lh-empty image="https://…/empty.png" description="Ничего не найдено">
  <lh-button slot="actions" size="small" type="primary">На главную</lh-button>
</lh-empty>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| description | Текст описания пустого состояния | string | — |
| image | URL пользовательского изображения (заменяет стандартную iconfont-иллюстрацию) | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| actions | Нижняя область действий (группа кнопок) |
