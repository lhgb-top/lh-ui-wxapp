# Arborescence

Rendu aplati : `flattenTree` déploie l'arbre en liste visible selon les clés d'expansion,
l'indentation est portée par un padding en ligne (`level × 18 + 8`). La cascade des cases
cochées (liaison parent-enfant / check-strictly) passe par les fonctions pures de share
core. Le mode virtualisé est porté par `scroll-view` + ouverture de fenêtre à hauteur de
ligne fixe de 34 px.

<div class="sim-frame">
  <div class="lh-tree">
    <div class="lh-tree__scroll">
      <div class="lh-tree-node lh-tree-node--selected" style="padding-left: 8px;">
        <span class="lh-tree-node__arrow lh-tree-node__arrow--expanded">▸</span>
        <span class="lh-tree-node__label">Dossier 1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Sous-dossier 1-1</span>
      </div>
      <div class="lh-tree-node" style="padding-left: 26px;">
        <span class="lh-tree-node__checkbox lh-tree-node__checkbox--checked"></span>
        <span class="lh-tree-node__label">Sous-dossier 1-2 (coché)</span>
      </div>
      <div class="lh-tree-node lh-tree-node--disabled" style="padding-left: 8px; opacity: 0.5;">
        <span class="lh-tree-node__arrow">▸</span>
        <span class="lh-tree-node__label">Dossier 2 (désactivé)</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-tree data="{{data}}" default-expanded-keys="{{['1']}}" bind:select="onSelect"></lh-tree>
```

```ts
Page({
  data: {
    data: [
      { key: '1', label: 'Noeud de premier niveau 1', children: [{ key: '1-1', label: 'Noeud de second niveau 1-1' }] },
      { key: '2', label: 'Noeud de premier niveau 2' },
    ],
  },
  onSelect(event: { detail?: { key?: string } }) {
    console.log('select', event.detail?.key)
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données de l'arbre (`{key, label, children?, disabled?, isLeaf?}`) | array | `[]` |
| show-checkbox | Affiche les cases à cocher | boolean | `false` |
| multiple | Sélection multiple (le clic sur un noeud bascule la sélection au lieu de la remplacer) | boolean | `false` |
| expand-on-click-node | Déplie / replie lors du clic sur un noeud non feuille | boolean | `false` |
| default-expanded-keys | Clés déployées par défaut | array | `[]` |
| default-selected-keys | Clés sélectionnées par défaut | array | `[]` |
| default-checked-keys | Clés cochées par défaut | array | `[]` |
| expanded-keys | Clés d'expansion contrôlées (contrôlé si non null) | array | `null` |
| selected-keys | Clés de sélection contrôlées (contrôlé si non null) | array | `null` |
| checked-keys | Clés cochées contrôlées (contrôlé si non null) | array | `null` |
| check-strictly | Pas de liaison parent-enfant pour les cases cochées | boolean | `false` |
| disabled | Désactivation globale | boolean | `false` |
| virtual | Virtualisation pour les gros volumes de données | boolean | `false` |
| virtual-height | Hauteur du scroll-view en mode virtualisé (px) | number | `300` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Changement de sélection | `{ key, selectedKeys }` |
| check | Changement des cases cochées | `{ key, checkedKeys }` |
| expand | Changement d'expansion | `{ key, expanded, expandedKeys }` |
| node-click | Clic sur un noeud | `{ key }` |

## Dégradations sur l'app

- Le chargement différé `lazy` et le rappel `load` ne sont pas implémentés (les fonctions
  ne peuvent pas traverser les properties)
- Mode contrôlé : `expanded-keys` / `selected-keys` / `checked-keys` entrent en mode
  contrôlé dès qu'ils reçoivent un tableau non vide (la bascule n'émet que les événements
  `update:expanded-keys` etc., la vue est ensuite pilotée par l'observer après réécriture) ;
  en l'absence de valeur (null), l'état interne est initialisé avec `default-*-keys`
  (convention non contrôlée) ; le slot nommé `node` n'est pas pris en charge (le modèle
  est auto-dessiné) ; la navigation au clavier n'est pas implémentée
