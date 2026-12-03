# Código de barras

Visualización de código de barras: el texto, mediante el codificador propio
de share core (CODE128 con selección automática del subconjunto A/B/C +
dígito de control mediante suma ponderada mod 103; EAN-13 con los tres juegos
de codificación L/G/R y dígito de control, **sin dependencias de terceros**,
implementación propia conforme al estándar), se codifica como una matriz de
módulos y se dibuja en un lienzo canvas, para etiquetas de productos,
billetes y escenarios de escaneo. Totalmente controlado y sin eventos: el
renderizado lo determina completamente `value`.

> **Diferencias de plataforma (registradas)**: en esta plataforma la forma es
> **canvas 2d**, ya que las plantillas del miniprograma no admiten SVG (la
> forma SVG de share barcode styles está orientada al lado web); la matriz de
> módulos la produce `encodeBarcode` de share core y, a continuación,
> `drawBarcodeToCanvas` la dibuja directamente sobre `<canvas type="2d">`
> (la forma de obtener el contexto coincide con lh-qrcode: SelectorQuery
> `.node()` + respaldo de dpr); el ancho del lienzo = número de módulos × 2px
> (un ancho de módulo entero garantiza bordes de franja nítidos y
> escaneables). **Degradación ante estado vacío o error de codificación**:
> cuando `value` está vacío o la codificación falla (CODE128 fuera del rango
> ASCII / dígito de control de EAN13 no coincidente), la capa del componente
> se protege con `try/catch`, limpia el lienzo y emite una alerta, sin
> bloquear el renderizado.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value: <code>lh-ui</code> (CODE128 selecciona automáticamente el subconjunto A/B/C)</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real · la imagen anterior es solo un esquema estructural</p>

## Uso básico

`value` es el contenido a codificar (CODE128 admite ASCII 0-127 y selecciona
automáticamente el subconjunto A/B/C):

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

Con `type="EAN13"`, `value` es un número de 12 o 13 dígitos: con 12 dígitos
se calcula y añade automáticamente el dígito de control; con 13 dígitos, si
falla la validación, se degrada (estado vacío, sin bloquear el renderizado):

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Texto legible

`show-text` renderiza texto legible debajo del código de barras (en EAN-13,
el número de 13 dígitos con el dígito de control completado; en CODE128, el
texto original); la fuente monoespaciada la aporta el token de styles:

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Altura de barra y zona de silencio

`height` es la altura de la barra en px (la altura del lienzo; 64 por
defecto); `margin` es el número de módulos de las zonas de silencio laterales
(10 por defecto):

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Color de primer plano / de fondo

`color` es el color de las franjas y `bg-color` el del fondo. El lienzo
canvas no puede consumir tokens `var(--lh-*)`; cuando no se pasan, el
retroceso es una paleta de colores literal procedente de los mismos tokens
que share styles:

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## Estado vacío / error de codificación

Cuando `value` está vacío o la codificación falla (CODE128 con caracteres
fuera de ASCII, como el chino / dígito de control de EAN13 no coincidente),
el componente limpia el lienzo y emite una alerta, sin lanzar errores:

```xml
<lh-barcode value="" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Contenido a codificar (en EAN13, un número de 12 o 13 dígitos) | string | `''` |
| type | Sistema de codificación (`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | Altura de la barra en px (altura del lienzo) | number | `64` |
| margin | Número de módulos de las zonas de silencio laterales | number | `10` |
| color | Color de primer plano (de las franjas; si no se pasa, retrocede al color oscuro `#1D2129`) | string | `''` |
| bg-color | Color de fondo (si no se pasa, retrocede al color claro `#FFFFFF`) | string | `''` |
| show-text | Texto legible en la parte inferior | boolean | `false` |

## Accesibilidad

El nodo raíz expone `aria-role="img"` + `aria-label` como nombre accesible
(si no se pasa texto, `value` actúa como respaldo). El componente no emite
eventos.
