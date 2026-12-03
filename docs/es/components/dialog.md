# Diálogo

Capa emergente a nivel de página con máscara. La penetración del desplazamiento se intercepta con `catchtouchmove` (el miniprograma no dispone de una solución basada en DOM).

> El miniprograma no dispone de la tecla ESC; `close-on-press-escape` se mantiene declarado (alineación de la API) pero no surte efecto en este extremo.

<div class="sim-frame">
  <!-- la clase overlay es de posición fixed; en el simulador se degrada a posición absoluta local -->
  <div class="lh-dialog__overlay" style="position: absolute; inset: 32px 12px;">
    <div class="lh-dialog" style="position: relative; inset: auto; transform: none; margin: 48px auto 0; width: 240px;">
      <div class="lh-dialog__header">
        <span class="lh-dialog__title">Aviso</span>
        <span class="lh-dialog__close lh-iconfont lh-iconfont--close"></span>
      </div>
      <div class="lh-dialog__body" style="font-size: 13px;">¿Seguro que deseas eliminar este registro?</div>
      <div class="lh-dialog__footer">
        <button class="lh-button lh-button--default lh-button--small">Cancelar</button>
        <button class="lh-button lh-button--primary lh-button--small">Aceptar</button>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-button type="primary" bind:click="open">Abrir</lh-button>

<lh-dialog visible="{{visible}}" title="Aviso" bind:close="onClose">
  <view>Zona de contenido</view>
  <view slot="footer">
    <lh-button bind:click="onClose">Cancelar</lh-button>
    <lh-button type="primary" bind:click="onConfirm">Aceptar</lh-button>
  </view>
</lh-dialog>
```

```ts
Page({
  data: { visible: false },
  open() { this.setData({ visible: true }) },
  onClose() { this.setData({ visible: false }) },
  onConfirm() {
    this.setData({ visible: false })
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| visible | Si se muestra | boolean | `false` |
| title | Título | string | — |
| width | Anchura (el número se completa con px) | number / string | — |
| top | Desplazamiento respecto a la parte superior | string | — |
| lock-scroll | Bloquear el desplazamiento (catchtouchmove sobre la máscara) | boolean | `true` |
| close-on-click-modal | Cerrar al pulsar la máscara | boolean | `true` |
| close-on-press-escape | Cerrar con ESC (se ignora en este extremo) | boolean | `true` |
| position | Posición | string | `center` |
| z-index | Nivel de capa (si no se pasa, no se emite la declaración) | number | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Zona de contenido |
| footer | Zona de acciones (fila de botones) |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:open | Apertura (se dispara cuando visible pasa de false a true) | — |
| bind:close | Cierre | `{ reason }` (modalClick / close) |
