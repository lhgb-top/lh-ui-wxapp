# Instalación

## Requisitos previos

- WeChat DevTools (se recomienda la versión Stable)
- Base Library del Mini Programa ≥ 3.5.0

## Instalación mediante npm

Instala en la raíz del proyecto del Mini Programa (el directorio que contiene `project.config.json`):

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

Luego, en el menú de WeChat DevTools: **Herramientas → Build npm** para generar `miniprogram_npm/`.

## Importar el tema y los iconos

Importa los tokens y el iconfont en `app.wxss`. **Nota sobre la mecánica de la plataforma**: el `@import` de WXSS no resuelve nombres de paquetes npm (la asignación nombre de paquete → `miniprogram_npm` solo se aplica al js/json de `usingComponents`), por lo que el wxss debe usar rutas relativas. Como `app.wxss` y `miniprogram_npm` están ambos en el miniprogramRoot, se escriben de forma uniforme como `./miniprogram_npm/...`:

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> El runtime de `@lh-ui/share` del que dependen los componentes se resuelve en formato cjs durante la misma pasada de Build npm; no es necesario importarlo manualmente.

## Importación de componentes bajo demanda

Declara `usingComponents` en el `.json` de la página o del componente (es bajo demanda por naturaleza; las páginas no usadas no aumentan el paquete):

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## Configuración global (opcional)

Establece el tamaño / tema / idioma global en `app.ts` (alineado con el ConfigProvider de cada plataforma):

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
