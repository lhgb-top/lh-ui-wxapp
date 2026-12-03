# Pasos

Barra de navegación que guía al usuario para completar una tarea siguiendo un proceso.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">Rellenar datos</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">Confirmar datos</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">Pago completado</view></div></div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="Rellenar datos" description="Campos obligatorios del formulario"></lh-step>
  <lh-step title="Confirmar datos" description="Revisar el pedido"></lh-step>
  <lh-step title="Pago completado" description="Esperando el envío"></lh-step>
</lh-steps>
```

En la disposición horizontal con ajuste de línea, la línea de unión del último elemento
de cada fila se elimina con `--line-last` (los elementos hijos reportan su propia
medida; si la medición falla, se degrada a no aplicarse).

## Vertical

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="Crear el proyecto" description="2026-11-03"></lh-step>
  <lh-step title="Primera entrega" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| current | Número de paso actual (desde 0) | number | `0` |
| direction | Dirección (`horizontal` / `vertical`) | string | `horizontal` |
| clickable | Los pasos se pueden cambiar al pulsarlos | boolean | `false` |
| status | Anulación del estado del paso actual (`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título | string | — |
| description | Texto descriptivo | string | — |
| icon | Icono personalizado (glifo de texto; por defecto `✓` / `✕` / el número de paso) | string | — |

## Steps.events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:current | Se devuelve al cambiar mediante pulsación | `{ value }` |
| change | Se dispara al cambiar mediante pulsación | `{ current }` |
