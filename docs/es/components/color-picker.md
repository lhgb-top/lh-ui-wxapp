# Selector de color

Selección de color: panel de saturación + deslizadores de tono / opacidad (envío en tiempo real al arrastrar con el dedo) + paleta de colores predefinidos + entrada hex/rgb. Las conversiones de color y las clases se resuelven con funciones puras de share core (fuentes únicas `parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb`).

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## Opacidad / paleta predefinida

`show-alpha` activa el deslizador de opacidad (fondo de tablero de ajedrez); `predefine` recibe un array de colores predefinidos (cadenas hex / rgb, analizadas por `parseColorString` de share; los colores no válidos se omiten):

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## Formato de salida

`format` admite `hex` (predeterminado) y `rgb`; la entrada del panel se envía en dos pasos (tecla de finalización del teclado / pérdida de foco) y, ante una entrada no válida, se retrocede al valor actual:

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## Arrastrar con el tacto

El panel de saturación y los deslizadores son isomorfos respecto a la rama MP de uniapp: touchstart registra el eje y precalcula la medición, touchmove convierte a partir del rectángulo de la pista relativo a `touches[0]` y envía el valor en tiempo real, y touchend cierra la sesión.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Color actual (cadena hex / rgb; la cadena vacía significa que no hay selección) | string | `''` |
| format | Formato de salida `hex` / `rgb` | string | `hex` |
| show-alpha | Deslizador de opacidad | boolean | `false` |
| predefine | Paleta de colores predefinidos (array de cadenas hex / rgb) | array | `[]` |
| size | Tamaño `small` / `medium` / `large` | string | `medium` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Se puede limpiar | boolean | `false` |
| placeholder | Texto de marcador de posición cuando no hay selección | string | `''` |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de color (en tiempo real al arrastrar / al enviar desde la entrada o desde una muestra) | `{ value }` |
| change | Cambio de color | `{ value }` |
| clear | Limpiar | — |
| visible-change | Visibilidad del panel | `{ visible }` |

## Degradación del extremo

- El fondo del panel de saturación es un color sólido hsl del tono actual (igual que la rama MP de uniapp; el degradado doble «blanco → color puro en horizontal, transparente → negro en vertical» no existe en share styles y este extremo no lo añade por su cuenta; queda pendiente de que el lado share lo complemente de forma unificada)
- El ajuste fino con teclado (patrón slider de APG) no se integra: el miniprograma no dispone de eventos de teclado; priman el arrastre, las muestras y la entrada
- Los atributos aria no se integran (el miniprograma no dispone de canal de atributos de accesibilidad)
