# Скелетон

Пока данные не готовы, показываются плейсхолдеры (строки текста / аватар /
пользовательские блоки), после готовности — реальный контент.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

При `loading` `false` рендерится слот по умолчанию (реальный контент):

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>Реальный контент</view>
</lh-skeleton>
```

## Плейсхолдер аватара и анимация

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## Самостоятельные плейсхолдеры

`lh-skeleton-item` можно использовать вне контейнера и компоновать по
необходимости (ширина и высота задаются инлайн самостоятельно):

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| loading | Показывать скелетон (при false рендерится слот по умолчанию) | boolean | `true` |
| rows | Количество текстовых строк (последняя строка автоматически сокращается до 60%) | number | `3` |
| avatar | Показывать плейсхолдер аватара | boolean | `false` |
| animated | Включить shimmer-анимацию | boolean | `true` |

## Skeleton-item.props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| variant | Форма плейсхолдера (`text` / `rect` / `circle`) | string | `text` |
| animated | Включить shimmer-анимацию | boolean | `true` |
