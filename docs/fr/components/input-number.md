# InputNumber (compteur)

Saisie numérique : contrôles `+/-` + brouillon de saisie au clavier. Les contraintes de plage et le pas passent par les fonctions pures de share core.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px;">
    <div class="lh-input-number">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="3">
      <span class="lh-input-number__increase">+</span>
    </div>
    <div class="lh-input-number" style="opacity: 0.5;">
      <span class="lh-input-number__decrease">−</span>
      <input class="lh-input-number__input" value="10" disabled>
      <span class="lh-input-number__increase">+</span>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input-number model-value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onChange"></lh-input-number>
```

```ts
Page({
  data: { count: 1 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ count: event.detail?.value ?? 0 })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur liée | number \| null | `null` |
| min | Valeur minimale | number | `-Infinity` |
| max | Valeur maximale | number | `Infinity` |
| step | Pas | number | `1` |
| step-strictly | Seuls les multiples du pas sont autorisés en saisie | boolean | `false` |
| precision | Précision numérique | number | — |
| disabled | Désactivé | boolean | `false` |
| size | Taille | string | `''` |
| controls | Afficher les contrôles +/- | boolean | `true` |
| placeholder | Espace réservé | string | `''` |

## Dégradations sur l'app

- Le brouillon de saisie est validé à la perte de focus / à l'appui sur Entrée, même soumission en deux temps que uniapp
