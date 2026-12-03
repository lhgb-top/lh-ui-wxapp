# Menciones

Cuadro de entrada de menciones con @: el contexto de mención, el filtrado de candidatos y la escritura de la selección recurren íntegramente a funciones puras de share core (fuentes únicas `getMentionContext` / `insertMention` / `filterMentionOptions`).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Revisa por favor @Zhang San">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">Zhang San</div>
    <div class="lh-mentions__option lh-mentions__option--selected">Li Si</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">Zhao Liu (deshabilitado)</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="Escribe @ para invocar la lista de miembros"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: 'Zhang San', value: 'zhangsan' },
      { label: 'Li Si', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('Seleccionado:', event.detail?.option)
  },
})
```

Introduce `@` al final del texto para invocar el panel de candidatos; sigue escribiendo para filtrar los candidatos. Contrato de share: lo que se escribe de vuelta en el texto es `prefix + label + espacio` (un `@Zhang San` legible por humanos); el identificador de máquina `value` se transmite vía el evento `select`.

## Multilínea

Con `multiline` activado, el cuadro de entrada toma la forma de un textarea:

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Texto actual (incluidos los fragmentos @) | string | `''` |
| options | Miembros candidatos (label se muestra y se escribe de vuelta; value es el identificador de máquina; puede llevar disabled) | array | `[]` |
| prefix | Carácter disparador | string | `@` |
| placeholder | Marcador de posición | string | `''` |
| disabled | Deshabilitado | boolean | `false` |
| multiline | Multilínea (forma textarea) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:model-value | Cambio de texto | `{ value }` |
| change | Cambio de texto | `{ value }` |
| select | Selección de un miembro candidato | `{ option }` |
| visible-change | Visibilidad del panel | `{ visible }` |

## Degradación del extremo

- La posición del cursor no se puede leer: el bindinput del `<input>` del MP no lleva la posición del cursor, de modo que siempre se considera el cursor al final del texto; solo se admite la forma «disparar @ al final del texto»; el disparo de @ en una posición intermedia del cursor no se admite (mismo criterio que la rama MP de uniapp)
- La navegación por teclado no se integra (el MP carece de eventos de teclado); los atributos aria no se integran (el MP carece de canal de atributos de accesibilidad)
- La máscara transparente de la página `__mask` y el contenedor de desplazamiento de la lista de sugerencias `__options` son parches en tiempo de compilación (uniapp los escribe en los estilos inline del SFC; ver el registro en la línea roja 2 de AGENTS.md)
