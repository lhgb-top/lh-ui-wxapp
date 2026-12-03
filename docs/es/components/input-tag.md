# Entrada de etiquetas

Registra un conjunto de textos en forma de etiquetas: el envío y la eliminación
pasan íntegramente por funciones puras del núcleo de share (`insertInputTag` /
`removeInputTag` / `getInputTagClassNames` como fuente única).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Tinta china</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Pintura</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="Tras escribir, pulsa completar en el teclado">
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Tras escribir, pulsa completar en el teclado"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['Tinta china'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## Tecla de envío

`trigger` especifica cómo se envía: `enter` (predeterminado, tecla de completar
del teclado virtual), `comma` (se envía al escribir una coma) o `space` (se envía
al escribir un espacio):

```xml
<lh-input-tag trigger="comma" placeholder="Escribe una coma para añadir"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="Escribe un espacio para añadir"></lh-input-tag>
```

## Límite / duplicados / solo lectura / desactivado

```xml
<lh-input-tag max="{{3}}" placeholder="Máximo 3 etiquetas"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Elemento de solo lectura']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Elemento desactivado']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Etiquetas actuales | string[] | `[]` |
| trigger | Tecla de envío `enter` / `comma` / `space` | string | `enter` |
| placeholder | Marcador de posición | string | `''` |
| max | Límite de etiquetas (los valores no positivos no limitan) | number | `0` |
| allow-duplicate | Permite etiquetas duplicadas | boolean | `false` |
| readonly | Solo lectura (no renderiza el campo de entrada ni el botón de cierre) | boolean | `false` |
| disabled | Desactivado | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de etiquetas | `{ value }` |
| change | Cambio de etiquetas | `{ value }` |
| add | Envío de una sola etiqueta | `{ tag }` |
| remove | Eliminación de una sola etiqueta | `{ tag }` |

## Degradación en este lado

- La navegación por teclado y el borrado de la última etiqueta con backspace no
  se integran: el `<input>` del MP no tiene eventos de tecla; enter pasa por
  `bindconfirm` (tecla de completar del teclado virtual), y comma / space se
  juzgan por el último carácter del valor de entrada; la eliminación de
  etiquetas pasa por la pulsación en `__tag-close`
- No se enlazan animaciones de transición; las propiedades aria no se integran
  (canal de propiedades de accesibilidad del MP)
