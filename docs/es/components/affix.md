# Anclaje

Fija un elemento de la página dentro del área visible.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-affix lh-affix--fixed" style="top: 0px; width: 180px; height: 32px;">
      <span style="display: inline-block; padding: 4px 12px; font-size: 13px; color: #fff; background: var(--lh-primary-color, #6a8eff); border-radius: 4px;">Anclaje superior</span>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico (desplazamiento a nivel de página)

```xml
<lh-affix offset-top="60" scroll-top="{{scrollTop}}" bind:change="onAffixChange">
  <view>Anclaje superior</view>
</lh-affix>
```

```ts
Page({
  data: { scrollTop: 0 },
  onPageScroll(event) { this.setData({ scrollTop: event.scrollTop }) },
})
```

`scrollTop` lo inyecta quien lo usa (el desplazamiento de la página mediante
`onPageScroll`; scroll-view mediante `detail.scrollTop` de `bindscroll`). La
medición del marcador de posición utiliza createSelectorQuery: estando fixed
se mide el marcador de posición, y fuera de fixed se mide el propio elemento
(para evitar un bucle de realimentación).

## Fijación en la parte inferior

```xml
<lh-affix offset-bottom="80" scroll-top="{{scrollTop}}"></lh-affix>
```

Cuando `offset-bottom > 0` se aplica la fijación inferior (tiene prioridad
sobre offset-top).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| offset-top | Distancia respecto al borde superior | number | `0` |
| offset-bottom | Distancia respecto al borde inferior (>0 fija abajo) | number | `0` |
| target | Identificador del contenedor de desplazamiento (sin efecto en el dispositivo; solo para alinear la API) | string | — |
| scroll-top | Inyección de la altura de desplazamiento (dirige la evaluación) | number | `0` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio del estado de fijación | `{ fixed }` |

::: tip Degradación en el dispositivo
La ruta optimizada con IntersectionObserver no es compatible con MP; se
utiliza uniformemente la medición basada en scroll; `target` (selector del
contenedor de desplazamiento de H5) no tiene efecto en el dispositivo.
:::
