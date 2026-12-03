# Champ de saisie

Champ de saisie avec étiquette flottante (interaction identique au floating label de Material 3, comportement aligné sur tous les terminaux).

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 20px;">
    <div class="lh-input">
      <span class="lh-input__label lh-input__label--float">Nom d'utilisateur</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="Veuillez saisir le nom d'utilisateur">
    </div>
    <div class="lh-input lh-input--disabled">
      <span class="lh-input__label">Remarque</span>
      <input class="lh-input__inner" style="width: 100%;" placeholder="État désactivé" disabled>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-input label="Nom d'utilisateur" placeholder="Veuillez saisir le nom d'utilisateur" value="{{value}}" bind:input="onInput"></lh-input>
```

Utilisation contrôlée : réécrivez value dans le rappel `bind:input` (même sémantique que le v-model de vue3) :

```ts
Page({
  data: { value: '' },
  onInput(event: { detail?: { value?: string } }) {
    this.setData({ value: event.detail?.value ?? '' })
  },
})
```

## Position de l'étiquette

```xml
<lh-input label="E-mail" label-position="top"></lh-input>
<lh-input label="Code de vérification" label-position="left"></lh-input>
```

Prend en charge `float` (par défaut, flottant) / `top` / `left` / `right` / `bottom`.

## Comptage de caractères

```xml
<lh-input label="Remarque" maxlength="{{20}}" show-word-limit></lh-input>
```

## Effaçable / Désactivé / Mot de passe

```xml
<lh-input label="Recherche" clearable></lh-input>
<lh-input label="Mot de passe" password></lh-input>
<lh-input label="Lecture seule" value="Non modifiable" disabled></lh-input>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur saisie (contrôlée) | string | `''` |
| type | Type de l'input natif (text/number/idcard/digit) | string | `text` |
| size | Taille | string | Configuration globale ou `medium` |
| label | Texte de l'étiquette | string | — |
| label-position | Position de l'étiquette | string | `float` |
| placeholder | Texte de l'espace réservé | string | — |
| password | Mode mot de passe | boolean | `false` |
| disabled | Désactivé | boolean | `false` |
| clearable | Effaçable | boolean | `false` |
| show-word-limit | Afficher le comptage de caractères | boolean | `false` |
| maxlength | Longueur maximale (-1 = illimitée) | number | — |
| minlength | Longueur minimale (pour l'affichage du comptage) | number | — |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:input | Saisie | `{ value }` |
| bind:change | Changement de valeur (identique à input) | `{ value }` |
| bind:focus | Prise de focus | — |
| bind:blur | Perte de focus | — |
| bind:clear | Clic sur le bouton d'effacement | — |
