# Firma

Lienzo de firma: el trazo del lápiz se alisa en tiempo real con curvas de Bézier
cuadráticas (dibujo incremental) y se soportan deshacer, borrar, goma de borrar y
exportación a imagen temporal; da servicio a escenarios como firmas manuscritas en
formularios o acuses de recibo. Forma canvas 2d; el trazo lo impulsan las funciones
puras de share core/signature.

> **Diferencias de plataforma (registradas)**: en este lado se usa la **forma canvas
> 2d**: el mini programa solo dispone de eventos touch (no hay pointer),
> `touches[0].clientX/Y` son coordenadas de la ventanilla y la capa del componente resta
> primero el desplazamiento de diseño del lienzo para reducir al sistema de coordenadas
> del lienzo (ctx ya aplica scale según dpr; la conversión a píxeles físicos la asume
> ctx.scale, mismo criterio que lh-chart / lh-qrcode); wxml no puede llamar a funciones,
> de modo que la altura del lienzo / el estado vacío / la etiqueta de accesibilidad los
> precalcula la capa de lógica `createLhSignatureViewState` y los pasa directamente a la
> plantilla. **Comportamiento de exportación**: canvas 2d no tiene `toDataURL` síncrono;
> el `toDataURL(type?, quality?)` del dispositivo exporta de forma asíncrona mediante
> `wx.canvasToTempFilePath` y el resultado se devuelve a través del evento `export`
> como `{ url, tempFilePath }` (ante un fallo se avisa, sin lanzar error).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="position: relative; width: 100%; height: 160px; border: 1px solid #C9CDD4; border-radius: 4px; background: #FFFFFF; overflow: hidden;">
      <div style="position: absolute; left: 12%; right: 12%; top: 60%; border-top: 1px dashed #E5E6EB;"></div>
      <div style="position: absolute; left: 14%; top: 34%; width: 30%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-8deg);"></div>
      <div style="position: absolute; left: 38%; top: 38%; width: 22%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(6deg);"></div>
      <div style="position: absolute; left: 58%; top: 30%; width: 18%; height: 2px; border-radius: 2px; background: #1D2129; transform: rotate(-14deg);"></div>
      <div style="position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; color: #86909C; font-size: 14px;">
        Firma aquí
      </div>
    </div>
    <div style="display: flex; gap: 8px; margin-top: 8px;">
      <span style="font-size: 12px; color: #4E5969;">Grosor de línea 3 · altura 200 · línea auxiliar</span>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la figura superior es solo esquemática)</p>

## Uso básico

El grosor de línea por defecto es 3 y la altura del lienzo 200 (la anchura es el 100%
que determina el contenedor padre). Los métodos del componente se invocan a través de
`selectComponent`: `undo()` deshace, `clear()` borra, `isEmpty()` comprueba si está
vacío, `toDataURL(type?, quality?)` exporta:

```xml
<lh-signature id="sig"></lh-signature>
```

```ts
const sig = this.selectComponent('#sig')
sig.undo()                      // Deshace el último trazo
sig.clear()                     // Borra el lienzo
sig.isEmpty()                   // ¿Está vacío?
sig.toDataURL('image/png', 1)   // Exportación asíncrona → bind:export recibe el url
```

## Línea auxiliar

`guideline` activa la línea discontinua de referencia (situada en los 2/3 inferiores
del lienzo, alineada con la costumbre de las firmas chinas):

```xml
<lh-signature guideline />
```

## Color del trazo / grosor de línea / color de fondo personalizados

El canvas no puede consumir los tokens `var(--lh-*)`; si no se pasan, se retrocede a
una paleta de colores literales del mismo origen que los tokens de share styles (trazo
`#1D2129`, fondo `#FFFFFF`):

```xml
<lh-signature pen-color="#B87800" line-width="{{ 5 }}" background-color="#F5F0E8" />
```

## Altura

`height` es la altura del lienzo en px (200 por defecto; los valores no válidos
retroceden a 200):

```xml
<lh-signature height="{{ 120 }}" />
```

## Goma de borrar

`eraser` activa el modo de borrado: los trazos posteriores se componen con
`destination-out` y borran los trazos existentes bajo la ruta (undo y el redibujado se
reproducen según el modo de composición):

```xml
<lh-signature eraser />
```

## Deshabilitado

`disabled` deshabilita el dibujo (se añade el modificador `--disabled`; no responde al
tacto):

```xml
<lh-signature disabled />
```

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| `start` | Caída del lápiz (touchstart) | `{ point: { x, y } }` (coordenadas del lienzo) |
| `signing` | Trazo en curso (touchmove) | `{ point: { x, y } }` |
| `end` | Levantamiento del lápiz (touchend) | `{ point: { x, y } }` (el punto más reciente) |
| `export` | Exportación con `toDataURL` completada | `{ url, tempFilePath }` |

```xml
<lh-signature bind:start="onStart" bind:signing="onSigning" bind:end="onEnd" bind:export="onExport" />
```

## Métodos

| Método | Descripción | Retorno |
| --- | --- | --- |
| `toDataURL(type?, quality?)` | Exporta una imagen temporal (asíncrono; el resultado se devuelve mediante el evento `export`; type admite `image/png` / `image/jpeg`) | `void` |
| `clear()` | Borra el lienzo | `void` |
| `undo()` | Deshace el último trazo (con una instantánea vacía no hace nada) | `void` |
| `isEmpty()` | Indica si el lienzo está vacío | `boolean` |

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| pen-color | Color del trazo (si no se pasa, retrocede al color oscuro `#1D2129`) | `string` | `''` |
| line-width | Grosor de línea (los valores no válidos retroceden a 3) | `number \| null` | `3` |
| background-color | Color de fondo (si no se pasa, retrocede al color claro `#FFFFFF`) | `string` | `''` |
| disabled | Deshabilita el dibujo | `boolean` | `false` |
| guideline | Línea de referencia auxiliar | `boolean` | `false` |
| height | Altura del lienzo en px (los valores no válidos retroceden a 200) | `number \| null` | `200` |
| eraser | Modo goma de borrar | `boolean` | `false` |

## Accesibilidad

El nodo raíz lleva `aria-role="img"` + `aria-label="签名"`; el marcador de estado vacío
es `lh-signature__placeholder` (muestra «Firma aquí» cuando no hay trazo). El componente
es de estado interno y no tiene un prop controlado: el trazo lo impulsa íntegramente el
tacto.
