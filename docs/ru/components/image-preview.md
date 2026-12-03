# Просмотр изображений

Просмотр изображений: полноэкранный просмотр списка изображений с поддержкой нативного масштабирования и пролистывания. Триггер оборачивается слотом по умолчанию,
нажатие открывает просмотр; также доступно императивное управление через `selectComponent` — `open(index)` / `close()`.

> **Отличия платформы (регистрация)**: на данной платформе реализована **деградация до тонкой обёртки над нативным API `wx.previewImage`** —
> самописная форма web-концов (portal + жесты + собственный swiper) здесь не поставляется, а нативный
> предпросмотр бесплатно даёт масштабирование / пролистывание / жесты щипком. Сам компонент **не рендерит маску / swiper /
> слой жестов**, корневое представление — это просто обёртка триггера (слот по умолчанию). Пересчёт индекса (зацикливание /
> ограничение по границам), определение открытия/закрытия, текст индекса и метки доступности полностью потребляют
> чистые функции share core/image-preview; `swipe-duration` / `close-on-press-overlay` /
> `show-close` / `min-zoom` / `max-zoom` — это **плейсхолдеры для выравнивания API-поверхности**,
> у `wx.previewImage` нет соответствующих возможностей, **на данной платформе они не действуют**. У `close()` нет нативного API закрытия:
> устанавливается `model-value = -1` и инициируется событие `close`.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">Не рендеринг на реальном устройстве · ориентируйтесь на предпросмотр в DevTools / реальный wx.previewImage на устройстве (иллюстрация показывает только структуру)</p>

## Базовое использование

`images` — список адресов изображений, `model-value` — текущий индекс (`-1` = закрыто,
управляемый). Слот по умолчанию оборачивает триггер, нажатие открывает просмотр с текущего индекса:

```xml
<lh-image-preview
  images="{{ images }}"
  model-value="{{ currentIndex }}"
  bind:change="onChange"
  bind:close="onClose"
>
  <image src="{{ images[0] }}" mode="aspectFill" />
</lh-image-preview>
```

```ts
Page({
  data: { images: ['a.jpg', 'b.jpg'], currentIndex: -1 },
  onChange(event: { detail: { index: number } }) {
    this.setData({ currentIndex: event.detail.index })
  },
  onClose() {
    this.setData({ currentIndex: -1 })
  },
})
```

## Вызов методов

Через `selectComponent` вызываются `open(index)` / `close()`:

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">Открыть 2-й</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // если index не задан, берётся 0
}
```

Индекс `open(index)` нормализуется через share `resolveImagePreviewIndex`: при `loop=true`
(по умолчанию) выход за границы и отрицательные значения зацикливаются по модулю от количества, иначе ограничиваются первой / последней фотографией.

## Events

| Событие | Описание | Параметр обратной связи |
| --- | --- | --- |
| change | Срабатывает после успешного открытия `open()` (нативный предпросмотр не делает обратный вызов при переключении, управляемую запись отслеживает потребитель) | `{ index: number }` |
| close | Срабатывает при `close()` (у `wx.previewImage` нет нативного обратного вызова закрытия) | `{}` |
| update:model-value | Срабатывает, когда `open()` / `close()` записывает modelValue (согласовано с диалогом / drawer) | `{ value: number }` |

## Props

| Свойство | Описание | Тип | По умолчанию |
| --- | --- | --- | --- |
| images | Список адресов изображений (для пустого массива `open()` стоит защита и не открывает) | `string[]` | `[]` |
| model-value | Текущий индекс (управляемый; `-1` = закрыто) | `number \| null` | `-1` |
| loop | Циклическое перелистывание (действует на нормализацию индекса `open(index)`) | `boolean` | `true` |
| show-index | Показывать индикатор индекса (на данной платформе самописный индикатор не рендерится, только формируется поле представления `indexText`) | `boolean` | `true` |
| swipe-duration | Длительность анимации пролистывания в мс (**плейсхолдер выравнивания API-поверхности, не действует**) | `number \| null` | `300` |
| close-on-press-overlay | Закрытие по нажатию на маску (**плейсхолдер выравнивания API-поверхности, не действует**) | `boolean` | `true` |
| show-close | Показывать кнопку закрытия (**плейсхолдер выравнивания API-поверхности, не действует**) | `boolean` | `true` |
| min-zoom | Нижний предел масштабирования щипком (**плейсхолдер выравнивания API-поверхности, нативный предпросмотр управляет масштабированием сам, не действует**) | `number \| null` | `1` |
| max-zoom | Верхний предел масштабирования щипком (**плейсхолдер выравнивания API-поверхности, нативный предпросмотр управляет масштабированием сам, не действует**) | `number \| null` | `3` |

## Методы

| Метод | Описание | Параметр |
| --- | --- | --- |
| open | Открывает нативный предпросмотр (если index не задан, берётся 0, нормализация loop; для пустого списка защита с предупреждением и без открытия) | `(index?: number)` |
| close | Закрывает (нет нативного API закрытия: устанавливается modelValue = -1 и инициируется событие close) | — |

## Доступность

Корневое представление `aria-role="button"` + `aria-label` (при отсутствии пользовательской метки используется резерв
«Просмотр изображений, i / N»); состояние открытия формируется share `getImagePreviewClassNames`
через модификатор `lh-image-preview--visible` (шаблон данной платформы не рендерит маску, имя класса служит лишь
полем представления состояния открытия, чтобы потребитель мог его распознать).
