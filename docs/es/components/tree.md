# Árbol

Renderizado aplanado: `flattenTree` expande las claves de expansión en una lista
visible y la sangría la aporta el padding en línea (`level × 18 + 8`). El
cascadado de la marcación (vínculo padre-hijo / check-strictly) pasa por
funciones puras de share core. El modo virtualizado usa `scroll-view` + altura
de fila fija de 34px con apertura de ventana.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">Directorio uno</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Subdirectorio 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">Subdirectorio 1-2 (marcado)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Directorio dos (desactivado)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'Nodo de nivel 1', children: [{ key: '1-1', label: 'Nodo de nivel 1-1' }] },
      { key: '2', label: 'Nodo de nivel 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| data | Datos del árbol (`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | Muestra la casilla de verificación | boolean | `false` |
| multiple | Selección múltiple (al pulsar un nodo se alterna la selección en lugar de reemplazarla) | boolean | `false` |
| expand-on-click-node | Expande / pliega al pulsar un nodo que no es hoja | boolean | `false` |
| default-expanded-keys | Claves expandidas por defecto | array | `[]` |
| default-selected-keys | Claves seleccionadas por defecto | array | `[]` |
| default-checked-keys | Claves marcadas por defecto | array | `[]` |
| expanded-keys | Claves de expansión controladas (con un valor no null se activa el modo controlado) | array | `null` |
| selected-keys | Claves de selección controladas (con un valor no null se activa el modo controlado) | array | `null` |
| checked-keys | Claves de marcación controladas (con un valor no null se activa el modo controlado) | array | `null` |
| check-strictly | La marcación de padre e hijo no se vincula | boolean | `false` |
| disabled | Desactivado por completo | boolean | `false` |
| virtual | Virtualización para gran volumen de datos | boolean | `false` |
| virtual-height | Altura del scroll-view en modo virtualizado (px) | number | `300` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| select | Cambio de selección | `{ key, selectedKeys }` |
| check | Cambio de marcación | `{ key, checkedKeys }` |
| expand | Cambio de expansión | `{ key, expanded, expandedKeys }` |
| node-click | Clic en un nodo | `{ key }` |

## Degradación en el dispositivo

- La carga diferida `lazy` y el callback `load` no están disponibles (las
  funciones no se pueden transmitir a través de properties)
- Modo controlado: al pasar un array no vacío a `expanded-keys` /
  `selected-keys` / `checked-keys` se activa el modo controlado (la conmutación
  solo emite eventos `update:expanded-keys` etc.; tras la reescritura, la vista
  la impulsa el observer); si no se pasan (null), el estado interno se
  inicializa con `default-*-keys` (criterio no controlado); el slot con nombre
  `node` no está disponible (la etiqueta se dibuja por sí misma); la navegación
  por teclado no está disponible
