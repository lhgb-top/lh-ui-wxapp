# Mentions

Champ de saisie des mentions @ : le contexte de mention, le filtrage des candidats et la réécriture
de la sélection reposent tous sur les fonctions pures de share core (sources de vérité :
`getMentionContext` / `insertMention` / `filterMentionOptions`).

<div class="sim-frame">
  <div class="lh-mentions">
    <input class="lh-mentions__inner" value="Veuillez @Zhang San réviser">
  </div>
  <div style="height: 8px;"></div>
  <div class="lh-mentions__dropdown" style="position: static; visibility: visible; max-width: 320px;">
    <div class="lh-mentions__option">Zhang San</div>
    <div class="lh-mentions__option lh-mentions__option--selected">Li Si</div>
    <div class="lh-mentions__option lh-mentions__option--disabled" style="opacity: 0.5;">Zhao Liu (désactivé)</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-mentions
  model-value="{{text}}"
  options="{{members}}"
  placeholder="Saisissez @ pour ouvrir la liste des membres"
  bind:change="onChange"
  bind:select="onSelect"
></lh-mentions>
```

```ts
Page({
  data: {
    text: '',
    members: [
      { label: 'Zhang San', value: 'zhangsan' },
      { label: 'Li Si', value: 'lisi' },
    ],
  },
  onChange(event: { detail?: { value?: string } }) {
    this.setData({ text: event.detail?.value ?? '' })
  },
  onSelect(event: { detail?: { option?: { label?: string; value?: string } } }) {
    console.log('Sélectionné : ', event.detail?.option)
  },
})
```

Saisissez `@` en fin de texte pour ouvrir le panneau des candidats ; continuez la saisie pour
filtrer les candidats. Contrat de share : ce qui est réécrit dans le texte est
`prefix + label + espace` (forme lisible `@Zhang San`), tandis que l'identifiant machine `value`
est transmis via l'événement `select`.

## Multiligne

Avec `multiline`, le champ de saisie devient un textarea :

```xml
<lh-mentions multiline="{{true}}" options="{{members}}"></lh-mentions>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Texte actuel (fragments @ inclus) | string | `''` |
| options | Membres candidats (label affiché et réécrit, value identifiant machine ; peut être désactivé) | array | `[]` |
| prefix | Caractère déclencheur | string | `@` |
| placeholder | Espace réservé | string | `''` |
| disabled | Désactivé | boolean | `false` |
| multiline | Multiligne (forme textarea) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Modification du texte | `{ value }` |
| change | Modification du texte | `{ value }` |
| select | Sélection d'un membre candidat | `{ option }` |
| visible-change | Affichage / masquage du panneau | `{ visible }` |

## Dégradations sur l'app

- La position du curseur n'est pas lisible : le `bindinput` d'un `<input>` MP ne transporte pas la
  position du curseur ; la fin du texte est systématiquement considérée comme le curseur — seule
  la forme « déclenchement de @ en fin de texte » est prise en charge, pas le déclenchement de @
  en milieu de texte (même approche que la branche MP d'uniapp)
- La navigation clavier n'est pas prise en charge (les MP n'ont pas d'événements clavier) ;
  les attributs aria ne sont pas pris en charge (canal d'accessibilité des MP)
- Le masque transparent intra-page `__mask` et le conteneur de défilement de la liste de
  suggestions `__options` sont des correctifs à la compilation (uniapp les écrit dans les styles
  inline du SFC, voir l'enregistrement « règle 2 » du AGENTS.md)
