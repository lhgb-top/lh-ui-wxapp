# Transferencia

Dos paneles (origen a la izquierda / destino a la derecha), cada uno con cabecera
de selección total + búsqueda + lista `scroll-view`; en el medio, botones de
movimiento bidireccional. La partición, la marcación, la selección total, el
movimiento y el filtrado pasan por funciones puras de share core; las casillas
de verificación anidan el `lh-checkbox` de este repositorio.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>Lista de origen</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Opción uno</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Opción dos (desactivada)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Opción tres</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>Lista de destino</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Opción cuatro</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: 'Opción candidata 1' }, { key: '2', label: 'Opción candidata 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` es la lista de claves del lado izquierdo (origen); tras el
movimiento se devuelve mediante `update:model-value` / `change`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos completos (`{key, label, disabled?}`) | array | `[]` |
| model-value | Lista de claves del lado izquierdo (origen) (controlada) | array | `[]` |
| disabled | Desactivado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de la lista de claves de origen | `{ value }` |
| change | Movimiento completado | `{ value, direction }` |

## Degradación en el dispositivo

- La navegación por teclado no está disponible
- Los títulos de los paneles pasan por share locales
  (`transfer.sourceTitle` / `transfer.targetTitle`), se cambian mediante
  `<lh-config-provider locale="en-US">` o `setLhConfig({ locale })`; si el
  idioma no coincide, se retrocede al anclaje en chino; los textos del marcador
  de posición y del estado vacío están fijados en chino
- Estado intermedio de la casilla de selección total: lo aporta el atributo
  `indeterminate` de `lh-checkbox` (el estado some renderiza el estilo
  intermedio `--indeterminate`)
