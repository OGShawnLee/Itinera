# ROUTES

Mapa de navegación, pantallas, notificaciones y vistas diferidas del MVP de **Itinera** (1 motocicleta principal, 3 pestañas raíz: `Inicio`, `Bitácora`, `Ajustes`). Las reglas de negocio y fórmulas viven en [DOMAIN.md](DOMAIN.md).

## 1. Puntos de entrada y tiempos objetivo

1. **Ícono de app:** si `COUNT(Vehicle) == 0` abre `/onboarding` (`< 30 s`); en otro caso abre `/home` (`< 3 s`).
2. **Notificación `WeeklyCheckIn`:** acciones `[Sí]` / `[Menos]` / `[Más]` confirman en segundo plano (`< 5 s`, sin abrir la app); tocar el cuerpo abre `/calibrate`.
3. **Notificación `SurgicalAlert`:** deep link directo a `/consumable/:id`, desde donde se abre `/log-service` (`< 15 s`).

## 2. Tabla de rutas (MVP)

| Ruta | Pantalla | Tipo | Guard | Salida / Back |
| :--- | :--- | :--- | :--- | :--- |
| `/onboarding` | Configuración inicial (3 pasos) | Flujo único | `COUNT(Vehicle) == 0` *(en prototipo siempre accesible para demo)* | Reemplaza el stack hacia `/home` |
| `/home` | Inicio / Mi Moto | Tab 1 | `COUNT(Vehicle) >= 1` | Minimiza/cierra app |
| `/history` | Bitácora | Tab 2 | `COUNT(Vehicle) >= 1` | Regresa a `/home` |
| `/settings` | Ajustes | Tab 3 | `COUNT(Vehicle) >= 1` | Regresa a `/home` |
| `/calibrate` | Calibrar odómetro / uso | Modal / hoja | Vehículo activo | Cierra y refresca `/home` |
| `/consumable/:id` | Detalle de consumible | Detalle | `id` en los 5 consumibles | Regresa a `/home` |
| `/log-service` | Registrar servicio | Modal / pantalla | Vehículo activo (`consumableId` opcional) | Guarda, reinicia ciclos y vuelve al origen |
| `/history/:logId` | Detalle / edición de registro | Detalle | `MaintenanceLog` existente | Regresa a `/history` |
| `/export` | Vista previa y exportación gratuita | Vista previa | Vehículo activo | Regresa a `/history` |
| `/settings/intervals` | Editor de intervalos | Secundaria | Vehículo activo | Guarda y vuelve a `/settings` |

*Rutas de demostración solo en `prototype/`:* `/notificaciones` (simulación de notificaciones en pantalla de bloqueo) y `/comercio` (simulación de comprobación del comercio de Fase 1).

## 3. Pantallas MVP

### `/onboarding` (`< 30 s`, 3 pasos)
- **Paso 1 (Moto y plantilla):** selector de tipo de moto (4 tarjetas; `Motoneta automática` → `CVT`, resto → `cadena`, con línea editable de transmisión), apodo opcional y selector de `ServiceTemplate` (3 tarjetas; elegir rutina `R4` en el Paso 2 sugiere *Moto Trabajo / Uso Rudo*).
- **Paso 2 (Odómetro y rutina):** estado del odómetro físico (funciona → `Km_base`; chicote roto → modo relativo + tiempo), selector de rutina (`R1`–`R4`, enlace secundario *"Ingresar km/día manualmente"*) y días de uso/semana (`DOMAIN.md §5.1`). Sin pedir kilómetros estimados.
- **Paso 3 (Desfase inicial, opcional en 1 toque):** último cambio de aceite (`Recién afinada 0%`, `A mitad ~50%`, `Ya le toca pronto ~85%`, `No recuerdo / Desde cero`).
- **CTA:** `Empezar seguimiento` → guarda en SQLite, programa `WeeklyCheckIn` y abre `/home`.

### `/home` (Tab 1)
- **Encabezado:** nombre de la moto, plantilla activa, `Km_proyectado` etiquetado como *estimado* o *confirmado* (o *Modo sin odómetro*), rutina en lenguaje cotidiano y botón `Ajustar uso` → `/calibrate`. No muestra `km/día` aquí.
- **Banner de prioridad:** estado global en una línea (*"Todo en rango"*, próximo servicio en ventana preventiva o servicios vencidos).
- **Lista de los 5 consumibles:** aceite, transmisión (`Cadena` o `Banda CVT` según `transmision`), frenos, bujía y llantas. Cada tarjeta muestra estado (`Óptimo` / `Preventivo` / `Crítico`), margen dual (*"Faltan ~X km o Y días"*), navegación a `/consumable/:id` y atajo `Registrar` si está en `Amarillo` o `Rojo`.
- **CTA persistente:** `Registrar servicio` → `/log-service`.

### `/history` (Tab 2)
- Resumen de total de servicios y gasto opcional acumulado (`$ MXN`).
- Filtros rápidos: `Todos`, `DIY`, `Taller` y por consumible (rotulando `Cadena` o `Banda CVT`).
- Botón `Exportar resumen gratuito` → `/export`.
- Lista cronológica de `MaintenanceLog` (fecha, consumibles, tipo, modalidad, km, costo, indicador de foto); tocar abre `/history/:logId`. Estado vacío con CTA `Registrar mi primer servicio`.

### `/settings` (Tab 3)
- Perfil de moto (apodo, tipo, `transmision`, plantilla, rutina/días o `Tasa_dia` manual).
- `HomeWorkshopTag`: nombre/contacto en texto libre o escaneo de QR estático del taller (solo local).
- Interruptor de odómetro físico (`Chicote roto`).
- Acceso a `/settings/intervals`.
- Notificaciones: día/hora del `WeeklyCheckIn` y alertas (`Amarillo + Rojo` o solo `Rojo`).
- Respaldo local JSON (exportar/importar en dispositivo) y reinicio con doble confirmación.

### `/calibrate` (`< 5 s`)
- **Odómetro funcional:** muestra `Km_proyectado`, campo para lectura real del tablero y diferencia; al confirmar actualiza `Km_base` y recalibra `Tasa_dia`.
- **Chicote roto:** sin kilómetros; selector de intensidad semanal (`No la usé`, `Menos que de costumbre`, `Como siempre`, `Más que de costumbre`) con factores `0 / 0.5 / 1 / 1.5`, más enlace *"Cambié mi rutina"*.

### `/consumable/:id`
- Avance separado por km y por tiempo, indicando qué criterio vence primero.
- Guía breve de 3–4 viñetas de inspección preventiva en lenguaje cotidiano:
  - `Cadena`: holgura al presionar, óxido/eslabones secos, dientes del sprocket en punta.
  - `Banda CVT`: jaloneo o patinazo al arrancar, ruido/vibración en tapa del variador, pérdida de velocidad final; aclara que **no se lubrica** y requiere abrir tapa.
- Si existe `HomeWorkshopTag`: botón *"Agendar con mi taller"* (WhatsApp/llamada).
- Edición rápida de `I_km` / `I_tiempo` para este consumible, historial filtrado y CTA `Registrar servicio`.

### `/log-service` (`< 15 s`)
1. Chips multi-selección de los 5 consumibles + `Otro / Reparación general`. En transmisión despliega sub-opción (`Lubricación/ajuste` vs `Cambio de kit` para `cadena`; `Inspección` vs `Reemplazo` para `CVT`).
2. Tipo: `Preventivo` (defecto) vs `Correctivo`.
3. Modalidad: `DIY` vs `Taller` (campo libre autocompletado solo con historial local del usuario).
4. Fecha (hoy por defecto) y odómetro prellenado con `Km_proyectado` (editable).
5. Sección colapsable opcional: costo (`$ MXN`), nota breve y foto local.
- **CTA:** `Guardar registro`.

### `/history/:logId`, `/export` y `/settings/intervals`
- **`/history/:logId`:** detalle completo, visor de foto local, `Editar` y `Eliminar` (con confirmación si afecta último reinicio).
- **`/export`:** alcance (`Últimos 6 meses` / `Historial completo`), interruptor `Incluir montos ($ MXN)`, vista previa gratuita y botón `Compartir / Guardar PDF` (Share Sheet nativo).
- **`/settings/intervals`:** edición de `I_km` e `I_tiempo` para los 5 consumibles (con sus dos tareas en transmisión) y botón `Restablecer desde plantilla`.

## 4. Vistas diferidas de Fase 1 (inactivas en MVP)

Solo se activan tras cruzar `>1,000–2,000` MAU locales (`DOMAIN.md §3.1`):
- **Bloque `ContextualPromotion` en `/consumable/:id`:** solo en `Amarillo`/`Rojo`; muestra **"Promoción pagada"**, comercio, beneficio, vigencia, código corto único, enlace WhatsApp/mapa y aviso *"Itinera no califica ni certifica talleres."* Desactivable en `/settings`.
- **Comprobación del comercio (fuera de la app):** enlace web ligero desde celular (o WhatsApp/hoja conciliada) para validar códigos (`Válido` / `Ya usado` / `Vencido`), ver contador de prueba por volumen (`X de N`), reporte mensual y cartel con QR.
- **Consentimiento `WorkshopLink` (opt-in):** diálogo expreso para compartir únicamente la fecha estimada del siguiente servicio con un `HomeWorkshopTag` que sea `MerchantPartner`, revocable en `/settings`.

## 5. Notificaciones y política anti-spam

- **`WeeklyCheckIn`:** 1 vez/semana en horario configurable; sin cifras de kilómetros; botones silenciosos `[Sí]` (`1.0`), `[Menos]` (`0.5`), `[Más]` (`1.5`).
- **`SurgicalAlert`:** solo al cruzar `0.80` (`Amarillo`) o `1.00` (`Rojo`); nunca en `Verde`; sin repeticiones diarias mientras no se atienda o descarte.
- **Canal:** únicamente notificaciones locales nativas de Android en Fase 0 (cero servidores, SMS o WhatsApp automatizado).

## 6. Exclusiones en rutas del MVP

- Registro, login, recuperación de contraseña o sincronización en nube.
- Cargas de gasolina, rendimiento km/L o contabilidad de viajes.
- Mapa, directorio o calificaciones de talleres.
- Catálogo de refacciones por modelo/año.
- Cobros por exportación de PDF.
- Gestión multi-vehículo (`2+`), panel de micro-flotillas o soporte para autos/tráilers.
