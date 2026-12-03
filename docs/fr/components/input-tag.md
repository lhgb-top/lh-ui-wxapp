# Saisie de tags

Saisie d'un ensemble de textes sous forme de tags : l'ajout / la suppression passent par les fonctions pures de share core (`insertInputTag` / `removeInputTag` / `getInputTagClassNames` en sont la source de vérité).

<div class="sim-frame">
  <div class="lh-input-tag">
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Encre</span><span class="lh-input-tag__tag-close">✕</span></span>
    <span class="lh-input-tag__tag"><span class="lh-input-tag__tag-text">Pigment</span><span class="lh-input-tag__tag-close">✕</span></span>
    <input class="lh-input-tag__input" placeholder="Saisissez, puis appuyez sur Terminé">
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input-tag
  model-value="{{tags}}"
  placeholder="Saisissez, puis appuyez sur Terminé"
  bind:change="onChange"
  bind:add="onAdd"
  bind:remove="onRemove"
></lh-input-tag>
```

```ts
Page({
  data: { tags: ['Encre'] },
  onChange(event: { detail?: { value?: string[] } }) {
    this.setData({ tags: event.detail?.value ?? [] })
  },
})
```

## Touche de validation

`trigger` indique le mode de soumission : `enter` (par défaut, touche OK du clavier virtuel), `comma` (soumission à la saisie d'une virgule), `space` (soumission à la saisie d'un espace) :

```xml
<lh-input-tag trigger="comma" placeholder="Saisissez, puis tapez une virgule"></lh-input-tag>
<lh-input-tag trigger="space" placeholder="Saisissez, puis tapez un espace"></lh-input-tag>
```

## Limite / Doublons / Lecture seule / Désactivé

```xml
<lh-input-tag max="{{3}}" placeholder="3 tags maximum"></lh-input-tag>
<lh-input-tag allow-duplicate="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Lecture seule']}}" readonly="{{true}}"></lh-input-tag>
<lh-input-tag model-value="{{['Désactivé']}}" disabled="{{true}}"></lh-input-tag>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Tags courants | string[] | `[]` |
| trigger | Touche de soumission `enter` / `comma` / `space` | string | `enter` |
| placeholder | Espace réservé | string | `''` |
| max | Limite du nombre de tags (un nombre non positif désactive la limite) | number | `0` |
| allow-duplicate | Autoriser les tags en double | boolean | `false` |
| readonly | Lecture seule (ne rend ni le champ de saisie ni le bouton de fermeture) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Les tags changent | `{ value }` |
| change | Les tags changent | `{ value }` |
| add | Soumission d'un tag | `{ tag }` |
| remove | Suppression d'un tag | `{ tag }` |

## Dégradations sur l'app

- La navigation clavier / la suppression du dernier tag par backspace n'est pas intégrée : le `<input>` MP n'a pas d'événements de touche, enter passe par `bindconfirm` (touche OK du clavier virtuel), comma / space sont déterminés par le dernier caractère de la valeur saisie ; la suppression d'un tag se fait par le clic sur `__tag-close`
- Aucune transition liée ; les attributs aria ne sont pas intégrés (pas de canal d'attributs d'accessibilité en MP)
