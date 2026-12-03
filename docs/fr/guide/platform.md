# Capacités de la plateforme et vérification

Les limites de capacités du runtime natif du Mini Program WeChat, la stratégie d'adaptation de la bibliothèque de composants, et le processus de vérification réelle — car « tests unitaires validés ≠ utilisable dans le Mini Program ».

## Matrice des capacités de la plateforme (conclusions par composant P0)

| Composant | Implémentation native | Dégradation / notes |
| --- | --- | --- |
| button | balise intégrée `<button>` + styles personnalisés | conserve les capacités ouvertes de WeChat via open-type ; le rappel est retransmis via `bind:opentypeevent` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + police base64 | pas de support `<svg>` ; le pipeline iconfont partage sa source avec uniapp |
| input | balise intégrée `<input>` (multi-ligne non ouvert) | v-model correspond à `bind:input` + `value` contrôlé ; les attributs plateforme sont retransmis |
| tag | `<view>` styles uniquement | aucune différence de plateforme |
| checkbox / radio | views dessinés manuellement (styles maîtrisables, visuellement cohérents avec vue3) | la sémantique de group est simulée via le `triggerEvent` interne du composant |
| switch | view dessiné manuellement | le style du `<switch>` intégré est difficile à unifier ; écarté |
| dialog | overlay au niveau page + animation personnalisée ; `catchtouchmove` bloque la pénétration du scroll | la fermeture Échap ne fonctionne pas (pas de clavier) |
| config-provider | singleton de module JS + émetteur d'événements | pas de provide/inject |
| message / loading | composants points de montage + push au niveau module | un host par page ; avertissement en développement s'il n'est pas monté |

Conclusions d'adaptation des composants de mise en page et de base M-w5 (livrées) :

| Composant | Implémentation native | Dégradation / notes |
| --- | --- | --- |
| divider | `<view>` styles uniquement | le texte du slot par défaut n'est pas détectable ; utilisez la prop `text` |
| space | `<view>` + tokens de gap | les tailles passent par le mapping de preset share |
| row / col | CSS Grid (positionnement inline `grid-column`) | pas de breakpoints responsifs (pas de matchMedia) ; gutter reporté |
| famille layout | conteneur pur `<view>` | l'isolation shared réutilise la sortie purifiée de lh-layout ; la largeur de l'aside est inline |
| avatar | `<image mode>` | mapping fit→mode ; chaîne de repli en cas d'échec icône→texte |
| badge | `<view>` styles uniquement | offset reporté |
| card | `<view>` styles uniquement | pas de sémantique hover ; shadow=hover est rendu en always |
| empty | `<view>` + iconfont | pas d'illustrations svg ; iconfont en repli |
| image | `<image mode>` + lazy-load | l'aperçu passe par `wx.previewImage` (un Viewer propre dépend de teleport et n'est pas livré) |

## Liste blanche WXSS

Le Mini Program supprime silencieusement les styles non pris en charge (aucune erreur ; la règle cesse simplement de s'appliquer). La bibliothèque de composants se défend sur deux lignes :

1. **Purification à la compilation** : `build:styles` transforme mécaniquement la source de styles de share en WXSS valide (voir la liste des styles dans [Différences de plateforme](/guide/differences)).
2. **Gate sur les artefacts** : `verify:wxss` scanne tous les produits générés (theme / iconfont / composants / hosts de services) et fait échouer la compilation en cas de jokers, sélecteurs d'attribut, `:not()`, `:nth-*`, balises nues, `:hover` ou `@media prefers-*` ; c'est une gate `prepublishOnly` stricte.

## Vérification réelle (irremplaçable)

Les tests unitaires / typecheck / gates ne couvrent que la couche logique JS et la légalité des artefacts — **le visuel et les interactions exigent le parcours sur appareil réel** :

1. Ouvrir le répertoire `miniprogram/` dans WeChat DevTools
2. Menu « Build npm » (le miroir demo de ce dépôt fournit déjà `miniprogram_npm/` préconfiguré ; la compilation l'écrase dans une forme cohérente)
3. Compiler et prévisualiser la page d'accueil, puis parcourir la page demo de chaque composant
4. Points clés : alternance thème clair/sombre (config-provider enveloppe la cascade `.dark`), masques d'overlay (pénétration du scroll du dialog), et services impératifs (points de montage de message / loading)

## Base Library minimale et configuration du projet

- La bibliothèque de composants n'utilise que les APIs de base (`Component` / WXS / variables CSS), sans dépendance à une Base Library supérieure ; le projet demo active `lazyCodeLoading: requiredComponents` pour l'injection à la demande.
- Les projets consommateurs doivent prendre en charge la **build npm** et les **variables CSS** (**Base Library ≥ 3.5.0** requise, conformément à [Installation](/guide/installation)).
