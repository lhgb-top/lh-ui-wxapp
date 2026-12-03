# RootPortal (portail)

Conteneur portant le contenu des calques : détache le rendu des calques de
l'arborescence de la page afin de résoudre les problèmes de niveau `fixed` tronqué
par un `overflow` ou un `z-index` d'un ancêtre dans l'arborescence des composants
du mini-programme.

> select / cascader / date-picker / time-picker / popover / popconfirm /
> drawer et autres composants de calque utilisent déjà ce composant en interne :
> il n'est généralement pas nécessaire de l'importer directement ; il ne l'est que
> pour les calques personnalisés.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">Calque détaché de l'arborescence de la page</div>
      <div style="font-size: 12px; color: #909399;">Le conteneur laisse passer les touches, le contenu redevient interactif</div>
    </div>
  </div>
</div>
<p class="sim-note">Rendu non réel · référez-vous à l'aperçu DevTools pour le rendu réel</p>

## Utilisation de base

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">Contenu du calque</view>
</lh-root-portal>
```

Le conteneur est fixé en `position: fixed` plein écran avec `pointer-events: none`
(les touches traversent vers la page) ; le contenu du calque doit rétablir
`pointer-events: auto` sur son propre nœud pour être interactif.

## Principe de fonctionnement

- Bibliothèque de base **≥ 2.25.2** : passe par le `<root-portal>` natif de WeChat,
  le contenu est réellement détaché de l'arborescence de la page.
- Versions antérieures de la bibliothèque de base : dégradé en vue fixed intra-page
  (pas de détachement de l'arborescence, le niveau est garanti par z-index).

## Props

| Prop | Description | Type | Valeur par défaut |
| --- | --- | --- | --- |
| z-index | Niveau d'empilement ; en l'absence de valeur ou pour une valeur ≤ 0, le module overlay attribue un niveau incrémentiel à partir de 2000 | number | `0` |

## Slots

| Slot | Description |
| --- | --- |
| default | Contenu du calque (le positionnement et `pointer-events: auto` sont à votre charge) |

## Dégradations sur l'app

- Bibliothèque de base < 2.25.2 sans `<root-portal>` natif : le contenu n'est pas
  détaché de l'arborescence de la page ; si un nœud ancêtre présente
  `overflow: hidden` / `transform`, le calque peut toujours être tronqué.
- Aucun événement, aucune source de styles (share n'a pas de styles root-portal ; le
  wxss est injecté par les COMPONENT_WXSS_PATCHES de build-styles, voir l'inscription
  à l'exception 2 du rouge AGENTS.md).
