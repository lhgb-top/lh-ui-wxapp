# Sélecteur segmenté

Contrôle segmenté à choix unique : la normalisation des options et la détermination de la sélection utilisent les fonctions pures de share core.

<div class="sim-frame">
  <div class="lh-segmented">
    <span class="lh-segmented__option lh-segmented__option--checked">Jour</span>
    <span class="lh-segmented__option">Semaine</span>
    <span class="lh-segmented__option">Mois</span>
    <span class="lh-segmented__option">Année</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-segmented
  model-value="{{seg}}"
  options="{{[{label:'A',value:'a'},{label:'B',value:'b'}]}}"
  bind:change="onChange"
></lh-segmented>
```

```ts
Page({
  data: { seg: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ seg: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée | string \| number | — |
| options | Options (`{label, value, disabled?}`) | array | `[]` |
| disabled | Désactivé | boolean | `false` |
| size | Taille | string | `''` |
