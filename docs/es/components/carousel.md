# Carrusel

Carrusel horizontal: encapsulación del `swiper` nativo (sin gestos escritos
a mano), mapeo de autoplay / interval / circular + la respuesta change se
centraliza, y los puntos se dibujan a mano (bottom en el flujo del documento
/ overlay superpuesto). La aritmética de número de página consume
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Paisaje, primera página
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencias de plataforma (registradas)**: el WXML nativo de WeChat no
> dispone de slots con ámbito, por lo que el contenido de las páginas lo
> escribe quien lo usa directamente en el slot por defecto como **`swiper-item`
> nativo** (forma de transmisión); el número de páginas se pasa mediante
> `count` para el dibujo de los puntos, a diferencia de las tres plataformas
> web («el slot por defecto con varios hijos cuenta las páginas
> automáticamente») y de uniapp («items controlado por datos»);
> `show-arrow` es una forma propia de web en escritorio y no se renderiza en
> esta plataforma.

## Uso básico

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Primera página</view></swiper-item>
  <swiper-item><view class="page">Segunda página</view></swiper-item>
  <swiper-item><view class="page">Tercera página</view></swiper-item>
</lh-carousel>
```

## Reproducción automática y no circular

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Primera página</view></swiper-item>
  <swiper-item><view class="page">Segunda página</view></swiper-item>
  <swiper-item><view class="page">Tercera página</view></swiper-item>
</lh-carousel>
```

## Controlado (model-value)

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Número de página actual (controlado; si no se pasa, funciona de forma autónoma no controlada) | `number` | — |
| count | Número de páginas (para el dibujo de los puntos; el contenido de las páginas se escribe directamente como swiper-item en el slot por defecto) | `number` | `0` |
| autoplay | Intervalo de reproducción automática en ms (0 / no pasar = sin reproducción automática) | `number` | `0` |
| loop | Bucle circular (se mapea al circular del swiper) | `boolean` | `true` |
| indicator | Forma del indicador | `"dots" \| "none"` | `'dots'` |
| indicator-position | Posición del indicador | `"bottom" \| "overlay"` | `'bottom'` |
| height | Altura en px | `number` | `200` |
| show-arrow | Flechas izquierda y derecha de web en escritorio (no se renderizan en esta plataforma; solo se conserva el hueco del contrato) | `boolean` | `false` |
| disabled | Deshabilitado (se atenúa y se detiene la reproducción automática) | `boolean` | `false` |
| aria-label | Nombre accesible (si no se pasa, se anuncia el número de página) | `string` | — |

## Events

| Evento | Descripción | detail |
| --- | --- | --- |
| change | Cambio de página (reproducción automática / gesto / current programático centralizados) | `{ value }` |
| input | Reescritura del número de página controlado (cuando se pasa model-value, se emite junto con change) | `{ value }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default (por defecto) | Contenido de las páginas del carrusel: se escriben directamente `swiper-item` nativos, uno por página |

## Accesibilidad

- Elemento raíz `aria-role="region"` + `aria-roledescription="carousel"`; el
  nombre accesible procede de `aria-label` o del texto del número de página
  anunciado; cada punto de los dots expone `aria-label="n / total"`
