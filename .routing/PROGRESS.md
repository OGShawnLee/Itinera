# PROGRESS

Estado real del proyecto Itinera.

## Completado

- Línea base de producto consolidada en [DOMAIN.md](DOMAIN.md) y [ROUTES.md](ROUTES.md) (`110–250 cc`, transmisión `cadena`/`CVT`, rutina cotidiana sin kilómetros, semáforo de 5 consumibles, reglas de comercios Fase 1).
- Entregables académicos limpios en `deliverables/`: [ESTUDIO_DE_MERCADO.md](../deliverables/ESTUDIO_DE_MERCADO.md), [ESTUDIO_TECNICO.md](../deliverables/ESTUDIO_TECNICO.md), [ESTUDIO_TECNICO_FINANCIERO.md](../deliverables/ESTUDIO_TECNICO_FINANCIERO.md) y [LOG_RETROALIMENTACION.md](../deliverables/LOG_RETROALIMENTACION.md).
- Prototipo móvil interactivo en [`prototype/`](../prototype/README.md) (Vue 3 + UnoCSS + Bun, config de Vercel) y 6 capturas `390×844` en `prototype/captures/`.
- Generadores de Google Forms y verificador local en [`scripts/forms/`](../scripts/forms/README.md).
- Purga y simplificación del repositorio: eliminados PDFs de clase, monografías duplicadas, skills heredadas y tickets históricos; documentación y skills alineadas a Itinera.

## En curso

- Revisión final de `scripts/forms/create_instrument_a_b2c.gs` y `scripts/forms/create_instrument_b_b2b.gs` (cambios locales pendientes).

## Próximos pasos

- [ ] Cerrar ajustes de `scripts/forms/*.gs`, generar ambos formularios en Google Forms con las capturas `1–6` y correr el levantamiento de campo en Xalapa.
- [ ] Obtener del DENUE el conteo exacto de refaccionarias `SCIAN 468311` en Xalapa y actualizar [ESTUDIO_DE_MERCADO.md](../deliverables/ESTUDIO_DE_MERCADO.md).
- [ ] Cerrar los 5 puntos pendientes por capturas en [LOG_RETROALIMENTACION.md](../deliverables/LOG_RETROALIMENTACION.md).
- [ ] Definir el sistema visual (`DESIGN.md`) y el stack definitivo de la app Android Local-First (`INFRASTRUCTURE.md`) cuando inicie la fase de construcción móvil.
