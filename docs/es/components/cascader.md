# Selector en cascada

Selección en cascada: cada columna es un `scroll-view` (la vista de MP no
dispone de un desbordamiento de desplazamiento fiable); la ruta de expansión
la dirige el `expandedValues` interno; con `filterable`, dentro de la capa
emergente se muestra una lista de resultados de búsqueda. Los textos de
ruta, la búsqueda y la reconstrucción de la ruta recurren por completo a
funciones puras de share core.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">China / Cantón / Shenzhen</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">China / Cantón</span>
      <span class="lh-cascader__tag">China / Zhejiang</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: 'Zhejiang',
        children: [{ value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: 'Lago del Oeste' }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado (con emit-path, una matriz de ruta) | array | `[]` |
| options | Datos en cascada | array | `[]` |
| size | Tamaño | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Se puede limpiar | boolean | `true` |
| placeholder | Marcador de posición | string | `''` |
| readonly | Solo lectura | boolean | `false` |
| show-all-levels | Muestra la ruta completa | boolean | `true` |
| check-strictly | Permite elegir cualquier nivel (no obligatoriamente una hoja) | boolean | `false` |
| emit-path | Devuelve la ruta completa (false devuelve solo el último nivel) | boolean | `true` |
| separator | Separador de ruta | string | `/` |
| multiple | Selección múltiple (al pulsar un elemento hoja del panel se conmuta su marca sin cerrar el panel; el valor se emite como matriz del último nivel; el disparador muestra etiquetas tags) | boolean | `false` |
| cascading | Expansión al pasar el cursor (en el dispositivo se degrada a expansión al pulsar) | boolean | `true` |
| collapse-tags | Pliega las etiquetas sobrantes (en el dispositivo se simplifica a visualización completa) | boolean | `false` |
| filterable | Se puede filtrar | boolean | `false` |
| item-config | Asignación de campos personalizada | object | — |
| placement | Posición de la ventana emergente | string | `bottom` |

## Degradación en el dispositivo

- La expansión `cascading` al pasar el cursor es solo de H5; en el
  dispositivo siempre se expande al pulsar
- La interacción de selección múltiple es isomorfa a la de uniapp: al pulsar
  un elemento hoja del panel se conmuta su marca (sin cerrar el panel); el
  disparador muestra etiquetas tags (eliminación con la ✕ de la etiqueta);
  con `collapse-tags` activado se pliegan en 1 etiqueta + un contador `+N`;
  el estado de marca de los elementos del panel se expresa con el modificador
  `--active` (en uniapp es un checkbox; en el dispositivo se expresa mediante
  clases de estilo)
