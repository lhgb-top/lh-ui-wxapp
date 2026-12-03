# Barra de navegación superior

Navegación superior a nivel de aplicación: título central + acciones a izquierda / derecha (texto e icono pueden mostrarse a la vez). Con `fixed` en la parte superior, se reserva automáticamente un marcador para evitar el colapso (altura del marcador 44px, igual al token de styles). Los eventos `left-click` / `right-click` los lanza el `catchtap` interno; el consumidor ejecuta en la callback la acción de navegación que estime oportuna, por ejemplo `wx.navigateBack`.

> **Diferencia de plataforma (registrada)**: la geometría de fixed y del marcador la implementa este extremo (clase modificadora `--fixed` de share styles + vista marcadora `.lh-navbar__placeholder`); placeholder sigue por defecto a fixed (normalización de share `resolveNavbarProps`).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: center; height: 44px; padding: 0 16px; border-bottom: 1px solid #C9CDD4; background: #FFFFFF;">
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span class="lh-iconfont lh-iconfont--arrow-left" style="font-size: 20px;"></span>
        <span>Volver</span>
      </div>
      <div style="flex: 1; text-align: center; font-size: 16px; font-weight: 500; color: #1F1F1F; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">Biblioteca de componentes lh-ui</div>
      <div style="display: flex; align-items: center; gap: 4px; min-width: 0; color: #5A5A5A; font-size: 14px;">
        <span>Ajustes</span>
        <span class="lh-iconfont lh-iconfont--setting" style="font-size: 20px;"></span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

`title` es el título central; basta con que cualquiera de `left-text` / `left-icon` o `right-text` / `right-icon` no esté vacío para que se renderice el área de acción correspondiente:

```xml
<lh-navbar title="Biblioteca de componentes lh-ui" left-text="Volver" left-icon="arrow-left" />
```

## Eventos de las acciones izquierda / derecha

El área de acción lanza `left-click` / `right-click` mediante `catchtap` (detail vacío):

```xml
<lh-navbar
  title="Detalles"
  left-text="Volver"
  right-icon="setting"
  bind:left-click="onBack"
  bind:right-click="onSetting"
/>
```

```ts
Page({
  onBack() {
    wx.navigateBack({ delta: 1 })
  },
  onSetting() {
    wx.navigateTo({ url: '/pages/setting/setting' })
  },
})
```

## Fijado arriba y marcador

`fixed` fija la barra arriba (z-index 1000, por debajo de floating-panel y de la pila de capas emergentes); `placeholder` sigue por defecto a `fixed` (marcador para evitar el colapso); con `placeholder="{{false}}"` explícito no se reserva marcador (gestiona el diseño por tu cuenta):

```xml
<lh-navbar title="Fijado arriba" fixed="{{true}}" />
<!-- Equivale a -->
<lh-navbar title="Fijado arriba" fixed="{{true}}" placeholder="{{true}}" />
```

## Línea separadora inferior

`bordered` por defecto es `true` (línea separadora inferior); con `bordered="{{false}}"` se desactiva:

```xml
<lh-navbar title="Sin separador" bordered="{{false}}" />
```

## Slot de título personalizado

Si no se pasa `title`, el slot por defecto acoge el contenido del área de título:

```xml
<lh-navbar left-icon="arrow-left">
  <view style="display: flex; align-items: center; gap: 4px;">
    <text>Título personalizado</text>
  </view>
</lh-navbar>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título central | string | `''` |
| left-text | Texto del botón izquierdo (puede coexistir con left-icon) | string | `''` |
| left-icon | Nombre del icono izquierdo (nombre del glifo iconfont) | string | `''` |
| right-text | Texto del botón derecho (puede coexistir con right-icon) | string | `''` |
| right-icon | Nombre del icono derecho (nombre del glifo iconfont) | string | `''` |
| bordered | Línea separadora inferior | boolean | `true` |
| fixed | Fijar arriba | boolean | `false` |
| placeholder | Marcador con fixed para evitar el colapso (por defecto sigue a fixed) | boolean | — |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Área de título (surte efecto cuando no se pasa title) |

## Events

| Evento | Descripción | Parámetros de callback |
| --- | --- | --- |
| left-click | Clic en la acción izquierda (render controlado por la barrera showLeft) | — |
| right-click | Clic en la acción derecha (render controlado por la barrera showRight) | — |
