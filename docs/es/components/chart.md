# Gráfico

Componente de gráfico ligero: cinco modalidades en una (línea / área / barras / pastel / rosquilla), renderizado a mano con canvas 2d y sin dependencias de ninguna librería de gráficos de terceros. El cálculo de escalas, la geometría y la detección de aciertos recurren a la base de funciones puras independientes del marco que aporta share (`core/chart`); la misma producción geométrica podrá renderizarse directamente como SVG en el lado web en el futuro.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la imagen superior es solo esquemática)</p>

## Uso básico

`type` cambia el tipo de gráfico y `data` sigue la estructura `{ labels, series }` (forma isomorfa con uCharts):

```xml
<!-- Línea -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- Barras (stack apilado) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- Área -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- Pastel -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- Rosquilla (o pie + inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['Lunes', 'Martes', 'Miércoles', 'Jueves'],
      series: [
        { name: 'Visitas', data: [120, 200, 150, 80] },
        { name: 'Pedidos', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: ['Porcelana azul y blanco', 'Verde pino', 'Amarillo herbáceo', 'Cinabrio'],
      series: [{ name: 'Proporción de artesanía', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## Suavizado de línea

`smooth` aplica una curva de Bézier cúbica monótona (Fritsch–Carlson; los datos monótonos no se sobrepasan):

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## Apilado

`stack` apila barras / áreas por categoría (los valores negativos cuentan como 0 en el apilado; para contrastar positivos y negativos use la forma agrupada):

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## Rosquilla

`type="donut"` (radio interior por defecto 0.6), o `type="pie"` combinado con `inner-radius` (proporción 0-1):

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## Interacción

- **Tooltip táctil**: al tocar o arrastrar el gráfico se acierta un punto de datos y emerge una capa flotante WXSS; las barras muestran el valor de la serie única, las líneas muestran todas las series de la categoría (criterio de cruz) y el pastel muestra el valor del sector y su proporción. Al levantar el dedo se dispara el evento `select` (`detail: { label, seriesName, value, x, y }`).
- **Leyenda**: al pulsar un elemento de la leyenda se conmuta la visibilidad de la serie (barras / líneas) o del sector (pastel), con redibujado automático.
- **Animación de entrada**: `animated` controla el crecimiento de las barras / el trazado de la línea / el barrido de los sectores (canvas requestAnimationFrame, 450 ms).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## Estado de datos vacíos

Cuando no hay series o todos los datos están vacíos, se renderiza un texto de marcador de posición (el valor por defecto de `empty-text` es «Sin datos»):

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="Sin datos estadísticos"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo de gráfico (`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | Datos (`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | Altura del lienzo (px; la anchura sigue al contenedor) | number | `320` |
| animated | Animación de entrada | boolean | `true` |
| show-legend | Mostrar la leyenda (se puede pulsar para conmutar la visibilidad) | boolean | `true` |
| show-tooltip | Capa de sugerencia táctil | boolean | `true` |
| smooth | Suavizado de la línea (line) | boolean | `false` |
| stack | Forma apilada de bar / area | boolean | `false` |
| inner-radius | Proporción del radio interior del pastel (0 = relleno / 0.6 = rosquilla; donut por defecto 0.6, y se aplica el menor entre este atributo y aquel) | number | `0` |
| empty-text | Texto del estado de datos vacíos | string | — |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| select | Se dispara al levantar el dedo sobre un punto de datos acertado al tocar | `{ label, seriesName, value, x, y }` |

::: tip Degradación del extremo
- La plantilla del miniprograma no admite SVG: la fuente de estilos de chart de share está orientada a la forma SVG del lado web; este extremo consume la misma producción geométrica con `<canvas type="2d">` + Path2D (isomorfismo entre extremos).
- canvas no puede leer directamente las variables CSS: el color del tema (claro / oscuro, presets) se resuelve en un color concreto a partir del computedStyle de una vista oculta de sondeo y, si la resolución falla, se retrocede a una paleta del mismo origen.
- El token de redondeo de las barras `--lh-chart-bar-radius` no participa en el dibujo de canvas en v1 (barras en ángulo recto).
- Con el motor de renderizado Skyline, la compatibilidad de canvas 2d debe someterse a regresión en dispositivo real; se recomienda usarlo en modo WebView.
:::
