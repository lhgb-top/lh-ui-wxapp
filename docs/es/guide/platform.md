# Capacidades de la plataforma y verificación

Los límites de capacidad del runtime nativo del Mini Program de WeChat, la estrategia de adaptación de la biblioteca de componentes y el proceso de verificación real — porque "que pasen las pruebas unitarias ≠ que sea utilizable en el Mini Program".

## Matriz de capacidades de la plataforma (conclusiones por componente P0)

| Componente | Implementación nativa | Degradación / notas |
| --- | --- | --- |
| button | etiqueta integrada `<button>` + estilos personalizados | conserva las capacidades abiertas de WeChat vía open-type; la respuesta se reenvía con `bind:opentypeevent` |
| icon | `<text class="lh-iconfont lh-iconfont--{name}">` + fuente base64 | no admite `<svg>`; la canalización iconfont comparte fuente con uniapp |
| input | etiqueta integrada `<input>` (multilínea no disponible) | v-model corresponde a `bind:input` + `value` controlado; los atributos de plataforma se reenvían |
| tag | `<view>` de solo estilos | sin diferencias de plataforma |
| checkbox / radio | views dibujados a mano (estilos controlables, visualmente consistentes con vue3) | la semántica de group se simula con el `triggerEvent` interno del componente |
| switch | view dibujado a mano | el estilo del `<switch>` integrado es difícil de unificar; se descarta |
| dialog | overlay a nivel de página + animación personalizada; `catchtouchmove` bloquea la penetración de scroll | el cierre con ESC no funciona (sin teclado) |
| config-provider | singleton de módulo JS + emisor de eventos | sin provide/inject |
| message / loading | componentes de punto de montaje + store a nivel de módulo | coloca un host por página; si no está montado, avisa en tiempo de desarrollo |

Conclusiones de adaptación de los componentes de diseño y básicos de M-w5 (entregados):

| Componente | Implementación nativa | Degradación / notas |
| --- | --- | --- |
| divider | `<view>` de solo estilos | el texto del slot por defecto no es detectable; usa la prop `text` para el texto |
| space | `<view>` + tokens de gap | los tamaños pasan por la asignación predefinida de share |
| row / col | CSS Grid (posicionamiento inline de `grid-column`) | los puntos de quiebre responsivos no están disponibles (sin matchMedia); gutter pospuesto |
| familia layout | contenedor puro `<view>` | el aislamiento shared reutiliza la salida purificada de lh-layout; el ancho del aside es inline |
| avatar | `<image mode>` | mapeo fit→mode; cadena de respaldo ante fallos icono→texto |
| badge | `<view>` de solo estilos | offset pospuesto |
| card | `<view>` de solo estilos | sin semántica hover; shadow=hover se renderiza como always |
| empty | `<view>` + iconfont | sin ilustraciones svg; iconfont como respaldo |
| image | `<image mode>` + lazy-load | la vista previa usa `wx.previewImage` (un Viewer propio depende de teleport y no se entrega) |

## Lista blanca WXSS

El Mini Program descarta silenciosamente los estilos no admitidos (no hay errores; la regla simplemente deja de aplicarse). La biblioteca de componentes se defiende con dos capas:

1. **Purificación en tiempo de compilación**: `build:styles` transforma mecánicamente la fuente de estilos de share en WXSS válido (véase la lista de estilos en [Diferencias de plataforma](/guide/differences)).
2. **Verificación de salida**: `verify:wxss` escanea todos los productos generados (theme / iconfont / componentes / hosts de servicios) y falla la compilación ante comodines, selectores de atributo, `:not()`, `:nth-*`, etiquetas desnudas, `:hover` o `@media prefers-*`; es una verificación estricta de `prepublishOnly`.

## Verificación real (irremplazable)

Las pruebas unitarias / typecheck / verificaciones solo cubren la capa de lógica JS y la legalidad de los productos — **lo visual y la interacción exigen el circuito de dispositivo real**:

1. Abre el directorio `miniprogram/` en WeChat DevTools
2. Menú "Build npm" (el espejo demo de este repositorio ya trae un `miniprogram_npm/` preconfigurado; la compilación lo sobrescribe a una forma consistente)
3. Compila y previsualiza la página de inicio, luego revisa la página demo de cada componente
4. Puntos clave: alternancia de tema claro/oscuro (config-provider envuelve la cascada `.dark`), máscaras de overlay (penetración de scroll del dialog) y los servicios imperativos (puntos de montaje de message / loading)

## Base Library mínima y configuración del proyecto

- La biblioteca de componentes solo usa APIs básicas de componentes (`Component` / WXS / variables CSS), sin dependencias de Base Library superiores; el proyecto demo activa `lazyCodeLoading: requiredComponents` para inyección bajo demanda.
- Los proyectos consumidores deben admitir **compilación npm** y **variables CSS** (se requiere **Base Library ≥ 3.5.0**, de acuerdo con [Instalación](/guide/installation)).
