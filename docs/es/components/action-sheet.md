# Hoja de acciones

Menú en tarjeta redondeada en la parte inferior: lista `items` (los elementos
adyacentes con el mismo `group` forman un grupo; deshabilitados, color de
peligro, descripción secundaria) + título superior (opcional) + botón Cancelar
(una cadena vacía explícita lo oculta). La visibilidad es controlada
(`model-value`, mismo criterio que dialog); el overlay utiliza el sistema
overlay del lado del miniprograma (pantalla completa semitransparente, el
bloqueo de desplazamiento `catchtouchmove` igual que dialog).

> **Diferencias de plataforma (registradas)**: el overlay
> `.lh-action-sheet__overlay` es un parche en tiempo de compilación (share
> styles solo dibuja el panel; el overlay lo aporta el sistema overlay de cada
> plataforma); las transiciones de entrada y salida las aporta el transform
> del modificador `--visible` (fuente original en share styles); el valor por
> defecto de `cancel-text` procede de share locales (`actionSheet.cancel`; si
> no coincide, retrocede a `取消`).

<div class="sim-frame">
  <!-- la clase overlay es fixed; en el simulador se degrada a posicionamiento absoluto local -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">Seleccionar acción</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">Tomar foto</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Elegir del álbum</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">Eliminar</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Cancelar</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

`model-value` controla la visibilidad; al elegir un elemento se emite `select`
+ `update:model-value`; el botón Cancelar emite `cancel` +
`update:model-value`; la pulsación del overlay (controlada mediante
`close-on-click-mask`) emite `update:model-value`:

```xml
<lh-button type="primary" bind:click="open">Abrir hoja de acciones</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="Seleccionar acción"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: 'Tomar foto' },
      { name: 'Elegir del álbum' },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('Seleccionado', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('Cancelado')
  },
})
```

## Agrupación y deshabilitado

Los elementos adyacentes con el mismo `group` forman un grupo de primer nivel
(línea separadora entre grupos); el `index` avanza de 0 en adelante de forma
continua entre grupos; los elementos `disabled` se muestran en gris y no
responden; `color: 'danger'` utiliza el color de peligro:

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Guardar imagen', group: 'Acción' },
    { name: 'Compartir', group: 'Acción' },
    { name: 'Eliminar', group: 'Acción', color: 'danger' },
    { name: 'No disponible', disabled: true },
  ]}}"
/>
```

## Descripción secundaria y color personalizado

`subname` es el texto gris de la segunda línea; cuando `color` recibe un valor
de color literal, se aplica en línea al nodo de texto (`'danger'` utiliza el
modificador de clase):

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Guardar', subname: 'Guardar en el álbum local' },
    { name: 'Fijar arriba', color: '#B87800' },
  ]}}"
/>
```

## Botón Cancelar

`cancel-text` renderiza «Cancelar» por defecto (respaldo de locales); una
cadena vacía explícita lo oculta:

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="Salir" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Visibilidad (controlada) | boolean | `false` |
| items | Lista de acciones (ver tabla siguiente) | array | `[]` |
| title | Título superior | string | `''` |
| cancel-text | Texto del botón Cancelar (cadena vacía lo oculta; por defecto, respaldo de locales «Cancelar») | string | — |
| close-on-click-mask | Cierra al pulsar el overlay | boolean | `true` |
| safe-area-inset-bottom | Relleno del área segura inferior | boolean | `true` |

### Campos de items

| Campo | Descripción | Tipo |
| --- | --- | --- |
| name | Nombre mostrado | string |
| subname | Descripción secundaria (texto gris de la segunda línea) | string |
| disabled | Deshabilita el elemento (en gris, no clicable) | boolean |
| color | Color del texto (`'danger'` para el color de peligro convencional, o un valor de color literal) | string |
| group | Clave de agrupación (los elementos adyacentes con la misma clave forman un grupo) | string |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| select | Selección de una acción (los elementos deshabilitados no emiten) | `{ index, item }` |
| cancel | Pulsación del botón Cancelar | — |
| update:model-value | Cambio de visibilidad (canal controlado: selección / cancelación / cierre por overlay) | `{ value }` |
