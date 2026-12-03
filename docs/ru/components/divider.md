# Разделитель

Разделитель, разграничивающий содержимое; поддерживает горизонтальную /
вертикальную формы и форму с текстом.

<div class="sim-frame">
  <div class="lh-divider lh-divider--horizontal"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--dashed"></div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-left">
    <div class="lh-divider__label">Глава 1</div>
  </div>
  <div class="lh-divider lh-divider--horizontal lh-divider--with-text lh-divider--label-center">
    <div class="lh-divider__label">Глава 2</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-divider></lh-divider>
<lh-divider dashed></lh-divider>
<lh-divider direction="vertical"></lh-divider>
```

## С текстом

> Платформенные отличия: на vue3 / uniapp текст помещается в слот по
> умолчанию; мини-программа не может определить, есть ли содержимое в слоте,
> поэтому эквивалентным prop на платформе является `text`, а содержимое слота
> добавляется в конец текста.

```xml
<lh-divider text="Глава 1"></lh-divider>
<lh-divider text="По левому краю" label-position="left"></lh-divider>
<lh-divider text="Точечный пунктир" label-position="right" border-style="dotted"></lh-divider>
```

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| direction | Направление (horizontal / vertical) | string | `horizontal` |
| dashed | Пунктирная линия | boolean | `false` |
| text | Текст (платформенный эквивалент, см. примечание об отличиях выше) | string | — |
| label-position | Выравнивание текста (left / center / right) | string | `center` |
| border-style | Стиль рамки (dashed / dotted), приоритет над dashed | string | — |

## Slots

| Слот | Описание |
| --- | --- |
| default | Содержимое, добавляемое после текста (мини-программа не может определить содержимое слота, основной текст задавайте через prop text) |
