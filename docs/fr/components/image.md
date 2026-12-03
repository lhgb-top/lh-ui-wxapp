# Image

Conteneur d'image : mode de recadrage, chargement différé, espace réservé en cas d'échec et aperçu natif.

> Différence sur l'app : l'aperçu passe par l'API native `wx.previewImage` (la visionneuse auto-dessinée avec zoom du terminal plus repose sur teleport + document, indisponible en Mini Program, non livrée) ; le recadrage passe par `<image mode>`.

<div class="sim-frame">
  <div style="display: flex; gap: 12px;">
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__inner" style="width: 100%; height: 100%; background: linear-gradient(135deg, #9db8d9, #3a5a8c);"></div>
    </div>
    <div class="lh-image" style="width: 120px; height: 90px; border-radius: 8px; background: #f0f0f0;">
      <div class="lh-image__error" style="display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#8A8A8A;">Espace réservé alt</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-image
  class="demo-img"
  src="https://…/ink-1.jpg"
  alt="Paysage"
  fit="cover"
></lh-image>
```

```css
/* demo-img : les dimensions du composant sont définies par le consommateur */
.demo-img { width: 120px; height: 90px; border-radius: 8px; }
```

## Aperçu au clic et chargement différé

```xml
<lh-image
  src="https://…/ink-1.jpg"
  alt="Paysage"
  preview
  preview-src-list="{{['https://…/ink-1.jpg', 'https://…/ink-2.jpg']}}"
></lh-image>

<lh-image src="https://…/ink-2.jpg" alt="Paysage" lazy></lh-image>
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| src | Adresse de l'image | string | — |
| alt | Texte alternatif (nom accessible + texte de l'espace réservé en cas d'échec de chargement) | string | — |
| fit | Mode de recadrage (contain / cover / fill / none / scale-down) | string | `cover` |
| preview | Prévisualisation au clic possible (wx.previewImage) | boolean | `false` |
| preview-src-list | Liste des images d'aperçu (si non transmise, dégradée à [src]) | string[] | `[]` |
| lazy | Chargement différé (`lazy-load` natif de `<image>`) | boolean | `false` |

## Events

| Événement | Description | Paramètre de rappel |
| --- | --- | --- |
| bind:error | Échec du chargement de l'image (le composant est passé sur l'espace réservé alt) | — |
| bind:click | Clic sur l'image | — |
