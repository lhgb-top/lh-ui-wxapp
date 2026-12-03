# Panel flotante

Panel flotante inferior: la altura se ajusta a niveles de anclaje; la manija de la
cabecera (o la zona de contenido al completo) se arrastra siguiendo el dedo y, al
soltar, se ajusta al nivel más cercano. Da servicio a escenarios como paneles de
filtrado, información complementaria de detalle y acciones inferiores.

> **Diferencias de plataforma (registradas)**: el `position: fixed` del nodo raíz
> lo proporcionan los estilos compartidos `.lh-floating-panel` (bottom: 0,
> left/right: 0); la altura se carga en el style en línea (los px del nivel de
> anclaje); durante el arrastre se añade `--dragging` para desactivar la
> transición de altura y que el panel siga el dedo (la transición de los estilos
> compartidos se activa y desactiva desde el estado de arrastre gobernado por JS).
> El miniprograma solo tiene eventos touch (sin pointer); `touches[0].clientY` se
> convierte en altura del panel mediante `computeDragHeight` de share; wxml no
> puede invocar funciones, por lo que las alturas de los niveles, los nombres de
> clase y las etiquetas de accesibilidad los precalcula la capa lógica
> `createLhFloatingPanelViewState` y los pasa directamente a la plantilla. La
> altura de la ventana se toma de `wx.getWindowInfo().windowHeight` (con
> `getSystemInfoSync` como respaldo). Prioridad controlada: un cambio en
> `model-value` recalcula la altura del panel.

<div class="sim-frame">
  <div style="position: relative; height: 220px; overflow: hidden; border: 1px solid #E5E0D8; border-radius: 4px; background: #F7F8FA;">
    <div style="position: absolute; left: 10px; top: 12px; font-size: 12px; color: #86909C;">Contenido de la página</div>
    <div style="position: absolute; left: 0; right: 0; bottom: 0; height: 96px; background: #FFFFFF; border-top: 1px solid #C9CDD4; border-radius: 4px 4px 0 0; box-shadow: 0 2px 10px rgba(0,0,0,0.08);">
      <div style="display: flex; align-items: center; justify-content: center; height: 28px;">
        <div style="width: 40px; height: 4px; border-radius: 2px; background: #E5E6EB;"></div>
      </div>
      <div style="padding: 0 16px; font-size: 13px; color: #4E5969;">
        <div>Nivel 0 · altura 60px (anclas predeterminadas [60, '40%'])</div>
        <div style="margin-top: 4px; font-size: 12px; color: #86909C;">Arrastra hacia arriba para subir · hacia abajo para bajar · suelta para ajustar al nivel más cercano</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la figura es solo esquemática)</p>

## Uso básico

Anclas predeterminadas `[60, '40%']` (el 40% se convierte a px según la altura de
la ventana); `model-value` controla el nivel de anclaje actual (controlado, 0 por
defecto). Arrastra la manija de la cabecera para que el panel siga el dedo; al
soltar, se ajusta al nivel más cercano y emite `change` / `heightChange`:

```xml
<lh-floating-panel model-value="{{ index }}" bind:change="onChange" bind:heightChange="onHeightChange">
  <view>Contenido</view>
</lh-floating-panel>
```

## Anclas personalizadas

`anchors` es un array de px numéricos o de cadenas `'porcentaje'` (convertidas
según la altura de la ventana), ordenado de forma ascendente y sin duplicados;
un array vacío revierte al predeterminado `[60, '40%']`:

```xml
<lh-floating-panel anchors="{{ [100, 200, '60%'] }}" />
```

## Slots

`default` es el contenido del panel; `header` sustituye la manija predeterminada
(si no se pasa, se renderiza `lh-floating-panel__handle`):

```xml
<lh-floating-panel>
  <view slot="header">Arrastra aquí</view>
  <view>Contenido</view>
</lh-floating-panel>
```

## Arrastrar solo la cabecera

Con `content-draggable=false`, la zona de contenido es un contenedor de scroll
puro y el arrastre se limita a la manija de la cabecera:

```xml
<lh-floating-panel content-draggable="{{ false }}" />
```

## Área segura y desactivación

`safe-area-inset-bottom` (true por defecto) añade el relleno inferior
`--safe-area`; `disabled` desactiva el arrastre (el panel se fija en el nivel
actual):

```xml
<lh-floating-panel safe-area-inset-bottom="{{ false }}" disabled />
```

## Events

| Evento | Descripción | detail |
| --- | --- | --- |
| `update:model-value` | Reescribe el nivel controlado tras el ajuste al soltar | `{ value: index }` |
| `change` | Cambio del nivel de anclaje (producido al soltar) | `{ index }` |
| `heightChange` | Cambio de la altura del panel (producido al soltar) | `{ height }` |

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| anchors | Array de alturas de anclaje (px numéricos o 'porcentaje'; un array vacío revierte al predeterminado `[60, '40%']`) | `Array<number \| string>` | `[]` |
| model-value | Índice del nivel de anclaje actual (controlado, con clamp fuera de rango) | `number \| null` | `0` |
| content-draggable | La zona de contenido se puede arrastrar (si es false, solo la cabecera) | `boolean` | `true` |
| safe-area-inset-bottom | Relleno del área segura inferior | `boolean` | `true` |
| disabled | Desactiva el arrastre | `boolean` | `false` |

## Accesibilidad

El nodo raíz lleva `aria-role="region"` + `aria-label` (reserva: `Panel flotante, nivel i / N`).
