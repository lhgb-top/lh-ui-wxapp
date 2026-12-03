# QR code

Affichage de QR code : le texte est encodé par un encodeur pur JS développé en interne (chaîne
ISO/IEC 18004 complète : mode d'octets UTF-8 → correction d'erreur Reed-Solomon → choix optimal
parmi 8 masques → informations de format / version, versions 1-40 toutes prises en charge,
**zéro dépendance tierce**) en une matrice de modules, puis dessiné sur un canvas ; il sert au
partage de liens, aux billets, aux codes de connexion, etc. Purement contrôlé, sans événement :
le rendu est entièrement piloté par `value`.

> **Différences entre plateformes (consignées)** : ce terminal utilise **la forme canvas 2d** —
> les templates de Mini Program ne prennent pas en charge SVG (les formes SVG / img de share
> qrcode styles sont destinées aux terminaux web) ; la matrice de modules est produite par
> `encodeQrcode` de share core, puis dessinée directement sur un `<canvas type="2d">` via
> `drawQrcodeToCanvas` (récupération du contexte identique à lh-chart / lh-circle-progress :
> SelectorQuery `.node()` + mémoire tampon dpr) ; le wxml ne pouvant appeler de fonctions, la
> taille du canevas / les étiquettes d'accessibilité sont précalculées par
> `createLhQrcodeViewState` de la couche logic puis transmises directement au template.
> **Dégradation de l'état vide / du dépassement de capacité** : lorsque `value` est vide ou que
> le texte dépasse la capacité v40-H (l'encodeur lève une erreur), la couche composant assure
> la garde via try/catch : elle efface le canevas (`clearRect`) et émet un avertissement, sans
> bloquer le rendu.

<div class="sim-frame">
  <div style="display: flex; align-items: flex-start; gap: 24px; padding: 12px 0;">
    <div style="width: 120px; height: 120px; background: #FFFFFF; border: 1px solid #E5E0D8; border-radius: 4px; position: relative; overflow: hidden;">
      <div style="position: absolute; inset: 8px; background:
        repeating-conic-gradient(#1D2129 0% 25%, #FFFFFF 0% 50%) 0 0/12px 12px;"></div>
      <div style="position: absolute; top: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 14px; right: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; bottom: 14px; left: 14px; width: 26px; height: 26px; background: #FFFFFF; border: 6px solid #1D2129;"></div>
      <div style="position: absolute; top: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; top: 20px; right: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
      <div style="position: absolute; bottom: 20px; left: 20px; width: 14px; height: 14px; background: #1D2129;"></div>
    </div>
    <div style="flex: 1; min-width: 0; padding-top: 4px;">
      <div style="font-size: 13px; line-height: 1.8; color: #4E5969;">
        <div>value : <code>https://www.lhgb.top</code></div>
        <div>Niveau de correction : M (par défaut)</div>
        <div>Version : automatique (5 octets → v1)</div>
        <div>Zone tranquille : 4 modules (minimum spec)</div>
        <div>Encodeur : pur JS développé en interne, zéro dépendance tierce</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel (l'illustration ci-dessus n'est qu'une indication structurelle)</p>

## Utilisation de base

`value` est le texte à encoder (UTF-8, le chinois est pris en charge). Le niveau de correction
est `M` par défaut, la version est automatiquement choisie comme la plus petite capable de
contenir le contenu, et la zone tranquille compte 4 modules par défaut :

```xml
<lh-qrcode value="https://www.lhgb.top" />
```

## Niveau de correction d'erreur

`level` accepte `L` / `M` / `Q` / `H` ; plus le niveau est élevé, plus la résistance à
l'altération est forte (la matrice est plus dense pour un même contenu) :

```xml
<lh-qrcode value="https://www.lhgb.top" level="H" />
```

## Version fixe

`version` est compris entre 1 et 40 (0 = choix automatique de la plus petite version capable de
contenir le contenu). Avec une version fixe, un contenu plus petit que la capacité est tout de
même rendu dans la version spécifiée :

```xml
<lh-qrcode value="https://www.lhgb.top" version="{{ 10 }}" />
```

## Zone tranquille

`margin` est le nombre de modules de la zone tranquille (minimum spec 4, par défaut 4) :

```xml
<lh-qrcode value="https://www.lhgb.top" margin="{{ 8 }}" />
```

## Couleurs de premier plan / d'arrière-plan

`color` est la couleur des modules et `bg-color` la couleur de fond. Le canvas ne peut pas
consommer les jetons `var(--lh-*)` ; à défaut, des couleurs littérales de la même source que les
jetons de share styles sont utilisées :

```xml
<lh-qrcode value="https://www.lhgb.top" color="#B87800" bg-color="#F5F0E8" />
```

## Taille

`size` est la largeur et la hauteur du canevas en px (120 par défaut) ; la taille d'un module
en pixels est mise à l'échelle proportionnellement :

```xml
<lh-qrcode value="https://www.lhgb.top" size="{{ 180 }}" />
```

## État vide / dépassement de capacité

Avec un `value` vide ou un texte dépassant la capacité v40-H (environ 1,2 Ko UTF-8), le
composant efface le canevas et émet un avertissement, sans lever d'erreur :

```xml
<lh-qrcode value="" />
```

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| value | Texte à encoder (UTF-8, le chinois est pris en charge ; chaîne vide = état vide, canevas effacé) | `string` | `''` |
| level | Niveau de correction d'erreur (L / M / Q / H) | `string` | `'M'` |
| version | Version 1-40 (0 = choix automatique de la plus petite version capable de contenir le contenu ; les valeurs illégales sont repliées sur 0) | `number \| null` | `0` |
| margin | Nombre de modules de la zone tranquille (minimum spec 4 ; les valeurs illégales sont repliées sur 4) | `number \| null` | `4` |
| color | Couleur de premier plan (couleur des modules ; si non transmise, repli sur la couleur foncée `#1D2129`) | `string` | `''` |
| bg-color | Couleur d'arrière-plan (si non transmise, repli sur la couleur claire `#FFFFFF`) | `string` | `''` |
| size | Taille du canevas px (largeur et hauteur du canvas) | `number \| null` | `120` |
| label | Nom accessible (si non transmis, repli sur value) | `string` | `''` |

## Accessibilité

Le nœud racine porte `aria-role="img"` + un nom accessible `aria-label` ; `label` fournit un
nom personnalisé (par exemple « QR code du site lh-ui »), avec `value` en repli s'il n'est pas
transmis. Le composant ne produit aucun événement.
