# Botón de radio

Regla de selección (fuente única: `isRadioChecked` de share): `model-value` es igual al `value` del elemento según `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Opción A (seleccionada)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Opción B</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-radio label="Opción A" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="Opción B" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | El valor del elemento | any | — |
| label | Texto de la etiqueta | string | — |
| disabled | Deshabilitado | boolean | `false` |
| model-value | Valor seleccionado actualmente | any | — |
| type | Tipo semántico (modificador de clase) | string | `primary` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto de la etiqueta como respaldo (el prop label prevalece; si se escriben ambos, se concatena después de label) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:change | Se selecciona un elemento | `{ value }` |
