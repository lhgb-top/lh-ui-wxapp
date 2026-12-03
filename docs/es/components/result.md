# Resultado

Página de retroalimentación de resultado: icono de estado + título + subtítulo + área
adicional (el slot por defecto); los nombres de clase y los iconos por defecto pasan
todos por funciones puras de share core (fuentes únicas `getResultClassNames` /
`getResultIconName`).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-result lh-result--success">
      <span class="lh-result__icon lh-iconfont lh-iconfont--check" style="font-size: 40px;">✔</span>
      <div class="lh-result__title">Enviado con éxito</div>
      <div class="lh-result__subtitle">Tu solicitud se ha enviado; se estima su revisión en un plazo de 3 días laborables</div>
    </div>
    <div class="lh-result lh-result--error">
      <span class="lh-result__icon lh-iconfont lh-iconfont--error" style="font-size: 40px;">✕</span>
      <div class="lh-result__title">Error en el envío</div>
      <div class="lh-result__subtitle">Anomalía de red; inténtalo de nuevo más tarde</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-result
  status="success"
  title="Enviado con éxito"
  sub-title="Tu solicitud se ha enviado; se estima su revisión en un plazo de 3 días laborables"
>
  <lh-button type="primary" bind:click="onBack">Volver a la página de inicio</lh-button>
</lh-result>
```

## Los cuatro estados

```xml
<lh-result status="success" title="Correcto"></lh-result>
<lh-result status="warning" title="Atención"></lh-result>
<lh-result status="info" title="Aviso"></lh-result>
<lh-result status="error" title="Error"></lh-result>
```

Si no se pasa `icon`, se retrocede al icono por defecto según el estado (check / warning /
error / info; fuente única: `getResultIconName` de share).

## Icono personalizado

`icon` recibe el nombre del glifo dentro de icon-map (la cadena vacía = sin icono):

```xml
<lh-result status="info" icon="warning" icon-size="{{48}}" title="Icono personalizado"></lh-result>
<lh-result status="success" icon="" title="Sin icono"></lh-result>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| status | Estado `success` / `warning` / `info` / `error` | string | `info` |
| icon | Nombre de icono personalizado (glifo dentro de icon-map; la cadena vacía = sin icono) | string | — |
| icon-size | Tamaño de fuente del icono (px) | number | `64` |
| title | Título | string | `''` |
| sub-title | Subtítulo | string | `''` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Área adicional (botones de acción, etc.) |

## Degradación en el dispositivo

- Los iconos solo admiten glifos iconfont (el subconjunto del conjunto de iconos de
  share disponible en MP); un `icon` personalizado debe ser un nombre de glifo dentro de
  icon-map; de lo contrario se renderiza como glifo vacío.
- No se incorporan atributos aria (el MP carece de canal de atributos de accesibilidad).
