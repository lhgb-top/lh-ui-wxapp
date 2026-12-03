# Selector

Selección desplegable: disparador (texto / borrado / flecha) + capa emergente (portada
por `lh-root-portal`, posicionamiento medido en dos fotogramas) + máscara transparente
dentro de la página (cierra al pulsar fuera). Las opciones se alojan en un `scroll-view`
dentro del panel; cuando `filterable` está activo, el panel incluye un campo de
filtrado.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">Opción uno</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">Selecciona</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Opción uno', value: '1' },
      { label: 'Opción dos', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado | any | — |
| options | Opciones (`{label, value, disabled?}`) | array | `[]` |
| size | Tamaño | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Se puede borrar | boolean | `false` |
| placeholder | Marcador de posición | string | `''` |
| filterable | Se puede filtrar | boolean | `false` |
| placement | Posición de aparición | string | `bottom` |

## Degradación en el dispositivo

- Las animaciones de transición no están enlazadas (los estados de entrada y salida los
  asume directamente el conmutador de visible).
- No se incorpora la navegación por teclado (el MP no tiene eventos de teclado).
