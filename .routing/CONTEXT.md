# CONTEXT

Punto de entrada del repositorio **Itinera**. Leer antes de planear o ejecutar trabajo.

## Mapa de archivos

- [DOMAIN.md](DOMAIN.md): entidades, fases, fórmulas de desgaste, plantillas de intervalos y exclusiones.
- [ROUTES.md](ROUTES.md): rutas, guards, pantallas, notificaciones y vistas diferidas de Fase 1.
- [PROGRESS.md](PROGRESS.md): estado actual, trabajo en curso y próximos pasos.
- [NOTES.md](NOTES.md): ideas en evaluación y catálogo de fuentes verificadas (tiendas, salarios, legal/PI y mercado).
- [`../deliverables/`](../deliverables/): única fuente de verdad de los entregables académicos (`ESTUDIO_ORGANIZACIONAL.md`, `ESTUDIO_DE_MERCADO.md`, `ESTUDIO_TECNICO.md`, `ESTUDIO_ECONOMICO_FINANCIERO.md`, `RESULTADOS_ENCUESTA_PILOTO.md`, `LOG_RETROALIMENTACION.md`).
- [`../prototype/`](../prototype/README.md): prototipo móvil interactivo (datos simulados en Xalapa) y capturas `390×844`.
- [`../scripts/forms/`](../scripts/forms/README.md): generadores de Google Forms para el levantamiento de campo.

## Alcance por fases

- **Lanzamiento v1.0 (Mes 3, Año 1):** aplicación multiplataforma **Android + iOS** (una sola base de código + CI macOS), versión gratuita `100%` local en SQLite para 1 motocicleta (`110–250 cc`, cadena o CVT, plantilla editable para otras cilindradas, resumen exportable gratuito, `0` AdMob) y suscripción opcional **`Itinera Pro`** (`$49/mes` o `$449/año` Años 1–2; ajuste inflacionario `$52/mes` o `$479/año` en Año 3) con multimoto, respaldo en nube con fotos, silueta 2D vectorial y planeador de ahorro.
- **Comercios piloto Xalapa (Meses 4–12, Año 1):** prueba gratuita por volumen con talleres (`SCIAN 811492`) y refaccionarias (`SCIAN 468311`), validación por enlace web en celular del encargado, kit físico QR de mostrador y cobro por SPEI + CFDI 4.0 desde el Mes 6 (`$399/mes` Años 1–2; `$429/mes` Año 3, o pago por venta comprobada).
- **Escalamiento multi-ciudad (Años 2–3):** portal web de autoservicio para negocios con cartel QR descargable en PDF y evaluación futura de automóviles; **excluidos del alcance inicial** anuncios invasivos, modelos 3D pesados, micro-flotillas empresariales y WhatsApp abierto para soporte gratuito.

## Stack actual

- **Prototipo (`prototype/`):** Bun, Vite 8, Vue 3, TypeScript, Vue Router, UnoCSS, Reka UI.
- **Aplicación final (v1.0):** *por definir* bajo restricción **multiplataforma Android + iOS con SQLite Local-First en versión gratuita y nube ligera solo para Pro/comercios**.
- **Automatización de encuestas (`scripts/forms/`):** Google Apps Script (V8) + verificador en Node.

## Reglas generales

- Documentación y especificaciones en **español**, directas y sin relleno.
- Entregables en `deliverables/` siguen las reglas de [`.claude/skills/human-prose/SKILL.md`](../.claude/skills/human-prose/SKILL.md).
- Mensajes de commit en **inglés**, Conventional Commits, con cuerpo claro.
- Diseño mobile-first; cambios acotados al alcance del ticket o instrucción activa.

## Roles de agentes

- **Router (`Gemini 4 Neon`, High):** rastrea el proyecto, domina el dominio, **redacta y mantiene directamente la documentación, entregables y archivos de `.routing/` y `.claude/skills/`**, crea tickets de ingeniería/tareas mecánicas y valida a los workers.
- **Workers (delegados por ticket):** ejecutan código, scripts y tareas mecánicas sin tocar archivos fuera de su `Scope`:
  - **`Gemini 4 Hydrogen` (Medium):** implementación estándar, scripts y tareas mecánicas.
  - **`Gemini 4 Neon` (Medium):** implementación compleja, arquitectura de código o depuración difícil.
- **Reviewer:** el usuario y el equipo.
- **Tickets efímeros:** los tickets viven en `.tickets/<id>-<slug>/` solo mientras están activos y se eliminan al aceptarse (Git conserva el historial).
