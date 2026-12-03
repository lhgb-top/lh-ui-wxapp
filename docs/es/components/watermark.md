# Marca de agua

Marca de agua: capa en mosaico superpuesta sobre el contenido protegido
(`pointer-events:none` + anti-selección). Dos modos: texto e imagen.

> **Diferencias de plataforma (registradas)**: este lado adopta uniformemente la
> forma de **mosaico en cuadrícula CSS** (mismo criterio que uniapp, sin canvas
> tile): celdas de cuadrícula con view + mosaico con transform rotate; la
> conversión de la posición del mosaico pasa por la función pura
> `layoutWatermarkCells` de share core; el tamaño del contenedor se mide en el
> ámbito del componente con createSelectorQuery; los tres lados web usan fondo
> dataURL de canvas en mosaico.

<div class="sim-frame">
  <div style="position:relative;min-height:120px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="padding:12px;">Contenido protegido</div>
    <div style="position:absolute;inset:0;overflow:hidden;pointer-events:none;opacity:0.15;">
      <div style="position:absolute;left:20px;top:16px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">familia lh-ui</div>
      <div style="position:absolute;left:120px;top:76px;transform:rotate(-22deg);font-size:14px;color:#1d2129;">familia lh-ui</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-watermark content="familia lh-ui" font-size="{{16}}" gap-x="{{120}}">
  <view class="content">
    <text>Contenido protegido: la marca de agua se superpone sobre esta zona sin bloquear la interacción.</text>
  </view>
</lh-watermark>
```

## Marca de agua de imagen y a pantalla completa

`image` tiene prioridad sobre `content`; `fullscreen` cubre la ventana (con
posición fixed):

```xml
<lh-watermark image="/logo.png" opacity="{{0.2}}" fullscreen="{{true}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Texto de la marca de agua (varias líneas separadas con `\n`); surte efecto si no se pasa image | `string` | `''` |
| image | Dirección de la imagen de la marca de agua; al pasarse, tiene prioridad sobre content | `string` | `''` |
| opacity | Opacidad global (0-1) | `number` | `0.15` |
| rotate | Ángulo de rotación de la celda del mosaico | `number` | `-22` |
| gap-x | Espaciado horizontal px | `number` | `100` |
| gap-y | Espaciado vertical px (si no se pasa, toma gap-x) | `number` | — |
| font-size | Tamaño de fuente del texto px (si no se pasa, toma el token watermark.fontSize) | `number` | — |
| font-color | Color del texto (si no se pasa, toma el token color.text.primary) | `string` | — |
| z-index | Nivel de la capa de marca de agua (si no se pasa, toma zIndex.normal) | `number` | — |
| fullscreen | true cubre toda la pantalla; false se posiciona de forma absoluta respecto al padre posicionado más cercano | `boolean` | `false` |
| disabled | Desactiva la marca de agua (no se renderiza la capa) | `boolean` | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido protegido (la marca de agua se superpone sobre él) |

## Accesibilidad

La capa de la marca de agua lleva `aria-hidden="true"`; el nodo raíz lleva
`aria-role="region"` + `aria-label`.
