# Tableau

Forme MP (alignée sur la branche MP d'uniapp) : un `scroll-view` externe (scroll-x) fait
défiler l'ensemble du tableau horizontalement → une vue interne à largeur fixe → en-tête
+ corps du tableau dans des `scroll-view` (scroll-y). Les en-têtes multi-niveaux et le
défilement virtuel reposent entièrement sur les fonctions pures de share core.

<div class="sim-frame">
  <div class="lh-table lh-table--border">
    <div class="lh-table__header">
      <div class="lh-table__header-row">
        <span class="lh-table__cell" style="flex: 1;">Nom</span>
        <span class="lh-table__cell" style="flex: 1;">Ville</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">Âge</span>
      </div>
    </div>
    <div class="lh-table__body">
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Zhang San</span>
        <span class="lh-table__cell" style="flex: 1;">Pékin</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">28</span>
      </div>
      <div class="lh-table__row lh-table__row--even">
        <span class="lh-table__cell" style="flex: 1;">Li Si</span>
        <span class="lh-table__cell" style="flex: 1;">Shanghai</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">32</span>
      </div>
      <div class="lh-table__row">
        <span class="lh-table__cell" style="flex: 1;">Wang Wu</span>
        <span class="lh-table__cell" style="flex: 1;">Shenzhen</span>
        <span class="lh-table__cell lh-table__cell--center" style="flex: 1;">25</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-table data="{{data}}" columns="{{columns}}" stripe="{{true}}" border="{{true}}"></lh-table>
```

```ts
Page({
  data: {
    columns: [
      { prop: 'name', label: 'Nom', width: 120 },
      {
        prop: 'info',
        label: "Groupe d'infos",
        children: [
          { prop: 'age', label: 'Âge', width: 100, sortable: true },
          { prop: 'city', label: 'Ville', width: 140 },
        ],
      },
    ],
    data: [{ id: 1, name: 'Zhang San', age: 30, city: 'Pékin' }],
  },
})
```

La configuration `columns.children` donne des en-têtes multi-niveaux (imbrication
illimitée, l'en-tête est découpé en lignes par niveau et positionné en grille) ; une
colonne `sortable` trie au clic sur l'en-tête (cycle aucun → asc → desc → aucun) ; une
colonne `filters` affiche un déclencheur de filtrage (soumission en deux étapes :
brouillon → confirmation).

## Défilement virtuel

```xml
<lh-table data="{{data}}" columns="{{columns}}" height="{{240}}"></lh-table>
```

La définition de `height` active le défilement virtuel (le fantôme du corps étire la
hauteur totale + translation de la fenêtre, hauteur de ligne fixe `row-height`, ouverture
de la fenêtre par `computeRange` de share), adapté à des centaines voire des milliers de
lignes.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Lignes de données | array | `[]` |
| columns | Configuration des colonnes (`{prop, label, width?, align?, fixed?, sortable?, children?, filters?}`) | array | `[]` |
| height | Hauteur du corps du tableau (active le défilement virtuel une fois définie ; un nombre est en px, une chaîne est une longueur CSS. La propriété est déclarée avec `type: null` en type libre, nombre ou chaîne peuvent être transmis) | number \| string | `null` |
| max-height | Hauteur maximale hors mode virtuel (même convention que ci-dessus) | number \| string | `null` |
| row-height | Hauteur de ligne en défilement virtuel | number | `48` |
| stripe | Rayures zébrées (le modèle ajoute la classe `--even` selon l'index) | boolean | `false` |
| border | Bordures des cellules | boolean | `false` |
| size | Taille `small` / `default` / `large` | string | `default` |
| row-key | Champ de clé de ligne | string | `id` |
| default-sort-prop | Colonne de tri par défaut | string | `''` |
| default-sort-order | Direction de tri par défaut | string | — |
| default-filtered-values | État de filtrage par défaut (clés = prop des colonnes) | object | `{}` |
| filtered-values | État de filtrage contrôlé (contrôlé si non null) | object | `null` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| sort-change | Changement de tri | `{ prop, order }` |
| filter-change | Changement de filtrage | `{ prop, values }` |
| update:filtered-values | Changement de l'état de filtrage | `{ value }` |
| row-click | Clic sur une ligne | `{ row }` |

## Dégradations sur l'app

- Les colonnes fixes sticky ne sont pas conservées (la classe modifiée `fixed` est
  toujours générée, mais les décalages en ligne ne sont pas fiables sur ce terminal,
  même convention que la branche MP d'uniapp) ; le redimensionnement des colonnes
  (resizable) et la progression au clavier ne sont pas implémentés
- `sorter` / `formatter` / `filterMethod` sont des fonctions, elles ne peuvent pas
  traverser les properties et ne sont pas implémentées (le tri utilise la comparaison
  par défaut de share, le filtrage se replie sur l'égalité stricte de prop)
- Le mode contrôlé s'active dès que `filtered-values` reçoit un objet non null (le
  filtrage n'émet que `update:filtered-values`, la vue est ensuite pilotée par l'observer
  après réécriture) ; sinon l'état interne est initialisé avec
  `default-filtered-values` ; les cellules personnalisées par `slot` ne sont pas prises
  en charge (le texte des cellules passe par `getCellValue`) ; le défilement horizontal
  nécessite que toutes les colonnes feuilles soient convertibles en px (en présence de
  colonnes sans largeur ou en pourcentage, la vue interne n'a pas de largeur fixe et le
  défilement horizontal peut ne pas fonctionner, limitation de plateforme consignée)
- Les libellés passent par les locales de share (`table.empty` / `table.filterReset` /
  `table.filterConfirm`), basculés via `<lh-config-provider locale="en-US">` ou
  `setLhConfig({ locale })`, avec repli sur le chinois si la langue n'est pas trouvée
- Le positionnement du panneau de filtrage est mesuré une seule fois à l'ouverture, sans
  repositionnement au défilement de la page ou au changement de taille (pas de canal
  unifié d'écoute du défilement / des tailles sur ce terminal, même convention que
  dropdown) ; en cas d'échec de la mesure, le panneau se ferme automatiquement avec une
  alerte, afin d'éviter l'état incohérent « masque présent, panneau invisible »
