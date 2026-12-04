# ROUTES

Mapa de navegación, pantallas, notificaciones y vistas comerciales de **Itinera** (v1.0 multiplataforma Android + iOS, 3 pestañas raíz: `Inicio`, `Bitácora`, `Ajustes`). Las reglas de negocio y fórmulas viven en [DOMAIN.md](DOMAIN.md).

## 1. Puntos de entrada y tiempos objetivo

1. **Ícono de app:** si `COUNT(Vehicle) == 0` abre `/onboarding` (`< 30 s`); en otro caso abre `/home` (`< 3 s`, sin publicidad ni pantallas de registro obligatorias).
2. **Notificación `WeeklyCheckIn`:** acciones `[Sí]` / `[Menos]` / `[Más]` confirman en segundo plano (`< 5 s`, sin abrir la app); tocar el cuerpo abre `/calibrate`.
3. **Notificación `SurgicalAlert`:** deep link directo a `/consumable/:id`, desde donde se abre `/log-service` (`< 15 s`).

## 2. Tabla de rutas (v1.0)

| Ruta | Pantalla | Tipo | Guard | Salida / Back |
| :--- | :--- | :--- | :--- | :--- |
| `/onboarding` | Configuración inicial (3 pasos) | Flujo único | `COUNT(Vehicle) == 0` *(en prototipo siempre accesible para demo)* | Reemplaza el stack hacia `/home` |
| `/home` | Inicio / Mi Moto | Tab 1 | `COUNT(Vehicle) >= 1` | Minimiza/cierra app |
| `/history` | Bitácora | Tab 2 | `COUNT(Vehicle) >= 1` | Regresa a `/home` |
| `/settings` | Ajustes y Ayuda | Tab 3 | `COUNT(Vehicle) >= 1` | Regresa a `/home` |
| `/calibrate` | Calibrar odómetro / uso | Modal / hoja | Vehículo activo | Cierra y refresca `/home` |
| `/consumable/:id` | Detalle de consumible | Detalle | `id` en los 5 consumibles | Regresa a `/home` |
| `/log-service` | Registrar servicio | Modal / pantalla | Vehículo activo (`consumableId` opcional) | Guarda, reinicia ciclos y vuelve al origen |
| `/history/:logId` | Detalle / edición de registro | Detalle | `MaintenanceLog` existente | Regresa a `/history` |
| `/export` | Vista previa y exportación gratuita | Vista previa | Vehículo activo | Regresa a `/history` |
| `/settings/intervals` | Editor de intervalos | Secundaria | Vehículo activo | Guarda y vuelve a `/settings` |
| `/settings/pro` | Itinera Pro, Nube y ARCO | Secundaria | Cualquier usuario (funciones activas si Pro) | Regresa a `/settings` |
| `/settings/help` | Preguntas frecuentes y soporte (Capas 1–2) | Secundaria | Cualquier usuario | Regresa a `/settings` |

*Rutas de demostración solo en `prototype/`:* `/notificaciones` (simulación de notificaciones en pantalla de bloqueo) y `/comercio` (simulación de enlace web de validación del comercio).

## 3. Pantallas principales (v1.0)

### `/onboarding` (`< 30 s`, 3 pasos)
- **Paso 1 (Moto y plantilla):** selector de tipo de moto (4 tarjetas; `Motoneta automática` → `CVT`, resto → `cadena`, con línea editable de transmisión), apodo opcional y selector de `ServiceTemplate` (3 tarjetas; elegir rutina `R4` en el Paso 2 sugiere *Moto Trabajo / Uso Rudo*).
- **Paso 2 (Odómetro y rutina):** estado del odómetro físico (funciona → `Km_base`; chicote roto → modo relativo + tiempo), selector de rutina (`R1`–`R4`, enlace secundario *"Ingresar km/día manualmente"*) y días de uso/semana (`DOMAIN.md §5.1`). Sin pedir kilómetros estimados.
- **Paso 3 (Desfase inicial, opcional en 1 toque):** último cambio de aceite (`Recién afinada 0%`, `A mitad ~50%`, `Ya le toca pronto ~85%`, `No recuerdo / Desde cero`).
- **CTA:** `Empezar seguimiento` → guarda en SQLite local (sin crear cuenta), programa `WeeklyCheckIn` y abre `/home`.

### `/home` (Tab 1)
- **Encabezado:** nombre de la moto (con selector de motocicleta y `+ Agregar moto` cuando `ProSubscription` está activa), plantilla activa, `Km_proyectado` etiquetado como *estimado* o *confirmado* (o *Modo sin odómetro*), rutina en lenguaje cotidiano y botón `Ajustar uso` → `/calibrate`. No muestra `km/día` aquí.
- **Banner de prioridad:** estado global en una línea (*"Todo en rango"*, próximo servicio en ventana preventiva o servicios vencidos).
- **Módulos opcionales Pro en `/home` (sin romper las 3 pestañas raíz):**
  - **`InteractiveSilhouette2D`:** silueta SVG ligera de la moto activa iluminando las 5 zonas en `Verde`/`Amarillo`/`Rojo`; tocar una zona abre `/consumable/:id`.
  - **`SavingsPlanner`:** tarjeta compacta con el apartado sugerido semanal o quincenal para el próximo servicio preventivo.
- **Lista de los 5 consumibles:** aceite, transmisión (`Cadena` o `Banda CVT` según `transmision`), frenos, bujía y llantas. Cada tarjeta muestra estado (`Óptimo` / `Preventivo` / `Crítico`), margen dual (*"Faltan ~X km o Y días"*), navegación a `/consumable/:id` y atajo `Registrar` si está en `Amarillo` o `Rojo`.
- **CTA persistente:** `Registrar servicio` → `/log-service`.

### `/history` (Tab 2)
- Resumen de total de servicios y gasto opcional acumulado (`$ MXN`).
- Filtros rápidos: `Todos`, `DIY`, `Taller` y por consumible (rotulando `Cadena` o `Banda CVT`).
- Botón `Exportar resumen gratuito` → `/export`.
- Lista cronológica de `MaintenanceLog` (fecha, consumibles, tipo, modalidad, km, costo, indicador de foto); tocar abre `/history/:logId`. Estado vacío con CTA `Registrar mi primer servicio`.

### `/settings` (Tab 3)
- Acceso a **Itinera Pro** (`/settings/pro`: `$49 MXN/mes` principal o `$449 MXN/año` opcional).
- Perfil de moto (apodo, tipo, `transmision`, plantilla, rutina/días o `Tasa_dia` manual).
- `HomeWorkshopTag`: nombre/contacto en texto libre o escaneo de QR estático del taller (solo local).
- Interruptor de odómetro físico (`Chicote roto`) e interruptor de **Promociones locales** (desactivables en cualquier momento).
- Acceso a `/settings/intervals` y `/settings/help` (FAQ, videos cortos, correo/formulario de soporte).
- Notificaciones: día/hora del `WeeklyCheckIn` y alertas (`Amarillo + Rojo` o solo `Rojo`).
- Respaldo local JSON (exportar/importar en dispositivo), Aviso de Privacidad (LFPDPPP) y reinicio con doble confirmación.

### `/settings/pro` y `/settings/help`
- **`/settings/pro`:** comparativa clara Gratis vs. Pro (`$49/mes` o `$449/año`, condiciones de cancelación transparentes, cobro IAP Google Play / App Store), estado de sincronización `CloudBackup` (cifrado `TLS/HTTPS` y `AES-256`), enlace privado de WhatsApp Business (visible únicamente con suscripción Pro activa y con folio prellenado) y botón de **eliminación definitiva de cuenta y datos en nube (derechos ARCO)**.
- **`/settings/help`:** Capa 1 (preguntas frecuentes breves y videos cortos de 30 s: odómetro roto, exportar historial, cancelar Pro) y Capa 2 (formulario o correo electrónico asíncrono para usuarios gratuitos, respuesta en 24–48 h hábiles). Sin número público de WhatsApp.

### `/calibrate` (`< 5 s`)
- **Odómetro funcional:** muestra `Km_proyectado`, campo para lectura real del tablero y diferencia; al confirmar actualiza `Km_base` y recalibra `Tasa_dia`.
- **Chicote roto:** sin kilómetros; selector de intensidad semanal (`No la usé`, `Menos que de costumbre`, `Como siempre`, `Más que de costumbre`) con factores `0 / 0.5 / 1 / 1.5`, más enlace *"Cambié mi rutina"*.

### `/consumable/:id`
- Avance separado por km y por tiempo, indicando qué criterio vence primero.
- Guía breve de 3–4 viñetas de inspección preventiva en lenguaje cotidiano:
  - `Cadena`: holgura al presionar, óxido/eslabones secos, dientes del sprocket en punta.
  - `Banda CVT`: jaloneo o patinazo al arrancar, ruido/vibración en tapa del variador, pérdida de velocidad final; aclara que **no se lubrica** y requiere abrir tapa.
- Si existe `HomeWorkshopTag`: botón *"Agendar con mi taller"* (WhatsApp/llamada).
- **Bloque `ContextualPromotion` (solo en `Amarillo`/`Rojo` y si no fue desactivado en Ajustes):** muestra **"Promoción pagada"**, nombre del taller o refaccionaria, beneficio, vigencia, código corto único (ej. `ITN-482`), enlace de ubicación/contacto y leyenda *"Itinera no califica ni certifica talleres."*
- Edición rápida de `I_km` / `I_tiempo` para este consumible, historial filtrado y CTA `Registrar servicio`.

### `/log-service` (`< 15 s`)
1. Chips multi-selección de los 5 consumibles + `Otro / Reparación general`. En transmisión despliega sub-opción (`Lubricación/ajuste` vs `Cambio de kit` para `cadena`; `Inspección` vs `Reemplazo` para `CVT`).
2. Tipo: `Preventivo` (defecto) vs `Correctivo`.
3. Modalidad: `DIY` vs `Taller` (campo libre autocompletado solo con historial local del usuario).
4. Fecha (hoy por defecto) y odómetro prellenado con `Km_proyectado` (editable).
5. Sección colapsable opcional: costo (`$ MXN`), nota breve y foto local (sincronizada en nube solo con `ProSubscription`).
- **CTA:** `Guardar registro`.

### `/history/:logId`, `/export` y `/settings/intervals`
- **`/history/:logId`:** detalle completo, visor de foto, `Editar` y `Eliminar` (con confirmación si afecta último reinicio).
- **`/export`:** alcance (`Últimos 6 meses` / `Historial completo`), interruptor `Incluir montos ($ MXN)`, vista previa gratuita con marca discreta de Itinera y botón `Compartir / Guardar PDF` (Share Sheet nativo).
- **`/settings/intervals`:** edición de `I_km` e `I_tiempo` para los 5 consumibles (con sus dos tareas en transmisión) y botón `Restablecer desde plantilla`.

## 4. Portal web de comercios (fuera de la app móvil)

- **Validación de códigos (`CouponRedemption`):** enlace web ligero abierto desde el celular del encargado del taller o refaccionaria (sin instalar software ni computadora en caja) para validar códigos (`Válido` / `Ya usado` / `Vencido`), consultar avance de la prueba gratuita por volumen (`X de N`), revisar su reporte mensual y acceder al enlace privado de WhatsApp Business para soporte comercial.
- **Kit QR de mostrador:** en Xalapa se entrega cartel físico con código QR; en el portal web de autoservicio multi-ciudad (Año 2–3) el comercio descarga su cartel QR en PDF listo para imprimir localmente.
- **Consentimiento `WorkshopLink` (opt-in en app):** diálogo expreso para compartir únicamente la fecha estimada del siguiente servicio con un `HomeWorkshopTag` que sea `MerchantPartner`, revocable en `/settings`.

## 5. Notificaciones y política anti-spam

- **`WeeklyCheckIn`:** 1 vez/semana en horario configurable; sin cifras de kilómetros; botones silenciosos `[Sí]` (`1.0`), `[Menos]` (`0.5`), `[Más]` (`1.5`).
- **`SurgicalAlert`:** solo al cruzar `0.80` (`Amarillo`) o `1.00` (`Rojo`); nunca en `Verde`; sin repeticiones diarias mientras no se atienda o descarte.
- **Canal:** únicamente notificaciones locales nativas de **Android e iOS** (cero servidores push para alertas locales, cero SMS y cero WhatsApp automatizado).

## 6. Exclusiones en rutas

- Registro o inicio de sesión obligatorio en la versión gratuita (la cuenta y la nube solo se activan si el usuario contrata Itinera Pro).
- Publicidad invasiva (AdMob, banners o videos intersticiales).
- Modelos 3D pesados de motocicletas (sustituidos por `InteractiveSilhouette2D` en SVG).
- Cargas de gasolina, rendimiento km/L o contabilidad de viajes.
- Mapa, directorio o calificaciones de talleres.
- Catálogo universal de refacciones por modelo/año.
- Cobros por exportación de resumen PDF.
- Panel de micro-flotillas comerciales, soporte para autos/tráilers o WhatsApp público de soporte en la versión gratuita.
