# Relation avec lh-ui-uniapp

`@lh-ui/wxapp` et `@lh-ui/uniapp` appartiennent tous deux à la lignée web de la famille lh-ui et servent tous deux le Mini Program WeChat, mais ils sont positionnés en **parallèle, sans se substituer l'un à l'autre** :

| Dimension | lh-ui-uniapp | lh-ui-wxapp |
| --- | --- | --- |
| Stack technique | uni-app (syntaxe Vue 3, compilé vers H5 + Mini Program WeChat) | Mini Program WeChat natif (Component + WXML/WXSS/WXS) |
| Projets adaptés | Une base de code multiplateforme (H5 + Mini Program) | Projets purement natifs Mini Program WeChat |
| Dépendances d'exécution | runtime vue3 (chaîne de compilation uni-app) | **Zéro framework tiers**, uniquement `@lh-ui/share` |
| Forme des composants | code source SFC easycom (`.vue`) | Répertoires de composants natifs (`.ts` + `.wxml` + `.wxss` + `.json`) |
| Distribution | code source npm (chemins easycom) | code source npm (déclarations `usingComponents`) |
| Vérification réelle | compilation uni-app + DevTools | Ouvrir le projet demo directement dans DevTools |

## Comment choisir

- Le projet doit partager du code entre H5 et le Mini Program → **uniapp**
- Un projet purement natif Mini Program WeChat, visant une surcharge nulle de framework et une connexion directe à l'écosystème natif → **wxapp**

## Actifs partagés

Les deux éditions partagent les fonctions pures du core de `@lh-ui/share`, les textes des locales et l'unique source de styles SCSS ; le pipeline de purification des styles (`build-styles`), la vérification de liste blanche `verify:wxss` et le pipeline iconfont sont **de même source et synchronisés entre les trois éditions** (uniapp / wxapp / alipay) — une modification dans l'un doit être synchronisée dans les trois dépôts.
