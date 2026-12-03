# Calendario

Cuadrícula de 7 columnas construida únicamente con vistas (42 celdas
distribuidas por semanas; fuente original share `generateCalendarDays`); el
cambio de mes utiliza `shiftCalendarMonth`. Tres modos de selección: single /
range (dos pulsaciones determinan el inicio y el fin) / multiple; el modo
input es una caja de disparador + un panel integrado que se pliega.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">Noviembre de 2026</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">D</span>
            <span class="lh-calendar__weekday">L</span>
            <span class="lh-calendar__weekday">M</span>
            <span class="lh-calendar__weekday">X</span>
            <span class="lh-calendar__weekday">J</span>
            <span class="lh-calendar__weekday">V</span>
            <span class="lh-calendar__weekday">S</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Selección actual (single: Date; range y multiple: Date[]. El enlace wxml serializa Date; el componente incorpora un análisis de tolerancia: `Date` / marca de tiempo numérica / cadena `yyyy-MM-dd`[`HH:mm`]; ver Degradación en el dispositivo; la propiedad se declara como `type: null`, tipo arbitrario) | Date \| number \| string \| Date[] | `null` |
| selection | Modo de selección `single` / `range` / `multiple` | string | `single` |
| range | Restricción del rango de fechas seleccionables (las fechas fuera del rango se deshabilitan) | array | `null` |
| mode | Forma de visualización: `panel` (permanente) / `input` (se expande al pulsar) | string | `panel` |
| panels | Número de paneles mensuales mostrados a la vez | number | `1` |
| placeholder | Texto del marcador de posición en modo input | string | `''` |
| close-on-select | En modo input, si el panel se pliega automáticamente tras la selección | boolean | `true` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de selección | `{ value }` |
| change | Cambio de selección | `{ value }` |

## Degradación en el dispositivo

- Los slots con nombre `header` / `cell` no están disponibles (MP no dispone
  de slots con ámbito)
- La navegación por teclado no está disponible (MP no tiene eventos de
  teclado); los textos están fijados en chino
- Criterio de tolerancia de `model-value`: el enlace de datos de wxml
  serializa `Date` (marca de tiempo / cadena `yyyy-MM-dd`); el componente
  incorpora un análisis de tolerancia (`Date` / marca de tiempo numérica /
  cadena `yyyy-MM-dd`[`HH:mm`]); los valores que no se pueden reconocer
  retroceden al anclaje de «hoy» (coherente con el criterio reservado P-08 de
  date-picker); el estado de selección y el texto de respuesta también siguen
  ese análisis; las demás formas serializadas deben ser convertidas
  previamente por quien lo usa a una de las tres formas anteriores
