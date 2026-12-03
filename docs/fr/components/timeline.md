# Chronologie

Présente verticalement un flux chronologique : chaque noeud est composé d'un point, d'un
horodatage et d'un contenu.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">Version 0.1.0 publiée</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">Lot d'affichage des données M-w6 livré</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">Version 0.1.0 publiée</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">Lot d'affichage des données M-w6 livré</lh-timeline-item>
</lh-timeline>
```

## Types sémantiques et noeuds évidés

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">Début du flux principal</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">Validation réussie</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">Alerte de limitation de débit</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">Retour en arrière terminé</lh-timeline-item>
</lh-timeline>
```

## Mode alterné

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="Gauche">L'élément 1 est à gauche</lh-timeline-item>
  <lh-timeline-item timestamp="Droite">L'élément 2 est à droite</lh-timeline-item>
</lh-timeline>
```

Le côté alterné est calculé automatiquement par le conteneur via les relations (index
impair à droite), et l'axe est automatiquement retiré du dernier élément.

## Timeline.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| mode | Mode de mise en page (`left` / `alternate`) | string | `left` |

## Timeline-item.props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| timestamp | Texte de l'horodatage | string | — |
| type | Type sémantique du noeud (`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | Noeud évidé | boolean | `false` |

## Timeline-item.slots

| Slot | Description |
| --- | --- |
| default | Contenu du noeud |
| dot | Contenu personnalisé du point |
