# Selector segmentado

Control segmentado de selección única: la normalización de opciones y la determinación de la selección usan las funciones puras de share core.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">Día</span>
    <span class="lh-segmented__option">Semana</span>
    <span class="lh-segmented__option">Mes</span>
    <span class="lh-segmented__option">Año</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| model-value | Valor enlazado | string \| number | — |
| options | Opciones (`{label, value, disabled?}`) | array | `[]` |
| disabled | Deshabilitado | boolean | `false` |
| size | Tamaño | string | `''` |
