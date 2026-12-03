# Fil d'Ariane

Affiche le chemin de la page actuelle et permet de revenir rapidement à
n'importe quel niveau précédent.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-breadcrumb">
    <div class="lh-breadcrumb__list">
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Accueil</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--link"><span class="lh-breadcrumb__link">Composants</span><span class="lh-breadcrumb__separator">/</span></div>
      <div class="lh-breadcrumb__item lh-breadcrumb__item--last"><span class="lh-breadcrumb__text">Fil d'Ariane</span></div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-breadcrumb separator="/">
  <lh-breadcrumb-item to="/pages/index/index">Accueil</lh-breadcrumb-item>
  <lh-breadcrumb-item to="/pages/tabs/tabs">Composants</lh-breadcrumb-item>
  <lh-breadcrumb-item>Fil d'Ariane</lh-breadcrumb-item>
</lh-breadcrumb>
```

Lorsque `to` est non vide et que l'élément n'est pas le dernier, il est rendu
sous forme de lien cliquable ; le clic passe par `wx.navigateTo`.

## Réduction

`max-items` contrôle le nombre maximal d'éléments affichés (au-delà, les
éléments intermédiaires sont réduits et un bouton de points de suspension
s'affiche ; un clic les déplie) :

```xml
<lh-breadcrumb max-items="4">
  <lh-breadcrumb-item>Niveau 1</lh-breadcrumb-item>
  ...
  <lh-breadcrumb-item>Niveau 6 (actuel)</lh-breadcrumb-item>
</lh-breadcrumb>
```

## Breadcrumb.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| separator | Séparateur | string | `/` |
| max-items | Nombre maximal d'éléments affichés (`< 2` → pas de repli) | number | `0` |

## Breadcrumb-item.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| to | Chemin de la page cible (commence par `/` ; rendu en lien si non dernier) | string | — |

## Breadcrumb-item.slots

| Slot | Description |
| --- | --- |
| default | Contenu de l'élément |
