# Icono

El miniprograma no soporta `<svg>`: los iconos usan una **fuente iconfont**
(incrustada en base64, autónoma y sin dependencia de archivos de fuente).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;">
    <text class="lh-iconfont lh-iconfont--check" style="font-size: 24px; color: #00b42a;"></text>
    <text class="lh-iconfont lh-iconfont--warning" style="font-size: 24px; color: #C4A35A;"></text>
    <text class="lh-iconfont lh-iconfont--error" style="font-size: 24px; color: #B23A3A;"></text>
    <text class="lh-iconfont lh-iconfont--info" style="font-size: 24px; color: #7A7A7A;"></text>
    <text class="lh-iconfont lh-iconfont--star" style="font-size: 24px;"></text>
    <text class="lh-iconfont lh-iconfont--search" style="font-size: 24px;"></text>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Antes de usarla, importa el iconfont en `app.wxss` (el `@import` de WXSS no
> resuelve nombres de paquetes npm, por lo que debe importarse relativamente a
> `miniprogram_npm`; consulta la [documentación de instalación](/es/guide/installation)):
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## Tamaño

Cuando `size` es un número, se renderiza en px (`fontSize`):

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Color

El color se aplica mediante el `style` en línea (WXSS no tiene la semántica de
herencia de currentColor, por lo que no se puede pasar el color por class):

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| name | Nombre del icono (lista `LH_ICON_SVGS_CONST` de share) | string | — |
| size | Tamaño (px numérico) | number / string | Hereda el tamaño de fuente |
| color | Color (valor de color CSS) | string | Hereda el color |

## Notas

El origen de los iconos está en `src/core/icon/svgs.ts` de `@lh-ui/share`, y el
`build:iconfont` de este repositorio lo compila a un ttf en base64; para añadir
iconos, modifica share y vuelve a ejecutar la construcción.
