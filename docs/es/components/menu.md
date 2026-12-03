# Menú de navegación

Lista de menú que ofrece navegación para páginas y funciones.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">Espacio de trabajo</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>Biblioteca de componentes</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">Lote de navegación</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico (vertical en línea)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">Espacio de trabajo</lh-menu-item>
  <lh-sub-menu index="1" title="Biblioteca de componentes">
    <lh-menu-item index="1-2">Componentes básicos</lh-menu-item>
    <lh-menu-item index="1-3">Visualización de datos</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">Lote de navegación</lh-menu-item>
</lh-menu>
```

## Horizontal (panel desplegable)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">Inicio</lh-menu-item>
  <lh-sub-menu index="components" title="Componentes">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

Los submenús del modo horizontal / colapsado corren a cargo de `lh-root-portal` como panel desplegable (medición asincrónica en dos fotogramas alineada con computePosition de share); una máscara transparente en la página gestiona el cierre al pulsar fuera.

## Menu.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Index del elemento activo (controlado; se devuelve vía `bind:update:model-value`) | string | — |
| mode | Modo (`horizontal` / `vertical`) | string | `vertical` |
| collapse | Colapsado (el submenú pasa a panel desplegable) | boolean | `false` |
| default-openeds | Lista de index de submenús abiertos por defecto | string[] | `[]` |
| openeds | Lista de apertura controlada (se activa cuando no está vacía) | string[] | `[]` |
| unique-opened | Mantener un único submenú abierto | boolean | `false` |

## Menu-item / Sub-menu.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Identificador único (obligatorio) | string | — |
| title | Título (sub-menu) | string | — |
| disabled | Deshabilitado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio del elemento activo | `{ value }` |
| select | Elemento seleccionado | `{ index, indexPath }` |
| update:openeds | Cambio de la lista de apertura (modo controlado) | `{ value }` |
| open / close | Despliegue / recogida del submenú | `{ index, indexPath }` |

::: tip Pospuesto en este extremo
El anidamiento de submenús (un sub-menu dentro de otro sub-menu) no se admite por ahora: relations del miniprograma no puede declarar a la vez los dos extremos parent y child hacia un mismo objetivo. La apertura con hover solo existe en H5; en este extremo la conmutación es siempre por clic.
:::
