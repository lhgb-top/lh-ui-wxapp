# Barra de índice

Barra de índices estilo lista de contactos: índice alfabético a la derecha +
posicionamiento por anclas de grupo. El cálculo de activación de scroll-spy
(`resolveActiveIndex`) y el cálculo táctil (`hitIndexBar`) consumen íntegramente
la lógica pura de `@lh-ui/share/lib/core/index-bar/logic`. El portador del
scroll en este lado es el scroll-view que renderiza el propio componente
(posicionamiento por anclas con `scroll-into-view` + scroll-spy gobernado por
`bindscroll`; la medición de las anclas se hace con createSelectorQuery en el
ámbito del componente).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Alicia</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Alberto</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Beatriz</div>
      <div style="padding:10px 0;">Bruno</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

> **Diferencias de plataforma (registradas)**: este lado unifica el
> posicionamiento de anclas con scroll-into-view y la medición de anclas se hace
> con createSelectorQuery (ámbito del componente); los tres lados web usan
> scrollTo del DOM; uniapp también usa scroll-view como portador; para alipay,
> consulta su documentación.

## Uso básico

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Color de resaltado personalizado

```xml
<lh-index-bar index-list="{{['D', 'E', 'F']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="D"><lh-index-bar-item>D1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="E"><lh-index-bar-item>E1</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="F"><lh-index-bar-item>F1</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index-list | Array de elementos de índice (si no se pasa, 26 elementos A-Z por defecto; con un array vacío no se renderiza la barra lateral) | `string[] \| null` | A-Z |
| sticky | La cabecera del grupo anclado queda fija al hacer scroll (registrado: este lado mantiene el enfoque CSS) | `boolean` | `true` |
| sticky-offset-top | Desplazamiento del fijado en px (para el hueco de la barra de navegación) | `number` | `0` |
| highlight-color | Color de resaltado del índice activo (si no se pasa, toma el token indexBar.highlightColor) | `string` | — |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| select | Pulsa / toca un elemento del índice de la barra lateral | `{ index: string }` |

## Slots

| Slot | Descripción | Parámetros de callback |
| --- | --- | --- |
| default | Contenido de los grupos (pares lh-index-bar-group / lh-index-bar-item) | — |
| item | Renderizado personalizado del elemento de índice | `index` |

## LhIndexBarGroup Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| index | Clave de índice del grupo (alineada con los elementos de indexList, obligatoria) | `string` | — |

## LhIndexBarItem Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| disabled | Desactivado (con contraste reducido) | `boolean` | `false` |

## Accesibilidad

El nodo raíz lleva `aria-role="navigation"` + `aria-label="Barra de índice"`.
