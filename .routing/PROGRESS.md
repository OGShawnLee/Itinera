# PROGRESS

Estado real del proyecto Itinera.

## Completado

- Línea base de producto consolidada en [DOMAIN.md](DOMAIN.md) y [ROUTES.md](ROUTES.md) (`110–250 cc`, transmisión `cadena`/`CVT`, rutina cotidiana sin kilómetros, semáforo de 5 consumibles, reglas de comercios Fase 1).
- Entregables académicos limpios en `deliverables/`: [ESTUDIO_ORGANIZACIONAL.md](../deliverables/ESTUDIO_ORGANIZACIONAL.md) (guía maestra), [RESULTADOS_ENCUESTA_PILOTO.md](../deliverables/RESULTADOS_ENCUESTA_PILOTO.md) (`n = 14` externos reales), [ESTUDIO_DE_MERCADO.md](../deliverables/ESTUDIO_DE_MERCADO.md), [ESTUDIO_TECNICO.md](../deliverables/ESTUDIO_TECNICO.md), [ESTUDIO_ECONOMICO_FINANCIERO.md](../deliverables/ESTUDIO_ECONOMICO_FINANCIERO.md) y [LOG_RETROALIMENTACION.md](../deliverables/LOG_RETROALIMENTACION.md).
- Prototipo móvil interactivo en [`prototype/`](../prototype/README.md) (Vue 3 + UnoCSS + Bun, config de Vercel) y 6 capturas `390×844` en `prototype/captures/`.
- Generadores de Google Forms y verificador local en [`scripts/forms/`](../scripts/forms/README.md).
- Purga y simplificación del repositorio: eliminados PDFs de clase, monografías duplicadas, skills heredadas y tickets históricos; documentación y skills alineadas a Itinera.

## En curso

- Revisión final de `scripts/forms/create_instrument_a_b2c.gs` y `scripts/forms/create_instrument_b_b2b.gs` (cambios locales pendientes).

## Próximos pasos

- [x] Conteo oficial DENUE Xalapa verificado: `88` talleres (`SCIAN 811492`) + `125` comercios de motocicletas y refacciones (`SCIAN 468311`) = `213` establecimientos integrados en [ESTUDIO_DE_MERCADO.md](../deliverables/ESTUDIO_DE_MERCADO.md).
- [x] Purgado y alineado [ESTUDIO_TECNICO.md](../deliverables/ESTUDIO_TECNICO.md) a los 6 puntos de la rúbrica y a la guía maestra (roles corregidos, Android + iOS desde v1.0 con CI macOS, preoperativa Meses 1–2, lanzamiento Mes 3, contabilidad `$3,500/mes` + asesoría alta S.A.S. `$4,000`, infraestructura + IA comercial `$2,500/mes`, soporte por capas, `$46,434 MXN/mes` base / `$32,061 MXN/mes` media jornada, Glosario y URLs oficiales incluyendo GesMexa).
- [ ] Confirmar con la profesora el esquema de trabajo remoto con apoyo proporcional (`$1,800/mes`, LFT/NOM-037) vs. renta de oficina física en Xalapa (ya documentado como riesgo explícito en los estudios).
- [ ] Cerrar ajustes de `scripts/forms/*.gs` (`A1` con campo abierto para otra ciudad, `A4` solo en rangos de salarios mínimos y Sección 7 de Instrumento B a prueba por volumen), ampliar encuestas B2C y levantar entrevistas presenciales a talleres en Xalapa.
- [x] Renombrado, purgado y alineado [ESTUDIO_ECONOMICO_FINANCIERO.md](../deliverables/ESTUDIO_ECONOMICO_FINANCIERO.md) a los 7 puntos de la Unidad 2.2 (sin encabezados numerados, lanzamiento Mes 3 con 10 meses activos en Año 1, previsión numérica a 3 años en 3 escenarios, cotización real de kits QR `$65–$80/negocio`, 4 motores de crecimiento, soporte en 3 capas, amortiguación legal en media jornada, riesgo explícito de teletrabajo vs. renta, Glosario y 16 URLs oficiales).
- [ ] Alinear `.routing/DOMAIN.md` y `.routing/ROUTES.md` con la nueva línea base de los 4 entregables.
- [ ] Mejorar el prototipo visual en `prototype/` (alinear a la nueva línea base: silueta 2D, plan Pro `$49/mes` o `$449/año`, prueba por volumen, refaccionarias) y regenerar capturas si aplica.
- [ ] Cerrar los 5 puntos pendientes por capturas en [LOG_RETROALIMENTACION.md](../deliverables/LOG_RETROALIMENTACION.md).
- [ ] Definir el sistema visual (`DESIGN.md`) y el stack definitivo de la app Android Local-First (`INFRASTRUCTURE.md`) cuando inicie la fase de construcción móvil.
