# Graphique

Composant graphique léger : cinq formes en un — ligne / aire / barres / camembert / anneau —, rendu canvas 2d écrit à la main, zéro dépendance à une bibliothèque de graphiques tierce. Le calcul des échelles, la géométrie et la détection des touches s'appuient sur la base de fonctions pures de share, indépendante de tout framework (`core/chart`) ; la même géométrie pourra à l'avenir être rendue directement en SVG côté web.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-end; gap: 10px; height: 120px; padding: 12px 4px 0;">
    <div style="flex: 1; height: 45%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 80%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 62%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 95%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 70%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 88%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
    <div style="flex: 1; height: 55%; background-color: var(--lh-primary-color); border-radius: 2px 2px 0 0;"></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus n'est qu'une indication structurelle)</p>

## Utilisation de base

`type` permet de changer de type de graphique, `data` suit la structure `{ labels, series }` (forme isomorphe uCharts) :

```xml
<!-- Ligne -->
<lh-chart
  type="line"
  data="{{ chartData }}"
  bind:select="onSelect"
></lh-chart>

<!-- Barres (stack empilé) -->
<lh-chart type="bar" data="{{ chartData }}"></lh-chart>
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>

<!-- Aire -->
<lh-chart type="area" data="{{ chartData }}"></lh-chart>

<!-- Camembert -->
<lh-chart type="pie" data="{{ pieData }}"></lh-chart>

<!-- Anneau (ou pie + inner-radius) -->
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
```

```js
Page({
  data: {
    chartData: {
      labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi'],
      series: [
        { name: 'Visites', data: [120, 200, 150, 80] },
        { name: 'Commandes', data: [60, 90, 70, 40] },
      ],
    },
    pieData: {
      labels: [
        '青花瓷 (porcelaine bleue et blanche)',
        '松花绿 (vert pin)',
        '藤黄 (gamboge)',
        '朱砂 (cinabre)',
      ],
      series: [{ name: 'Part des artisanats', data: [35, 25, 20, 20] }],
    },
  },
  onSelect(event) {
    // { label, seriesName, value, x, y }
    console.log(event.detail)
  },
})
```

## Lissage des lignes

`smooth` applique une bézier cubique monotonique (Fritsch–Carlson, les données monotones ne dépassent pas la valeur) :

```xml
<lh-chart type="line" data="{{ chartData }}" smooth></lh-chart>
```

## Empilement

`stack` empile les barres / aires par catégorie (les valeurs négatives sont comptées comme 0 dans l'empilement ; pour comparer valeurs positives et négatives, utilisez la forme groupée) :

```xml
<lh-chart type="bar" data="{{ chartData }}" stack></lh-chart>
<lh-chart type="area" data="{{ chartData }}" stack></lh-chart>
```

## Anneau

`type="donut"` (rayon intérieur par défaut 0,6), ou `type="pie"` avec `inner-radius` (proportion 0-1) :

```xml
<lh-chart type="donut" data="{{ pieData }}"></lh-chart>
<lh-chart type="pie" data="{{ pieData }}" inner-radius="0.6"></lh-chart>
```

## Interactions

- **Info-bulle tactile** : toucher ou faire glisser le graphique touche un point de données et fait apparaître une surcouche WXSS ; les barres affichent la valeur d'une seule série, les lignes affichent toutes les séries de la catégorie (référence à croix), le camembert affiche la valeur du secteur et sa part. L'événement `select` est déclenché au lever du doigt (`detail: { label, seriesName, value, x, y }`).
- **Légende** : cliquer sur un élément de légende bascule l'affichage d'une série (barres / lignes) ou d'un secteur (camembert), avec redessin automatique.
- **Animation d'entrée** : `animated` contrôle la croissance des barres / le tracé des lignes / le balayage des secteurs (canvas requestAnimationFrame, 450 ms).

```xml
<lh-chart type="line" data="{{ chartData }}" animated="{{ false }}"></lh-chart>
```

## État de données vides

En l'absence de série ou si toutes les données sont vides, un texte d'attente est affiché (`empty-text` vaut par défaut `暂无数据`, « aucune donnée ») :

```xml
<lh-chart type="line" data="{{ emptyData }}" empty-text="Aucune donnée statistique"></lh-chart>
```

```js
emptyData: { labels: [], series: [] }
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| type | Type de graphique (`bar` / `line` / `area` / `pie` / `donut`) | string | `line` |
| data | Données (`{ labels?: string[], series: { name, data: number[], color? }[] }`) | object | `{ series: [] }` |
| height | Hauteur du canvas (px, la largeur suit le conteneur) | number | `320` |
| animated | Animation d'entrée | boolean | `true` |
| show-legend | Afficher la légende (cliquable pour basculer l'affichage) | boolean | `true` |
| show-tooltip | Couche d'info-bulle tactile | boolean | `true` |
| smooth | Lissage des lignes (line) | boolean | `false` |
| stack | Forme empilée bar / area | boolean | `false` |
| inner-radius | Rapport du rayon intérieur de pie (0 = plein / 0,6 = anneau ; donut vaut 0,6 par défaut et prend le minimum avec cette propriété) | number | `0` |
| empty-text | Texte de l'état de données vides | string | — |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Déclenché au lever du doigt après avoir touché un point de données | `{ label, seriesName, value, x, y }` |

::: tip Notes de plateforme
- Les modèles de Mini Program ne prennent pas en charge SVG : les sources de styles chart de share ciblent la forme SVG web ; ce côté-ci consomme la même géométrie via `<canvas type="2d">` + Path2D (isomorphisme multi-plateformes).
- Le canvas ne peut pas lire directement les variables CSS : les couleurs de thème (clair / sombre, préréglages) sont résolues en couleurs concrètes via le computedStyle d'une vue sonde cachée ; en cas d'échec de la résolution, retour à la palette de même origine.
- Le jeton de rayon d'angle des barres `--lh-chart-bar-radius` ne participe pas au dessin canvas en v1 (barres à angle droit).
- La prise en charge de canvas 2d sous le moteur de rendu Skyline doit être vérifiée sur appareil réel ; l'utilisation en mode WebView est recommandée.
:::
