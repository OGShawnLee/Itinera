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

- **Fase 0 (MVP):** 1 motocicleta principal gratuita (`110–250 cc`, cadena o CVT, plantilla personalizada abierta a otras cilindradas), Android-First, Local-First (SQLite), `$0` en nube.
- **Fase 1 (`>1,000–2,000` MAU locales):** promociones pagadas etiquetadas para talleres/refaccionarias tras prueba por volumen, vinculación ligera opt-in (`WorkshopLink`) y plan opcional `PlusSubscription` (`2+` motos personales + respaldo en nube).
- **Fase 2 (`>10,000+` MAU multi-ciudad):** micro-flotillas B2B (`2–15` motos), patrocinios técnicos de distribuidores y apertura a automóviles / iOS.

## Stack actual

- **Prototipo (`prototype/`):** Bun, Vite 8, Vue 3, TypeScript, Vue Router, UnoCSS, Reka UI.
- **Aplicación final (MVP):** *por definir* bajo restricción **Android-First + SQLite Local-First**.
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
