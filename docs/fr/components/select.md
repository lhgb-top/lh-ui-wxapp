# Sélecteur

Sélection déroulante : déclencheur (texte / effacement / flèche) + calque (porté par
`lh-root-portal`, positionnement par mesure sur deux images) + masque transparent
intégré à la page (fermeture au clic extérieur). Les options sont portées par un
`scroll-view` dans le panneau ; lorsque `filterable` est activé, le panneau contient
un champ de filtrage.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value">Option 1</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
    <div class="lh-select">
      <div class="lh-select__trigger">
        <span class="lh-select__value lh-select__value--placeholder">Veuillez sélectionner</span>
        <span class="lh-select__arrow">▾</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-select model-value="{{value}}" options="{{options}}" bind:change="onChange"></lh-select>
```

```ts
Page({
  data: {
    value: '',
    options: [
      { label: 'Option 1', value: '1' },
      { label: 'Option 2', value: '2' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée | any | — |
| options | Options (`{label, value, disabled?}`) | array | `[]` |
| size | Taille | string | `''` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| placeholder | Espace réservé | string | `''` |
| filterable | Filtrable | boolean | `false` |
| placement | Côté du déploiement | string | `bottom` |

## Dégradations sur l'app

- Les transitions d'animation ne sont pas liées (les états d'entrée / sortie sont
  portés directement par l'ouverture / fermeture de visible)
- La navigation clavier n'est pas prise en charge (le MP n'a pas d'événements clavier)
