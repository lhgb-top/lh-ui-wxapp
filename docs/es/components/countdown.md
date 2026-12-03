# Cuenta regresiva

Cuenta regresiva en tiempo real: impulsada por la diferencia respecto al reloj de pared (sin deriva al cambiar a segundo plano), admite el modo controlado de visualización directa y el modo no controlado de marcha propia, con los tokens de formato `DD / HH / mm / ss / S`. La lógica pura consume `@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Visualización controlada

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // callback al llegar a cero
  },
})
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Milisegundos restantes (visualización controlada: el componente no se autoimpulsa) | `number` | — |
| time | Duración total en ms no controlada (auto-start inicia la marcha propia tras el montaje) | `number` | — |
| format | Cadena de formato (tokens `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Comienza automáticamente tras el montaje en el modo no controlado | `boolean` | `true` |
| millisecond | Refresco fotograma a fotograma (se recomienda activarlo cuando se muestra el dígito de los milisegundos) | `boolean` | `false` |
| disabled | Deshabilitado (se atenúa y se detiene el conteo) | `boolean` | `false` |
| aria-label | Nombre de accesibilidad (si no se pasa, se toma el texto con formato) | `string` | — |

## Eventos

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| change | Cambio de los milisegundos restantes (callback de cada paso en el modo no controlado) | `{ value }` |
| finish | La cuenta regresiva llega a cero | — |

## Accesibilidad

- El elemento raíz usa `aria-role="timer"`; el nombre accesible se toma de `aria-label` o del texto con formato
