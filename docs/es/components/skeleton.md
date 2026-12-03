# Esqueleto

Muestra gráficos de marcador de posición (líneas de texto / avatar / bloques
personalizados) antes de que los datos estén listos y cambia al contenido real una vez
lo están.

<div class="sim-frame">
  <div style="display: flex; gap: 16px; padding-top: 12px;" class="lh-skeleton">
    <div class="lh-skeleton-item lh-skeleton-item--circle lh-skeleton__avatar"></div>
    <div class="lh-skeleton__content" style="flex: 1;">
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 100%;"></div>
      <div class="lh-skeleton-item lh-skeleton-item--text" style="width: 60%;"></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-skeleton loading="{{loading}}" rows="3"></lh-skeleton>
```

Cuando `loading` es `false` se renderiza el slot por defecto (el contenido real):

```xml
<lh-skeleton loading="{{loading}}" rows="3">
  <view>Contenido real</view>
</lh-skeleton>
```

## Marcador de avatar y animación

```xml
<lh-skeleton loading="{{loading}}" rows="4" avatar></lh-skeleton>
<lh-skeleton loading="{{loading}}" rows="2" animated="{{false}}"></lh-skeleton>
```

## Bloques de marcador independientes

`lh-skeleton-item` se puede ensamblar fuera del contenedor según se necesite (la
anchura / altura se inlinean por tu cuenta):

```xml
<lh-skeleton-item variant="rect" style="width: 120px; height: 64px;"></lh-skeleton-item>
<lh-skeleton-item variant="circle" style="width: 48px; height: 48px;"></lh-skeleton-item>
<lh-skeleton-item variant="text" style="width: 160px;"></lh-skeleton-item>
```

## Skeleton.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| loading | Indica si se muestra el esqueleto (con false se renderiza el slot por defecto) | boolean | `true` |
| rows | Número de líneas de texto (la última línea se acorta automáticamente al 60%) | number | `3` |
| avatar | Muestra el marcador de avatar | boolean | `false` |
| animated | Activa la animación shimmer | boolean | `true` |

## Skeleton-item.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| variant | Forma del bloque de marcador (`text` / `rect` / `circle`) | string | `text` |
| animated | Activa la animación shimmer | boolean | `true` |
