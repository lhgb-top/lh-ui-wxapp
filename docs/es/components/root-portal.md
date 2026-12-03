# RootPortal (portal)

Contenedor portador de contenido emergente: saca la capa emergente del árbol de nodos
de la página para resolver el problema de que, dentro del árbol de componentes del mini
programa, el posicionamiento `fixed` resulta truncado por el `overflow` / `z-index` de
un nodo ancestro.

> Componentes de capa emergente como select / cascader / date-picker / time-picker /
> popover / popconfirm / drawer ya usan este componente internamente, de modo que
> normalmente no hace falta introducirlo directamente; solo se necesita al definir capas
> emergentes propias.

<div class="sim-frame">
  <div style="position: relative; height: 120px; background: rgba(0,0,0,0.35); border-radius: 8px;">
    <div style="position: absolute; top: 24px; left: 50%; transform: translateX(-50%); width: 180px; padding: 12px; background: #fff; border-radius: 6px; box-shadow: 0 4px 16px rgba(0,0,0,0.16); pointer-events: auto;">
      <div style="font-weight: 600; margin-bottom: 4px;">Capa emergente fuera del árbol de la página</div>
      <div style="font-size: 12px; color: #909399;">El contenedor deja pasar el puntero; el contenido recupera la interacción</div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-root-portal z-index="{{3000}}">
  <view class="my-popper" style="pointer-events: auto;">Contenido de la capa emergente</view>
</lh-root-portal>
```

El contenedor es fijo (`position: fixed`) a pantalla completa con
`pointer-events: none` (el clic atraviesa hacia la página); el contenido de la capa
emergente debe restaurar `pointer-events: auto` en su propio nodo para poder
interactuar.

## Mecanismo de portación

- Biblioteca base **≥ 2.25.2**: se usa el `<root-portal>` nativo de WeChat y el contenido
  queda realmente fuera del árbol de nodos de la página.
- Bibliotecas base anteriores: se degrada a una view fija dentro de la página (no sale
  del árbol de la página; la jerarquía se garantiza mediante z-index).

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| z-index | Jerarquía; si no se pasa o es ≤ 0, el módulo overlay le asigna un valor creciente a partir de 2000 | number | `0` |

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la capa emergente (gestiona por tu cuenta el posicionamiento y `pointer-events: auto`) |

## Degradación en el dispositivo

- Con biblioteca base < 2.25.2 no existe el `<root-portal>` nativo: el contenido no sale
  del árbol de la página; si un nodo ancestro tiene `overflow: hidden` / `transform`, la
  capa emergente puede seguir truncada.
- Sin eventos y sin origen de estilos (share no tiene estilos de root-portal; el wxss lo
  inyecta COMPONENT_WXSS_PATCHES de build-styles; ver la excepción registrada en la
  regla 2 de AGENTS.md).
