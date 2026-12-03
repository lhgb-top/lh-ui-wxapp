# Barra de progreso

Muestra el progreso de una operación: pista lineal + texto de porcentaje.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 30%; background-color: var(--lh-primary-color);"></div>
      </div>
      <div class="lh-progress__text">30%</div>
    </div>
    <div class="lh-progress">
      <div class="lh-progress__bar" style="height: 6px;">
        <div class="lh-progress__bar-inner" style="width: 100%; background-color: var(--lh-success-color);"></div>
      </div>
      <div class="lh-progress__text">100%</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-progress percentage="30"></lh-progress>
<lh-progress percentage="60"></lh-progress>
<lh-progress percentage="100"></lh-progress>
```

## Estado

```xml
<lh-progress percentage="80" status="success"></lh-progress>
<lh-progress percentage="70" status="warning"></lh-progress>
<lh-progress percentage="50" status="exception"></lh-progress>
```

Cuando `percentage` llega a 100, se considera automáticamente `success`.

## Color y grosor de línea personalizados

```xml
<lh-progress percentage="45" color="#6a8eff"></lh-progress>
<lh-progress percentage="45" stroke-width="12"></lh-progress>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| percentage | Porcentaje de progreso (0-100, limitado automáticamente) | number | `0` |
| type | Tipo (`circle` se degrada a `line` en el dispositivo) | string | `line` |
| status | Estado (`normal` / `success` / `warning` / `exception`) | string | `normal` |
| color | Color de la barra de progreso (cadena; la forma de función no se admite en el dispositivo) | string | — |
| stroke-width | Grosor de la línea (px) | number | `6` |
| width | Ancho del lienzo circle (la forma lineal no lo consume) | number | `126` |
| show-text | Mostrar el texto | boolean | `true` |

::: tip Degradación del extremo
La plantilla del miniprograma no admite SVG: `type="circle"` se degrada a un render lineal (igual que en el extremo de miniprograma de uniapp); el formateo personalizado del texto (`format`) y el color como función (`color`) no se admiten porque el enlace de datos no puede transmitir funciones.
:::
