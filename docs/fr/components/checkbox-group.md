# CheckboxGroup (groupe de cases à cocher)

Conteneur de groupe de cases à cocher : le groupe maintient en interne la collection des valeurs sélectionnées (`model-value` contrôlé), les clics sur les sous-éléments sont remontés au groupe via les relations natives de WeChat, et le groupe redistribue ensuite uniformément l'état coché, la désactivation au niveau du groupe et la taille au niveau du groupe — la couche page n'a plus besoin de maintenir manuellement le tableau des valeurs. Si vous n'écrivez pas de label de groupe, l'usage « sous contrôle individuel » de `lh-checkbox` reste strictement identique.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 10px;">
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox lh-checkbox--checked"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Encre de Chine (cochée dans le groupe)</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px;">
      <span class="lh-checkbox"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Danqing</span>
    </label>
    <label style="display: flex; align-items: center; gap: 8px; opacity: 0.5;">
      <span class="lh-checkbox lh-checkbox--disabled"><span class="lh-checkbox__box"></span></span>
      <span class="lh-checkbox__label" style="font-size: 14px;">Élément désactivé au niveau du groupe</span>
    </label>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<view class="demo-note">Valeur actuelle : {{values}}</view>
<lh-checkbox-group model-value="{{values}}" bind:change="onChange">
  <lh-checkbox label="Encre de Chine" value="ink"></lh-checkbox>
  <lh-checkbox label="Danqing" value="danqing"></lh-checkbox>
  <lh-checkbox label="Xieyi (désactivé)" value="xieyi" disabled></lh-checkbox>
</lh-checkbox-group>
```

```ts
Page({
  data: { values: ['ink'] },
  onChange(event: { detail?: { values?: unknown[] } }) {
    this.setData({ values: event.detail?.values ?? [] })
  },
})
```

Pour affecter la sélection globale depuis l'extérieur (tout sélectionner / inverser la sélection / remplissage de formulaire), modifiez directement `values`, le groupe synchronisera les sous-éléments :

```ts
this.setData({ values: ['ink', 'danqing', 'gongbi', 'xieyi'] })
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Collection des valeurs sélectionnées (contrôlée) | `unknown[]` | `[]` |
| disabled | Désactivation au niveau du groupe (se cumule aux sous-éléments ; la désactivation propre d'un sous-élément reste indépendante) | `boolean` | `false` |
| size | Taille au niveau du groupe (`small` / `medium` / `large`) | `string` | `'medium'` |
| name | Nom de formulaire natif (espace réservé de contrat) | `string` | `''` |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Un clic sur un sous-élément modifie la collection | `{ values }` |

## Accessibilité

- L'enveloppe du groupe expose `aria-role="group"` ; la marque de cochage des sous-éléments est dessinée par le pseudo-élément `.lh-checkbox__box::after`

## Protocole relations (notes d'implémentation côté plateforme)

- Le groupe déclare une relation descendant vers `../lh-checkbox/lh-checkbox` ; les sous-éléments déclarent la relation ancestor
- Lorsque le sous-élément s'attache, il interroge le groupe pour récupérer son état initial ; lorsque le groupe se lie, il notifie les sous-éléments (double filet de sécurité, idempotent)
- La source de vérité du calcul de la collection sélectionnée est dans share core (mise à jour immuable via `toggleCheckboxValue`)
