# Casillas de verificación (grupo)

Contenedor de grupo de casillas de verificación: mantiene internamente el conjunto de valores seleccionados (`model-value` controlado); la pulsación de un subelemento se reporta al grupo mediante las relations nativas de WeChat, y el grupo distribuye de forma unificada el estado de selección, la deshabilitación a nivel de grupo y el tamaño a nivel de grupo: la capa page ya no necesita mantener manualmente el array de valores. Si no se escribe una etiqueta de grupo, el uso de «control de un solo elemento» de `lh-checkbox` se mantiene exactamente igual.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Tinta china (seleccionada en el grupo)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Danqing</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Elemento deshabilitado a nivel de grupo</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<view class="demo-note">Valor actual: {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="Tinta china" value="ink"></lh-checkbox>
  <lh-checkbox label="Danqing" value="danqing"></lh-checkbox>
  <lh-checkbox label="Xieyi (deshabilitado)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

Para asignar el conjunto completo desde fuera (seleccionar todo / invertir la selección / rellenar un formulario), basta con modificar `values`; el grupo lo sincroniza con los subelementos:

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Conjunto de valores seleccionados (controlado) | `unknown[]` | `[]` |
| disabled | Deshabilitación a nivel de grupo (se suma a la del subelemento; el `disabled` propio del subelemento sigue siendo independiente) | `boolean` | `false` |
| size | Tamaño a nivel de grupo (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Nombre del formulario nativo (marcador de posición del contrato) | `string` | `''` |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | La pulsación de un subelemento provoca un cambio en el conjunto | `{ values }` |

## Accesibilidad

- El contenedor del grupo usa `aria-role="group"`; la marca de verificación del subelemento la dibuja el pseudoelemento `.lh-checkbox__box::after`

## Protocolo relations (registro de la implementación del extremo)

- El grupo declara la asociación descendant de `../lh-checkbox/lh-checkbox`; el subelemento declara la ancestor
- Cuando el subelemento se conecta (attached), consulta el grupo para obtener el estado inicial; cuando el grupo se vincula (linked), distribuye hacia los subelementos (doble red de seguridad, idempotente)
- La fuente única de verdad del cálculo del conjunto seleccionado está en share core (`toggleCheckboxValue`, actualización inmutable)
