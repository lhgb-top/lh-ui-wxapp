# ConfigProvider (configuración)

Los miniprogramas no disponen de provide/inject; la configuración global se canaliza mediante un **módulo JS singleton + emisión de eventos** (del mismo origen que la forma del emisor puro de eventos LhLocale de share).

<div class="sim-frame dark">
  <p style="font-size: 13px; margin-bottom: 12px;">envoltura mode="dark": la clase .dark conmuta los tokens oscuros a lo largo de la cascada</p>
  <div style="display: flex; gap: 8px; margin-bottom: 12px;">
    <button class="lh-button lh-button--primary lh-button--medium">Botón principal</button>
    <button class="lh-button lh-button--default lh-button--medium">Botón predeterminado</button>
  </div>
  <div class="lh-tag lh-tag--primary">Etiqueta en modo oscuro</div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real (el interruptor de tema de la esquina superior derecha permite comparar con el modo claro)</p>

## Configuración JS (recomendada)

`app.ts`:

```ts
import { setLhConfig } from '@lh-ui/wxapp'

App({
  onLaunch() {
    setLhConfig({
      size: 'medium',      // tamaño global de reserva
      zIndex: 2000,        // z-index base de las capas emergentes
      locale: 'zh-CN',     // idioma
      theme: 'cerblue',    // nombre del preset de tema
    })
  },
})
```

Lee o suscríbete a los cambios desde cualquier punto:

```ts
import { getLhConfig, onLhConfigChange } from '@lh-ui/wxapp'

const current = getLhConfig()
const unsubscribe = onLhConfigChange((next) => {
  console.log('Configuración cambiada', next)
})
```

## Envoltura de vista (modo oscuro)

Los tokens oscuros se aplican en cascada mediante la clase `.dark`. Basta con envolver todo el subárbol con este componente para conmutar su modo claro u oscuro:

```xml
<lh-config-provider mode="dark">
  <view>...</view>
</lh-config-provider>
```

## API

| Método / Propiedad | Descripción |
| --- | --- |
| `setLhConfig(patch)` | Fusiona la actualización de la configuración y notifica a los oyentes |
| `getLhConfig()` | Lee la configuración actual (vista de solo lectura) |
| `onLhConfigChange(fn)` | Se suscribe a los cambios y devuelve una función para cancelar la suscripción |

## ConfigProvider Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| mode | Modo del tema (light / dark) | string | `light` |
| locale | Idioma (BCP-47, como `zh-CN` / `en-US`; cuando no está vacío, se escribe en el singleton de config y se enlaza con share lhlocale, de modo que los componentes con textos ya integrados se conmutan al instante) | string | `''` |

Dos formas equivalentes de inyectar el idioma:

```xml
<lh-config-provider locale="en-US">...</lh-config-provider>
```

```ts
setLhConfig({ locale: 'en-US' })
```

Los componentes con textos ya integrados (table / date-picker / time-picker / transfer / pagination) se vuelven a renderizar automáticamente al cambiar el idioma; los componentes sin textos integrados mantienen el respaldo en chino.

## Slots

| Slot | Descripción |
| --- | --- |
| default | Contenido de la página que se desea envolver (en el modo de vista, la cascada oscura se aplica al subárbol) |
