# Barre d’index

Barre d'index type liste de contacts : index alphabétique à droite + positionnement par ancres de groupes. La conversion de l'activation scroll-spy (`resolveActiveIndex`) et la conversion tactile (`hitIndexBar`) consomment intégralement la logique pure de `@lh-ui/share/lib/core/index-bar/logic`. Le support du défilement sur ce terminal est le scroll-view rendu par le composant lui-même (positionnement par ancre `scroll-into-view` + scroll-spy piloté par `bindscroll` ; la mesure des ancres passe par createSelectorQuery dans la portée du composant).

<div class="sim-frame">
  <div style="display:flex;max-height:160px;border:1px solid #e5e6eb;border-radius:8px;">
    <div style="flex:1;overflow-y:auto;padding:0 12px;">
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">A</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Alice</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Alain</div>
      <div style="position:sticky;top:0;background:#f7f8fa;font-weight:600;padding:4px 0;">B</div>
      <div style="padding:10px 0;border-bottom:1px dashed #e5e6eb;">Bérénice</div>
      <div style="padding:10px 0;">Bruno</div>
    </div>
    <div style="display:flex;flex-direction:column;justify-content:center;width:28px;font-size:12px;color:#8a8a8a;text-align:center;">
      <span style="color:#2b4c7c;font-weight:600;">A</span><span>B</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences entre plateformes (consignées)** : sur ce terminal, le positionnement des ancres est unifié via scroll-into-view et la mesure des ancres passe par createSelectorQuery (portée du composant) ; les trois terminaux web utilisent le scrollTo du DOM ; uniapp utilise également le support scroll-view ; pour alipay, voir sa documentation.

## Utilisation de base

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" bindselect="onSelect">
  <lh-index-bar-group wx:for="{{['A', 'B', 'C']}}" wx:key="*this" index="{{item}}">
    <lh-index-bar-item wx:for="{{groups[item]}}" wx:key="*this">
      {{item}}
    </lh-index-bar-item>
  </lh-index-bar-group>
</lh-index-bar>
```

## Couleur de surlignage personnalisée

```xml
<lh-index-bar index-list="{{['A', 'B', 'C']}}" highlight-color="#c0392b">
  <lh-index-bar-group index="A"><lh-index-bar-item>Alice</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="B"><lh-index-bar-item>Bérénice</lh-index-bar-item></lh-index-bar-group>
  <lh-index-bar-group index="C"><lh-index-bar-item>Chloé</lh-index-bar-item></lh-index-bar-group>
</lh-index-bar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index-list | Tableau des éléments d'index (A-Z par défaut, 26 éléments, si non transmis ; un tableau vide désactive la barre latérale) | `string[] \| null` | A-Z |
| sticky | En-tête de groupe épinglé (consigné : ce terminal conserve l'approche CSS) | `boolean` | `true` |
| sticky-offset-top | Décalage de l'épinglage en px (pour la barre de navigation) | `number` | `0` |
| highlight-color | Couleur de surlignage de l'index actif (si non transmise, jeton indexBar.highlightColor) | `string` | — |

## Events

| Événement | Description | Charge utile |
| --- | --- | --- |
| select | Clic / toucher d'un élément de la barre d'index latérale | `{ index: string }` |

## Slots

| Slot | Description | Charge utile |
| --- | --- | --- |
| default | Contenu des groupes (paires lh-index-bar-group / lh-index-bar-item) | — |
| item | Rendu personnalisé d'un élément d'index | `index` |

## LhIndexBarGroup Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| index | Clé d'index du groupe (alignée sur un élément de indexList, obligatoire) | `string` | — |

## LhIndexBarItem Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| disabled | Désactivé (contraste réduit) | `boolean` | `false` |

## Accessibilité

Le nœud racine porte `aria-role="navigation"` + `aria-label="Barre d'index"`.
