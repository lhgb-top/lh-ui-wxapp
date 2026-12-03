# Curseur

Curseur : glisser tactile + clic sur la piste avec positionnement au point le plus
proche ; le pourcentage et le remplissage reposent sur les fonctions pures de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 22px;">
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 40%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 40%;"><div class="lh-slider__button"></div></div>
      </div>
    </div>
    <div class="lh-slider">
      <div class="lh-slider__track">
        <div class="lh-slider__bar" style="width: 75%;"></div>
        <div class="lh-slider__button-wrapper" style="left: 75%;"><div class="lh-slider__button"></div></div>
      </div>
      <div class="lh-slider__marks">
        <span class="lh-slider__mark">0</span>
        <span class="lh-slider__mark">50</span>
        <span class="lh-slider__mark">100</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-slider model-value="{{value}}" min="{{0}}" max="{{100}}" bind:change="onChange"></lh-slider>
```

```ts
Page({
  data: { value: 30 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ value: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée | number | `null` |
| min | Valeur minimale | number | `0` |
| max | Valeur maximale | number | `100` |
| step | Pas | number | `1` |
| disabled | Désactivé | boolean | `false` |
| range | Mode intervalle (non pris en charge sur l'app) | boolean | `false` |
| show-input | Afficher un champ de saisie (non pris en charge sur l'app) | boolean | `false` |
| size | Taille | string | `''` |
| marks | Graduations | object | `null` |

## Dégradations sur l'app

- Pendant le glissement, `model-value` n'est pas réécrit ; la soumission a lieu au
  relâchement (un miroir local porte le glissement)
- La mesure de la piste est préchauffée avant la première interaction (cache du
  SelectorQuery asynchrone)
- `range` / `show-input` / `marks` ne sont pas pris en charge sur l'app (le MP n'offre
  pas de liaison fiable entre les deux poignées et le champ de saisie)
