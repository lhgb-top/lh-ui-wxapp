# Progression circulaire

Affichage de progression en anneau : cercle de track + arc de progression + pourcentage au centre de l'anneau, destiné aux cas de progression de tâche, de quotient d'autorisation, de part de chargement, etc. Purement contrôlé, sans événement : la progression est entièrement pilotée par `model-value`.

> **Différences de plateforme (enregistrées)** : cette plateforme adopte une **forme canvas 2d** — les modèles de Mini Program ne prennent pas en charge SVG (la forme SVG de circle-progress dans share cible le web), le cercle de track et l'arc de progression sont dessinés directement sur `<canvas type="2d">` par les fonctions `drawCircleTrack` / `drawCircleArc` de share core (la méthode d'obtention du contexte est identique à lh-chart : SelectorQuery `.node()` + secours dpr) ; le texte au centre de l'anneau est superposé par une vue en positionnement absolu (`lh-circle-progress__text`), afin que le texte reste naturellement net. Le wxml ne pouvant pas appeler de fonctions, le texte / les noms de classe / les attributs d'accessibilité sont précalculés par la couche logic `createLhCircleProgressViewState` puis transmis au modèle. `format` étant un attribut de fonction, non supporté par les Mini Programs, **il n'est pas implémenté sur cette plateforme** — le formatage du texte est à la charge de l'utilisateur, qui doit surcharger la valeur de text lui-même (par exemple via un slot ou en enveloppant le composant d'un niveau) ; le texte par défaut est le pourcentage arrondi suivi du signe %.

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 24px; padding: 12px 0;">
    <svg width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Progression circulaire 60%">
      <circle cx="60" cy="60" r="57" fill="none" stroke="#EDE8E0" stroke-width="6"></circle>
      <circle
        cx="60" cy="60" r="57" fill="none" stroke="#2B4C7C" stroke-width="6"
        stroke-linecap="round" stroke-dasharray="214.9 358.1" transform="rotate(-90 60 60)"
      ></circle>
      <text x="60" y="60" text-anchor="middle" dominant-baseline="central" font-size="16" font-weight="600" fill="#1D2129">60%</text>
    </svg>
    <svg width="96" height="96" viewBox="0 0 96 96" role="img" aria-label="Progression circulaire dégradé 80%">
      <defs>
        <linearGradient id="lh-sim-circle-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#2B4C7C"></stop>
          <stop offset="0.5" stop-color="#5B8C5A"></stop>
          <stop offset="1" stop-color="#C4A35A"></stop>
        </linearGradient>
      </defs>
      <circle cx="48" cy="48" r="44" fill="none" stroke="#EDE8E0" stroke-width="5"></circle>
      <circle
        cx="48" cy="48" r="44" fill="none" stroke="url(#lh-sim-circle-grad)" stroke-width="5"
        stroke-linecap="round" stroke-dasharray="221.2 276.5" transform="rotate(-90 48 48)"
      ></circle>
      <text x="48" y="48" text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="#1D2129">80%</text>
    </svg>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus n'est qu'une indication structurelle)</p>

## Utilisation de base

`model-value` est un pourcentage de 0 à 100 (les valeurs négatives ou supérieures à 100 sont écrêtées par `clampPercent` de share) :

```xml
<lh-circle-progress model-value="{{ 60 }}" />
```

## Groupe de couleurs en dégradé

Lorsque `color` reçoit un tableau, le premier et le dernier élément servent d'extrémités du dégradé (dégradé linéaire canvas 2d, en diagonale) :

```xml
<lh-circle-progress
  model-value="{{ 75 }}"
  color="{{ ['#2B4C7C', '#5B8C5A', '#C4A35A'] }}"
/>
```

## Taille / bordure / couleur personnalisée

`size` est le diamètre de l'anneau (largeur et hauteur du canvas), `stroke-width` est l'épaisseur du trait ; `track-color` personnalise la couleur du track ; en l'absence de valeur, la couleur de secours de la plateforme est utilisée (de même origine que les jetons styles) :

```xml
<lh-circle-progress model-value="{{ 40 }}" size="{{ 80 }}" stroke-width="{{ 4 }}" color="#B87800" />
<lh-circle-progress model-value="{{ 90 }}" size="{{ 160 }}" stroke-width="{{ 12 }}" track-color="#D9D2C7" />
```

## Sens inverse / angle de départ

`clockwise` est horaire par défaut ; `start-angle` prend la position 12 heures comme 0 degré, les angles positifs allant dans le sens horaire :

```xml
<lh-circle-progress model-value="{{ 65 }}" clockwise="{{ false }}" />
<lh-circle-progress model-value="{{ 65 }}" start-angle="{{ 90 }}" />
```

## Sans texte

`show-text=false` ajoute le modificateur `--no-text` (le calque de texte est masqué par WXSS) :

```xml
<lh-circle-progress model-value="{{ 55 }}" show-text="{{ false }}" />
```

## Forme des extrémités du trait

`linecap` accepte `butt` / `round` / `square`, avec `round` par défaut :

```xml
<lh-circle-progress model-value="{{ 70 }}" linecap="butt" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Pourcentage de progression 0-100 (contrôlé, écrêté à [0, 100]) | `number \| null` | `0` |
| size | Taille de l'anneau en px (diamètre, largeur et hauteur du canvas) | `number \| null` | `120` |
| stroke-width | Épaisseur du trait en px | `number \| null` | `6` |
| color | Couleur de progression : couleur unique ou tableau de couleurs en dégradé (le premier et le dernier élément servent d'extrémités du dégradé ; en l'absence de valeur, retour à la couleur principale de secours) | `string \| string[]` | `''` |
| track-color | Couleur du track (en l'absence de valeur, retour à la couleur de secours du track) | `string` | `''` |
| clockwise | Sens horaire | `boolean` | `true` |
| start-angle | Angle de départ (en degrés, 0 = position 12 heures, les angles positifs vont dans le sens horaire) | `number \| null` | `0` |
| show-text | Afficher le texte de pourcentage par défaut | `boolean` | `true` |
| format | Formateur de texte (**les Mini Programs ne supportent pas les attributs de fonction, non implémenté sur cette plateforme** ; espace réservé aligné sur le contrat) | `null` | `null` |
| linecap | Forme des extrémités du trait (butt / round / square) | `string` | `'round'` |
| label | Nom accessible pour l'accessibilité (en l'absence de valeur, le texte de pourcentage sert de filet de sécurité) | `string` | `''` |

## Accessibilité

Le nœud racine expose `aria-role="progressbar"` ainsi que la sémantique de domaine de valeurs `aria-valuenow` / `aria-valuemin=0` / `aria-valuemax=100` ; `label` fournit le nom accessible (par exemple « Progression du téléversement »), en l'absence de valeur le texte de pourcentage sert de filet de sécurité. Le composant ne produit aucun événement.
