# Línea de tiempo

Muestra verticalmente información de un flujo temporal: cada nodo se compone de
un punto, una marca de tiempo y un contenido.

<div class="sim-frame">
  <div style="padding-top: 12px;" class="lh-timeline">
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-01</div>
        <div class="lh-timeline__content">Versión 0.1.0 publicada</div>
      </div>
    </div>
    <div class="lh-timeline__item">
      <div class="lh-timeline__dot-wrap"><div class="lh-timeline__dot"></div></div>
      <div class="lh-timeline__body">
        <div class="lh-timeline__timestamp">2026-11-05</div>
        <div class="lh-timeline__content">Lote de visualización de datos M-w6 entregado</div>
      </div>
    </div>
  </div>
</div>
<p class="sim-note">No es renderizado en dispositivo real · consulta la vista previa de DevTools para el resultado real</p>

## Uso básico

```xml
<lh-timeline>
  <lh-timeline-item timestamp="2026-11-01">Versión 0.1.0 publicada</lh-timeline-item>
  <lh-timeline-item timestamp="2026-11-05">Lote de visualización de datos M-w6 entregado</lh-timeline-item>
</lh-timeline>
```

## Tipo semántico y nodo hueco

```xml
<lh-timeline>
  <lh-timeline-item type="primary" timestamp="10:00">Inicio del flujo principal</lh-timeline-item>
  <lh-timeline-item type="success" timestamp="10:32">Validación superada</lh-timeline-item>
  <lh-timeline-item type="warning" timestamp="11:05">Alarma de limitación de caudal</lh-timeline-item>
  <lh-timeline-item type="danger" hollow timestamp="11:40">Reversión completada</lh-timeline-item>
</lh-timeline>
```

## Modo alterno

```xml
<lh-timeline mode="alternate">
  <lh-timeline-item timestamp="Izquierda">El elemento 1 a la izquierda</lh-timeline-item>
  <lh-timeline-item timestamp="Derecha">El elemento 2 a la derecha</lh-timeline-item>
</lh-timeline>
```

El lado alterno lo calcula automáticamente el contenedor mediante relations (los
índices impares se alinean a la derecha); el último elemento elimina
automáticamente la línea del eje.

## Timeline.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| mode | Modo de diseño (`left` / `alternate`) | string | `left` |

## Timeline-item.props

| Prop | Descripción | Tipo | Predeterminado |
| --- | --- | --- | --- |
| timestamp | Texto de la marca de tiempo | string | — |
| type | Tipo semántico del nodo (`primary` / `success` / `warning` / `danger`) | string | — |
| hollow | Nodo hueco | boolean | `false` |

## Timeline-item.slots

| Slot | Descripción |
| --- | --- |
| default | Contenido del nodo |
| dot | Contenido personalizado del punto |
