# RadioGroup (grupo de botones de radio)

Contenedor de grupo de botones de radio: el grupo mantiene el valor seleccionado actualmente (controlado con `model-value`); la pulsación de un elemento hijo se reporta al grupo como toggle mediante las relations nativas de WeChat, y el grupo distribuye de forma unificada el estado de selección, la deshabilitación a nivel de grupo y el tamaño de grupo. Cuando no se escribe una etiqueta de grupo, el uso de `lh-radio` con «model-value pasado por la capa page» se mantiene totalmente inalterado.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Tinta (seleccionado actualmente)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Pintura de colores</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Elemento deshabilitado a nivel de grupo</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<view class="demo-note">Valor actual: {{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="Tinta" value="ink"></lh-radio>
  <lh-radio label="Pintura de colores" value="danqing"></lh-radio>
  <lh-radio label="Estilo libre (deshabilitado)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor seleccionado actualmente (controlado) | `unknown` | `undefined` |
| disabled | Deshabilitación a nivel de grupo (se aplica sobre los elementos hijos) | `boolean` | `false` |
| size | Tamaño de grupo (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Nombre del formulario nativo (posición del contrato) | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio del valor seleccionado (no se dispara al pulsar repetidamente el mismo elemento) | `{ value }` |

## Accesibilidad

- La envoltura del grupo lleva `aria-role="radiogroup"`; la marca de selección la dibuja el pseudoelemento `.lh-radio__box::after`

## Protocolo relations (registro de la implementación del extremo)

Isomorfo a lh-checkbox-group: el grupo declara descendant y los elementos hijos declaran ancestor; en el attached del elemento hijo se consulta hacia atrás para obtener el estado inicial, y en el linked del grupo se distribuye (de forma idempotente); la fuente única de la decisión de selección es share core (`isRadioChecked`, comparación Object.is).
