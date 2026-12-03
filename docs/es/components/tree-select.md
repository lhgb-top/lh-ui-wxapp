# Selector en árbol

Disparador select + panel `lh-tree` integrado (sostenido por `lh-root-portal` +
medición en dos fotogramas + máscara transparente de la página). share core no
tiene un módulo tree-select; este componente es una combinación registrada de
capa de pegamento: toda la lógica pura del árbol se consume en lh-tree con las
funciones puras de core/tree, y este componente no hace ninguna copia
(isomorfo con el lado de uniapp y alineado con la forma de plus).

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">Directorio uno / Subdirectorio 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: 'Nodo de nivel 1', children: [{ key: '1-1', label: 'Nodo de nivel 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

En la selección única, pulsar un nodo lo selecciona y cierra el panel; en la
selección múltiple (`multiple`) se muestran casillas de verificación y el valor
es un array de claves marcadas (con cascadado padre-hijo). La respuesta del
disparador es el conjunto de labels de las claves seleccionadas, unidos con
«、».

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos del árbol | array | `[]` |
| model-value | Valor actual (selección única string / selección múltiple string[]) | string \| string[] | `null` |
| multiple | Selección múltiple | boolean | `false` |
| disabled | Desactivado | boolean | `false` |
| placeholder | Texto del marcador de posición | string | `''` |

## Degradación en el dispositivo

- El panel se controla con `wx:if`: cada vez que se abre, el árbol integrado se
  vuelve a montar con el valor actual como valor inicial de
  `default-*-keys` (el árbol del lado de la plataforma es de estado no
  controlado); el texto del marcador de posición está fijado en chino por
  defecto
