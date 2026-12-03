# Code-barres

Affichage de code-barres : le texte est encodé par l'encodeur propriétaire de
share core (sélection automatique du meilleur sous-ensemble CODE128 A/B/C + chiffre
de contrôle à somme pondérée mod 103 ; EAN-13 inclut les trois jeux de codage
L/G/R et le chiffre de contrôle, **sans aucune dépendance tierce**, implémentation
propriétaire des données normalisées) en un tableau de modules, puis dessiné sur
un canvas, au service des étiquettes produit, des billets et des scénarios de scan.
Entièrement contrôlé, sans événement : le rendu est uniquement piloté par `value`.

> **Différences entre plateformes (consignées)** : l'app utilise la **forme canvas
> 2d** — les modèles de mini-programme ne prennent pas en charge le SVG (la forme
> SVG de share barcode styles est destinée au web) ; le tableau de modules est
> produit par `encodeBarcode` de share core, puis dessiné directement sur le
> `<canvas type="2d">` via `drawBarcodeToCanvas` (la façon d'obtenir le contexte
> est identique à lh-qrcode : SelectorQuery `.node()` + stockage tampon dpr) ;
> la largeur du canvas = nombre de modules × 2 px (une largeur de module entière
> garantit des bords de barres nets et scannables). **Replis sur l'état vide /
> l'échec de l'encodage** : une `value` vide ou un échec d'encodage (CODE128
> hors ASCII / chiffre de contrôle EAN13 non concordant) est surveillé par une
> garde `try/catch` au niveau du composant : le canvas est effacé et une alarme
> émise, sans bloquer le rendu.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 12px 0;">
    <div style="width: 238px; height: 64px; background: #FFFFFF; position: relative;">
      <div style="position: absolute; left: 20px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 24px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 30px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 38px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 44px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 50px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 58px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 66px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 72px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 78px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 88px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 94px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 100px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 108px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 116px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 122px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 130px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 140px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 146px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 154px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 160px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 172px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 182px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 188px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 194px; top: 0; width: 4px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 202px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
      <div style="position: absolute; left: 212px; top: 0; width: 2px; height: 64px; background: #1D2129;"></div>
    </div>
    <div style="font-family: ui-monospace, Menlo, Consolas, monospace; font-size: 12px; color: #1F1F1F; letter-spacing: 1px;">lh-ui</div>
    <div style="font-size: 12px; line-height: 1.8; color: #4E5969;">
      <div>value : <code>lh-ui</code> (CODE128, sélection automatique du sous-ensemble A/B/C)</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus n'est que schématique)</p>

## Utilisation de base

`value` est le contenu à encoder (CODE128 prend en charge ASCII 0-127, avec
sélection automatique du meilleur sous-ensemble A/B/C) :

```xml
<lh-barcode value="lh-ui-2026" />
```

## EAN-13

Lorsque `type="EAN13"`, `value` est une suite de 12 ou 13 chiffres : 12 chiffres
→ le chiffre de contrôle est complété automatiquement, 13 chiffres → un échec de
la vérification déclenche un repli sur l'état vide (sans bloquer le rendu) :

```xml
<lh-barcode value="690123456789" type="EAN13" show-text="{{true}}" />
```

## Texte lisible

`show-text` affiche le texte lisible sous le code-barres (EAN-13 : les 13
chiffres avec le chiffre de contrôle complété, CODE128 : le texte d'origine), la
police à chasse fixe est portée par les jetons de styles :

```xml
<lh-barcode value="lh-ui" show-text="{{true}}" />
```

## Hauteur des barres et zone calme

`height` est la hauteur des barres en px (hauteur du canvas, 64 par défaut) et
`margin` est le nombre de modules de zone calme à gauche et à droite (10 par
défaut) :

```xml
<lh-barcode value="lh-ui" height="{{80}}" margin="{{6}}" />
```

## Couleurs de premier plan / arrière-plan

`color` est la couleur des barres, `bg-color` celle du fond. Le canvas ne peut
pas consommer les jetons `var(--lh-*)` ; en l'absence de valeur, le repli
utilise une palette de couleurs littérales de même source que les jetons de
share styles :

```xml
<lh-barcode value="lh-ui" color="#B87800" bg-color="#F5F0E8" />
```

## État vide / échec de l'encodage

Une `value` vide ou un échec d'encodage (CODE128 contenant des caractères hors
ASCII tels que des sinogrammes / chiffre de contrôle EAN13 non concordant)
efface le canvas et émet une alarme, sans lever d'erreur :

```xml
<lh-barcode value="" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Contenu à encoder (EAN13 : 12 ou 13 chiffres) | string | `''` |
| type | Format d'encodage (`CODE128` / `EAN13`) | string | `'CODE128'` |
| height | Hauteur des barres px (hauteur du canvas) | number | `64` |
| margin | Nombre de modules de zone calme à gauche et à droite | number | `10` |
| color | Couleur de premier plan (couleur des barres, repli sur la couleur foncée `#1D2129` si non transmis) | string | `''` |
| bg-color | Couleur d'arrière-plan (repli sur la couleur claire `#FFFFFF` si non transmis) | string | `''` |
| show-text | Texte lisible en bas | boolean | `false` |

## Accessibilité

Le nœud racine porte `aria-role="img"` + `aria-label` comme nom accessible (en
l'absence de texte transmis, `value` sert de repli). Le composant n'émet aucun
événement.
