# Texto

Tipografía de texto: nivel (h1~h6 / p / caption), color semántico, modificadores
booleanos, elipsis y copia; todo pasa por funciones puras de share core
(`getTextClassNames` / `getEllipsisStyle` como fuente original).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">Espíritu de la tinta · Título de nivel 1</span>
    <span class="lh-text lh-text--h2">Título de nivel 2</span>
    <span class="lh-text lh-text--h3">Título de nivel 3</span>
    <span class="lh-text lh-text--p">Cuerpo de texto (p, nivel por defecto)</span>
    <span class="lh-text lh-text--caption">Texto auxiliar pequeño (caption)</span>
    <span class="lh-text lh-text--secondary">Texto secundario</span>
    <span class="lh-text lh-text--success">Texto de éxito</span>
    <span class="lh-text lh-text--strong">Negrita</span>
    <span class="lh-text lh-text--mark">Marcado resaltado</span>
    <span class="lh-text lh-text--code">Forma de código</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-text level="h2">Título de nivel 2</lh-text>
<lh-text>Cuerpo de texto (nivel p por defecto)</lh-text>
<lh-text level="caption">Texto auxiliar pequeño</lh-text>
```

## Color semántico y modificadores booleanos

```xml
<lh-text type="secondary">Texto secundario</lh-text>
<lh-text type="success">Texto de éxito</lh-text>
<lh-text type="warning">Texto de advertencia</lh-text>
<lh-text type="danger">Texto de peligro</lh-text>

<lh-text strong="{{true}}">Negrita</lh-text>
<lh-text italic="{{true}}">Cursiva</lh-text>
<lh-text underline="{{true}}">Subrayado</lh-text>
<lh-text mark="{{true}}">Marcado resaltado</lh-text>
<lh-text code="{{true}}">Forma de código</lh-text>
<lh-text disabled="{{true}}">Desactivado</lh-text>
```

## Elipsis de texto

`ellipsis` con `true` produce elipsis de una sola línea; con un número, el
número de líneas para elipsis multilínea (límite 10; por encima de este, se
aplica el clamp según el criterio de share `getEllipsisRows`):

```xml
<lh-text ellipsis="{{true}}">Elipsis de una línea: este texto es largo; al superar el ancho del contenedor termina con puntos suspensivos.</lh-text>
<lh-text ellipsis="{{2}}">Elipsis de dos líneas: este texto es largo; al superar las dos líneas termina con puntos suspensivos.</lh-text>
```

## Copiable

Al activar `copyable` se renderiza un botón de copia (el callback `bind:copy`
recibe el texto realmente escrito):

```xml
<lh-text copyable="{{true}}" copy-text="Contenido de texto a copiar" bind:copy="onCopy">
  Texto con botón de copia
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('Copiado:', event.detail?.text ?? '')
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| level | Nivel tipográfico `h1`~`h6` / `p` / `caption` | string | `p` |
| type | Color semántico `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | Negrita | boolean | `false` |
| italic | Cursiva | boolean | `false` |
| underline | Subrayado | boolean | `false` |
| mark | Marcado resaltado | boolean | `false` |
| code | Forma de código | boolean | `false` |
| ellipsis | Elipsis: `true` para una línea; número para el número de líneas multilínea (límite 10) | boolean / number | `false` |
| copyable | Copiable | boolean | `false` |
| copy-label | Texto del botón de copia | string | `复制` |
| copy-text | Contenido a copiar (origen de la copia en este lado; ver Degradación en el dispositivo) | string | `''` |
| disabled | Desactivado (el botón de copia no se renderiza) | boolean | `false` |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| bind:copy | Copia exitosa (se dispara tras escribir realmente en el portapapeles) | `{ text }` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de texto |

## Degradación en el dispositivo

- Si no se pasa `copy-text`, se retrocede a la cadena vacía y se emite una
  alerta: MP no tiene capacidad de detectar el texto del slot; el texto del slot
  por defecto no llega a la capa lógica, por lo que `copy-text` es la única
  fuente fiable del contenido de la copia en este lado
- La interacción expand / plegar no está disponible (no hay capacidad de medir
  el contenido del slot)
- Los modificadores de elipsis y subrayado se aplican, mediante un parche en
  tiempo de compilación, sobre el nodo de texto de `.lh-text__content` (la vista
  de MP no tiene capacidad de renderizar decoración de texto ni elipsis); el
  estilo en línea de la elipsis multilínea lo produce `getEllipsisStyle` de
  share (`-webkit-line-clamp`)
- Los atributos aria no están disponibles (MP no dispone de canal de atributos
  de accesibilidad)
