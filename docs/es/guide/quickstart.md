# Inicio rápido

## Una página mínima

`pages/index/index.json`:

```json
{
 "navigationBarTitleText": "Inicio",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml`:

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">Haz clic</lh-button>
</view>
```

`pages/index/index.ts`:

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## Servicios imperativos (message / loading)

Los Mini Programs no pueden montar nodos dinámicamente, por lo que los servicios imperativos usan un **patrón de componente punto de montaje**: basta colocar los componentes host en el wxml de la página (omitirlos no provoca errores, solo dispara un `console.warn` en desarrollo):

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('Guardado')
  },
  onSubmit() {
    showLhLoading({ text: 'Enviando' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## Alineación de nombres de props y eventos

Los nombres de props y eventos de cada componente están alineados uno a uno con las ediciones vue3 / react / uniapp (la fuente de verdad del contrato es `src/core/<component>/types.ts` de `@lh-ui/share`); la migración entre plataformas solo requiere cambiar la sintaxis de la plantilla. Convenciones:

- Los atributos siempre son **kebab-case** (`label-position`, `show-word-limit`), conforme a las convenciones de plantillas del Mini Program
- Los eventos siempre son **bind:&lt;name&gt;** (`bind:click`, `bind:change`, `bind:close`)
- Los atributos booleanos siguen el estilo del Mini Program (`disabled`, `plain`; escribirlos implica true)
