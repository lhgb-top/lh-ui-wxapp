# Selector de hora

Selección de hora: tres columnas horas / minutos / segundos con `scroll-view`
(la columna de segundos solo se renderiza si `format` incluye `ss`); el anclaje
con `scroll-into-view` se posiciona en el elemento actualmente seleccionado;
panel sostenido por `lh-root-portal` + medición en dos fotogramas + máscara
transparente de la página. La generación de columnas, el formateo y la validación
de la licencia pasan por funciones puras de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-time-picker">
      <div class="lh-time-picker__input">
        <span class="lh-time-picker__icon">🕐</span>
        <span class="lh-time-picker__value">10:30:00</span>
      </div>
    </div>
    <div class="lh-time-picker-panel" style="max-width: 260px;">
      <div class="lh-time-picker-panel__columns">
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Hora</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">09</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">10</div>
            <div class="lh-time-picker-panel__column-item">11</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Minuto</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item">29</div>
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">30</div>
            <div class="lh-time-picker-panel__column-item">31</div>
          </div>
        </div>
        <div class="lh-time-picker-panel__column">
          <div class="lh-time-picker-panel__column-title">Segundo</div>
          <div class="lh-time-picker-panel__column-body">
            <div class="lh-time-picker-panel__column-item lh-time-picker-panel__column-item--active">00</div>
            <div class="lh-time-picker-panel__column-item">01</div>
            <div class="lh-time-picker-panel__column-item">02</div>
          </div>
        </div>
      </div>
      <div class="lh-time-picker-panel__footer">
        <span class="lh-button lh-button--primary lh-button--medium" style="font-size: 12px;">Confirmar</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-time-picker model-value="{{date}}" bind:change="onChange"></lh-time-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Envío en dos pasos: la selección dentro de una columna se asienta
directamente (el panel no se cierra); el envío se confirma al pulsar
«Confirmar».

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado (Date; null significa que no hay selección) | Date \| null | `null` |
| size | Tamaño | string | `''` |
| disabled | Desactivado | boolean | `false` |
| clearable | Se puede vaciar | boolean | `true` |
| placeholder | Marcador de posición (si no se pasa, se genera a partir de format) | string | `''` |
| format | Formato de hora (la columna de segundos solo se muestra si incluye ss) | string | `HH:mm:ss` |
| readonly | Solo lectura | boolean | `false` |
| start | Hora de inicio (intersección con 0~23) | number | `0` |
| end | Hora de fin | number | `24` |
| step-hour | Paso de la columna de horas | number | `1` |
| step-minute | Paso de la columna de minutos | number | `1` |
| step-second | Paso de la columna de segundos | number | `1` |

## Degradación en el dispositivo

- El avance con flechas `arrowControl` y la navegación por teclado no están
  disponibles (MP no tiene eventos de teclado; el desplazamiento se deja al
  scroll-view nativo)
- `disabledHours` / `disabledMinutes` / `disabledSeconds` son props de función
  y no se pueden transmitir a través de properties, por lo que no están
  disponibles (el rango de horas `start` / `end` sigue vigente)
- Los textos de la barra inferior pasan por share locales
  (`timepicker.now` / `timepicker.confirm`), se cambian mediante
  `<lh-config-provider locale="en-US">` o `setLhConfig({ locale })`; si el
  idioma no coincide, se retrocede al anclaje en chino
