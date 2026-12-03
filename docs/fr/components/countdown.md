# Compte à rebours

Compte à rebours en temps réel : piloté par la différence d'horloge murale (aucune dérive lors des bascules en arrière-plan), il prend en charge deux modes — l'affichage direct contrôlé et la marche autonome non contrôlée —, avec les jetons de formatage `DD / HH / mm / ss / S`. La logique pure consomme `@lh-ui/share/lib/core/countdown/logic`.

<div class="sim-frame">
  <div style="font-family: monospace; font-size: 20px; display: inline-flex; gap: 2px;">
    <span>01</span><span style="opacity: 0.5;">:</span><span>59</span><span style="opacity: 0.5;">:</span><span>30</span>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-countdown time="{{7200000}}"></lh-countdown>
<lh-countdown time="{{90000}}" format="mm:ss"></lh-countdown>
```

## Affichage direct contrôlé

```xml
<lh-countdown model-value="{{controlled}}" bind:change="onChange" bind:finish="onFinish"></lh-countdown>
```

```ts
Page({
  data: { controlled: 65_000 },
  onChange(event: { detail?: { value?: number } }) {
    this.setData({ controlled: event.detail?.value ?? 0 })
  },
  onFinish() {
    // Rappel de remise à zéro
  },
})
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Millisecondes restantes (affichage direct contrôlé : le composant ne s'auto-pilote pas) | `number` | — |
| time | Durée totale non contrôlée en ms (marche autonome via auto-start après le montage) | `number` | — |
| format | Chaîne de formatage (jetons `DD/HH/mm/ss/S`) | `string` | `'HH:mm:ss'` |
| auto-start | Démarrage automatique après le montage en mode non contrôlé | `boolean` | `true` |
| millisecond | Rafraîchissement image par image (recommandé lorsque les millisecondes sont affichées) | `boolean` | `false` |
| disabled | Désactivé (grisé et le décompte est mis en pause) | `boolean` | `false` |
| aria-label | Nom accessible (en l'absence de valeur, le texte formaté est utilisé) | `string` | — |

## Événements

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| change | Les millisecondes restantes changent (rappel à chaque pas en mode non contrôlé) | `{ value }` |
| finish | Le compte à rebours atteint zéro | — |

## Accessibilité

- L'élément racine expose `aria-role="timer"` ; le nom accessible provient d'`aria-label` ou du texte formaté
