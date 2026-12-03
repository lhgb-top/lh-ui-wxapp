# Código QR

Visualización de código QR: el texto pasa por un codificador propio en JS puro (cadena completa ISO/IEC 18004: modo de bytes UTF-8 → corrección de errores Reed-Solomon → selección óptima entre 8 máscaras → información de formato / versión, soporte completo de las versiones 1-40, **cero dependencias de terceros**), se codifica como una matriz de módulos y se dibuja sobre un canvas, para escenarios como compartir enlaces, billetes o códigos de inicio de sesión. Puramente controlado y sin eventos: el render lo impulsa completamente `value`.

> **Diferencia de plataforma (registrada)**: este extremo adopta la **forma canvas 2d** — la plantilla del miniprograma no admite SVG (la forma SVG / img de share qrcode styles está orientada al extremo web); la matriz de módulos la produce `encodeQrcode` de share core y luego `drawQrcodeToCanvas` la dibuja directamente sobre un `<canvas type="2d">` (la forma de obtener el contexto es la misma que en lh-chart / lh-circle-progress: SelectorQuery `.node()` + almacenamiento de respaldo con dpr); como wxml no puede invocar funciones, el tamaño del lienzo y las etiquetas de accesibilidad los precalcula la capa lógica `createLhQrcodeViewState` y los pasa directamente a la plantilla. **Degradación de estado vacío / exceso de capacidad**: cuando `value` está vacío o el texto supera la capacidad de v40-H (el codificador lanza un error), la capa del componente lo vigila con `try/catch`, limpia el lienzo (`clearRect`) y lanza una advertencia, sin bloquear el render.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value: <code>https://www.lhgb.top</code></div>
        <div>Nivel de corrección de errores: M (predeterminado)</div>
        <div>Versión: automática (5 bytes → v1)</div>
        <div>Zona tranquila: 4 módulos (mínimo de spec)</div>
        <div>Codificador: JS puro propio, cero dependencias de terceros</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la imagen superior es solo esquemática)</p>

## Uso básico

`value` es el texto a codificar (UTF-8, admite chino). El nivel de corrección de errores por defecto es `M`, la versión se elige automáticamente como la mínima que lo contiene y la zona tranquila por defecto son 4 módulos:

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## Nivel de corrección de errores

`level` admite `L` / `M` / `Q` / `H`; cuanto mayor sea el nivel, mayor será la resistencia al ensuciado (con el mismo contenido, la matriz es más densa):

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## Versión fija

`version` es 1-40 (0 = elección automática de la versión mínima que lo contiene). Con una versión fija, los contenidos inferiores a la capacidad también se renderizan en la versión especificada:

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## Zona tranquila

`margin` es el número de módulos de la zona tranquila (mínimo de spec 4; por defecto 4):

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## Color de primer plano / de fondo

`color` es el color de los módulos y `bg-color` el del fondo. El canvas no puede consumir tokens `var(--lh-*)`; si no se pasan, se retrocede a una paleta de colores literal homóloga a los tokens de share styles:

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## Tamaño

`size` es el ancho y alto del lienzo en px (por defecto 120); el píxel de la unidad de módulo escala de forma proporcional con el tamaño:

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## Estado vacío / exceso de capacidad

Cuando `value` está vacío o el texto supera la capacidad de v40-H (aprox. 1,2 KB UTF-8), el componente limpia el lienzo y lanza una advertencia, sin lanzar errores:

```xml
<lh-qrcode value="" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| value | Texto a codificar (UTF-8 admite chino; cadena vacía = estado vacío, lienzo limpio) | `string` | `''` |
| level | Nivel de corrección de errores (L / M / Q / H) | `string` | `'M'` |
| version | Versión 1-40 (0 = elección automática de la mínima que lo contiene; los valores ilegales retroceden a 0) | `number \| null` | `0` |
| margin | Número de módulos de la zona tranquila (mínimo de spec 4; los valores ilegales retroceden a 4) | `number \| null` | `4` |
| color | Color de primer plano (color de los módulos; si no se pasa, se retrocede al color oscuro `#1D2129`) | `string` | `''` |
| bg-color | Color de fondo (si no se pasa, se retrocede al color claro `#FFFFFF`) | `string` | `''` |
| size | Tamaño del lienzo en px (ancho y alto del canvas) | `number \| null` | `120` |
| label | Nombre accesible (si no se pasa, se usa value como respaldo) | `string` | `''` |

## Accesibilidad

El nodo raíz lleva `aria-role="img"` + el nombre accesible `aria-label`; `label` proporciona un nombre personalizado (por ejemplo, «Código QR del sitio oficial de lh-ui»); si no se pasa, `value` sirve de respaldo. El componente no produce eventos.
