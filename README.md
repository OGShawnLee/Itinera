# Itinera

Aplicación móvil para gestionar el mantenimiento preventivo y correctivo de motocicletas ligeras urbanas, de trabajo y motonetas (`110–250 cc`, transmisión por cadena o banda CVT, extensible vía plantilla personalizada).

## Enfoque del MVP (Fase 0)

- **Android-First y Local-First (SQLite):** sin cuentas, sin login y sin costos de nube en el arranque.
- **Baja fricción:** alta en `< 30 s` por rutina cotidiana, confirmación semanal en 1 toque sin kilómetros (`< 5 s`), registro de servicio en `< 15 s` y resumen exportable gratuito.
- **Semáforo de 5 consumibles críticos:** aceite de motor, transmisión secundaria (`cadena` o `CVT`), frenos (balatas), bujía y llantas, evaluados por kilometraje proyectado o tiempo calendario (lo que ocurra primero).

## Estructura del repositorio

- [`.routing/CONTEXT.md`](.routing/CONTEXT.md): reglas de trabajo, stack y roles de agentes.
- [`.routing/DOMAIN.md`](.routing/DOMAIN.md): entidades, reglas matemáticas, fases y exclusiones.
- [`.routing/ROUTES.md`](.routing/ROUTES.md): mapa de pantallas, flujos de navegación y notificaciones.
- [`.routing/PROGRESS.md`](.routing/PROGRESS.md): estado actual y pendientes.
- [`prototype/`](prototype/README.md): prototipo móvil interactivo en Vue 3 + Vite + UnoCSS + Bun y capturas `390×844` para validación en campo.
- [`deliverables/`](deliverables/): entregables académicos limpios (`ESTUDIO_ORGANIZACIONAL.md`, `ESTUDIO_DE_MERCADO.md`, `ESTUDIO_TECNICO.md`, `ESTUDIO_ECONOMICO_FINANCIERO.md`, `RESULTADOS_ENCUESTA_PILOTO.md` y `LOG_RETROALIMENTACION.md`).
- [`scripts/forms/`](scripts/forms/README.md): generadores en Google Apps Script para los instrumentos de campo.
