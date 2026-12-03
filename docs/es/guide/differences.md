# Diferencias con vue3 / uniapp

lh-ui-wxapp comparte con la edición vue3 (lh-ui-plus) y la edición uniapp la misma fuente de verdad del contrato (`core/<name>/types.ts` de share) y la misma fuente de estilos SCSS. **Los nombres de la API, las clases BEM y los tokens están totalmente alineados**; las diferencias provienen íntegramente de la frontera entre el runtime nativo del Mini Program y el runtime de Vue. Al migrar componentes, contrasta punto por punto con esta página.

## Modelo de componentes

| Dimensión | vue3 / uniapp | wxapp |
| --- | --- | --- |
| Soporte de renderizado | Componentes Vue / SFC de uni | Constructor nativo `Component` + WXML/WXSS/WXS |
| Registro de componentes | import global / local | Declaración explícita `usingComponents` en el json de la página (bajo demanda por naturaleza) |
| Sintaxis de plantilla | Plantillas Vue | WXML (`wx:if` / `wx:for`) |
| Cálculo complejo de clases | computed | Precompute en observers y guárdalo en data, o WXS en línea |

## Datos y eventos

- **No hay v-model**: los componentes de formulario siempre son controlados explícitamente — se pasa el atributo `value` y se escribe de vuelta con el evento `bind:change`; el estado lo mantiene quien lo usa (véase el código complementario `Page({ data })` de cada ejemplo de componente).
- **Los nombres de eventos están alineados con vue3**: `bind:click`, `bind:change`, `bind:close`, etc., emitidos internamente con `triggerEvent`; `detail`transporta los argumentos de respuesta.
- **No hay provide/inject**: la configuración global (size / zIndex / locale / theme) pasa por el singleton del módulo JS de [ConfigProvider](/components/config-provider) (`setLhConfig` / `getLhConfig`), establecido una vez al arranque en `app.ts`.

## Estilos

- **WXSS es un subconjunto de CSS**: la fuente de estilos de share se purifica en tiempo de compilación — `:root` → `page`, el modo oscuro `[data-theme='dark']` → `page.dark`, las reglas exclusivas de H5 (`:hover` / `:focus` / `::placeholder` / `@media prefers-*`) se eliminan, las propiedades lógicas (margin-inline-start, etc.) se sustituyen por sus equivalentes físicas, y `:not()` y los comodines se mapean o eliminan. La purificación la exige la verificación de CI `verify:wxss`.
- **px directo**: de acuerdo con la decisión D-1 de uniapp, no se usa rpx (conviértelo tú mismo si lo necesitas).
- **Los colores son siempre `var(--lh-*, fallback)`**: los tokens de tema los inyecta `src/theme/index.wxss` (haz `@import` desde tu app.wxss); el modo oscuro se propaga por `page.dark` o por la clase `.dark` envuelta por ConfigProvider.
- **Los iconos son una fuente iconfont** (base64 embebida), no svg — el Mini Program no admite `<svg>`.

## Diferencias de comportamiento

- **Momento de aplicación de la configuración global**: los componentes leen el size global como respaldo al calcular las clases; las instancias ya montadas solo se recalculan cuando cambian sus propios atributos. El patrón habitual de llamar a `setLhConfig` una vez al arrancar en `app.ts` no se ve afectado; si cambias la configuración global en tiempo de ejecución y quieres que las instancias existentes se actualicen de inmediato, desencadena una actualización de atributos o reconstruye el nodo.
- **Componentes superpuestos** (Dialog, etc.) bloquean la penetración de scroll con `catchtouchmove`; no hay problemas en cadena de `position: fixed` en el padre, pero interacciones de escritorio como cerrar con ESC no se aplican.
- **Capacidades abiertas de WeChat**: Button traspasa `open-type` (getUserInfo / getPhoneNumber / share, etc.) y la respuesta se obtiene uniformemente con `bind:opentypeevent` con el detail original — este atributo no existe en la edición vue3.
