# Barre d’onglets inférieure

Navigation inférieure au niveau de l'application : séquence d'onglets pilotée par `items`
(icône + libellé + badge / point), l'onglet actif est contrôlé (`model-value`, écrêté aux
bornes). `fixed` vaut `true` par défaut (z-index 1050, au-dessus de navbar, en dessous de
floating-panel), `placeholder` vaut `true` par défaut pour réserver l'espace et éviter
l'affaissement, `safe-area-inset-bottom` vaut `true` par défaut pour réserver la zone de
sécurité inférieure. Aucune intégration de routage : la sélection émet `select` +
`update:model-value`, c'est à l'utilisateur d'appeler `wx.switchTab` ou similaire dans le
rappel.

> **Différences entre plateformes (consignées)** : les icônes sont rendues sous forme de
> classes de glyphes iconfont (les modèles de Mini Program ne prennent pas en charge
> SVG, même convention que lh-icon) ; l'icône d'état actif `activeIcon` se replie sur
> `icon` en l'absence de valeur ; la géométrie de l'espace réservé est implémentée sur
> ce terminal (vue `.lh-tabbar__placeholder`, hauteur de 50 px, identique à la valeur du
> jeton de share styles).

<div class="sim-frame">
  <div style="padding: 12px 0;">
    <div style="display: flex; align-items: stretch; height: 50px; background: #FFFFFF; border-top: 1px solid #E5E0D8;">
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #2B4C7C; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--home" style="font-size: 22px; line-height: 1;"></span>
        <span>Accueil</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--find" style="font-size: 22px; line-height: 1;"></span>
        <span>Découvrir</span>
        <span style="position: absolute; top: -2px; left: 50%; transform: translateX(-50%); min-width: 16px; padding: 0 4px; border-radius: 8px; background: #C45656; color: #FFF; font-size: 10px; line-height: 16px; text-align: center;">5</span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #5A5A5A; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--message" style="font-size: 22px; line-height: 1;"></span>
        <span>Messages</span>
        <span style="position: absolute; top: 0; left: 50%; transform: translateX(4px); width: 8px; height: 8px; border-radius: 50%; background: #C45656;"></span>
      </div>
      <div style="position: relative; flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px; color: #B9BDC5; font-size: 12px;">
        <span class="lh-iconfont lh-iconfont--user" style="font-size: 22px; line-height: 1;"></span>
        <span>Profil</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (badge et point en positionnement absolu)</p>

## Utilisation de base

`items` est la liste des onglets, `model-value` est l'index de l'onglet actif (contrôlé,
écrêté aux bornes) :

```xml
<lh-tabbar
  model-value="{{active}}"
  items="{{items}}"
  bind:select="onSelect"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    active: 0,
    items: [
      { text: 'Accueil', icon: 'home' },
      { text: 'Découvrir', icon: 'find', activeIcon: 'find-fill' },
      { text: 'Messages', icon: 'message', dot: true },
      { text: 'Profil', icon: 'user' },
    ],
  },
  onSelect(e) {
    const { index, item } = e.detail
    this.setData({ active: index })
    console.log('Bascule vers', item.text)
  },
  onUpdate(e) {
    this.setData({ active: e.detail.value })
  },
})
```

## Badge et point

`badge` est un badge numérique (au-delà de 99, `99+` s'affiche), `dot` est un point de
notification ; en cas de présence simultanée, `badge` prime :

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Messages', icon: 'message', badge: 120 },
    { text: 'Actualités', icon: 'find', dot: true },
  ]}}"
/>
```

## Élément désactivé

Un élément `disabled` est grisé et le clic est sans effet (`select` n'est pas émis) :

```xml
<lh-tabbar
  model-value="{{0}}"
  items="{{[
    { text: 'Accueil', icon: 'home' },
    { text: 'Désactivé', icon: 'user', disabled: true },
  ]}}"
/>
```

## Forme non fixée

Avec `fixed="{{false}}"`, le rendu suit le flux du document (sans espace réservé) ;
`safe-area-inset-bottom` contrôle la réserve de la zone de sécurité inférieure :

```xml
<lh-tabbar model-value="{{0}}" items="{{items}}" fixed="{{false}}" safe-area-inset-bottom="{{false}}" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Index de l'onglet actif (contrôlé, écrêté aux bornes) | number | `0` |
| items | Liste des onglets (voir ci-dessous) | array | `[]` |
| fixed | Fixé en bas | boolean | `true` |
| placeholder | Espace réservé en mode fixed pour éviter l'affaissement | boolean | `true` |
| safe-area-inset-bottom | Réserve de la zone de sécurité inférieure | boolean | `true` |

### Champs items

| Champ | Description | Type |
| --- | --- | --- |
| text | Libellé de l'onglet | string |
| icon | Nom de l'icône (nom de glyphe iconfont) | string |
| activeIcon | Nom de l'icône d'état actif (se replie sur icon en l'absence de valeur) | string |
| dot | Point de notification (exclusif avec badge, badge prime) | boolean |
| badge | Badge numérique (au-delà de 99, 99+ s'affiche ; avec true, un point s'affiche) | number / true |
| disabled | Désactive l'élément (grisé, non cliquable) | boolean |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Bascule d'onglet (non émis pour un élément désactivé ou une nouvelle activation du même onglet) | `{ index, item }` |
| update:model-value | Changement de l'index actif (canal contrôlé) | `{ value }` |
