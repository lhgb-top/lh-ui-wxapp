# Menu de navigation

Liste de menus offrant la navigation entre les pages et les fonctionnalités.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-menu lh-menu--vertical">
    <div class="lh-menu-item">Espace de travail</div>
    <div class="lh-sub-menu lh-sub-menu--opened">
      <div class="lh-sub-menu__title"><text>Bibliothèque de composants</text><text class="lh-sub-menu__arrow">▾</text></div>
    </div>
    <div class="lh-menu-item lh-menu-item--active">Lot de navigation</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base (vertical en ligne)

```xml
<lh-menu model-value="{{active}}" default-openeds="{{openeds}}" bind:select="onSelect">
  <lh-menu-item index="1-1">Espace de travail</lh-menu-item>
  <lh-sub-menu index="1" title="Bibliothèque de composants">
    <lh-menu-item index="1-2">Composants de base</lh-menu-item>
    <lh-menu-item index="1-3">Affichage des données</lh-menu-item>
  </lh-sub-menu>
  <lh-menu-item index="2-1">Lot de navigation</lh-menu-item>
</lh-menu>
```

## Horizontal (panneau volant)

```xml
<lh-menu mode="horizontal" model-value="home" bind:select="onSelect">
  <lh-menu-item index="home">Accueil</lh-menu-item>
  <lh-sub-menu index="components" title="Composants">
    <lh-menu-item index="button">Button</lh-menu-item>
  </lh-sub-menu>
</lh-menu>
```

En mode horizontal / replié, les sous-menus sont portés par `lh-root-portal` sous forme de panneau
volant (mesure asynchrone sur deux images, alignée sur computePosition de share) ; un masque
transparent intra-page gère la fermeture lors d'un clic à l'extérieur.

## Menu.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Index de l'élément actif (contrôlé, renvoyé via `bind:update:model-value`) | string | — |
| mode | Mode (`horizontal` / `vertical`) | string | `vertical` |
| collapse | Repli (les sous-menus deviennent des panneaux volants) | boolean | `false` |
| default-openeds | Liste des index des sous-menus ouverts par défaut | string[] | `[]` |
| openeds | Liste d'ouverture contrôlée (active si non vide) | string[] | `[]` |
| unique-opened | Garder un seul sous-menu ouvert à la fois | boolean | `false` |

## Menu-item / Sub-menu.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Identifiant unique (requis) | string | — |
| title | Titre (sub-menu) | string | — |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Changement de l'élément actif | `{ value }` |
| select | Élément sélectionné | `{ index, indexPath }` |
| update:openeds | Changement de la liste d'ouverture (mode contrôlé) | `{ value }` |
| open / close | Déploiement / repli du sous-menu | `{ index, indexPath }` |

::: tip Notes de plateforme
Les sous-menus imbriqués (un sub-menu à l'intérieur d'un sub-menu) ne sont pas pris en charge
pour le moment : les relations d'une Mini Program ne peuvent pas déclarer à la fois parent et
child pour une même cible. Le déploiement au survol n'existe que sur H5 ; sur ce terminal, tout
se fait par clic.
:::
