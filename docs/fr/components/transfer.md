# Transfert

Double panneau (source à gauche / cible à droite), chacun avec un en-tête à sélection
globale + recherche + liste `scroll-view`, et au milieu des boutons de déplacement
bidirectionnels. Le partitionnement / la sélection / la sélection globale / les
déplacements / le filtrage passent tous par les fonctions pures de share core ; les cases
à cocher intègrent le `lh-checkbox` de ce dépôt.

<div class="sim-frame">
  <div class="lh-transfer" style="display: flex; gap: 12px; align-items: center;">
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">0 / 3</span>
        <span>Liste source</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option 1</span>
        </label>
        <label class="lh-transfer-panel__item lh-transfer-panel__item--disabled" style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
          <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option 2 (désactivée)</span>
        </label>
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option 3</span>
        </label>
      </div>
    </div>
    <div class="lh-transfer__actions">
      <span class="lh-transfer__button">→</span>
      <span class="lh-transfer__button">←</span>
    </div>
    <div class="lh-transfer-panel" style="flex: 1;">
      <div class="lh-transfer-panel__header">
        <span class="lh-transfer-panel__checkbox"></span>
        <span class="lh-transfer-panel__count">1 / 3</span>
        <span>Liste cible</span>
      </div>
      <div class="lh-transfer-panel__body">
        <label style="display: flex; align-items: center; gap: 8px;">
          <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
          <span class="lh-transfer-panel__item-label">Option 4</span>
        </label>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-transfer data="{{data}}" model-value="{{value}}" bind:change="onChange"></lh-transfer>
```

```ts
Page({
  data: {
    value: [] as Array<string | number>,
    data: [{ key: '1', label: 'Option 1' }, { key: '2', label: 'Option 2' }],
  },
  onChange(event: { detail?: { value?: Array<string | number> } }) {
    this.setData({ value: event.detail?.value ?? [] })
  },
})
```

`model-value` est la liste des clés de gauche (source) ; après un déplacement, elle est
renvoyée via `update:model-value` / `change`.

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| data | Données complètes (`{key, label, disabled?}`) | array | `[]` |
| model-value | Liste des clés de gauche (source), contrôlée | array | `[]` |
| disabled | Désactivé | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Changement de la liste des clés source | `{ value }` |
| change | Déplacement terminé | `{ value, direction }` |

## Dégradations sur l'app

- La navigation au clavier n'est pas implémentée
- Les titres des panneaux passent par les locales de share (`transfer.sourceTitle` /
  `transfer.targetTitle`), basculés via `<lh-config-provider locale="en-US">` ou
  `setLhConfig({ locale })`, avec repli sur le chinois si la langue n'est pas trouvée ;
  les textes d'espace réservé / d'état vide restent en chinois
- L'état partiel de la case de sélection globale : porté par la prop `indeterminate` de
  `lh-checkbox` (l'état intermédiaire rend le style partiel `--indeterminate`)
