# Tooltip (información sobre herramientas)

Muestra un texto de ayuda emergente al pulsar o mantener pulsado el elemento
objetivo.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-tooltip__popper lh-tooltip__popper--dark" style="position: static; display: inline-block; padding: 6px 10px; background: #303133; color: #fff; border-radius: 4px; font-size: 12px;">
      <span class="lh-tooltip__content">Este es un texto de ayuda</span>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-tooltip content="Este es un texto de ayuda" placement="top">
  <lh-button size="small">Sugerencia superior</lh-button>
</lh-tooltip>
```

El clic y la mantención pulsada pasan por el mismo guardián de mostrar / ocultar;
la raíz del disparador se fija como inline-block y se contrae al ancho del
contenido.

## Ancho máximo

```xml
<lh-tooltip content="Si el texto es largo, se comprime y salta de línea mediante max-width." max-width="160"></lh-tooltip>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| content | Texto | string | — |
| placement | Posición de la aparición (12 posiciones de share) | string | `top` |
| trigger | Modo de disparo (en el lado de la plataforma: clic / mantención pulsada; hover se degrada a clic) | string | `click` |
| max-width | Ancho máximo | string / number | — |
| disabled | Desactivado | boolean | `false` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| visible-change | Cambio de visibilidad (un único evento, no dividido en show / hide) | `{ visible }` |

::: tip Degradación en el dispositivo
effect se fija en dark (igual que en el lado de uniapp); el retardo de mostrar /
ocultar solo es efectivo en hover / focus de H5; el clic responde de inmediato.
:::
