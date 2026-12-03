# Alerta

Muestra información de alerta de forma estática: icono semántico, título,
descripción y operación de cierre opcional.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px; padding-top: 12px;">
    <div class="lh-alert lh-alert--info">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Aviso informativo</div>
        <div class="lh-alert__description">Esto es una alerta de tipo info.</div>
      </div>
    </div>
    <div class="lh-alert lh-alert--success">
      <div class="lh-alert__content">
        <div class="lh-alert__title">Operación correcta</div>
        <div class="lh-alert__description">La operación se ha completado con éxito.</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-alert type="info" title="Aviso informativo" description="Esto es una alerta de tipo info."></lh-alert>
<lh-alert type="success" title="Operación correcta"></lh-alert>
<lh-alert type="warning" title="Aviso de advertencia"></lh-alert>
<lh-alert type="danger" title="Aviso de error"></lh-alert>
```

## Icono y estilo plano

```xml
<lh-alert type="info" show-icon title="Con icono"></lh-alert>
<lh-alert type="success" show-icon plain title="Plano + icono"></lh-alert>
```

## Cerrable

```xml
<lh-alert type="warning" closable title="Alerta cerrable" bind:close="onAlertClose"></lh-alert>
```

Tras pulsar el nodo de cierre, el componente lo oculta internamente y emite el
evento `close`.

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| type | Tipo semántico (`info` / `success` / `warning` / `danger`) | string | `info` |
| title | Título (cuando existe se añade `--with-title`) | string | — |
| closable | Cerrable (renderiza el nodo de cierre) | boolean | `false` |
| show-icon | Muestra el icono semántico | boolean | `false` |
| plain | Estilo plano | boolean | `false` |
| close-label | Texto de accesibilidad del nodo de cierre | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la descripción |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| close | Se emite al pulsar el nodo de cierre (el componente además lo oculta internamente) | — |
