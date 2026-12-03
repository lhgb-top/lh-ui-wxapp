# Actualizar al deslizar

Actualización al deslizar hacia abajo: la máquina de estados de gesto pulling → loosing → loading → success, el cálculo del desplazamiento y la máquina de estados consumen íntegramente la lógica pura de `@lh-ui/share/lib/core/pull-refresh/logic`. En este extremo, el soporte de desplazamiento es el scroll-view renderizado por el propio componente (props de la serie `refresher-enabled`, sin gestos escritos a mano).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Elemento 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Elemento 2</div>
    <div style="padding: 10px 0;">Elemento 3</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencias de plataforma (registradas)**: uniapp/wxapp usan la correspondencia de eventos refresher de scroll-view; el extremo alipay carece de refresher y se degrada a `onPullDownRefresh` a nivel de página (se registra el uso a nivel de página); los tres extremos web usan gestos touch.

## Uso básico

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">Elemento {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## Cabecera personalizada

El slot nombrado `head` sustituye los textos de aviso por defecto:

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Desliza hacia abajo para actualizar</text></view>
  <view>Contenido</view>
</lh-pull-refresh>
```

## Deshabilitado

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Actualizando (controlado) | `boolean` | `false` |
| head-height | Altura de la cabecera / umbral de disparo en px (mapea refresher-threshold) | `number` | `50` |
| pulling-text | Aviso de deslizamiento (si no se pasa, se usa el del paquete de idiomas pullRefresh.pulling) | `string` | `''` |
| loosing-text | Aviso de liberación (si no se pasa, se usa el del paquete de idiomas pullRefresh.loosing) | `string` | `''` |
| loading-text | Aviso de actualización (si no se pasa, se usa el del paquete de idiomas pullRefresh.loading) | `string` | `''` |
| success-text | Aviso de éxito (si no se pasa, se usa el del paquete de idiomas pullRefresh.success) | `string` | `''` |
| disabled | Deshabilitar el deslizamiento (refresher-enabled=false) | `boolean` | `false` |
| aria-label | Nombre de accesibilidad | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| input | Cambio del estado de actualización (al dispararse reescribe true; ruta v-model) | `{ value }` |
| refresh | Actualización disparada al llegar arriba (el consumidor pone model-value=false tras obtener los datos) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la página |
| head | Cabecera personalizada |

## Accesibilidad

El nodo raíz refleja la actualización en curso con `aria-busy`; si no se pasa `aria-label`, queda vacío.
