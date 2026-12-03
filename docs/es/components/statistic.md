# Estadística

Muestra valores estadísticos: título, prefijo, valor con precisión formateada y sufijo.

<div class="sim-frame">
  <div style="display: flex; flex-direction: column; gap: 16px; padding-top: 12px;">
    <div>
      <div class="lh-statistic__title">Usuarios activos</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__value">1,234,567</span>
      </div>
    </div>
    <div>
      <div class="lh-statistic__title">Volumen de transacciones</div>
      <div class="lh-statistic__content">
        <span class="lh-statistic__prefix">¥</span>
        <span class="lh-statistic__value">102,400.50</span>
        <span class="lh-statistic__suffix">k</span>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-statistic title="Usuarios activos" value="1234567"></lh-statistic>
<lh-statistic title="Volumen de transacciones" value="102400.5" precision="2" prefix="¥"></lh-statistic>
```

## Números muy grandes

Cuando `value` recibe una cadena de solo dígitos, se sigue la ruta de formato por
cadenas y no se pierde precisión aunque se supere `Number.MAX_SAFE_INTEGER`:

```xml
<lh-statistic title="Contador de snowflake ID" value="9007199254740993"></lh-statistic>
```

## Props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| title | Título (la línea superior al número) | string | — |
| value | Valor estadístico (la cadena puede alojar números muy grandes) | string / number | `0` |
| precision | Precisión del valor (número de decimales) | number | `0` |
| separator | Separador de miles (la cadena vacía no agrupa) | string | `,` |
| prefix | Prefijo (p. ej. ¥) | string | — |
| suffix | Sufijo (p. ej. la unidad) | string | — |
