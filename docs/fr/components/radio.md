# Bouton radio

Règle de sélection (source de vérité share `isRadioChecked`) : `model-value` est égal à la `value` de l'élément via `Object.is`.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option A (sélectionné)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Option B</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-radio label="Option A" value="a" model-value="{{current}}" bind:change="onChange"></lh-radio>
<lh-radio label="Option B" value="b" model-value="{{current}}" bind:change="onChange"></lh-radio>
```

```ts
Page({
  data: { current: 'b' },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ current: event.detail?.value ?? '' })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur de l'élément | any | — |
| label | Texte du label | string | — |
| disabled | Désactivé | boolean | `false` |
| model-value | Valeur actuellement sélectionnée | any | — |
| type | Type sémantique (modificateur de classe) | string | `primary` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du label de repli (la prop label prime ; lorsque les deux sont présents, il est concaténé à la suite du label) |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:change | Sélection d'un élément | `{ value }` |
