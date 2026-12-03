# Enlace

Enlace de texto: el color semántico y la forma del subrayado recurren a las funciones puras de share core (fuente única `getLinkClassNames`). En este extremo no existe la semántica de navegación `href`; el clic se gestiona uniformemente vía `bind:click` y se delega a la capa de negocio.

<div class="sim-frame">
  <div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: center;">
    <span class="lh-link lh-link--default"><span class="lh-link__text" style="font-size: 14px;">Enlace predeterminado</span></span>
    <span class="lh-link lh-link--primary"><span class="lh-link__text" style="font-size: 14px;">Principal</span></span>
    <span class="lh-link lh-link--success"><span class="lh-link__text" style="font-size: 14px;">Éxito</span></span>
    <span class="lh-link lh-link--warning"><span class="lh-link__text" style="font-size: 14px;">Advertencia</span></span>
    <span class="lh-link lh-link--danger"><span class="lh-link__text" style="font-size: 14px;">Peligro</span></span>
    <span class="lh-link lh-link--info"><span class="lh-link__text" style="font-size: 14px;">Información</span></span>
    <span class="lh-link lh-link--primary lh-link--underline-always"><span class="lh-link__text" style="font-size: 14px;">Subrayado permanente</span></span>
    <span class="lh-link lh-link--disabled"><span class="lh-link__text" style="font-size: 14px;">Deshabilitado</span></span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-link bind:click="onClick">Ver detalles</lh-link>
```

```ts
Page({
  onClick() {
    wx.showToast({ title: 'Clic en el enlace (delegado a la capa de negocio)', icon: 'none' })
  },
})
```

## Tipos semánticos

```xml
<lh-link type="primary" bind:click="onClick">Principal</lh-link>
<lh-link type="success" bind:click="onClick">Éxito</lh-link>
<lh-link type="warning" bind:click="onClick">Advertencia</lh-link>
<lh-link type="danger" bind:click="onClick">Peligro</lh-link>
<lh-link type="info" bind:click="onClick">Información</lh-link>
```

## Formas del subrayado

```xml
<lh-link type="primary" underline="always">Subrayado permanente</lh-link>
<lh-link type="primary" underline="none">Sin subrayado</lh-link>
<lh-link type="primary" underline="hover">Predeterminado (sin hover en el dispositivo)</lh-link>
```

## Deshabilitado

```xml
<lh-link type="primary" disabled="{{true}}" bind:click="onClick">Enlace deshabilitado</lh-link>
```

El estado deshabilitado no dispara `bind:click`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo semántico `default` / `primary` / `success` / `warning` / `danger` / `info` | string | `default` |
| underline | Forma del subrayado `always` / `hover` / `none` | string | `hover` |
| disabled | Deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:click | Clic (no se dispara en estado deshabilitado) | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto del enlace |
| prefix | Posición del icono frontal |
| suffix | Posición del icono trasero |

## Degradación del extremo

- `href` / `target` no se integran: el MP no tiene etiqueta a ni semántica de navegación; el clic se gestiona uniformemente vía el evento `bind:click` delegado a la capa de negocio (mismo criterio que el MP de uniapp)
- La forma de subrayado hover no surte efecto en el dispositivo (no existe semántica de hover): la forma hover predeterminada se renderiza sin subrayado; las clases modificadoras `always` / `none` llegan al nodo de texto `.lh-link__text` mediante un parche en tiempo de compilación (view no tiene capacidad de renderizado de decoración de texto)
- Los atributos aria no se integran (el MP carece de canal de atributos de accesibilidad)
