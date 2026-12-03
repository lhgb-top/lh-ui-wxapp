# Panel plegable

Guarda zonas de contenido en paneles plegables. La conmutación de claves activas, el modo acordeón y las clases de los elementos se resuelven con funciones puras de share core (fuentes únicas `toggleCollapseKey` / `getCollapseItemClassNames`).

<div class="sim-frame">
  <div class="lh-collapse">
    <div class="lh-collapse__item lh-collapse__item--active">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Consistencia</span>
          <span class="lh-collapse__arrow" style="display: inline-block; transform: rotate(180deg);">▾</span>
        </div>
      </div>
      <div class="lh-collapse__wrap">
        <div class="lh-collapse__content">Coherente con la vida real: mantén la coherencia con los procesos y la lógica de la vida real y sigue el lenguaje y los conceptos habituales del usuario.</div>
      </div>
    </div>
    <div class="lh-collapse__item">
      <div class="lh-collapse__header-wrap">
        <div class="lh-collapse__header">
          <span style="flex: 1;">Retroalimentación</span>
          <span class="lh-collapse__arrow" style="display: inline-block;">▾</span>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-collapse bind:change="onChange">
  <lh-collapse-item title="Consistencia" name="1">
    Coherente con la vida real: sigue el lenguaje y los conceptos habituales del usuario.
  </lh-collapse-item>
  <lh-collapse-item title="Retroalimentación" name="2">
    Retroalimentación de control: que el usuario perciba con claridad su propia operación mediante el estilo de la interfaz y las animaciones de interacción.
  </lh-collapse-item>
</lh-collapse>
```

```ts
Page({
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    console.log('Cambio de claves activas:', event.detail?.value ?? [])
  },
})
```

Criterio no controlado: cuando `model-value` no está vacío se aplica el control; en caso contrario, el estado interno se inicializa con `default-active-keys`; la conmutación dispara a la vez `update:model-value` y `change`.

## Acordeón

`accordion` hace que solo se mantenga activo un elemento a la vez (se permite contraer todo):

```xml
<lh-collapse accordion="{{true}}" default-active-keys="{{['1']}}">
  <lh-collapse-item title="Primer elemento" name="1">Contenido 1</lh-collapse-item>
  <lh-collapse-item title="Segundo elemento" name="2">Contenido 2</lh-collapse-item>
</lh-collapse>
```

## CollapseItem

`title` es el texto de reserva del título (el slot `title` tiene prioridad); `name` es la clave única del elemento y, si no se pasa, se retrocede al número de orden de relations; `disabled` deshabilita la conmutación.

## Props —— Collapse

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Claves activas controladas (un valor o un array; el control se aplica cuando no está vacío) | string / number / array | `[]` |
| accordion | Acordeón (solo se mantiene un elemento activo a la vez; se permite que no haya ninguno abierto) | boolean | `false` |
| default-active-keys | Claves activas iniciales (valor inicial del estado interno en el criterio no controlado) | array | `[]` |

## Props —— CollapseItem

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título (texto de reserva del slot title) | string | `''` |
| disabled | Deshabilitado (no se puede conmutar) | boolean | `false` |
| name | Clave única (si no se pasa, se retrocede al número de orden de relations) | string / number | — |

## Eventos —— Collapse

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de las claves activas | `{ value }` |
| change | Cambio de las claves activas | `{ value }` |

## Eventos —— CollapseItem

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:click | Clic en la cabecera (no se dispara en estado deshabilitado) | `{ key }` |

## Slots —— CollapseItem

| Slot | Descripción |
| --- | --- |
| default | Contenido plegable |
| title | Título (reserva de la prop title) |

## Degradación del extremo

- La animación de transición de altura no se integra: share hace la transición de altura sin medición JS mediante el truco de `grid-template-rows` 0fr/1fr; en este extremo la zona de contenido se abre y se cierra directamente con `wx:if` (sin animación), aunque la clase del modificador de rotación de la flecha sí se aplica.
- Los atributos aria no se integran (el miniprograma no dispone de canal de atributos de accesibilidad)
