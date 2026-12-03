# Descriptions

Affiche en groupes des informations en lecture seule selon une mise en page tabulaire : label + contenu, avec prise en charge de plusieurs colonnes et de l'enjambement de colonnes.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-descriptions">
    <div class="lh-descriptions__header">Informations du compte</div>
    <div class="lh-descriptions__body">
      <div class="lh-descriptions__row" style="display: flex;">
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Nom d'utilisateur</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">lhgb</div>
        <div class="lh-descriptions__label" style="flex: 0 0 16.6667%;">Rôle</div>
        <div class="lh-descriptions__content" style="flex: 0 0 16.6667%;">Mainteneur</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-descriptions
  title="Informations du compte"
  items="{{items}}"
></lh-descriptions>
```

```ts
Page({
  data: {
    items: [
      { label: "Nom d'utilisateur", value: 'lhgb' },
      { label: 'Rôle', value: 'Mainteneur' },
      { label: 'Dépôt', value: 'lh-ui-wxapp', span: 2 },
    ],
  },
})
```

## Avec bordure

```xml
<lh-descriptions title="Avec bordure" column="2" border items="{{items}}"></lh-descriptions>
```

Les éléments sont normalisés selon `span` pour le passage à la ligne (1 par défaut, écrêté au-delà de la largeur des colonnes) ; lorsque la dernière ligne est incomplète, des cellules de remplissage sont ajoutées automatiquement.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| title | Titre | string | — |
| column | Nombre de colonnes par ligne | number | `3` |
| border | Afficher la bordure | boolean | `false` |
| items | Liste des éléments (`label` / `value` / `span`) | array | `[]` |

## Champs Items

| Champ | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| label | Label de l'élément | string | — |
| value | Contenu de l'élément | string / number | — |
| span | Nombre de colonnes occupées (1 par défaut, écrêté au-delà de column) | number | — |
