# Volver arriba

Vuelve a la parte superior de la página con una sola acción.

<div class="sim-frame">
  <div style="position: relative; height: 80px; padding-top: 12px;">
    <span class="lh-backtop lh-backtop--visible" style="position: absolute; right: 40px; bottom: 40px;">
      <span class="lh-iconfont lh-iconfont--arrow-up"></span>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-backtop scroll-top="{{scrollTop}}" visibility-height="200" bind:click="onBackTopTap"></lh-backtop>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

Al pulsar para volver arriba: si se pasa `target`, se emite
`update:scrollTop(0)` para que quien lo usa lo enlace al `scroll-top` del
scroll-view; si no se pasa, `wx.pageScrollTo` actúa como respaldo. La
transición de visibilidad utiliza clases de etapa + setTimeout (no existe un
transitionend fiable).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| target | Identificador del scroll-view anclado (si se pasa, se sigue el contrato de eventos) | string | — |
| scroll-top | Inyección de la altura de desplazamiento (dirige la visibilidad) | number | `0` |
| visibility-height | Umbral de visualización | number | `200` |
| right | Distancia respecto a la derecha en px | number | `40` |
| bottom | Distancia respecto a la parte inferior en px | number | `40` |
| smooth | Desplazamiento suave | boolean | `true` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| click | Pulsación del botón para volver arriba | — |
| scrollend | Se emite con un anti-rebote de 150 ms tras detenerse el desplazamiento | `{ scrollTop }` |
| update:scrollTop | Contrato de desplazamiento de retorno (se enlaza a scroll-top) | `{ value }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido personalizado (por defecto, la flecha hacia arriba de iconfont) |
