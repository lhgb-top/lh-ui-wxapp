# InputNumber (contador)

Entrada numérica: controles `+/-` + borrador de entrada por teclado. Las
restricciones de rango y el paso pasan por funciones puras del núcleo de share.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado | number \| null | `null` |
| min | Valor mínimo | number | `-Infinity` |
| max | Valor máximo | number | `Infinity` |
| step | Paso | number | `1` |
| step-strictly | Solo admite múltiplos del paso | boolean | `false` |
| precision | Precisión numérica | number | — |
| disabled | Desactivado | boolean | `false` |
| size | Tamaño | string | `''` |
| controls | Muestra los controles +/- | boolean | `true` |
| placeholder | Marcador de posición | string | `''` |

## Degradación en este lado

- El borrador de la entrada se envía al perder el foco o pulsar Enter: envío en
  dos pasos, igual que uniapp
