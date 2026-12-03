# Sélecteur arborescent

Déclencheur de type select + panneau `lh-tree` intégré (porté par `lh-root-portal` +
mesure sur deux images + masque transparent incorporé à la page). share core n'a pas de
module tree-select : ce composant est une combinaison de glu enregistrée — toute la
logique pure de l'arbre est consommée dans lh-tree via les fonctions pures de core/tree,
ce composant est sans aucune copie (isomorphe au terminal uniapp, aligné sur la forme de
plus).

<div class="sim-frame">
  <div class="lh-tree-select">
    <div class="lh-tree-select__trigger">
      <span class="lh-tree-select__value">Dossier 1 / Sous-dossier 1-2</span>
      <span class="lh-tree-select__arrow">▾</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tree-select data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-tree-select>
```

```ts
Page({
  data: {
    value: '',
    data: [
      { key: '1', label: 'Noeud de premier niveau 1', children: [{ key: '1-1', label: 'Noeud de second niveau 1-1' }] },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

En sélection simple, cliquer sur un noeud le sélectionne et ferme le panneau ; en
sélection multiple (`multiple`), des cases à cocher s'affichent et la valeur est le
tableau des clés cochées (cascade parent-enfant). Le déclencheur affiche en écho les
labels des clés sélectionnées, joints par « 、 ».

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données de l'arbre | array | `[]` |
| model-value | Valeur courante (string en sélection simple / string[] en sélection multiple) | string \| string[] | `null` |
| multiple | Sélection multiple | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| placeholder | Texte d'espace réservé | string | `''` |

## Dégradations sur l'app

- Le panneau est contrôlé par `wx:if` : à chaque ouverture, l'arbre intégré est remonté,
  avec la valeur courante comme valeur initiale des `default-*-keys` (l'arbre est en mode
  non contrôlé sur ce terminal) ; le texte d'espace réservé est en chinois par défaut
