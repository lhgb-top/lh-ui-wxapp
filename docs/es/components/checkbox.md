# Casilla de verificación

Forma de vista autodibujada (el aspecto visual del componente es consistente entre los extremos); la marca de verificación usa iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Marcada</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Sin marcar</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Deshabilitada</span>
    </label>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico (control de un solo elemento)

```xml
<lh-checkbox label="Acepto el acuerdo de usuario" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Selección múltiple en lista (manteniendo el conjunto por su cuenta)

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 proporcionará el componente `lh-checkbox-group` para alojar la semántica de conjunto (alineado con los componentes de formulario de los demás extremos).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | El valor de este elemento (se recopila en modo conjunto) | any | — |
| label | Texto de la etiqueta | string | — |
| disabled | Deshabilitado | boolean | `false` |
| checked | Estado de selección controlado | boolean | `false` |
| indeterminate | Estado indeterminado (modificador `--indeterminate`, escenario de la casilla de seleccionar todo; tiene prioridad de renderizado sobre checked) | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Texto de la etiqueta de reserva (se prioriza la prop label; cuando se escriben ambos, se concatena después de label) |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:change | Conmutación | `{ checked, value }` |
