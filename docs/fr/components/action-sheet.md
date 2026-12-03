# Feuille d'actions

Menu carte aux coins arrondis en bas de page : liste `items` (les éléments
adjacents partageant le même `group` forment un groupe, désactivation, couleur
danger, description secondaire) + titre en haut (facultatif) + bouton
d'annulation (chaîne vide explicite pour le masquer). L'affichage est contrôlé
(`model-value`, même convention que dialog) ; le masque s'appuie sur le système
d'overlay de l'app (plein écran semi-transparent, verrouillage du défilement
par `catchtouchmove`, comme dialog).

> **Différences entre plateformes (consignées)** : le masque
> `.lh-action-sheet__overlay` est un correctif intégré à la compilation (share
> styles ne gère que le panneau lui-même, le masque est pris en charge par le
> système d'overlay de chaque plateforme) ; les transitions d'entrée et de
> sortie reposent sur le transform du modificateur `--visible` (share styles
> est la source de vérité) ; la valeur par défaut de `cancel-text` provient des
> locales de share (`actionSheet.cancel`, repli sur « 取消 » en l'absence
> de correspondance).

<div class="sim-frame">
  <!-- la classe overlay est en fixed, dégradée en positionnement absolu local dans le simulateur -->
  <div style="position: absolute; inset: 32px 12px; background: rgba(26, 26, 26, 0.4);">
    <div style="position: absolute; left: 0; right: 0; bottom: 0; background: #FFFFFF; border-top-left-radius: 8px; border-top-right-radius: 8px;">
      <div style="padding: 8px 16px; text-align: center; font-size: 14px; color: #8A8F99; border-bottom: 1px solid #EBEDF0;">Sélectionner une action</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px; border-bottom: 1px solid #EBEDF0;">Prendre une photo</div>
      <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Choisir dans l'album</div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #C45656; line-height: 48px;">Supprimer</div>
      </div>
      <div style="border-top: 8px solid #F2F3F5;">
        <div style="text-align: center; font-size: 16px; color: #1F1F1F; line-height: 48px;">Annuler</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

`model-value` contrôle l'affichage ; la sélection d'une option émet `select` +
`update:model-value`, le bouton d'annulation émet `cancel` +
`update:model-value`, et le clic sur le masque (géré par `close-on-click-mask`)
émet `update:model-value` :

```xml
<lh-button type="primary" bind:click="open">Ouvrir la feuille d'actions</lh-button>

<lh-action-sheet
  model-value="{{visible}}"
  items="{{items}}"
  title="Sélectionner une action"
  bind:select="onSelect"
  bind:cancel="onCancel"
  bind:update:model-value="onUpdate"
/>
```

```ts
Page({
  data: {
    visible: false,
    items: [
      { name: "Prendre une photo" },
      { name: "Choisir dans l'album" },
    ],
  },
  open() { this.setData({ visible: true }) },
  onUpdate() { this.setData({ visible: false }) },
  onSelect(e) {
    console.log('Sélection', e.detail.index, e.detail.item.name)
  },
  onCancel() {
    console.log('Annulation')
  },
})
```

## Regroupement et désactivation

Les éléments adjacents partageant le même `group` sont regroupés au premier
niveau (séparateur entre les groupes) ; l'`index` continue d'incrémenter à
partir de 0 en traversant les groupes ; les éléments `disabled` sont grisés et
ne répondent pas ; `color: 'danger'` applique la couleur danger :

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: "Enregistrer l'image", group: 'Action' },
    { name: 'Partager', group: 'Action' },
    { name: 'Supprimer', group: 'Action', color: 'danger' },
    { name: 'Non cliquable', disabled: true },
  ]}}"
/>
```

## Description secondaire et couleur personnalisée

`subname` affiche une ligne secondaire en gris ; lorsque `color` reçoit une
valeur de couleur littérale, elle est appliquée en ligne sur le nœud de texte
(`'danger'` passe par un modificateur) :

```xml
<lh-action-sheet
  model-value="{{visible}}"
  items="{{[
    { name: 'Enregistrer', subname: "Enregistrer dans l'album local" },
    { name: 'Épingler', color: '#B87800' },
  ]}}"
/>
```

## Bouton d'annulation

`cancel-text` affiche « 取消 » par défaut (repli des locales) ; une chaîne vide
explicite masque le bouton :

```xml
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="Quitter" />
<lh-action-sheet model-value="{{visible}}" items="{{items}}" cancel-text="" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Affichage (contrôlé) | boolean | `false` |
| items | Liste des actions (voir le tableau ci-dessous) | array | `[]` |
| title | Titre en haut | string | `''` |
| cancel-text | Texte du bouton d'annulation (chaîne vide pour le masquer, « 取消 » par repli des locales par défaut) | string | — |
| close-on-click-mask | Fermer au clic sur le masque | boolean | `true` |
| safe-area-inset-bottom | Marge de la zone de sécurité en bas | boolean | `true` |

### Champs items

| Champ | Description | Type |
| --- | --- | --- |
| name | Nom affiché | string |
| subname | Description secondaire (ligne secondaire en gris) | string |
| disabled | Désactiver l'élément (grisé, non cliquable) | boolean |
| color | Couleur du texte (`'danger'` pour la convention danger, ou une valeur de couleur littérale) | string |
| group | Clé de regroupement (les éléments adjacents de même clé forment un groupe) | string |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| select | Sélection d'une action (les éléments désactivés n'émettent pas) | `{ index, item }` |
| cancel | Clic sur le bouton d'annulation | — |
| update:model-value | Changement d'affichage (canal contrôlé : sélection / annulation / fermeture par le masque) | `{ value }` |
