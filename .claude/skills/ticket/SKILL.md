---
name: ticket
description: Crea un ticket de Itinera (task.md y spec.md) en .tickets/ para delegar desarrollo, scripts o tareas mecánicas a un worker sin ambigüedades.
---

# Ticket — Itinera

Un ticket es una carpeta temporal en `.tickets/<id>-<slug>/` con dos archivos: `task.md` (qué hacer) y `spec.md` (cómo comprobar que quedó bien). Los tickets son solo para **código, prototipo, scripts y tareas mecánicas**; la documentación la mantiene directamente el router. Al aceptarse, la carpeta del ticket se elimina.

## Antes de escribir

Si algo no está claro, **pregunta al usuario antes de redactar el ticket**:
- Objetivo, salida esperada o criterio de éxito impreciso.
- Archivos permitidos o protegidos inciertos.
- Alcance demasiado grande para un solo ticket.
- Conflicto con las reglas de [CONTEXT.md](../../../.routing/CONTEXT.md) o [DOMAIN.md](../../../.routing/DOMAIN.md).

## Carpeta y nombre

- Ruta: `.tickets/<id>-<slug>/`
- `<id>`: siguiente número de tres dígitos libre (`001`, `002`, …). Si `.tickets/` está vacío, continuar la numeración o iniciar en `001` según corresponda al ciclo actual.
- `<slug>`: palabras en minúsculas separadas por guiones describiendo el resultado.
- Estado inicial: `draft`.

## Estructura de `task.md`

1. **Título:** `# <id> — <resultado corto>`
2. **Tabla de metadatos:** `ID`, `Status`, `Model`, `Role`, `Spec` (enlace a `spec.md`).
3. **Scope:**
   - `May create or edit`: rutas exactas.
   - `May delete` *(si aplica)*: rutas exactas.
   - `Must not touch`: rutas protegidas y siempre prohibir `git commit` / `git push` salvo instrucción explícita.
4. **Inputs:** enlaces relativos únicamente a los archivos que el worker necesita leer, indicando la sección exacta si aplica.
5. **Task:** pasos numerados en orden, un verbo de acción por paso. Decir explícitamente qué **no** hacer.
6. **Verification:** una línea apuntando a `spec.md`.
7. **Change log:** ruta de `changelog.md` dentro del ticket y qué debe registrar el worker.

## Estructura de `spec.md`

- Lista de verificación con checks respondibles con **SÍ / NO**.
- Cada check indica archivo, comando, conteo o salida exacta esperada.
- Incluir siempre verificación de que los cambios no salieron del `Scope` y que no se crearon commits no autorizados.

## Reglas de redacción

- Un ticket, un resultado.
- Rutas, nombres y números exactos; nunca "los archivos relevantes", "adecuado", "limpio", "etc.".
- Indicar al worker que se detenga y registre bloqueos en `changelog.md` en lugar de adivinar.
- Mantener el ticket corto para leerse de corrido.

## Selección de modelo

- **Implementación estándar, scripts y tareas mecánicas:** `Gemini 4 Hydrogen (Medium)`.
- **Implementación compleja o lógica crítica:** `Gemini 4 Neon (Medium)`.

## Después de escribir

1. Releer `task.md` y `spec.md` verificando que un worker sin historial del hilo no tenga que adivinar nada.
2. Informar al usuario la ruta del ticket y cualquier punto abierto antes de despacharlo.
