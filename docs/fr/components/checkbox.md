# Case à cocher

Forme à vue autodessinée (le visuel du composant est identique sur toutes les plateformes), la marque de cochage utilise iconfont.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 12px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Cochée</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Non cochée</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Désactivée</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base (sous contrôle individuel)

```xml
<lh-checkbox label="Accepter les conditions d'utilisation" checked="{{checked}}" bind:change="onChange"></lh-checkbox>
```

```ts
Page({
  data: { checked: false },
  onChange(event: { detail?: { checked?: boolean } }) {
    this.setData({ checked: event.detail?.checked ?? false })
  },
})
```

## Sélection multiple en liste (collection maintenue vous-même)

```xml
<lh-checkbox
  wx:for="{{options}}"
  wx:key="value"
  label="{{item.label}}"
  value="{{item.value}}"
  checked="{{selected.includes(item.value)}}"
  data-value="{{item.value}}"
  bind:change="onItemChange"
></lh-checkbox>
```

```ts
Page({
  data: {
    options: [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }],
    selected: ['a'] as string[],
  },
  onItemChange(event) {
    const { checked } = event.detail
    const value = event.currentTarget.dataset.value
    const next = checked
      ? [...this.data.selected, value]
      : this.data.selected.filter((v) => v !== value)
    this.setData({ selected: next })
  },
})
```

> P1 fournira un composant `lh-checkbox-group` prenant en charge la sémantique de collection (aligné sur les composants de formulaire des autres plateformes).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Valeur de l'élément (collectée en mode collection) | any | — |
| label | Texte du label | string | — |
| disabled | Désactivé | boolean | `false` |
| checked | État coché contrôlé | boolean | `false` |
| indeterminate | État indéterminé (modificateur `--indeterminate`, cas de la case « tout sélectionner » ; prioritaire sur le rendu de checked) | boolean | `false` |

## Slots

| Slot | Description |
| --- | --- |
| default | Texte du label en filet de sécurité (la prop label prime ; en cas de coexistence des deux, ajouté à la suite de label) |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:change | Bascule | `{ checked, value }` |
