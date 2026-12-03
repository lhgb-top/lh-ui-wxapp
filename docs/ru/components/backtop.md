# Наверх BackTop

Возврат к верху страницы одним нажатием.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools</p>

## Базовое использование

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Нажатие возврата наверх: если передан `target`, генерируется
`update:scrollTop(0)`, которое пользователь привязывает к `scroll-top`
scroll-view; если не передано — откат через `wx.pageScrollTo`.
Переходы появления/скрытия — через поэтапные классы + setTimeout
(нет надёжного transitionend).

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| target | Метка целевого scroll-view (при передаче идёт через событийный контракт) | string | — |
| scroll-top | Подставляемое значение прокрутки (управляет видимостью) | number | `0` |
| visibility-height | Порог появления | number | `200` |
| right | Отступ справа, px | number | `40` |
| bottom | Отступ снизу, px | number | `40` |
| smooth | Плавная прокрутка | boolean | `true` |

## Events

| Событие | Описание | Параметр обратного вызова |
| --- | --- | --- |
| click | Нажатие «наверх» | — |
| scrollend | Генерируется с дебаунсом 150 мс после остановки прокрутки | `{ scrollTop }` |
| update:scrollTop | Контракт прокрутки наверх (привязывается к scroll-top) | `{ value }` |

## Slots

| Слот | Описание |
| --- | --- |
| default | Пользовательское содержимое (по умолчанию иконка arrow-up из iconfont) |
