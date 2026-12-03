# Interrupteur

Rendu dessiné à la main (les styles du `<switch>` intégré étant difficiles à harmoniser
entre les plateformes, le rendu est dessiné à la main afin d'aligner l'aspect visuel
sur les autres plateformes).

<div class="sim-frame">
  <div style="display: flex; gap: 16px; align-items: center;">
    <span class="lh-switch lh-switch--checked"><span class="lh-switch__core"></span></span>
    <span class="lh-switch"><span class="lh-switch__core"></span></span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-switch checked="{{checked}}" bind:change="onChange"></lh-switch>
```

```ts
Page({
  data: { checked: true },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Avec texte / états

```xml
<lh-switch active-text="Activé" inactive-text="Désactivé"></lh-switch>
<lh-switch loading></lh-switch>
<lh-switch disabled></lh-switch>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| checked | État sélectionné (contrôlé) | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| loading | Chargement en cours (les clics sont bloqués, une icône rotative est affichée) | boolean | `false` |
| size | Taille | string | Configuration globale ou `medium` |
| active-text | Texte de l'état activé | string | — |
| inactive-text | Texte de l'état désactivé | string | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:change | Bascule | `{ checked }` |
