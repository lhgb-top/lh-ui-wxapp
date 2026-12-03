# Popconfirm (confirmación emergente)

Al pulsar un elemento aparece una confirmación emergente, que acoge operaciones de confirmación inmediata de riesgo medio.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popconfirm__main">
        <span class="lh-popconfirm__icon lh-iconfont lh-iconfont--warning" style="color: var(--lh-warning-color, #e6a23c); margin-right: 6px;"></span>
        <span class="lh-popconfirm__title">¿Seguro que quieres eliminar este registro?</span>
      </div>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-popconfirm
  title="¿Seguro que quieres eliminar este registro?"
  confirm-text="Eliminar"
  cancel-text="Pensándolo mejor"
  bind:confirm="onConfirm"
  bind:cancel="onCancel"
>
  <lh-button size="small">Eliminar</lh-button>
</lh-popconfirm>
```

La capa emergente usa root-portal + medición asincrónica en dos fotogramas (volteo de orientación de share computePosition); una máscara transparente en la página gestiona el cierre al pulsar fuera (**el cierre por máscara no lanza cancel**).

## Tipos semánticos

```xml
<lh-popconfirm type="info" placement="bottom"></lh-popconfirm>
<lh-popconfirm type="danger" placement="right"></lh-popconfirm>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Contenido de la confirmación | string | — |
| type | Tipo semántico (`info` / `warning` / `danger`) | string | `warning` |
| placement | Orientación de salida (12 orientaciones de share) | string | `top` |
| trigger | Forma de disparo (hover / focus se degradan a clic en el dispositivo) | string | `click` |
| visible | Si se muestra (controlado) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| show-icon | Mostrar el icono semántico | boolean | `true` |
| confirm-text | Texto del botón de confirmación | string | `确定` |
| cancel-text | Texto del botón de cancelación | string | `取消` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:visible | Cambio de visibilidad | `{ value }` |
| confirm | Clic en confirmar | — |
| cancel | Clic en cancelar (el cierre por máscara no lo lanza) | — |
| show / hide | Visibilidad | — |
