# Selector de fecha

Selección de fecha: el panel es una vista autodibujada con tres vistas (rejilla de 7 columnas de fechas ⇄ rejilla de 12 meses ⇄ rejilla de 12 años; al pulsar el título se desciende un nivel), alojada en `lh-root-portal` + medición en dos fotogramas + máscara transparente en la página. La generación del calendario y el formato se resuelven con funciones puras de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-date-picker">
      <div class="lh-date-picker__input">
        <span class="lh-date-picker__icon">📅</span>
        <span class="lh-date-picker__value">2026-11-07</span>
        <span class="lh-date-picker__separator">hasta</span>
        <span class="lh-date-picker__input-inner lh-date-picker__input-inner--placeholder">Fecha de fin</span>
      </div>
    </div>
    <div class="lh-date-picker-panel" style="max-width: 280px;">
      <div class="lh-date-picker-panel__header">
        <span class="lh-date-picker-panel__title"><span class="lh-date-picker-panel__title-text">Noviembre de 2026</span></span>
      </div>
      <div style="display: grid; grid-template-columns: repeat(7, 1fr); text-align: center;">
        <span class="lh-date-picker-panel__weekday">Do</span>
        <span class="lh-date-picker-panel__weekday">Lu</span>
        <span class="lh-date-picker-panel__weekday">Ma</span>
        <span class="lh-date-picker-panel__weekday">Mi</span>
        <span class="lh-date-picker-panel__weekday">Ju</span>
        <span class="lh-date-picker-panel__weekday">Vi</span>
        <span class="lh-date-picker-panel__weekday">Sá</span>
        <span class="lh-date-picker-panel__day">1</span>
        <span class="lh-date-picker-panel__day">2</span>
        <span class="lh-date-picker-panel__day">3</span>
        <span class="lh-date-picker-panel__day">4</span>
        <span class="lh-date-picker-panel__day">5</span>
        <span class="lh-date-picker-panel__day">6</span>
        <span class="lh-date-picker-panel__day">7</span>
      </div>
      <div class="lh-date-picker-panel__footer">
        <span class="lh-date-picker-panel__btn">Hoy</span>
        <span class="lh-date-picker-panel__btn">Aceptar</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-date-picker model-value="{{date}}" bind:change="onChange"></lh-date-picker>
```

```ts
Page({
  data: { date: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ date: event.detail?.value ?? null })
  },
})
```

Envío en dos pasos: la pulsación dentro del panel pasa a almacenamiento temporal y solo se envía al pulsar «Aceptar» (igual que en plus / uniapp); en los modos de mes / año la pulsación selecciona y cierra.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Valor enlazado (Date / par ordenado de rango / null) | Date \| Date[] \| null | `null` |
| mode | Modo `date` / `month` / `year` / `datetime` / `range` | string | `date` |
| size | Tamaño | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| clearable | Se puede limpiar | boolean | `true` |
| placeholder | Marcador de posición (si no se pasa, se genera a partir de format) | string | `''` |
| format | Formato de visualización (tokens de anchura fija `yyyy` / `MM` / `dd`) | string | `yyyy-MM-dd` |
| readonly | Solo lectura | boolean | `false` |
| range-separator | Separador de rango | string | `至` |

## Degradación del extremo

- `datetime` / `range` quedan reservados únicamente a nivel de tipo, de acuerdo con el P-08 del libro de registro familiar (al recibir un valor de rango desde fuera, se confirma que no se sobrescribe); `cellClassName` / `disabledDate` / `minDate` / `maxDate` son props de tipo función / Date y no se pueden transmitir a través de properties, por lo que no se integran
- La navegación con teclado no se integra (el miniprograma no dispone de eventos de teclado); los textos de la barra inferior se canalizan por share locales (`datepicker.today` / `datepicker.confirm`) y se conmutan mediante `<lh-config-provider locale="en-US">` o `setLhConfig({ locale })`; si el idioma no coincide, se retrocede al respaldo en chino
