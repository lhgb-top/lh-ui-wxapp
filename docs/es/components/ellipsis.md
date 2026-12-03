# Elipsis

Truncado de texto: se prioriza `line-clamp` CSS multilínea (el número de líneas lo controla la variable CSS `--lh-ellipsis-rows`); `position="middle"` usa truncado JS (`truncateMiddle`, idéntico en todos los lados). Da servicio a escenarios de expansión / contracción, omisión central y action personalizado (la omisión simple de una sola línea sigue usando el ellipsis del componente Text).

> **Diferencias de plataforma (registradas)**: este lado no tiene especialización de plataforma: la posición end usa `-webkit-line-clamp` soportado por WXSS y la posición middle usa el truncado JS `truncateMiddle` del núcleo compartido; el truncado y el cálculo de estado reutilizan íntegramente las funciones puras del núcleo compartido.

<div class="sim-frame">
  <div style="max-width:280px;">
    <div style="display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:1;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui es una familia de bibliotecas de componentes multiplataforma, arquitectura de dos linajes, ocho repositorios</div>
    <div style="margin-top:8px;display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;word-break:break-all;font-size:14px;line-height:1.5;color:#1d2129;">lh-ui es una familia de bibliotecas de componentes multiplataforma, arquitectura de dos linajes, ocho repositorios</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui es… con sus diez sitios de documentación</div>
    <div style="margin-top:8px;font-size:14px;color:#1d2129;">lh-ui es una familia de bibliotecas de componentes…<span style="color:#2b4c7c;font-size:12px;">Expandir</span></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-ellipsis content="{{longText}}" />
<lh-ellipsis content="{{longText}}" rows="{{2}}" />
<lh-ellipsis content="{{longText}}" position="middle" />
```

## Expansión controlada

Basta con pasar la propiedad `expanded` para que sea controlado; el evento `change`
se dispara en cada pulsación del action, y quien lo usa puede reescribir
`expanded` en consecuencia:

```xml
<lh-ellipsis
  content="{{longText}}"
  rows="{{2}}"
  expandable="{{true}}"
  bind:change="onEllipsisChange"
/>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido de texto | `string` | `''` |
| rows | Número de líneas visibles al contraer (>= 1; los valores no válidos se normalizan a 1) | `number` | `1` |
| expandable | Renderiza el action de expandir / contraer | `boolean` | `false` |
| expanded | Estado de expansión (controlado; si no se pasa, se gestiona internamente) | `boolean` | — |
| action-text | Texto del action (si no se pasa, usa i18n ellipsis.expand / collapse) | `string` | `''` |
| position | Posición del truncado: end usa line-clamp CSS; middle usa truncado JS de una sola línea | `'end' \| 'middle'` | `'end'` |
| ellipsis-label | Etiqueta de accesibilidad (si no se pasa, toma un resumen de los primeros 40 caracteres del contenido) | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio del estado de expansión (en cada pulsación del action) | `{ expanded: boolean }` |
| clickaction | Pulsa el action (se dispara a la vez que change) | `{}` |

## Accesibilidad

El action es un nodo `text` independiente (`aria-role="button"`); `aria-expanded` se
sincroniza con el estado de expansión; el nodo raíz lleva `aria-role="text"` +
`aria-label`, que por defecto toma el resumen de los primeros 40 caracteres del
contenido.
