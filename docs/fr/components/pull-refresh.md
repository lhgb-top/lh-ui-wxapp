# Actualisation par tirage

Actualisation par tirage : la machine à états des gestes pulling → loosing → loading → success,
ainsi que la conversion des déplacements, consomment intégralement la logique pure de
`@lh-ui/share/lib/core/pull-refresh/logic`. Sur ce terminal, le support du défilement est le
scroll-view auto-rendu par le composant (série de props `refresher-enabled`, pas de gestion
manuelle des gestes).

<div class="sim-frame">
  <div style="max-height: 160px; overflow-y: auto; border: 1px solid #e5e6eb; border-radius: 8px; padding: 0 12px;">
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Élément 1</div>
    <div style="padding: 10px 0; border-bottom: 1px dashed #e5e6eb;">Élément 2</div>
    <div style="padding: 10px 0;">Élément 3</div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

> **Différences entre plateformes (consignées)** : uniapp/wxapp utilisent le mappage des
> événements refresher du scroll-view ; le terminal alipay n'a pas de refresher et dégrade vers
> `onPullDownRefresh` au niveau page (usage de niveau page consigné) ; les trois terminaux web
> utilisent des gestes tactiles.

## Utilisation de base

```xml
<lh-pull-refresh
  model-value="{{refreshing}}"
  head-height="{{50}}"
  bindinput="onInput"
  bindrefresh="onRefresh"
>
  <view wx:for="{{items}}" wx:key="*this" class="item">Élément {{item}}</view>
</lh-pull-refresh>
```

```ts
Page({
  data: { refreshing: false, items: [1, 2, 3], times: 0 },
  onInput(event: { detail?: { value?: boolean } }) {
    this.setData({ refreshing: event.detail?.value ?? false })
  },
  onRefresh() {
    setTimeout(() => {
      this.setData({ times: this.data.times + 1 })
      this.setData({
        items: [1, 2, 3].map((i) => i + this.data.times * 3),
        refreshing: false,
      })
    }, 800)
  },
})
```

## En-tête personnalisé

Le slot nommé `head` remplace les textes d'indication par défaut :

```xml
<lh-pull-refresh model-value="{{refreshing}}">
  <view slot="head"><text>Tirer pour actualiser</text></view>
  <view>Contenu</view>
</lh-pull-refresh>
```

## Désactivation

```xml
<lh-pull-refresh model-value="{{false}}" disabled="{{true}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Actualisation en cours (contrôlé) | `boolean` | `false` |
| head-height | Hauteur de l'en-tête / seuil de déclenchement px (mappé sur refresher-threshold) | `number` | `50` |
| pulling-text | Indication de tirage (si non transmis, pullRefresh.pulling du pack de langues) | `string` | `''` |
| loosing-text | Indication de relâchement (si non transmis, pullRefresh.loosing du pack de langues) | `string` | `''` |
| loading-text | Indication d'actualisation (si non transmis, pullRefresh.loading du pack de langues) | `string` | `''` |
| success-text | Indication de succès (si non transmis, pullRefresh.success du pack de langues) | `string` | `''` |
| disabled | Désactiver le tirage (refresher-enabled=false) | `boolean` | `false` |
| aria-label | Nom accessible | `string` | `''` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| input | Changement de l'état d'actualisation (écrit true au déclenchement ; chemin v-model) | `{ value }` |
| refresh | Déclenchement de l'actualisation en haut (mettre model-value=false après la récupération des données) | — |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de la page |
| head | En-tête personnalisé |

## Accessibilité

Le nœud racine porte `aria-busy` reflétant l'actualisation en cours ; `aria-label` est vide
s'il n'est pas transmis.
