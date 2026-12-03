# Deslizador

Deslizador: arrastre con el tacto + pulsación en la pista para situarse en el extremo
más cercano; el porcentaje y el relleno pasan por las funciones puras de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado | number | `null` |
| min | Valor mínimo | number | `0` |
| max | Valor máximo | number | `100` |
| step | Paso | number | `1` |
| disabled | Deshabilitado | boolean | `false` |
| range | Modo por intervalos (no incorporado en el dispositivo) | boolean | `false` |
| show-input | Muestra un campo de entrada (no incorporado en el dispositivo) | boolean | `false` |
| size | Tamaño | string | `''` |
| marks | Marcas de graduación | object | `null` |

## Degradación en el dispositivo

- Durante el arrastre no se reescribe `model-value`; el envío se produce al soltar (el
  espejo local mantiene el arrastre).
- La medición de la pista se precalienta antes de la primera interacción (caché
  asíncrona de SelectorQuery).
- `range` / `show-input` / `marks` no están incorporados en el dispositivo (el MP no
  tiene una integración fiable de doble tirador con el campo de entrada).
