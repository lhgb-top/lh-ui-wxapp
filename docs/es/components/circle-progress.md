# Progreso circular

Visualización de progreso anular: círculo de pista + arco de progreso + texto del porcentaje dentro del anillo, al servicio de escenarios como el progreso de una tarea, el uso de una cuota o la proporción de carga. Totalmente controlado y sin eventos: el progreso lo determina por completo `model-value`.

> **Diferencia de plataforma (registrada)**: este extremo adopta la **forma canvas 2d**, ya que la plantilla del miniprograma no admite SVG (la forma SVG de share circle-progress está orientada al extremo web); el círculo de pista y el arco de progreso los dibujan directamente las funciones puras de share core `drawCircleTrack` / `drawCircleArc` sobre un `<canvas type="2d">` (la forma de obtener el contexto es la misma que en lh-chart: SelectorQuery `.node()` + almacenamiento de respaldo de dpr); el texto interior del anillo se cubre con una vista de posición absoluta (`lh-circle-progress__text`) para garantizar la nitidez natural del texto. Como wxml no puede invocar funciones, el texto / las clases / los atributos de accesibilidad los precalcula la capa lógica `createLhCircleProgressViewState` y los pasa directamente a la plantilla. `format` es una propiedad de función y los miniprogramas no admiten propiedades de función, por lo que **no se implementa en este extremo**: el formateo del texto lo debe sobrescribir el consumidor por su cuenta (por ejemplo, convirtiéndolo en slot o envolviendo el componente) y el texto por defecto es el porcentaje sin decimales seguido del signo.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Anillo de progreso 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Anillo de progreso con degradado 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la imagen superior es solo esquemática)</p>

## Uso básico

`model-value` es un porcentaje de 0 a 100 (los valores negativos o superiores a 100 se limitan con `clampPercent` de share):

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## Grupo de colores en degradado

Cuando `color` recibe un array, el primero y el último sirven de extremos del degradado (degradado lineal de canvas 2d, en dirección diagonal):

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## Tamaño / borde / color personalizado

`size` es el diámetro del anillo (anchura y altura del canvas) y `stroke-width` es la anchura del borde; `track-color` personaliza el color de la pista y, si no se pasa, se usa el color de respaldo del extremo (del mismo origen que los tokens de styles):

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## Sentido antihorario / ángulo inicial

`clockwise` es horario por defecto; `start-angle` toma la posición de las 12 en punto como 0 grados y crece en sentido horario:

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## Sin texto

`show-text=false` añade el modificador `--no-text` (la capa WXSS oculta la capa de texto):

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## Forma de los extremos del borde

`linecap` admite `butt` / `round` / `square`; el valor predeterminado es `round`:

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Porcentaje de progreso 0-100 (controlado, limitado a [0, 100]) | `number \| null` | `0` |
| size | Tamaño del anillo en px (diámetro, anchura y altura del canvas) | `number \| null` | `120` |
| stroke-width | Anchura del borde en px | `number \| null` | `6` |
| color | Color del progreso: un color o un array de colores en degradado (el primero y el último sirven de extremos del degradado; si no se pasa, se retrocede al color principal) | `string \| string[]` | `''` |
| track-color | Color de la pista (si no se pasa, se retrocede al color de pista de respaldo) | `string` | `''` |
| clockwise | Sentido horario | `boolean` | `true` |
| start-angle | Ángulo inicial (grados; 0 = posición de las 12 en punto, positivo en sentido horario) | `number \| null` | `0` |
| show-text | Mostrar el texto del porcentaje por defecto | `boolean` | `true` |
| format | Formateador del texto (**los miniprogramas no admiten propiedades de función; no se implementa en este extremo**, marcador de posición para alinear el contrato) | `null` | `null` |
| linecap | Forma de los extremos del borde (butt / round / square) | `string` | `'round'` |
| label | Nombre accesible (si no se pasa, el texto del porcentaje sirve de respaldo) | `string` | `''` |

## Accesibilidad

El nodo raíz expone la semántica de rango de valores `aria-role="progressbar"` + `aria-valuenow` / `aria-valuemin=0` / `aria-valuemax=100`; `label` proporciona el nombre accesible (por ejemplo, «Progreso de la subida») y, si no se pasa, el texto del porcentaje sirve de respaldo. El componente no produce eventos.
