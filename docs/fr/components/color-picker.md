# Sélecteur de couleur

Sélection de couleur : panneau de saturation + curseurs de teinte / d'opacité (soumission en temps réel au toucher-glisser) + palette de couleurs prédéfinies + saisie hex/rgb. Toutes les conversions de couleurs et les noms de classe passent par les fonctions pures de share core (sources de vérité `parseColorString` / `formatColor` / `rgbToHsv` / `hsvToRgb`).

<div class="sim-frame">
  <div class="lh-color-picker lh-color-picker--medium">
    <span class="lh-color-picker__swatch" style="background-color: #2B4C7C;"></span>
    <span class="lh-color-picker__value">#2B4C7C</span>
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-color-picker__panel" style="position: static; visibility: visible;">
    <div class="lh-color-picker__saturation" style="background-color: hsl(210, 100%, 50%);">
      <div class="lh-color-picker__saturation-pointer" style="left: 65%; top: 30%;"></div>
    </div>
    <div class="lh-color-picker__slider lh-color-picker__hue">
      <div class="lh-color-picker__slider-thumb" style="left: 58%;"></div>
    </div>
    <div class="lh-color-picker__predefine">
      <span class="lh-color-picker__predefine-item" style="background-color: #2B4C7C;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #5B8C5A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #C4A35A;"></span>
      <span class="lh-color-picker__predefine-item" style="background-color: #B23A3A;"></span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-color-picker model-value="{{color}}" bind:change="onChange"></lh-color-picker>
```

```ts
Page({
  data: { color: '#2B4C7C' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ color: event.detail?.value ?? '' })
  },
})
```

## Opacité / palette prédéfinie

`show-alpha` active le curseur d'opacité (fond en damier) ; `predefine` reçoit un tableau de couleurs prédéfinies (chaînes hex / rgb, analysées par `parseColorString` de share ; les couleurs invalides sont ignorées) :

```xml
<lh-color-picker
  model-value="{{color}}"
  show-alpha="{{true}}"
  predefine="{{['#2B4C7C', '#5B8C5A', '#C4A35A']}}"
></lh-color-picker>
```

## Format de sortie

`format` accepte `hex` (par défaut) et `rgb` ; le champ de saisie du panneau soumet en deux temps (touche de validation du clavier / perte de focus), les saisies invalides retombent sur la valeur courante :

```xml
<lh-color-picker format="rgb"></lh-color-picker>
```

## Toucher-glisser

Le panneau de saturation / les curseurs sont isomorphes à la branche MP d'uniapp : touchstart enregistre l'axe et préchauffe la mesure, touchmove convertit en temps réel par rapport au rectangle du curseur via `touches[0]` et soumet la valeur, touchend clôt la session.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Couleur courante (chaîne hex / rgb ; chaîne vide = aucune sélection) | string | `''` |
| format | Format de sortie `hex` / `rgb` | string | `hex` |
| show-alpha | Curseur d'opacité | boolean | `false` |
| predefine | Palette de couleurs prédéfinies (tableau de chaînes hex / rgb) | array | `[]` |
| size | Taille `small` / `medium` / `large` | string | `medium` |
| disabled | Désactivé | boolean | `false` |
| clearable | Possibilité d'effacer | boolean | `false` |
| placeholder | Texte d'attente en l'absence de sélection | string | `''` |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | La couleur change (en temps réel au glissement, à la saisie et à la validation d'une couleur) | `{ value }` |
| change | La couleur change | `{ value }` |
| clear | Effacement | — |
| visible-change | Affichage / masquage du panneau | `{ visible }` |

## Dégradations de la plateforme

- Le fond du panneau de saturation est une couleur unie hsl correspondant à la teinte courante (identique à la branche MP d'uniapp ; les dégradés doubles « blanc → couleur pure sur l'horizontale, transparent → noir sur la verticale » n'existent pas dans les sources de styles share ; cette plateforme n'ajoute pas de visuel de son propre chef et laisse share les compléter uniformément)
- Les ajustements fins au clavier (modèle slider APG) ne sont pas intégrés : pas d'événements clavier en MP ; le glissement / les couleurs prédéfinies / la saisie font foi
- Les attributs aria ne sont pas intégrés (pas de canal d'attributs d'accessibilité en MP)
