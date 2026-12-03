# Texte

Typographie de texte : niveaux (h1~h6 / p / caption), couleurs sémantiques, modificateurs
booléens, troncature et copie, le tout via les fonctions pures de share core
(`getTextClassNames` / `getEllipsisStyle` comme source de vérité).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 6px;">
    <span class="lh-text lh-text--h1">Encre de Chine · Titre de niveau 1</span>
    <span class="lh-text lh-text--h2">Titre de niveau 2</span>
    <span class="lh-text lh-text--h3">Titre de niveau 3</span>
    <span class="lh-text lh-text--p">Corps de texte (p, niveau par défaut)</span>
    <span class="lh-text lh-text--caption">Petit texte d'appoint (caption)</span>
    <span class="lh-text lh-text--secondary">Texte secondaire</span>
    <span class="lh-text lh-text--success">Texte de succès</span>
    <span class="lh-text lh-text--strong">Gras</span>
    <span class="lh-text lh-text--mark">Surlignage</span>
    <span class="lh-text lh-text--code">Forme code</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-text level="h2">Titre de niveau 2</lh-text>
<lh-text>Corps de texte (niveau p par défaut)</lh-text>
<lh-text level="caption">Petit texte d'appoint</lh-text>
```

## Couleurs sémantiques et modificateurs booléens

```xml
<lh-text type="secondary">Texte secondaire</lh-text>
<lh-text type="success">Texte de succès</lh-text>
<lh-text type="warning">Texte d'avertissement</lh-text>
<lh-text type="danger">Texte de danger</lh-text>

<lh-text strong="{{true}}">Gras</lh-text>
<lh-text italic="{{true}}">Italique</lh-text>
<lh-text underline="{{true}}">Souligné</lh-text>
<lh-text mark="{{true}}">Surlignage</lh-text>
<lh-text code="{{true}}">Forme code</lh-text>
<lh-text disabled="{{true}}">Désactivé</lh-text>
```

## Troncature du texte

`ellipsis` à `true` tronque sur une seule ligne ; une valeur numérique indique le nombre
de lignes (limite 10, au-delà la valeur est clampée selon la convention de share
`getEllipsisRows`) :

```xml
<lh-text ellipsis="{{true}}">Troncature sur une ligne : ce texte est long, une fois la largeur du conteneur dépassée il se termine par des points de suspension.</lh-text>
<lh-text ellipsis="{{2}}">Troncature sur deux lignes : ce texte est long, au-delà de deux lignes il se termine par des points de suspension.</lh-text>
```

## Copie possible

Lorsque `copyable` est activé, un bouton de copie est rendu (le rappel `bind:copy` reçoit
le texte effectivement écrit) :

```xml
<lh-text copyable="{{true}}" copy-text="Texte à copier" bind:copy="onCopy">
  Texte avec bouton de copie
</lh-text>
```

```ts
Page({
  onCopy(event: { detail?: { text?: string } }) {
    console.log('Copié :', event.detail?.text ?? '')
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| level | Niveau typographique `h1`~`h6` / `p` / `caption` | string | `p` |
| type | Couleur sémantique `default` / `secondary` / `success` / `warning` / `danger` | string | `default` |
| strong | Gras | boolean | `false` |
| italic | Italique | boolean | `false` |
| underline | Souligné | boolean | `false` |
| mark | Surlignage | boolean | `false` |
| code | Forme code | boolean | `false` |
| ellipsis | Troncature : `true` pour une ligne, une valeur numérique pour le nombre de lignes (limite 10) | boolean / number | `false` |
| copyable | Copie possible | boolean | `false` |
| copy-label | Libellé du bouton de copie | string | `复制` |
| copy-text | Contenu copié (source de la copie sur ce terminal, voir les dégradations) | string | `''` |
| disabled | Désactivé (le bouton de copie n'est pas rendu) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:copy | Copie réussie (déclenchée après l'écriture effective dans le presse-papiers) | `{ text }` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu textuel |

## Dégradations sur l'app

- En l'absence de `copy-text`, repli sur une chaîne vide avec alerte : les Mini Programs
  ne peuvent pas détecter le texte des slots, le contenu du slot par défaut n'atteint pas
  la couche logique, `copy-text` est la seule source fiable du contenu copié sur ce
  terminal
- Les interactions expand / repli ne sont pas implémentées (pas de capacité de mesure du
  contenu des slots)
- Les modificateurs de troncature / soulignement sont appliqués par un correctif à la
  compilation au noeud texte `.lh-text__content` (les vues MP n'offrent ni décoration de
  texte ni rendu de troncature) ; le style en ligne de la troncature multi-lignes est
  produit par `getEllipsisStyle` de share (`-webkit-line-clamp`)
- Les attributs aria ne sont pas implémentés (pas de canal d'attributs d'accessibilité
  sur MP)
