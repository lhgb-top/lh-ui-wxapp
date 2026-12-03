# Étapes

Barre de navigation guidant l'utilisateur dans l'accomplissement d'une tâche selon un
processus.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-steps lh-steps--horizontal">
    <div class="lh-steps__item lh-steps__item--finish"><div class="lh-steps__head"><view class="lh-steps__icon">✓</view></div><div class="lh-steps__main"><view class="lh-steps__title">Remplir les informations</view></div></div>
    <div class="lh-steps__item lh-steps__item--process"><div class="lh-steps__head"><view class="lh-steps__icon">2</view></div><div class="lh-steps__main"><view class="lh-steps__title">Confirmer les informations</view></div></div>
    <div class="lh-steps__item"><div class="lh-steps__head"><view class="lh-steps__icon">3</view></div><div class="lh-steps__main"><view class="lh-steps__title">Paiement effectué</view></div></div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-steps current="{{current}}" clickable bind:change="onStepChange">
  <lh-step title="Remplir les informations" description="Champs obligatoires du formulaire"></lh-step>
  <lh-step title="Confirmer les informations" description="Vérification de la commande"></lh-step>
  <lh-step title="Paiement effectué" description="En attente d'expédition"></lh-step>
</lh-steps>
```

En mode horizontal avec renvoi à la ligne, la ligne de liaison de l'élément de fin de
ligne est retirée par `--line-last` (l'élément enfant reporte sa propre mesure ; en cas
d'échec de la mesure, dégradé sans accroche).

## Vertical

```xml
<lh-steps current="1" direction="vertical">
  <lh-step title="Création du projet" description="2026-11-03"></lh-step>
  <lh-step title="Première livraison" description="2026-11-04"></lh-step>
</lh-steps>
```

## Steps.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| current | Numéro de l'étape courante (à partir de 0) | number | `0` |
| direction | Direction (`horizontal` / `vertical`) | string | `horizontal` |
| clickable | Les étapes peuvent être changées par un clic | boolean | `false` |
| status | Surcharge du statut de l'étape courante (`process` / `finish` / `error` / `wait`) | string | — |

## Step.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre | string | — |
| description | Texte de description | string | — |
| icon | Icône personnalisée (glyphe texte ; par défaut `✓` / `✕` / numéro d'ordre) | string | — |

## Steps.events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:current | Renvoyé lors d'un changement par clic | `{ value }` |
| change | Déclenché lors d'un changement par clic | `{ current }` |
