# Carte

Conteneur carte agrégeant de l'information : titre, squelette de chargement et
état de clic.

<div class="sim-frame">
  <div class="lh-card lh-card--shadow-always">
    <div class="lh-card__header">
      <span class="lh-card__title">Carnet de paysages</span>
    </div>
    <div class="lh-card__body" style="font-size: 13px;">Brève comme une éphémère entre ciel et terre, infime comme un grain dans l'immense océan.</div>
    <div class="lh-card__footer"></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-card title="Carnet de paysages">
  <text>Brève comme une éphémère entre ciel et terre, infime comme un grain dans l'immense océan.</text>
</lh-card>
```

## Cliquable et slot footer

```xml
<lh-card title="Carte cliquable" clickable bind:click="onCardTap">
  <text>Un appui sur l'ensemble de la carte déclenche l'événement click.</text>
  <view slot="footer" style="display:flex;justify-content:flex-end;">
    <lh-tag size="small">slot footer</lh-tag>
  </view>
</lh-card>
```

```ts
Page({
  onCardTap() {
    console.log('card tapped')
  },
})
```

## État de chargement

En `loading`, la zone de contenu est occupée par un squelette de trois lignes
(animation de balayage lumineux issue de la source de styles share) :

```xml
<lh-card title="Chargement" loading></lh-card>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre de la carte (le slot nommé header permet d'ajouter du contenu supplémentaire) | string | — |
| shadow | Moment d'affichage de l'ombre (always / hover / never ; le mini-programme est sans hover, le palier hover est rendu en always) | string | `always` |
| clickable | Toute la carte est cliquable (émet click au clic) | boolean | `false` |
| loading | État de chargement : la zone de contenu est occupée par un squelette | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la carte |
| extra | Zone supplémentaire à droite de la ligne de titre (à utiliser conjointement avec title) |
| footer | Zone d'actions en bas de la carte |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:click | Clic sur l'ensemble de la carte (déclenché uniquement lorsque clickable est activé) | — |

## Dégradations sur l'app

- Le palier `shadow=hover` est rendu en `always` (MP est sans sémantique de
  survol, l'ombre de survol est affichée en permanence ; conforme à la matrice
  des capacités de plateforme de `docs/guide/platform.md`) ; la sémantique
  clavier n'est pas prise en charge
