# Vista previa de imagen

Vista previa de imágenes: visualiza una lista de imágenes a pantalla completa y
soporta el zoom y el deslizamiento nativos. El disparador lo envuelve el slot
predeterminado y se abre al pulsarlo; también se puede controlar de forma
imperativa mediante `selectComponent` con `open(index)` / `close()`.

> **Diferencias de plataforma (registradas)**: este lado **se degrada a una capa
> fina sobre la API nativa `wx.previewImage`**: la forma de los tres lados web
> (portal + gestos + swiper propio) no se entrega en este lado; la vista previa
> nativa aporta zoom / deslizamiento / gestos de forma gratuita. El componente
> **no renderiza la máscara / el swiper / la capa de gestos**; la vista raíz es
> solo la capa envoltorio del disparador (slot predeterminado). El cálculo de
> índices (bucle y wrap-around / clamp en los extremos), la detección de
> apertura y cierre, el texto del índice y las etiquetas de accesibilidad
> consumen íntegramente las funciones puras de share core/image-preview;
> `swipe-duration` / `close-on-press-overlay` / `show-close` / `min-zoom` /
> `max-zoom` son **marcadores de alineación de la superficie API** que
> `wx.previewImage` no ofrece, por lo que **no tienen efecto en este lado**.
> `close()` no tiene API nativa de cierre: establece `model-value = -1` y emite
> el evento `close`.

<div class="sim-frame">
  <div style="position:relative;width:280px;height:180px;background:#000;border-radius:8px;overflow:hidden;display:flex;align-items:center;justify-content:center;">
    <div style="width:180px;height:120px;background:linear-gradient(135deg,#2b4c7c 0%,#5b8c5a 60%,#c4a35a 100%);border-radius:4px;opacity:0.85;"></div>
    <div style="position:absolute;top:12px;left:50%;transform:translateX(-50%);padding:2px 12px;border-radius:4px;color:#fff;background:rgba(0,0,0,0.5);font-size:12px;line-height:1.5;">2 / 4</div>
    <div style="position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:50%;background:rgba(0,0,0,0.5);color:#fff;font-size:13px;display:flex;align-items:center;justify-content:center;">×</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · la referencia es la vista previa de DevTools / wx.previewImage en dispositivo real (la figura es solo esquemática)</p>

## Uso básico

`images` es la lista de direcciones de las imágenes y `model-value` es el índice
actual (`-1` = cerrado, controlado). El slot predeterminado envuelve el
disparador; al pulsarlo se abre desde el índice actual:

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

## Llamada a métodos

Invoca `open(index)` / `close()` mediante `selectComponent`:

```xml
<lh-image-preview id="preview" images="{{ images }}" />
<button bindtap="onOpen">Abrir la 2.ª</button>
```

```ts
onOpen() {
  this.selectComponent('#preview')?.open(1) // index por defecto 0
}
```

`open(index)` normaliza el índice mediante `resolveImagePreviewIndex` de share:
con `loop=true` (predeterminado), los valores fuera de rango o negativos se
envuelven según el total; en caso contrario, se limitan (clamp) a la primera /
última imagen.

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Se dispara tras abrir con éxito `open()` (la vista previa nativa no notifica los cambios; la reescritura controlada la gestiona quien lo usa) | `{ index: number }` |
| close | Lo dispara `close()` (`wx.previewImage` no tiene callback nativo de cierre) | `{}` |
| update:model-value | Se dispara cuando `open()` / `close()` reescriben modelValue (alineado con la convención de dialog / drawer) | `{ value: number }` |

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| images | Lista de direcciones de imágenes (con un array vacío, el guardia de `open()` evita la apertura) | `string[]` | `[]` |
| model-value | Índice actual (controlado; `-1` = cerrado) | `number \| null` | `-1` |
| loop | Paginación cíclica (actúa sobre la normalización del índice de `open(index)`) | `boolean` | `true` |
| show-index | Muestra el indicador de índice (este lado no renderiza un indicador propio; solo produce el campo de vista `indexText`) | `boolean` | `true` |
| swipe-duration | Duración en ms de la animación de deslizamiento (**marcador de alineación de la API, sin efecto**) | `number \| null` | `300` |
| close-on-press-overlay | Se cierra al pulsar la máscara (**marcador de alineación de la API, sin efecto**) | `boolean` | `true` |
| show-close | Muestra el botón de cierre (**marcador de alineación de la API, sin efecto**) | `boolean` | `true` |
| min-zoom | Límite inferior del zoom con dos dedos (**marcador de alineación de la API; la vista previa nativa gestiona su propio zoom, sin efecto**) | `number \| null` | `1` |
| max-zoom | Límite superior del zoom con dos dedos (**marcador de alineación de la API; la vista previa nativa gestiona su propio zoom, sin efecto**) | `number \| null` | `3` |

## Métodos

| Método | Descripción | Parámetros |
| --- | --- | --- |
| open | Abre la vista previa nativa (index por defecto 0, con normalización de loop; con una lista vacía, el guardia avisa y no abre) | `(index?: number)` |
| close | Cierra (sin API nativa de cierre: establece modelValue = -1 y emite el evento close) | — |

## Accesibilidad

La vista raíz lleva `aria-role="button"` + `aria-label` (si no se pasa una
etiqueta personalizada, el respaldo es `Vista previa de imagen, i / N`); el
estado de apertura produce el modificador `lh-image-preview--visible` mediante
`getImagePreviewClassNames` de share (la plantilla de este lado no renderiza la
máscara; el nombre de clase solo sirve como campo de vista del estado de
apertura y cierre para que lo identifique quien lo usa).
