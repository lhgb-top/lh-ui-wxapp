# Menú desplegable

Repliega acciones o menús en un menú desplegable.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-dropdown">Menú desplegable ▾</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-dropdown bind:command="onCommand">
  <lh-button size="small">Menú desplegable ▾</lh-button>
  <view slot="menu">
    <lh-dropdown-item command="action-1">Acción 1</lh-dropdown-item>
    <lh-dropdown-item command="action-2" divided>Acción 2</lh-dropdown-item>
    <lh-dropdown-item command="action-3" disabled>Acción 3</lh-dropdown-item>
  </view>
</lh-dropdown>
```

El slot por defecto aloja el disparador; los elementos del menú se colocan dentro del slot nombrado `menu`. El menú lo aloja `lh-root-portal` (medición asincrónica en dos fotogramas, alineada con computePosition de share) y una máscara transparente en la página gestiona el cierre al pulsar fuera.

```ts
Page({
  onCommand(event) { console.log(event.detail.command) },
})
```

## Forma de disparo

```xml
<!-- hover / focus se degradan a conmutación por clic en este extremo -->
<lh-dropdown trigger="hover"></lh-dropdown>
<!-- contextmenu se soporta mediante longpress -->
<lh-dropdown trigger="contextmenu"></lh-dropdown>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| trigger | Forma de disparo (`click` / `hover` / `contextmenu`) | string | `click` |
| placement | Posición de aparición (las 12 posiciones de share) | string | `bottom-start` |
| visible | Si se muestra (controlado, se devuelve con `bind:update:visible`) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| hide-on-click | Cerrar automáticamente tras pulsar un elemento del menú | boolean | `true` |
| popper-class | Clase adicional de la capa emergente | string | — |
| max-height | Altura máxima del menú | string / number | — |

## Dropdown-item.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| command | Valor del comando (se emite al pulsar) | string / number | — |
| disabled | Deshabilitado | boolean | `false` |
| divided | Mostrar la línea separadora | boolean | `false` |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:visible | Cambio de visibilidad | `{ value }` |
| command | Pulsación de un elemento del menú | `{ command }` |
| visible-change | Cambio de visibilidad | `{ visible }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |
| menu | Contenido del menú (lh-dropdown-item) |

::: tip Degradación del extremo
Si el disparador sale de la vista al desplazarse, el menú no se repliega automáticamente (no existe un canal unificado de escucha de desplazamiento / cambio de tamaño); las transiciones de entrada y salida no se vinculan.
:::
