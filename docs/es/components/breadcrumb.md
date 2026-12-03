# Ruta de navegación (breadcrumb)

Muestra la ruta de la página actual y permite volver rápidamente a cualquier
nivel anterior.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Inicio</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Componentes</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">Breadcrumb</span></div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">Inicio</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">Componentes</lh-breadcrumb-item>
  <lh-breadcrumb-item>Breadcrumb</lh-breadcrumb-item>
</lh-breadcrumb>
```

Cuando `to` no está vacío y no es el último elemento, se renderiza como un
enlace clicable; la pulsación utiliza `wx.navigateTo`.

## Plegado

`max-items` controla el número máximo de elementos mostrados (cuando se
supera, los elementos intermedios se pliegan y se muestra un botón con puntos
suspensivos que los expande al pulsarlo):

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>Nivel uno</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>Sexto nivel (actual)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| separator | Separador | string | `/` |
| max-items | Número máximo de elementos mostrados (con `< 2` no se pliega) | number | `0` |

## Breadcrumb-item.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| to | Ruta de la página de destino (comienza con `/`; si no es el último elemento, se renderiza como enlace) | string | — |

## Breadcrumb-item.slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del elemento |
