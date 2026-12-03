# Búsqueda

Campo de búsqueda: una envoltura semántica de búsqueda sobre input (forma + tecla de
búsqueda + cancelar). El disparo con antirrebote (múltiples entradas dentro de la
ventana se fusionan en una sola escritura de `modelValue`), los nombres de clase y la
visibilidad del botón de borrado consumen íntegramente la lógica pura de
`@lh-ui/share/lib/core/search/logic`; la entrada es un input nativo
(`confirm-type="search"`, y `bindconfirm` se mapea al evento `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Introduce una palabra clave</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencias de plataforma (registradas)**: la tecla de búsqueda la aporta el input
> nativo mediante `confirm-type="search"` + `bindconfirm` (en las tres plataformas web es
> la tecla Enter); el botón de borrado tampoco se muestra en estado de solo lectura /
> deshabilitado (derivado de forma consistente por las funciones puras).

## Uso básico

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Introduce una palabra clave"
  aria-label="Buscar productos"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Esquinas cuadradas y botón cancelar

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Cancelar" bindcancel="onCancel" />
```

El botón cancelar solo se renderiza cuando `cancel-text` recibe una cadena no vacía (al
pulsarlo se dispara el evento `cancel`).

## Deshabilitado y de solo lectura

```xml
<lh-search model-value="Término fijo" disabled="{{true}}" />
<lh-search model-value="Término de solo lectura" readonly="{{true}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Término de búsqueda (controlado) | `string` | `''` |
| placeholder | Texto del marcador de posición | `string` | `''` |
| shape | Forma | `"round" \| "square"` | `'round'` |
| clearable | Muestra el botón de borrado cuando hay valor | `boolean` | `true` |
| disabled | Deshabilitado | `boolean` | `false` |
| readonly | Solo lectura (puede recibir el foco, pero no se puede escribir) | `boolean` | `false` |
| max-length | Longitud máxima de entrada (0 = sin truncar) | `number` | `0` |
| cancel-text | Texto del botón cancelar (si no se pasa / cadena vacía = no se renderiza) | `string` | `''` |
| aria-label | Nombre accesible (si no se pasa, usa como respaldo placeholder / valor) | `string` | `''` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| input | Cambio del término de búsqueda (escritura tras la fusión antirrebote; ruta del modelo) | `{ value }` |
| search | Envío de la búsqueda (input nativo con confirm-type=search) | `{ value }` |
| cancel | Pulsación del botón cancelar | — |
| clear | Pulsación del botón de borrado (tras borrar se escribe la cadena vacía) | — |
| focus | Recepción del foco | — |
| blur | Pérdida del foco (se vacía el valor antirrebote pendiente antes de perderlo) | — |

## Accesibilidad

El nodo raíz lleva `aria-role="searchbox"`; si no se pasa `aria-label`, el respaldo
sigue el orden `aria-label > placeholder > valor`; el botón de borrado lleva su propio
`aria-label="清除"`.
