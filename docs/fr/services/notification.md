# Notification notification

Rappels de notification globaux, flottants aux quatre coins de la page.

<div class="sim-frame">
  <div style="padding-top: 12px;">
    <span class="lh-notification lh-notification--top-right" style="position: static; display: inline-block;">
      <span class="lh-notification__item lh-notification__item--success" style="display: flex; gap: 8px; align-items: flex-start; padding: 12px 16px; background: #fff; border: 1px solid #ebeef5; border-radius: 4px; box-shadow: 0 2px 12px rgba(0,0,0,0.1);">
        <span class="lh-notification__icon lh-iconfont lh-iconfont--check" style="color: var(--lh-success-color, #67c23a);"></span>
        <span class="lh-notification__body">
          <span class="lh-notification__title" style="display: block; font-weight: 600;">Enregistré avec succès</span>
        </span>
      </span>
    </span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

Placez un composant point de montage sur la page pour utiliser le service impératif :

```xml
<!-- Un seul dans le wxml de la page suffit -->
<lh-notification-host></lh-notification-host>
```

```ts
import { openLhNotification } from '@lh-ui/wxapp'

const handle = openLhNotification({
  title: 'Notification système',
  content: 'Ceci est un message de notification',
  type: 'info',
})
// Fermer plus tôt
handle.close()
```

## Méthodes sémantiques raccourcies

```ts
openLhNotification.success('Enregistré avec succès')
openLhNotification.info('Titre information')
openLhNotification.warning("L'espace de stockage est presque saturé")
openLhNotification.danger('Échec de la synchronisation')
// error nécessite de passer type directement (aligné avec uniapp)
openLhNotification({ title: 'Erreur', type: 'error' })
```

## Position et persistance

```ts
openLhNotification({ title: 'En bas à gauche', position: 'bottom-left', duration: 0 })
closeAllLhNotifications()
```

Quatre positions de coin : `top-right` (par défaut) / `top-left` / `bottom-right` / `bottom-left` ; `duration: 0` ne se ferme jamais automatiquement et ne peut être fermé que manuellement.

## Configuration globale

```ts
setLhNotificationConfig({ duration: 4500, offset: 20 })
```

## Options

| Prop | Description | Type | Défaut |
| --- | --- | --- | --- |
| title | Titre (requis) | string | — |
| content | Contenu | string | — |
| type | Type sémantique | string | `info` |
| duration | Durée d'auto-fermeture (0 = jamais) | number | Configuration globale (`4500` par défaut) |
| position | Position | string | `top-right` |
| show-close | Affiche le bouton de fermeture | boolean | `true` |
| onClick | Callback de clic (cliquer sur la carte déclenche uniquement le callback ; ne la ferme pas) | function | — |
| onClose | Callback de fermeture | function | — |

::: tip Mécanisme de la plateforme
Aligné avec les services impératifs message / loading de ce dépôt : store au niveau du module +
pub-sub avec ensemble d'écouteurs ; le minuteur d'auto-fermeture vit sur l'instance host et est nettoyé
au détachement (afin que setData et les callbacks ne persistent pas après avoir quitté la page). Si
aucun host n'est monté, les appels du service émettent un avertissement en développement.
:::
