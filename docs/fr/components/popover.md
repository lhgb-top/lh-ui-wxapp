# Popover (fenêtre contextuelle)

Au clic / survol d'un élément, une bulle s'ouvre et accueille un contenu plus riche.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-popover__popper" style="position: static; display: inline-block; padding: 10px 14px; background: #fff; border: 1px solid #dcdfe6; border-radius: 4px; box-shadow: 0 2px 8px rgba(0,0,0,0.08);">
      <div class="lh-popover__title" style="font-weight: 600; margin-bottom: 4px;">Titre</div>
      <div class="lh-popover__content">Ceci est un contenu de bulle.</div>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-popover title="Titre" placement="top">
  <lh-button size="small">Ouvrir au clic</lh-button>
  <view slot="content">Ceci est un contenu de bulle.</view>
</lh-popover>
```

Le déclencheur se trouve dans le slot par défaut ; le contenu de la bulle est placé dans le slot
nommé `content`. La couche volante passe par root-portal + une mesure asynchrone sur deux images
(retournement d'orientation + flèche pointant vers le centre du déclencheur).

## Côté / largeur / flèche

```xml
<lh-popover placement="bottom" width="200"></lh-popover>
<lh-popover arrow="{{false}}"></lh-popover>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| placement | Côté d'ouverture (12 côtés de share) | string | `top` |
| trigger | Mode de déclenchement (hover / focus dégradés en clic sur ce terminal) | string | `click` |
| width | Largeur de la couche volante | string / number | — |
| title | Titre | string | — |
| visible | Affiché ou non (contrôlé) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| arrow | Afficher la flèche | boolean | `true` |

## Slots

| Slot | Description |
| --- | --- |
| default | Déclencheur |
| content | Contenu de la bulle |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:visible | Affichage / masquage | `{ value }` |
| show / hide | Affichage / masquage | — |
