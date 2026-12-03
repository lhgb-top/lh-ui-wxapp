# Resaltado

Resaltado de palabras clave en texto: divide `content` según `keywords` (en sus
dos formas: array o cadena única) en segmentos coincidentes y segmentos normales;
los segmentos coincidentes se marcan con `lh-highlight__mark` (color tomado de
los tokens de la familia + semibold) y los normales se renderizan como texto sin
formato. Da servicio a escenarios como el resaltado de resultados de búsqueda y
el marcado de información clave.

> **Diferencias de plataforma (registradas)**: este lado no tiene especialización
> de plataforma: el troceado, el recuento de coincidencias, el truncado y la
> normalización de mayúsculas reutilizan íntegramente las funciones puras del
> núcleo de share (`splitByKeywords`, etc.); wxml no puede invocar funciones, por
> lo que la secuencia de segmentos (`segments`) la precalcula la capa lógica
> `createLhHighlightViewState` y la pasa directamente a la plantilla para su
> renderizado. Las palabras clave múltiples se emparejan por longitud descendente
> (la más larga primero, para evitar que una palabra corta corte a una más larga).

<div class="sim-frame">
  <div style="max-width:320px;">
    <div class="lh-highlight" style="font-size:14px;line-height:1.5;color:#1d2129;">
      <span>lh-ui es una biblioteca de </span><span class="lh-highlight__mark">componentes</span><span> multiplataforma, familia de dos linajes</span>
    </div>
    <div class="lh-highlight lh-highlight--plain" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>Sin palabras clave coincidentes se mantiene como texto sin formato (--plain)</span>
    </div>
    <div class="lh-highlight" style="margin-top:8px;font-size:14px;line-height:1.5;color:#1d2129;">
      <span>Resaltado de </span><span class="lh-highlight__mark">palabras clave</span><span>…</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-highlight content="{{longText}}" keywords="{{['lh-ui', 'componentes']}}" />
<!-- La forma de cadena única es equivalente -->
<lh-highlight content="{{longText}}" keywords="componentes" />
```

## Sensibilidad a mayúsculas

Por defecto no se distinguen mayúsculas y minúsculas (la comparación de la
coincidencia se normaliza a minúsculas, pero el segmento coincidente conserva las
mayúsculas del original); al activar `case-sensitive` se exige una coincidencia
estricta:

```xml
<lh-highlight content="{{longText}}" keywords="lh-ui" case-sensitive="{{true}}" />
```

## Estilo de coincidencia personalizado

`highlight-class` se añade después de `lh-highlight__mark` en el segmento
coincidente, y `highlight-style` actúa como estilo en línea del segmento
coincidente:

```xml
<lh-highlight
  content="{{longText}}"
  keywords="{{['sitio de documentación']}}"
  highlight-class="custom-mark"
  highlight-style="background-color: rgba(184, 134, 11, 0.12);"
/>
```

## Truncado de contenido

Si se supera `max-length`, el contenido se trunca y se añaden puntos suspensivos
(tras el truncado, las palabras clave siguen participando en el troceado); no
pasar el valor o pasar `null` significa que no se trunca:

```xml
<lh-highlight content="{{longText}}" keywords="{{['componentes']}}" max-length="{{12}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Contenido de texto | `string` | `''` |
| keywords | Palabras clave (en sus dos formas: array o cadena única) | `string \| string[]` | `[]` |
| case-sensitive | Distingue mayúsculas y minúsculas (por defecto, coincidencia normalizada a minúsculas) | `boolean` | `false` |
| highlight-class | Nombre de clase personalizado del marcado de coincidencia (se añade después de `lh-highlight__mark`) | `string` | `''` |
| highlight-style | Estilo en línea personalizado del marcado de coincidencia | `string` | `''` |
| max-length | Longitud máxima del contenido (si se supera, se trunca y se añaden puntos suspensivos; `null` no trunca) | `number \| null` | `null` |
| highlight-label | Etiqueta de accesibilidad (si no se pasa, toma un resumen de los primeros 40 caracteres del contenido mostrado) | `string` | `''` |

## Accesibilidad

El nodo raíz lleva `aria-role="text"` + `aria-label`: tiene prioridad la etiqueta
personalizada (`highlight-label`); por defecto toma el resumen de los primeros 40
caracteres del contenido mostrado (tras el truncado). El componente no emite
eventos.
