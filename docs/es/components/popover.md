# Popover (cuadro emergente)

Al pulsar o hacer hover sobre un elemento aparece un cuadro emergente que acoge contenido más rico.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">Título</div>
      <div class="lh-popover__content">Este es un contenido del cuadro emergente.</div>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-popover title="Título" placement="top">
  <lh-button size="small">Pulsa para abrir</lh-button>
  <view slot="content">Este es un contenido del cuadro emergente.</view>
</lh-popover>
```

El disparador va en el slot por defecto; el contenido del cuadro emergente se coloca en el slot nombrado `content`. La capa emergente usa root-portal + medición asincrónica en dos fotogramas (volteo de orientación + flecha apuntando al centro del disparador).

## Orientación / ancho / flecha

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| placement | Orientación de salida (12 orientaciones de share) | string | `top` |
| trigger | Forma de disparo (hover / focus se degradan a clic en el dispositivo) | string | `click` |
| width | Ancho de la capa emergente | string / number | — |
| title | Título | string | — |
| visible | Si se muestra (controlado) | boolean | `false` |
| disabled | Deshabilitado | boolean | `false` |
| arrow | Mostrar la flecha | boolean | `true` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Disparador |
| content | Contenido del cuadro emergente |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| update:visible | Cambio de visibilidad | `{ value }` |
| show / hide | Visibilidad | — |
