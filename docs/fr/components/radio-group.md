# RadioGroup (groupe de boutons radio)

Conteneur de groupe à choix unique : le groupe maintient la valeur actuellement sélectionnée
(`model-value` contrôlé) ; le clic sur un enfant remonte au groupe via les relations natives de
WeChat, puis le groupe distribue uniformément l'état sélectionné / la désactivation au niveau du
groupe / la taille au niveau du groupe. En l'absence d'étiquette de groupe, l'usage de
`lh-radio` consistant à « transmettre model-value au niveau page » demeure inchangé.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary lh-radio--checked"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Encre de Chine (sélectionné)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-radio lh-radio--primary"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Danqing</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-radio lh-radio--primary lh-radio--disabled"><span class="lh-radio__box"></span></span>
      <span class="lh-radio__label" style="font-size: 14px;">Élément désactivé au niveau du groupe</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<view class="demo-note">Valeur actuelle : {{picked}}</view>
<lh-radio-group model-value="{{picked}}" bind:change="onChange">
  <lh-radio label="Encre de Chine" value="ink"></lh-radio>
  <lh-radio label="Danqing" value="danqing"></lh-radio>
  <lh-radio label="Xieyi (désactivé)" value="xieyi" disabled></lh-radio>
</lh-radio-group>
```

```ts
Page({
  data: { picked: 'ink' },
  onChange(event: { detail?: { value?: unknown } }) {
    this.setData({ picked: event.detail?.value })
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Valeur actuellement sélectionnée (contrôlée) | `unknown` | `undefined` |
| disabled | Désactivation au niveau du groupe (cumulée avec celle des enfants) | `boolean` | `false` |
| size | Taille au niveau du groupe (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Nom de formulaire natif (espace réservé de contrat) | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Changement de la valeur sélectionnée (pas de déclenchement en cas de re-sélection du même élément) | `{ value }` |

## Accessibilité

- L'enveloppe du groupe porte `aria-role="radiogroup"` ; la marque de sélection est dessinée
  par le pseudo-élément `.lh-radio__box::after`

## Protocole relations (notes d'implémentation côté plateforme)

Isomorphe à lh-checkbox-group : le groupe déclare descendant et l'enfant déclare ancestor ;
lors de l'attachement, l'enfant interroge le groupe pour obtenir l'état initial, puis le groupe
distribue à la liaison (de manière idempotente) ; la source de vérité de la sélection est
share core (`isRadioChecked`, comparaison Object.is).
