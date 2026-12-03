# Notification notificación

Recordatorios de notificación globales, flotantes en las cuatro esquinas de la página.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">Guardado correctamente</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

Coloca un componente punto de montaje en la página para usar el servicio imperativo:

```xml
<!-- Uno en el wxml de la página es suficiente -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'Notificación del sistema',
  content: 'Este es un mensaje de notificación',
  type: 'info',
})
// Cerrar antes de tiempo
handle.close()
```

## Métodos semánticos abreviados

```ts
openLhNotification.success('Guardado correctamente')
openLhNotification.info('Título informativo')
openLhNotification.warning('El espacio de almacenamiento está a punto de agotarse')
openLhNotification.danger('Sincronización fallida')
// error requiere pasar type directamente (alineado con uniapp)
openLhNotification({ title: 'Error', type: 'error' })
```

## Posición y persistencia

```ts
openLhNotification({ title: 'Abajo a la izquierda', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

Cuatro posiciones de esquina: `top-right` (por defecto) / `top-left` / `bottom-right` / `bottom-left`; `duration: 0` nunca se cierra automáticamente y solo puede cerrarse manualmente.

## Configuración global

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | Descripción | Tipo | Por defecto |
| --- | --- | --- | --- |
| title | Título (obligatorio) | string | — |
| content | Contenido | string | — |
| type | Tipo semántico | string | `info` |
| duration | Tiempo de auto-cierre (0 = nunca) | number | Configuración global (por defecto `4500`) |
| position | Posición | string | `top-right` |
| show-close | Muestra el botón de cierre | boolean | `true` |
| onClick | Callback de clic (al hacer clic en la tarjeta solo se dispara el callback; no se cierra) | function | — |
| onClose | Callback de cierre | function | — |

::: tip Mecanismo de la plataforma
Alineado con los servicios imperativos message / loading de este repositorio: store a nivel de módulo +
pub-sub con conjunto de listeners; el temporizador de auto-cierre vive en la instancia host y se limpia
al desvincular (para que setData y los callbacks no permanezcan tras salir de la página). Si no hay
host montado, las llamadas del servicio emiten una advertencia en tiempo de desarrollo.
:::
