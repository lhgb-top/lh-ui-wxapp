# Carrousel

Carrousel horizontal : encapsulation du `swiper` natif (aucun geste écrit à la
main), mapping de autoplay / interval / circular + convergence unique des
callback change, points indicateurs dessinés maison (bottom dans le flux / overlay
en superposition). Les mathématiques de numéro de page consomment
`@lh-ui/share/lib/core/carousel/logic`.

<div class="sim-frame">
  <div style="position: relative; height: 120px; border-radius: 8px; overflow: hidden; background: #2b4c7c; color: #fff; display: flex; align-items: center; justify-content: center;">
    Paysage — première page
    <div style="position: absolute; bottom: 8px; left: 0; right: 0; display: flex; gap: 8px; justify-content: center;">
      <span style="width: 8px; height: 8px; border-radius: 50%; background: #fff;"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
      <span style="width: 8px; height: 8px; border-radius: 50%; background: rgba(255,255,255,0.4);"></span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences entre plateformes (consignées)** : le WXML natif de WeChat est
> sans slot à portée, le contenu des pages est écrit directement par
> l'utilisateur dans le slot par défaut sous forme de **`swiper-item` natifs**
> (forme transmise) ; le nombre de pages est fourni via `count` pour les points
> indicateurs dessinés maison — à la différence du web trois-extrémités
> « plusieurs enfants dans le slot par défaut = comptage automatique des
> pages » / du uniapp « items piloté par les données » ; `show-arrow` est une
> forme réservée au web bureautique, non rendue sur l'app.

## Utilisation de base

```xml
<lh-carousel count="{{3}}" height="{{140}}">
  <swiper-item><view class="page">Première page</view></swiper-item>
  <swiper-item><view class="page">Deuxième page</view></swiper-item>
  <swiper-item><view class="page">Troisième page</view></swiper-item>
</lh-carousel>
```

## Lecture automatique et non bouclée

```xml
<lh-carousel count="{{3}}" height="{{140}}" autoplay="{{3000}}" loop="{{false}}">
  <swiper-item><view class="page">Première page</view></swiper-item>
  <swiper-item><view class="page">Deuxième page</view></swiper-item>
  <swiper-item><view class="page">Troisième page</view></swiper-item>
</lh-carousel>
```

## Contrôlé (model-value)

```xml
<lh-carousel model-value="{{current}}" count="{{3}}" height="{{140}}" bind:change="onChange"></lh-carousel>
```

```ts
Page({
  data: { current: 0 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ current: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Numéro de la page courante (contrôlé ; non transmis → non contrôlé, progression autonome) | `number` | — |
| count | Nombre de pages (pour les points indicateurs dessinés maison ; le contenu des pages est écrit directement en swiper-item dans le slot par défaut) | `number` | `0` |
| autoplay | Intervalle de lecture automatique ms (0 / non transmis = pas de lecture automatique) | `number` | `0` |
| loop | Bouclage circulaire (mapping du circular de swiper) | `boolean` | `true` |
| indicator | Forme de l'indicateur | `"dots" \| "none"` | `'dots'` |
| indicator-position | Position de l'indicateur | `"bottom" \| "overlay"` | `'bottom'` |
| height | Hauteur px | `number` | `200` |
| show-arrow | Flèches gauche/droite du web bureautique (non rendues sur l'app, emplacement de contrat conservé) | `boolean` | `false` |
| disabled | Désactivé (grisé et lecture automatique arrêtée) | `boolean` | `false` |
| aria-label | Nom accessible (en l'absence de transmission, annonce du numéro de page) | `string` | — |

## Events

| Événement | Description | detail |
| --- | --- | --- |
| change | Changement de page (convergence unique de autoplay / geste / current programmatique) | `{ value }` |
| input | Écriture en retour du numéro de page contrôlé (émit conjointement à change lorsque model-value est transmis) | `{ value }` |

## Slots

| Nom | Description |
| --- | --- |
| default (par défaut) | Contenu des pages du carrousel : écrire directement des `swiper-item` natifs, un par page |

## Accessibilité

- L'élément racine porte `aria-role="region"` + `aria-roledescription="carousel"`,
  le nom accessible est `aria-label` ou le texte d'annonce du numéro de page ;
  chaque point dots porte `aria-label="n / total"`
