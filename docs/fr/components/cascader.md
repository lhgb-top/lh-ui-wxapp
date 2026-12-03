# Sélecteur en cascade

Sélection en cascade : une colonne = un `scroll-view` (les view MP n'ont pas de
défilement au débordement reliable), le chemin de déploiement est piloté par
l'`expandedValues` interne ; en mode `filterable`, la couche flottante contient
une liste de résultats de recherche. Les textes de chemin / la recherche / la
reconstruction du chemin passent tous par des fonctions pures de share core.

<div class="sim-frame">
  <div class="lh-cascader">
    <div class="lh-cascader__input">
      <span class="lh-cascader__input-inner">Chine / Guangdong / Shenzhen</span>
      <span class="lh-cascader__arrow">▾</span>
    </div>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-cascader__input" style="max-width: 260px;">
    <div style="display: flex; flex-wrap: wrap; gap: 4px;">
      <span class="lh-cascader__tag">Chine / Guangdong</span>
      <span class="lh-cascader__tag">Chine / Zhejiang</span>
      <span class="lh-cascader__tag-more">+2</span>
    </div>
    <span class="lh-cascader__arrow">▾</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-cascader model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-cascader>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    options: [
      {
        value: 'zhejiang', label: 'Zhejiang',
        children: [{ value: 'hangzhou', label: 'Hangzhou', children: [{ value: 'xihu', label: "Lac de l'Ouest" }] }],
      },
    ],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée (tableau du chemin lorsque emit-path est activé) | array | `[]` |
| options | Données en cascade | array | `[]` |
| size | Taille | string | `''` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `true` |
| placeholder | Espace réservé | string | `''` |
| readonly | Lecture seule | boolean | `false` |
| show-all-levels | Afficher le chemin complet | boolean | `true` |
| check-strictly | Sélection possible à n'importe quel niveau (feuille non imposée) | boolean | `false` |
| emit-path | Retourner le chemin complet (désactivé : seul le dernier niveau) | boolean | `true` |
| separator | Séparateur de chemin | string | `/` |
| multiple | Sélection multiple (le clic sur un élément feuille du panneau bascule la coche, sans fermer le panneau ; la valeur émet le tableau du dernier niveau ; le déclencheur affiche des tags) | boolean | `false` |
| cascading | Déploiement au survol (dégradé en déploiement au clic sur l'app) | boolean | `true` |
| collapse-tags | Réduire les tags excédentaires (simplifié en affichage complet sur l'app) | boolean | `false` |
| filterable | Filtrable | boolean | `false` |
| item-config | Mapping personnalisé des champs | object | — |
| placement | Côté du déploiement | string | `bottom` |

## Dégradations sur l'app

- Le déploiement au survol `cascading` est réservé au H5 ; sur l'app, le
  déploiement se fait systématiquement au clic
- L'interaction de sélection multiple est isomorphe à celle du uniapp : le clic
  sur un élément feuille du panneau bascule la coche (sans fermer le panneau),
  affichage en tags dans le déclencheur (retrait par ✕ sur le tag) ; lorsque
  `collapse-tags` est activé, réduction à 1 tag + compteur `+N` ; l'état coché
  des éléments du panneau est porté par le modificateur `--active` (le uniapp
  utilise une checkbox, l'app l'exprime par une classe de style)
