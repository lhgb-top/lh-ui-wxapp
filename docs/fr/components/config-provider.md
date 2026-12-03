# ConfigProvider (configuration)

Les Mini Programs ne disposent pas de provide/inject : la configuration globale s'appuie sur un **singleton de module JS + émission d'événements** (de même origine que la forme pure émettrice d'événements LhLocale de share).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">Habillage mode="dark" : la classe .dark bascule les jetons sombres le long de la cascade</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Bouton principal</button>
    <button class="lh-button lh-button--default lh-button--medium">Bouton par défaut</button>
  </div>
  <div class="lh-tag lh-tag--primary">Étiquette en mode sombre</div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (le commutateur de thème en haut à droite permet de comparer avec le mode clair)</p>

## Configuration JS (recommandée)

`app.ts` :

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // Valeur de repli pour la taille globale
      zIndex: 2000,        // Base de z-index des couches surélevées
      locale: 'zh-CN',     // Langue
      theme: 'cerblue',    // Nom du préréglage de thème
    })
  },
})
```

Lisez la configuration ou abonnez-vous à ses changements depuis n'importe où :

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('Configuration modifiée', next)
})
```

## Habillage par vue (mode sombre)

Les jetons sombres s'appliquent en cascade via la classe `.dark`. Il suffit d'envelopber le contenu d'un composant d'habillage pour basculer le mode clair / sombre de tout le sous-arbre :

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Méthode / Prop | Description |
| --- | --- |
| `setLhConfig(patch)` | Met à jour la configuration par fusion et notifie les auditeurs |
| `getLhConfig()` | Lit la configuration courante (vue en lecture seule) |
| `onLhConfigChange(fn)` | S'abonne aux changements et renvoie une fonction de désabonnement |

## ConfigProvider Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| mode | Mode de thème (light / dark) | string | `light` |
| locale | Langue (BCP-47, par exemple `zh-CN` / `en-US` ; si non vide, écrite dans le singleton config et reliée à lhlocale de share, les composants ayant intégré les textes basculent immédiatement) | string | `''` |

Deux formes équivalentes d'injection de langue :

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

Les composants ayant intégré les textes (table / date-picker / time-picker / transfer / pagination) se réaffichent automatiquement lors d'un changement de langue ; les composants n'ayant pas intégré les textes conservent le filet de sécurité en chinois.

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu de page à habiller (en mode vue, la cascade sombre s'applique au sous-arbre) |
