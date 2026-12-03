# Recherche

Champ de recherche : enveloppe sémantique de recherche de l'input (forme + touche de
recherche + annulation). Déclenchement anti-rebond (les saisies multiples dans la fenêtre
sont fusionnées en une seule réécriture de `modelValue`), les noms de classe et l'affichage
du bouton d'effacement consomment tous la logique pure de
`@lh-ui/share/lib/core/search/logic` ; la saisie est un input natif
(`confirm-type="search"`, `bindconfirm` mappé sur l'événement `search`).

<div class="sim-frame">
  <div style="display: flex; align-items: center; gap: 4px; height: 32px; padding: 0 12px; border: 1px solid #D8D3CC; border-radius: 999px; background: #FAF6F0; font-size: 14px; color: #2C2C2C;">
    <span style="color: #8A8A8A;">⌕</span>
    <span style="flex: 1; color: #B0B0B0;">Saisir un mot-clé</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences entre plateformes (inscrites)** : la touche de recherche est portée par
> l'input natif via `confirm-type="search"` + `bindconfirm` (les trois plateformes web
> utilisant la touche Entrée) ; le bouton d'effacement n'est pas non plus affiché dans
> l'état en lecture seule / désactivé (dérivation identique par fonction pure).

## Utilisation de base

```xml
<lh-search
  model-value="{{value}}"
  placeholder="Saisir un mot-clé"
  aria-label="Rechercher des produits"
  bindinput="onInput"
  bindsearch="onSearch"
  bindclear="onClear"
/>
```

```ts
Page({
  data: { value: '', times: 0 },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
  onSearch(event: { detail?: { value?: string } }) {
    this.setData({ times: this.data.times + 1 })
  },
})
```

## Angle droit et bouton d'annulation

```xml
<lh-search model-value="{{value}}" shape="square" cancel-text="Annuler" bindcancel="onCancel" />
```

Le bouton d'annulation n'est restitué que lorsqu'une chaîne non vide est transmise à
`cancel-text` (le clic déclenche l'événement `cancel`).

## Désactivé et en lecture seule

```xml
<lh-search model-value="Terme fixe" disabled="{{true}}" />
<lh-search model-value="Terme en lecture seule" readonly="{{true}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Terme de recherche (contrôlé) | `string` | `''` |
| placeholder | Texte de l'espace réservé | `string` | `''` |
| shape | Forme | `"round" \| "square"` | `'round'` |
| clearable | Afficher le bouton d'effacement lorsqu'il y a une valeur | `boolean` | `true` |
| disabled | Désactivé | `boolean` | `false` |
| readonly | Lecture seule (focalisable, mais la saisie est interdite) | `boolean` | `false` |
| max-length | Longueur maximale de la saisie (0 = pas de troncature) | `number` | `0` |
| cancel-text | Texte du bouton d'annulation (absent / chaîne vide = non restitué) | `string` | `''` |
| aria-label | Nom d'accessibilité (en l'absence de valeur, repli sur placeholder / la valeur) | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Changement du terme de recherche (réécrit après fusion anti-rebond ; chemin v-model) | `{ value }` |
| search | Soumission de la recherche (input natif confirm-type=search) | `{ value }` |
| cancel | Clic sur le bouton d'annulation | — |
| clear | Clic sur le bouton d'effacement (réécrit une chaîne vide après l'effacement) | — |
| focus | Focalisation | — |
| blur | Perte de focalisation (les valeurs anti-rebond en attente sont flushées avant la perte de focalisation) | — |

## Accessibilité

Le nœud racine porte `aria-role="searchbox"` ; en l'absence d'`aria-label`
transmis, le repli suit la priorité `aria-label > placeholder > valeur` ; le bouton
d'effacement porte son propre `aria-label="Effacer"`.
