# Campo de entrada

Campo de entrada con etiqueta flotante (la interacción coincide con la etiqueta
flotante de Material 3, con el comportamiento alineado entre los lados).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Nombre de usuario</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Introduce el nombre de usuario">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Notas</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Estado desactivado" disabled>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-input label="Nombre de usuario" placeholder="Introduce el nombre de usuario" value="{{value}}" bind:input="onInput"></lh-input>
```

Uso controlado: reescribe value en la devolución de llamada de `bind:input` (la
misma semántica que v-model de vue3):

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Posición del label

```xml
<lh-input label="Correo electrónico" label-position="top"></lh-input>
<lh-input label="Código de verificación" label-position="left"></lh-input>
```

Se admiten `float` (predeterminado, flotante) / `top` / `left` / `right` /
`bottom`.

## Conteo de caracteres

```xml
<lh-input label="Notas" maxlength="{{20}}" show-word-limit></lh-input>
```

## Borrable / desactivado / contraseña

```xml
<lh-input label="Buscar" clearable></lh-input>
<lh-input label="Contraseña" password></lh-input>
<lh-input label="Solo lectura" value="No editable" disabled></lh-input>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Valor de entrada (controlado) | string | `''` |
| type | Tipo del input nativo (text/number/idcard/digit) | string | `text` |
| size | Tamaño | string | Configuración global o `medium` |
| label | Texto de la etiqueta | string | — |
| label-position | Posición de la etiqueta | string | `float` |
| placeholder | Texto del marcador de posición | string | — |
| password | Modo contraseña | boolean | `false` |
| disabled | Desactivado | boolean | `false` |
| clearable | Borrable | boolean | `false` |
| show-word-limit | Muestra el conteo de caracteres | boolean | `false` |
| maxlength | Longitud máxima (-1 = sin límite) | number | — |
| minlength | Longitud mínima (para la visualización del conteo) | number | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:input | Entrada | `{ value }` |
| bind:change | Cambio de valor (igual que input) | `{ value }` |
| bind:focus | Recibe el foco | — |
| bind:blur | Pierde el foco | — |
| bind:clear | Pulsa el botón de borrado | — |
