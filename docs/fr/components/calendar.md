# Calendrier

Grille 7 colonnes en purs view (42 cellules réparties par semaine, share
`generateCalendarDays` est la source de vérité), changement de mois par
`shiftCalendarMonth`. Trois modes de sélection : single / range (deux clics
déterminent le début et la fin) / multiple ; le mode input prend la forme d'un
déclencheur + panneau intégré dépliable.

<div class="sim-frame">
  <div class="lh-calendar">
    <div class="lh-calendar__panels">
      <div class="lh-calendar__panel">
        <div class="lh-calendar__header">
          <div class="lh-calendar__title">Novembre 2026</div>
        </div>
        <div class="lh-calendar__nav">
          <div class="lh-calendar__nav-row">
            <span class="lh-calendar__weekday">D</span>
            <span class="lh-calendar__weekday">L</span>
            <span class="lh-calendar__weekday">M</span>
            <span class="lh-calendar__weekday">M</span>
            <span class="lh-calendar__weekday">J</span>
            <span class="lh-calendar__weekday">V</span>
            <span class="lh-calendar__weekday">S</span>
          </div>
        </div>
        <div class="lh-calendar__grid">
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">1</span>
            <span class="lh-calendar__cell">2</span>
            <span class="lh-calendar__cell">3</span>
            <span class="lh-calendar__cell">4</span>
            <span class="lh-calendar__cell">5</span>
            <span class="lh-calendar__cell">6</span>
            <span class="lh-calendar__cell lh-calendar__cell--today">7</span>
          </div>
          <div class="lh-calendar__row">
            <span class="lh-calendar__cell">8</span>
            <span class="lh-calendar__cell lh-calendar__cell--selected">9</span>
            <span class="lh-calendar__cell">10</span>
            <span class="lh-calendar__cell">11</span>
            <span class="lh-calendar__cell">12</span>
            <span class="lh-calendar__cell">13</span>
            <span class="lh-calendar__cell">14</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-calendar model-value="{{value}}" bind:change="onChange"></lh-calendar>
```

```ts
Page({
  data: { value: null as unknown as Date },
  onChange(event: { detail?: { value?: Date } }) {
    this.setData({ value: event.detail?.value ?? null })
  },
})
```

```xml
<lh-calendar selection="range" model-value="{{range}}"></lh-calendar>
<lh-calendar mode="input" model-value="{{value}}"></lh-calendar>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| model-value | Sélection courante (single : Date / range et multiple : Date[]. La liaison wxml sérialise les Date, le composant intègre une analyse de tolérance : `Date` / horodatage numérique / chaîne `yyyy-MM-dd`[ `HH:mm`], voir les dégradations sur l'app ; la properties est déclarée avec `type: null`, type libre) | Date \| number \| string \| Date[] | `null` |
| selection | Mode de sélection `single` / `range` / `multiple` | string | `single` |
| range | Contrainte de la plage de dates sélectionnables (les dates hors plage sont désactivées) | array | `null` |
| mode | Forme d'affichage `panel` (fixe) / `input` (déployé au clic) | string | `panel` |
| panels | Nombre de panneaux mensuels affichés simultanément | number | `1` |
| placeholder | Texte d'espace réservé en mode input | string | `''` |
| close-on-select | En mode input, replier automatiquement le panneau après sélection | boolean | `true` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| update:model-value | Changement de la sélection | `{ value }` |
| change | Changement de la sélection | `{ value }` |

## Dégradations sur l'app

- Les slots nommés `header` / `cell` ne sont pas pris en charge (MP est sans
  slots à portée)
- La navigation clavier n'est pas prise en charge (MP est sans événements
  clavier) ; les textes sont fixes en chinois
- Convention de tolérance de `model-value` : la liaison de données wxml
  sérialise les `Date` (horodatage / chaîne `yyyy-MM-dd`), le composant intègre
  une analyse de tolérance (`Date` / horodatage numérique / chaîne
  `yyyy-MM-dd`[ `HH:mm`]) ; les valeurs non reconnaissables sont repliées sur
  l'ancre « aujourd'hui » (convention cohérente avec la réserve P-08 de
  date-picker) ; l'état sélectionné et les textes de rappel passent également
  par cette analyse, les autres formes sérialisées doivent être converties
  au préalable par l'appelant vers l'une des trois formes ci-dessus
