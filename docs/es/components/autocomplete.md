# Autocompletar

Campo de entrada con sugerencias que se filtran al escribir: el filtrado
utiliza una función pura de share core (fuente original
`filterSuggestions`); el panel de sugerencias lo aporta `lh-root-portal` +
medición en dos fotogramas + un overlay transparente en la página.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="Tinta" placeholder="Escribe una palabra clave">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">Estilo tinta china</div>
    <div class="lh-autocomplete__option">Tinta china tradicional</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Escribe una palabra clave"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Estilo tinta china', value: 'ink' },
      { label: 'Paisaje verde-azul', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('Valor enviado de la selección:', event.detail?.value)
  },
})
```

El contrato de share: `label` es el texto que se muestra y el que rellena el
campo; `value` es el valor que se envía: tras la selección, el campo se
rellena con label, `model-value` / `change` envían value, y `select`
transporta ambos.

## Criterios de filtrado

Con `case-sensitive` desactivado, la búsqueda no distingue mayúsculas de
minúsculas; con `trim` activado, se eliminan los espacios en blanco al inicio
y al final de la consulta antes de filtrar (fuente original:
`filterSuggestions` de share). Una consulta vacía devuelve todas las opciones.

## Expansión al enfocar

Con `open-on-focus` activado (por defecto), el panel de sugerencias se
expande al enfocar; si se desactiva, solo se expande al escribir.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor actual (mientras se escribe es la consulta; tras la selección, el value de la opción) | string | `''` |
| options | Opciones (label para mostrar y rellenar, value para enviar; admite disabled) | array | `[]` |
| case-sensitive | El filtrado distingue mayúsculas de minúsculas | boolean | `false` |
| trim | Recorta la consulta antes de filtrar | boolean | `true` |
| placeholder | Marcador de posición | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| open-on-focus | Expande el panel de sugerencias al enfocar | boolean | `true` |
| placement | Posición de la ventana emergente | string | `bottom` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de valor (se emite al escribir; la selección envía value) | `{ value }` |
| change | Cambio de valor | `{ value }` |
| select | Selección de una sugerencia | `{ value, option }` |
| visible-change | Visibilidad del panel | `{ visible }` |

## Degradación en el dispositivo

- La navegación por teclado (resaltado arriba/abajo, Esc, Enter para
  seleccionar) no está disponible: el input de MP no tiene eventos de teclado;
  al pulsar una opción se selecciona
- El resaltado que sigue al gesto no está disponible; los atributos aria no
  están disponibles (canal de atributos de accesibilidad de MP)
- El prop de función `fetch-suggestions` no está disponible: el filtrado se
  realiza siempre sobre la lista estática options + `filterSuggestions` de
  share
- El overlay transparente de la página `__mask` y el contenedor de
  desplazamiento de la lista de sugerencias `__options` son parches de tiempo
  de compilación (en uniapp se escriben en los estilos en línea del SFC; ver
  el registro en la línea roja 2 de AGENTS.md)
