# Cajón

Capa emergente que se desliza desde el borde de la pantalla y alberga operaciones de detalle.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-drawer__mask" style="display: inline-block; position: static; background: rgba(0,0,0,0.3); padding: 8px 16px; border-radius: 4px; color: #fff;">Máscara</span>
    <span class="lh-drawer lh-drawer--right" style="display: inline-block; margin-left: 16px; padding: 8px 16px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px;">Panel derecho</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button bind:click="open">Abrir cajón</lh-button>
<lh-drawer model-value="{{visible}}" title="Título" bind:update:model-value="onClose">
  <view>Contenido del cajón</view>
  <view slot="footer">Botones inferiores</view>
</lh-drawer>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
})
```

`model-value` es controlado y los cambios se devuelven mediante `update:model-value`. Las transiciones de entrada y salida se soportan con una máquina de estados de clases de fase + setTimeout (300 ms, alineada con la duración del scss de share).

## Dirección y tamaño

```xml
<lh-drawer direction="left" size="60%"></lh-drawer>
```

Direcciones `right` / `left` / `top` / `bottom`; el tamaño es anchura para izquierda/derecha y altura para arriba/abajo, y los números se convierten a px.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Si se muestra (controlado) | boolean | `false` |
| title | Título | string | — |
| direction | Dirección | string | `right` |
| size | Tamaño del panel | string / number | `30%` |
| mask-closable | Cerrar al pulsar la máscara | boolean | `true` |
| show-close | Mostrar el botón de cierre | boolean | `true` |
| lock-scroll | Bloquear la penetración del desplazamiento | boolean | `true` |
| close-on-esc | Cerrar con ESC (este extremo no dispone de ESC; la declaración se ignora) | boolean | `true` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Cuerpo del cajón |
| footer | Pie |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de visibilidad | `{ value }` |
| open | Apertura (model-value pasa de false a true) | — |
| close | Cierre | `{ reason }` |
