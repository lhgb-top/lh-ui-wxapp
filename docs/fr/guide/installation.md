# Installation

## Prérequis

- WeChat DevTools (version Stable recommandée)
- Base Library du Mini Program ≥ 3.5.0

## Installation via npm

Installez à la racine du projet Mini Program (le répertoire contenant `project.config.json`) :

```bash
npm i @lh-ui/wxapp @lh-ui/share
```

Ensuite, dans le menu de WeChat DevTools : **Outils → Build npm** pour générer `miniprogram_npm/`.

## Importer le thème et les icônes

Importez les tokens et l'iconfont dans `app.wxss`. **Note sur le mécanisme de la plateforme** : le `@import` WXSS ne résout pas les noms de paquets npm (la correspondance nom de paquet → `miniprogram_npm` ne s'applique qu'au js/json de `usingComponents`), le wxss doit donc utiliser des chemins relatifs. Puisque `app.wxss` et `miniprogram_npm` se trouvent tous deux dans le miniprogramRoot, on écrit uniformément `./miniprogram_npm/...` :

```css
@import './miniprogram_npm/@lh-ui/wxapp/dist/theme/index.wxss';
@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';
```

> Le runtime `@lh-ui/share` dont dépendent les composants est résolu au format cjs lors de la même étape de Build npm — aucune importation manuelle n'est nécessaire.

## Import de composants à la demande

Déclarez `usingComponents` dans le `.json` de la page ou du composant (à la demande par nature ; les pages inutilisées n'alourdissent pas le bundle) :

```json
{
 "usingComponents": {
   "lh-button": "@lh-ui/wxapp/dist/components/lh-button/lh-button"
 }
}
```

## Configuration globale (optionnelle)

Définissez la taille / le thème / la langue globaux dans `app.ts` (alignés avec le ConfigProvider de chaque plateforme) :

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({ size: 'medium' })
  },
})
```
