# Pestañas

Separa áreas de contenido que están relacionadas entre sí pero que pertenecen a
categorías distintas.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-tabs lh-tabs--top">
    <div class="lh-tabs__header">
      <div class="lh-tabs__tab lh-tabs__tab--active"><text>Usuarios</text></div>
      <div class="lh-tabs__tab"><text>Roles</text></div>
    </div>
    <div class="lh-tabs__content" style="padding-top: 8px;">Contenido de gestión de usuarios</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tabs model-value="{{activeName}}" bind:update:model-value="onTabChange">
  <lh-tab-pane name="a" label="Usuarios">Contenido de gestión de usuarios</lh-tab-pane>
  <lh-tab-pane name="b" label="Roles">Contenido de configuración de roles</lh-tab-pane>
  <lh-tab-pane name="c" label="Permisos" disabled>Contenido de permisos</lh-tab-pane>
</lh-tabs>
```

La cabecera de las pestañas la sostiene un `scroll-view` (scroll-x) para evitar
el desbordamiento; los paneles se renderizan de forma permanente y se muestran /
ocultan con `hidden`. Los registros de las pestañas los registra y recopila
`lh-tab-pane` mediante relations (un cambio de label notifica al contenedor para
que vuelva a recopilar).

## Tarjeta y pestaña cerrable

```xml
<lh-tabs model-value="{{name}}" type="card"></lh-tabs>
<lh-tabs closable bind:tab-remove="onRemove"></lh-tabs>
```

Tras dispararse `tab-remove`, quien lo usa debe retirar el nodo
`lh-tab-pane` correspondiente.

## Tabs.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Nombre de la pestaña activa (controlado, se devuelve con `bind:update:model-value`) | string | — |
| type | Estilo (`line` / `card`) | string | `line` |
| closable | La pestaña se puede cerrar | boolean | `false` |
| addable | Se puede añadir | boolean | `false` |
| tab-position | Posición de la cabecera de pestañas (`top` / `bottom`) | string | `top` |

## Tab-pane.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| name | Nombre de la pestaña (identificador único) | string | — |
| label | Texto de la cabecera de la pestaña | string | — |
| disabled | Desactivada (la cabecera no se puede pulsar) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de la pestaña activa | `{ value }` |
| tab-change | Cambio de la pestaña activa | `{ name }` |
| tab-remove | Clic en el botón de cerrar | `{ name }` |
| tab-add | Clic en el botón de añadir | — |

::: tip Degradación en el dispositivo
La navegación por teclado (roving tabindex) no está disponible; `lazy` /
`before-leave` / `editable` / `border-card` de plus no se ofrecen (coherente con
la decisión de portabilidad de uniapp).
:::
