# Barra de pestañas inferior

Navegación inferior a nivel de aplicación: secuencia de pestañas impulsada por
`items` (icono + texto + insignia / punto), la pestaña activa es controlada
(`model-value`, con clamp fuera de rango). `fixed` por defecto `true` (z-index 1050,
por encima de navbar y por debajo de floating-panel), `placeholder` por defecto
`true` reserva espacio para evitar el colapso, `safe-area-inset-bottom` por
defecto `true` deja margen para el área segura inferior. No integra router: al
cambiar emite `select` + `update:model-value`; quien lo usa debe llamar
`wx.switchTab` en el callback.

> **Diferencias de plataforma (registradas)**: el icono se renderiza como glifo
> iconfont (las plantillas de MP no admiten SVG, mismo criterio que lh-icon); el
> icono de estado activo `activeIcon` por defecto retrocede a `icon`; la
> geometría del marcador de posición se implementa en este lado (vista
> `.lh-tabbar__placeholder`, altura 50px, mismo valor que el token de share
> styles).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>Inicio</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>Descubrir</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>Mensajes</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>Perfil</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (la insignia y el punto están en posición absoluta)</p>

## Uso básico

`items` es la lista de pestañas, `model-value` es el índice activo (controlado,
con clamp fuera de rango):

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Inicio', icon: 'home' },
      { text: 'Descubrir', icon: 'find', activeIcon: 'find-fill' },
      { text: 'Mensajes', icon: 'message', dot: true },
      { text: 'Perfil', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('Cambiado a', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## Insignia y punto

`badge` es la insignia numérica (`>99` muestra `99+`), `dot` es el punto de
notificación; si se pasan ambos, `badge` tiene prioridad:

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Mensajes', icon: 'message', badge: 120 },
    { text: 'Novedades', icon: 'find', dot: true },
  ]}}"
/>
```

## Elemento desactivado

El elemento `disabled` se atenúa y no ejecuta acción al pulsar (no emite
`select`):

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Inicio', icon: 'home' },
    { text: 'Desactivado', icon: 'user', disabled: true },
  ]}}"
/>
```

## Forma no fija

Con `fixed="{{false}}"` se renderiza en el flujo del documento (sin marcador de
posición); `safe-area-inset-bottom` controla el margen del área segura inferior:

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| model-value | Índice de la pestaña activa (controlado, con clamp fuera de rango) | number | `0` |
| items | Lista de pestañas (ver tabla siguiente) | array | `[]` |
| fixed | Fijo en la parte inferior | boolean | `true` |
| placeholder | Con fixed, reserva espacio para evitar el colapso | boolean | `true` |
| safe-area-inset-bottom | Margen del área segura inferior | boolean | `true` |

### Campos de items

| Campo | Descripción | Tipo |
| --- | --- | --- |
| text | Texto de la pestaña | string |
| icon | Nombre del icono (nombre del glifo iconfont) | string |
| activeIcon | Nombre del icono de estado activo (por defecto usa icon) | string |
| dot | Punto de notificación (mutuamente excluyente con badge; badge tiene prioridad) | boolean |
| badge | Insignia numérica (>99 muestra 99+; con true muestra un punto) | number / true |
| disabled | Desactiva el elemento (atenuado, no seleccionable) | boolean |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| select | Cambio de pestaña (no se emite para elementos desactivados ni para la pestaña ya activa) | `{ index, item }` |
| update:model-value | Cambio del índice activo (canal controlado) | `{ value }` |
