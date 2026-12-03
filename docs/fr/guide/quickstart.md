# Démarrage rapide

## Une page minimale

`pages/index/index.json` :

```json
{
 "navigationBarTitleText": "Accueil",
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

`pages/index/index.wxml` :

```xml
<view style="padding: 16px;">
  <lh-button type="primary" bind:click="onTap">Cliquez</lh-button>
</view>
```

`pages/index/index.ts` :

```ts
Page({
  onTap() {
    wx.showToast({ title: 'clicked', icon: 'none' })
  },
})
```

## Services impératifs (message / loading)

Les Mini Programs ne peuvent pas monter de nœuds dynamiquement ; les services impératifs utilisent donc un **modèle de composant point de montage** : il suffit de placer les composants host dans le wxml de la page (les omettre ne provoque pas d'erreur, seul un `console.warn` en développement est déclenché) :

```xml
<lh-message-host />
<lh-loading-host />
```

```ts
import { openLhMessage } from '@lh-ui/wxapp'
import { closeLhLoading, showLhLoading } from '@lh-ui/wxapp'

Page({
  onSave() {
    openLhMessage.success('Enregistré')
  },
  onSubmit() {
    showLhLoading({ text: 'Envoi en cours' })
    setTimeout(() => closeLhLoading(), 1500)
  },
})
```

## Alignement des noms de props et d'événements

Les noms de props et d'événements de chaque composant sont alignés un à un avec les éditions vue3 / react / uniapp (la source de vérité du contrat est `@lh-ui/share`'s `src/core/<component>/types.ts`) ; la migration entre plateformes ne nécessite que de changer la syntaxe du template. Conventions :

- Les attributs sont toujours en **kebab-case** (`label-position`, `show-word-limit`), conformément aux conventions des templates Mini Program
- Les événements sont toujours **bind:&lt;name&gt;** (`bind:click`, `bind:change`, `bind:close`)
- Les attributs booléens suivent le style Mini Program (`disabled`, `plain` : les écrire vaut true)
