# Vacío

Marcador de posición del estado vacío: ilustración de icono + descripción + zona de acciones.

> Diferencias en este lado: la ilustración predeterminada de tinta china (shuimo)
> tiene forma svg y los miniprogramas no soportan `<svg>`, por lo que se degrada a
> una ilustración de icono iconfont; la ilustración personalizada se pasa por la
> prop `image`. La ilustración del slot predeterminado de los lados vue3 / uniapp
> no se soporta, ya que el miniprograma no puede inspeccionar el contenido del slot.

<div class="sim-frame">
  <div class="lh-empty">
    <div class="lh-empty__image">
      <span class="lh-empty__illustration lh-iconfont lh-iconfont--image" style="font-size: 48px; color: #C8C8C8;"></span>
    </div>
    <div class="lh-empty__description">Aquí no hay nada</div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-empty description="Aquí no hay nada"></lh-empty>
```

## Imagen y zona de acciones personalizadas

```xml
<lh-empty image="https://…/empty.png" description="No se encontraron resultados">
  <lh-button slot="actions" size="small" type="primary">Volver al inicio</lh-button>
</lh-empty>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| description | Texto de descripción del estado vacío | string | — |
| image | URL de la imagen personalizada (sustituye la ilustración de icono predeterminada) | string | — |

## Slots

| Slot | Descripción |
| --- | --- |
| actions | Zona de acciones inferior (grupo de botones) |
