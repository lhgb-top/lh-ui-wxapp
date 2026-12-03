# Valoración

Valoración por estrellas: selección de estrellas enteras; el texto y la visualización del resultado pasan por las funciones puras de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 puntos</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado (número de estrellas) | number | `0` |
| max | Número máximo de estrellas | number | `5` |
| allow-half | Media estrella (en el dispositivo se ha degradado a selección de estrella entera; ver más abajo) | boolean | `false` |
| readonly | Solo lectura | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| character | Carácter personalizado | string | `★` |
| show-score | Muestra el texto de la puntuación | boolean | `false` |
| score-template | Plantilla de puntuación (marcador `{score}`) | string | `{score}` |

## Degradación en el dispositivo

- La media estrella de `allow-half` se degrada en el dispositivo a estrella entera: los
  eventos táctiles de MP no permiten determinar de forma fiable el punto de impacto de
  subpíxel, de modo que la pulsación se asigna siempre a una estrella entera (misma
  degradación que la rama MP del lado uniapp).
