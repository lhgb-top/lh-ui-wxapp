# Évaluation

Évaluation par étoiles : sélection d'étoiles entières ; le texte et l'affichage de la note
reposent sur les fonctions pures de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <div class="lh-rate">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__score">3 points</span>
    </div>
    <div class="lh-rate" style="opacity: 0.5;">
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static lh-rate__star--full">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
      <span class="lh-rate__star lh-rate__star--static">★</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-rate model-value="{{score}}" max="{{5}}" bind:change="onChange"></lh-rate>
```

```ts
Page({
  data: { score: 3 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ score: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée (nombre d'étoiles) | number | `0` |
| max | Nombre maximum d'étoiles | number | `5` |
| allow-half | Demi-étoile (dégradée sur l'app en sélection d'étoile entière, voir ci-dessous) | boolean | `false` |
| readonly | Lecture seule | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| character | Caractère personnalisé | string | `★` |
| show-score | Afficher le texte de la note | boolean | `false` |
| score-template | Modèle de la note (espace réservé `{score}`) | string | `{score}` |

## Dégradations sur l'app

- `allow-half` (demi-étoile) est dégradé sur l'app en étoile entière : les événements
  tactiles du MP ne permettent pas de déterminer de manière fiable un point de contact
  à un demi-pixel près, la sélection porte donc toujours sur une étoile entière
  (même dégradation que la branche MP côté uniapp).
