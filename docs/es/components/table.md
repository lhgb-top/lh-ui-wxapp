# Tabla

Forma MP (alineada con la rama MP de uniapp): `scroll-view` exterior (scroll-x)
con desplazamiento horizontal de toda la tabla → vista interior de ancho fijo →
cabecera + cuerpo `scroll-view` (scroll-y). Las cabeceras multinivel y el
desplazamiento virtual usan funciones puras de share core.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">Nombre</span>
        <span class="lh-table__cell" style="flex: 1;">Ciudad</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">Edad</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Zhang San</span>
        <span class="lh-table__cell" style="flex: 1;">Pekín</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">Li Si</span>
        <span class="lh-table__cell" style="flex: 1;">Shanghái</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Wang Wu</span>
        <span class="lh-table__cell" style="flex: 1;">Shenzhen</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Nombre', width: 120 },
      {
        prop: 'info',
        label: 'Grupo de información',
        children: [
          { prop: 'age', label: 'Edad', width: 100, sortable: true },
          { prop: 'city', label: 'Ciudad', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: 'Zhang San', age: 30, city: 'Pekín' }],
  },
})
```

Configurar `columns.children` produce cabeceras multinivel (anidamiento
ilimitado, la cabecera se dispone en filas por nivel con grid); la columna
`sortable` ordena al pulsar la cabecera (ciclo ninguno → asc → desc → ninguno);
la columna `filters` muestra el disparador de filtrado (envío en dos pasos:
borrador → confirmar).

## Desplazamiento virtual

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

Al definir `height` se activa el desplazamiento virtual (el phantom del cuerpo
sostiene la altura total + ventana con translateY, altura de fila fija
`row-height`, apertura de ventana por `computeRange` de share), adecuado para
cientos o miles de filas.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos de las filas | array | `[]` |
| columns | Configuración de columnas (`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | Altura del cuerpo (al definirlo se activa el desplazamiento virtual; número en px, cadena como longitud CSS. La propiedad se declara como `type: null` para cualquier tipo, se puede pasar número o cadena) | number \| string | `null` |
| max-height | Altura máxima en modo no virtual (mismo criterio) | number \| string | `null` |
| row-height | Altura de fila del desplazamiento virtual | number | `48` |
| stripe | Rayas de cebra (la plantilla añade la clase `--even` por índice) | boolean | `false` |
| border | Borde de las celdas | boolean | `false` |
| size | Tamaño `small` / `default` / `large` | string | `default` |
| row-key | Nombre del campo clave de la fila | string | `id` |
| default-sort-prop | Columna de ordenación por defecto | string | `''` |
| default-sort-order | Dirección de ordenación por defecto | string | — |
| default-filtered-values | Estado de filtrado por defecto (la clave es el prop de la columna) | object | `{}` |
| filtered-values | Estado de filtrado controlado (con un valor no null se activa el modo controlado) | object | `null` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| sort-change | Cambio de ordenación | `{ prop, order }` |
| filter-change | Cambio de filtrado | `{ prop, values }` |
| update:filtered-values | Cambio del estado de filtrado | `{ value }` |
| row-click | Clic en una fila | `{ row }` |

## Degradación en el dispositivo

- Se elimina el sticky de las columnas fijas (la clase modificadora `fixed` se
  sigue emitiendo, pero el desplazamiento en línea no es fiable en el lado de la
  plataforma, mismo criterio que la rama MP de uniapp); el arrastre del ancho de
  columna (resizable) y el avance por teclado no están disponibles
- `sorter` / `formatter` / `filterMethod` son funciones y no se pueden transmitir
  a través de properties, por lo que no están disponibles (la ordenación usa la
  comparación por defecto de share; el filtrado retrocede a la igualdad exacta
  por prop)
- El modo controlado de `filtered-values` se activa al pasar un objeto no null
  (el filtrado solo emite `update:filtered-values`; tras la reescritura, la
  vista la impulsa el observer); en caso contrario, el estado interno se
  inicializa con `default-filtered-values`; el slot para celdas personalizadas
  no está disponible (el texto de las celdas pasa por `getCellValue`); el
  desplazamiento horizontal requiere que todas las columnas hoja sean
  convertibles a px (si existen columnas sin ancho o en porcentaje, el interior
  no tiene ancho fijo y el desplazamiento horizontal puede no funcionar,
  limitación de plataforma ya registrada)
- Los textos pasan por share locales (`table.empty` / `table.filterReset` /
  `table.filterConfirm`), se cambian mediante `<lh-config-provider locale="en-US">`
  o `setLhConfig({ locale })`; si el idioma no coincide, se retrocede al anclaje
  en chino
- El posicionamiento del panel de filtrado se mide una sola vez al abrirse y no
  se reposiciona al desplazarse la página ni al cambiar el tamaño (no existe un
  canal unificado de escucha de desplazamiento y tamaño en el lado de la
  plataforma, mismo criterio que dropdown); si la medición del panel falla, este
  se cierra y emite una alerta para evitar el estado inconsistente de «la
  máscara está presente, el panel no es visible»
