# DOMAIN

Especificación del dominio de **Itinera**: tiers de producto, entidades, reglas operativas, exclusiones, fórmulas matemáticas e intervalos base.

## 1. Arquitectura de producto y horizonte

- **Versión gratuita (v1.0, lanzamiento Mes 3 — Multiplataforma Android + iOS, Local-First SQLite):** `$0` en servidores por usuario gratuito. Cubre **1 motocicleta principal** (`110–250 cc`, transmisión `cadena` o `CVT`, extensible a otras cilindradas con plantilla personalizada), 5 consumibles críticos, proyección dual por recorrido o tiempo (operativa con odómetro roto), confirmación semanal en 1 toque, resumen exportable gratuito y **cero publicidad invasiva (sin AdMob)**.
- **Itinera Pro (`ProSubscription` — activa desde v1.0 / Mes 3 en todo México):** suscripción opcional de **`$49 MXN/mes`** (modalidad principal) o **`$449 MXN/año`** (opcional, ahorro ~2.5 meses para liquidez temprana y reducción de *churn*). Cobrada vía compras dentro de la app (`15%` comisión reducida en Google Play y App Store). Habilita `2+` motocicletas personales/familiares, respaldo ligero en la nube con fotos (`CloudBackup`), `InteractiveSilhouette2D` (SVG ligero) y `SavingsPlanner`.
- **Comercios locales (`MerchantPartner` — piloto presencial Xalapa Meses 4–5, facturación desde Mes 6; portal web de autoservicio multi-ciudad en Año 2–3):** promociones contextuales para **talleres (`SCIAN 811492`) y refaccionarias (`SCIAN 468311`)** con prueba gratuita por volumen de **10 clientes comprobados** y luego `$399 MXN/mes` (`$429/mes` en Año 3) o **`$35 MXN` por venta comprobada** (`~$30.17` netos) vía SPEI + CFDI 4.0. Validación de códigos mediante enlace web ligero en el celular del encargado, más kit físico con código QR en mostrador (PDF autodescargable en plazas foráneas).
- **Horizonte diferido (Año 3+):** evaluación de automóviles solo tras consolidar B2C y comercios. **Micro-flotillas comerciales y patrocinios quedan fuera del alcance inicial.**

## 2. Entidades Base Gratuita (v1.0 — SQLite local)

| Entidad | Definición y atributos clave |
| :--- | :--- |
| `Vehicle` | Unidad registrada: tipo de moto (`motoneta automática`, `calle/trabajo`, `doble propósito`, `deportiva/alta cilindrada`), `transmision` (`cadena` \| `CVT`), apodo opcional, `Km_base`, rutina diaria, días de uso/semana y estado del odómetro físico (funcional o chicote roto). `transmision` se deduce del tipo (`motoneta automática` → `CVT`; el resto → `cadena`) y puede corregirse en Ajustes. |
| `ServiceTemplate` | Perfil editable de intervalos (`I_km`, `I_tiempo`) para los 5 consumibles: *Moto Urbana (110–250 cc)*, *Moto Trabajo / Uso Rudo* y *Personalizada*. Cada plantilla incluye variantes de `cadena` y `CVT`. |
| `ConsumableItem` | Los 5 consumibles críticos: aceite de motor, transmisión secundaria (`Cadena` si `cadena`; `Banda CVT` si `CVT`), frenos (balatas), bujía y llantas. |
| `WearTrafficLight` | Semáforo por consumible: `Verde` (óptimo), `Amarillo` (ventana preventiva para presupuestar) y `Rojo` (vencido). |
| `OdometerProjection` | Estimación diaria del recorrido acumulado sin hardware ni registro de gasolina; si el odómetro físico falla, opera en modo relativo desde `0` con respaldo por tiempo calendario. |
| `WeeklyCheckIn` | Notificación semanal en 1 toque sin kilómetros: *"¿Usaste tu moto como siempre esta semana? [Sí] [Menos] [Más]"*. Ajusta la media móvil de uso. |
| `MaintenanceLog` | Registro de servicio: fecha, consumible(s) atendido(s), tipo (`Preventivo` \| `Correctivo`), modalidad (`DIY` \| taller en texto libre), odómetro, costo opcional, nota breve y foto local opcional. |
| `SurgicalAlert` | Notificación local emitida solo al cruzar umbral `Amarillo` o `Rojo` bajo regla dual (km o tiempo). |
| `ExportableSummary` | Resumen legible y 100% gratuito generado localmente con el estado actual y el historial de `MaintenanceLog` (incluye marca discreta de Itinera para recomendación orgánica). |
| `HomeWorkshopTag` | Taller habitual guardado localmente (texto libre o escaneo de QR estático con nombre y contacto). Habilita *"Agendar con mi taller"* (WhatsApp/llamada) sin servidor ni envío de datos. |

## 3. Entidades Itinera Pro (v1.0) y Comercios Locales

| Entidad | Alcance | Definición |
| :--- | :--- | :--- |
| `ProSubscription` | v1.0 (Mes 3+) | Suscripción B2C (`$49 MXN/mes` o `$449 MXN/año` vía IAP con `15%` de comisión) para `2+` vehículos personales/familiares y funciones avanzadas. Control explícito de *churn* (`8%–12%/mes`). |
| `CloudBackup` | v1.0 Pro | Respaldo y sincronización ligera en la nube de vehículos, `MaintenanceLog` y fotografías de comprobantes. Requiere consentimiento expreso (LFPDPPP), cifrado `TLS/HTTPS` y `AES-256`, y borrado definitivo de cuenta (derechos ARCO). |
| `InteractiveSilhouette2D` | v1.0 Pro | Silueta vectorial ligera (SVG, 4 vistas por tipo de moto) que ilumina las 5 zonas críticas en `Verde`, `Amarillo` o `Rojo` según `WearTrafficLight` y navega al consumible al tocarla. |
| `SavingsPlanner` | v1.0 Pro | Planeador de ahorro preventivo que calcula cuánto apartar por semana o quincena para cubrir el próximo servicio en `Amarillo`/`Rojo` sin desbalancear liquidez. |
| `MerchantPartner` | Piloto Xalapa (M4–M5) / Autoservicio (Año 2–3) | Taller (`SCIAN 811492`), refaccionaria (`SCIAN 468311`) o negocio mixto (nombre, giro, zona, contacto y esquema: `$399/mes` o `$35 MXN` por venta comprobada tras prueba gratuita por volumen de `10` clientes). |
| `ContextualPromotion` | Comercios locales | Oferta de un `MerchantPartner` mostrada únicamente dentro de `/consumable/:id` cuando un consumible está en `Amarillo` o `Rojo` dentro de la zona del comercio, con código corto único por usuario (ej. `ITN-482`). |
| `CouponRedemption` | Comercios locales | Validación de compra en mostrador mediante **enlace web ligero en el celular del encargado** (sin instalar software ni computadora en caja). Registra avance de prueba por volumen (`X de N`) y sustenta facturación CFDI 4.0. |
| `WorkshopLink` | Opt-in comercios | Extensión de `HomeWorkshopTag` cuando el taller es `MerchantPartner`: con consentimiento expreso y revocable, comparte únicamente la fecha estimada del próximo servicio. |

### 3.1 Reglas de comercios, privacidad y soporte

1. Toda `ContextualPromotion` lleva la leyenda visible **"Promoción pagada"** y el nombre del comercio, con aviso de que Itinera no califica ni certifica talleres.
2. Cero estrellas, reseñas, rankings, certificaciones ni mapa/directorio público de talleres.
3. Máximo una promoción por consumible en `Amarillo`/`Rojo`; nunca en `Verde`; desactivable en Ajustes.
4. La validación de canjes opera por enlace web ligero en el celular del encargado y nunca exige instalar software ni tener computadora en caja.
5. La prueba comercial es siempre por volumen (`N` clientes comprobados sin costo), nunca por calendario; incluye kit físico QR en mostrador para Xalapa (y PDF autodescargable en plazas foráneas).
6. En versión gratuita la información vive 100% en SQLite local sin cuenta ni recolección personal; `CloudBackup` y `WorkshopLink` requieren consentimiento expreso, Aviso de Privacidad y borrado definitivo (ARCO).
7. Soporte en 3 capas sin bots pagos: (1) preguntas frecuentes y videos cortos dentro de la app, (2) correo/formulario asíncrono para usuarios gratuitos (24–48 h hábiles), y (3) WhatsApp Business gratuito privado visible únicamente dentro del portal web de comercios y cuentas Pro activas.

### 3.2 Propiedad y número de vehículos

| Perfil | Clasificación | Producto |
| :--- | :--- | :--- |
| Dueño de 1 moto personal (incluye repartidor independiente dueño de su moto) | B2C prioritario | Versión gratuita v1.0 (`1` moto, SQLite local) |
| Persona u hogar con `2+` motos personales/familiares o mayor necesidad de control/respaldo | B2C avanzado | `ProSubscription` v1.0 (`$49/mes` o `$449/año`) |
| Conductor de moto ajena (empleador) sin control del gasto | B2C operador (no prioritario) | Versión gratuita v1.0 |
| Negocio con flotillas comerciales (`2–15+` unidades) | Fuera de alcance inicial | Diferido (reevaluar solo tras consolidar B2C y comercios) |

## 4. Exclusiones explícitas

- `CertifiedWorkshopDirectory`: sin directorio navegable, mapa ni calificación/certificación de talleres.
- `InvasiveAdNetworks`: cero publicidad invasiva (AdMob, banners o videos intersticiales) para proteger apertura `< 3 s`.
- `Heavy3DVehicleModels`: sin modelos 3D pesados; la vista visual usa `InteractiveSilhouette2D` (SVG).
- `MicroFleetManagement`: sin gestión de micro-flotillas comerciales ni patrocinios en el alcance inicial.
- `ExactModelPartsCatalog`: sin catálogo universal de refacciones por modelo y año.
- `HeavyDutyFleet`: camiones, tractocamiones y autobuses fuera permanentemente.
- `FuelAccountingLedger`: sin registro de cargas de gasolina, consumo km/L ni contabilidad de viajes.
- `OpenWhatsAppFreeSupport`: sin número público de WhatsApp en tiendas ni en la versión gratuita.

## 5. Reglas matemáticas y plantillas

### 5.1 Proyección de odómetro y rutina

```text
Km_proyectado(t) = Km_base + (Tasa_dia * Δt)
Tasa_dia = Km_rutina * (D / 7)
```

- `Km_base`: último kilometraje confirmado (onboarding, servicio o `/calibrate`); `0` relativo si el chicote está roto.
- `Δt`: días transcurridos desde la fecha de `Km_base`.
- `Tasa_dia`: derivada de la tabla siguiente (con opción manual *"Ingresar km/día manualmente"*).

| Rutina (onboarding) | `Km_rutina` |
| :--- | :---: |
| R1. *Traslados cortos dentro de mi zona (1 o 2 viajes al día)* | `15` |
| R2. *Cruzo la ciudad de ida y vuelta (escuela o trabajo)* | `30` |
| R3. *Varios viajes en el día (trabajo, mandados o clientes)* | `50` |
| R4. *Reparto o uso continuo casi todo el día* | `90` |

| Días de uso por semana | `D` |
| :--- | :---: |
| *1 o 2 días* | `1.5` |
| *3 o 4 días* | `3.5` |
| *5 o 6 días* | `5.5` |
| *Todos los días* | `7` |

**Factores de intensidad semanal (`WeeklyCheckIn` y `/calibrate` sin odómetro):**

| Respuesta | Factor |
| :--- | :---: |
| *No la usé* (solo `/calibrate`) | `0.0` |
| *Menos* / *Menos que de costumbre* | `0.5` |
| *Sí* / *Como siempre* (o sin respuesta) | `1.0` |
| *Más* / *Más que de costumbre* | `1.5` |

El recorrido semanal estimado (`Tasa_dia * 7 * factor`) alimenta una media móvil de 4 semanas que recalcula `Tasa_dia`.

### 5.2 Regla dual de vencimiento

Cada consumible avanza por kilometraje (`I_km`) y tiempo calendario (`I_tiempo`) simultáneamente; vence lo que ocurra primero:

```text
Fecha_alerta = min(t_alcanza_km, t_alcanza_tiempo)
```

### 5.3 Umbrales del semáforo (`WearTrafficLight`)

Sea `P_uso = max(ΔKm / I_km, ΔDías / I_tiempo)` (un mes = `30` días):

- **Verde (`OPTIMO`):** `P_uso < 0.80`
- **Amarillo (`PREVENTIVO`):** `0.80 <= P_uso < 1.00`
- **Rojo (`CRITICO`):** `P_uso >= 1.00`

### 5.4 Reinicio de ciclo al registrar servicio

- Un `MaintenanceLog` `Preventivo` reinicia `ΔKm` y `ΔDías` a `0` únicamente para los consumibles seleccionados.
- En transmisión (dos tareas), registrar **reemplazo** reinicia ambos contadores; registrar **lubricación/ajuste o inspección** reinicia solo el contador corto.
- Si el registro captura un odómetro real de tablero, actualiza `Km_base` y recalibra `Tasa_dia`.

### 5.5 Intervalos por plantilla (`ServiceTemplate`)

| Consumible | Moto Urbana (`110–250 cc`) | Moto Trabajo / Uso Rudo | Personalizada |
| :--- | :--- | :--- | :--- |
| Aceite de motor | `2,500 km` o `3 meses` | `2,000 km` o `2 meses` | Editable (base urbana) |
| Transmisión — `cadena` | Lubricación/ajuste: `500 km` o `15 días` · Cambio kit: `15,000 km` | Lubricación/ajuste: `400 km` o `10 días` · Cambio kit: `12,000 km` | Editable (base urbana) |
| Transmisión — `CVT` *(sin lubricación)* | Inspección: `6,000 km` o `6 meses` · Reemplazo: `15,000 km` o `24 meses` | Inspección: `4,000 km` o `4 meses` · Reemplazo: `12,000 km` o `18 meses` | Editable (base urbana) |
| Frenos (balatas) | `6,000 km` o `6 meses` | `4,500 km` o `4 meses` | Editable (base urbana) |
| Bujía | `5,000 km` o `6 meses` | `4,000 km` o `4 meses` | Editable (base urbana) |
| Llantas (inspección/desgaste) | `15,000 km` o `18 meses` | `12,000 km` o `12 meses` | Editable (base urbana) |
