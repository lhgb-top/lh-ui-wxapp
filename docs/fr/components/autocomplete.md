# Saisie automatique

Champ de saisie avec suggestions filtrées à la frappe : le filtrage repose sur
une fonction pure de share core (source de vérité `filterSuggestions`) ; le
panneau de suggestions est porté par `lh-root-portal` + mesure sur deux images +
masque transparent intégré à la page.

<div class="sim-frame">
  <div class="lh-autocomplete">
    <input class="lh-autocomplete__inner" value="Encre" placeholder="Saisir un mot-clé">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-autocomplete__dropdown" style="position: static; visibility: visible; max-width: 240px;">
    <div class="lh-autocomplete__option lh-autocomplete__option--selected">Style encre</div>
    <div class="lh-autocomplete__option">Encre et couleurs</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-autocomplete
  model-value="{{value}}"
  options="{{options}}"
  placeholder="Saisir un mot-clé"
  bind:change="onChange"
  bind:select="onSelect"
></lh-autocomplete>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Style encre', value: 'ink' },
      { label: 'Paysage vert et bleu', value: 'landscape' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { value?: string | number } }) {
    console.log('Valeur sélectionnée :', event.detail?.value)
  },
})
```

Convention share : `label` est le texte d'affichage et de rappel dans le champ,
`value` est la valeur soumise — après sélection, le champ est rempli avec le
label, `model-value` / `change` soumettent la value, et `select` transporte les
deux.

## Critère de filtrage

Lorsque `case-sensitive` est désactivé, la casse est ignorée ; lorsque `trim`
est activé, les espaces en début et en fin de la chaîne de requête sont
supprimés avant le filtrage (source de vérité : `filterSuggestions` de share).
Une requête vide renvoie toutes les options.

## Déploiement à la focalisation

Lorsque `open-on-focus` est activé (par défaut), le panneau de suggestions se
déploie dès la focalisation ; désactivé, il ne se déploie qu'à la saisie.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur courante (en cours de saisie, c'est la requête ; après sélection, la value de l'option) | string | `''` |
| options | Options (label pour l'affichage et le rappel, value pour la soumission ; `disabled` possible) | array | `[]` |
| case-sensitive | Filtrage sensible à la casse | boolean | `false` |
| trim | Trim de la requête avant le filtrage | boolean | `true` |
| placeholder | Espace réservé | string | `''` |
| disabled | Désactivé | boolean | `false` |
| open-on-focus | Déployer le panneau de suggestions dès la focalisation | boolean | `true` |
| placement | Côté du déploiement | string | `bottom` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Changement de valeur (émit à chaque saisie ; soumet la value après sélection) | `{ value }` |
| change | Changement de valeur | `{ value }` |
| select | Sélection d'une suggestion | `{ value, option }` |
| visible-change | Affichage / masquage du panneau | `{ visible }` |

## Dégradations sur l'app

- La navigation clavier (surlignage haut/bas, Esc, Enter pour sélectionner)
  n'est pas prise en charge : l'entrée MP n'a pas d'événements clavier, un clic
  sur une option sélectionne celle-ci
- Le suivi du surlignage avec le geste n'est pas pris en charge ; les attributs
  aria ne sont pas pris en charge (canal d'attributs d'accessibilité MP)
- La prop fonctionnelle `fetch-suggestions` n'est pas prise en charge : le
  filtrage passe systématiquement par la liste statique options +
  `filterSuggestions` de share
- Le masque transparent intégré à la page `__mask` et le conteneur de
  défilement de la liste de suggestions `__options` sont des correctifs de la
  compilation (écrits en styles SFC en ligne côté uniapp, voir l'inscription au
  rouge 2 du AGENTS.md)
