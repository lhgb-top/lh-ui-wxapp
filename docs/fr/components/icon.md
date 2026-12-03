# Icône

Les Mini Programs ne supportent pas `<svg>` : les icônes utilisent une **police iconfont** (intégrée en base64, autonome, sans dépendance de fichier de police).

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
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-icon name="check" size="24" color="#3a7afe"></lh-icon>
```

> Avant l'utilisation, importez l'iconfont dans `app.wxss` (l'`@import` WXSS ne résout pas les noms de paquets npm, il faut donc l'importer relativement à `miniprogram_npm` ; voir le [guide d'installation](/fr/guide/installation)) :
> `@import './miniprogram_npm/@lh-ui/wxapp/dist/icon/iconfont.wxss';`

## Taille

Lorsque `size` est un nombre, il est rendu en px (`fontSize`) :

```xml
<lh-icon name="check" size="16"></lh-icon>
<lh-icon name="check" size="24"></lh-icon>
<lh-icon name="check" size="32"></lh-icon>
```

## Couleur

Les couleurs passent par le `style` en ligne (le WXSS n'a pas de sémantique d'héritage de currentColor, la couleur ne peut pas être transmise via une classe) :

```xml
<lh-icon name="check" size="24" color="#00b42a"></lh-icon>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| name | Nom de l'icône (liste `LH_ICON_SVGS_CONST` de share) | string | — |
| size | Taille (nombre en px) | number / string | Hérite de la taille de police |
| color | Couleur (une valeur de couleur CSS) | string | Hérite de la couleur |

## Remarques

La source des icônes se trouve dans `src/core/icon/svgs.ts` de `@lh-ui/share`, compilée en ttf base64 par la tâche `build:iconfont` de ce dépôt ; pour ajouter des icônes, modifiez share puis relancez la compilation.
