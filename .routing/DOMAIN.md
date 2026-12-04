# DOMAIN

Especificación del dominio de **Itinera**: entidades, fases, reglas matemáticas, intervalos base y exclusiones.

## 1. Fases y compuertas

- **Fase 0 (MVP):** Android-First, Local-First (SQLite), `$0` en nube. Cubre **1 motocicleta principal gratuita** (`110–250 cc`, transmisión `cadena` o `CVT`, extensible a otras cilindradas con plantilla personalizada).
- **Fase 1 (Escalamiento local):** se activa al sostener **`>1,000–2,000` MAU locales**. Habilita `MerchantPartner` (con prueba gratuita por volumen de `N` clientes comprobados; luego cuota mensual o pago por venta comprobada), `ContextualPromotion`, `CouponRedemption`, `WorkshopLink` (opt-in) y `PlusSubscription` (`2+` motos personales + respaldo en nube).
- **Fase 2 (Escala regional / B2B):** se activa al superar **`>10,000+` MAU multi-ciudad**. Habilita `MicroFleetAccount` (`2–15` motos comerciales), `SupplierSponsorship` y expansión a automóviles / iOS.

## 2. Entidades del MVP (Fase 0)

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
| `ExportableSummary` | Resumen legible y 100% gratuito generado localmente con el estado actual y el historial de `MaintenanceLog`. |
| `HomeWorkshopTag` | Taller habitual guardado localmente (texto libre o escaneo de QR estático con nombre y contacto). Habilita *"Agendar con mi taller"* (WhatsApp/llamada) sin servidor ni envío de datos. |

## 3. Entidades de Fase 1 y Fase 2

| Entidad | Fase | Definición |
| :--- | :--- | :--- |
| `MerchantPartner` | Fase 1 | Taller, refaccionaria o negocio mixto (nombre, giro, zona, WhatsApp y esquema: cuota mensual o pago por venta comprobada). Entra con prueba gratuita por volumen (`N` clientes comprobados). |
| `ContextualPromotion` | Fase 1 | Oferta de un `MerchantPartner` mostrada solo cuando un consumible está en `Amarillo` o `Rojo` dentro de la zona del comercio, con código corto único por usuario. |
| `CouponRedemption` | Fase 1 | Validación de compra en mostrador sin instalar software ni requerir computadora (WhatsApp de validación, enlace web ligero en celular o conciliación semanal). Sustenta cobro por canje y reporte mensual. |
| `WorkshopLink` | Fase 1 (opt-in) | Extensión de `HomeWorkshopTag` cuando el taller es `MerchantPartner`: con consentimiento expreso y revocable, comparte únicamente la fecha estimada del próximo servicio. |
| `PlusSubscription` | Fase 1 (opcional) | Suscripción para `2+` vehículos personales/familiares y respaldo en la nube. |
| `SupplierSponsorship` | Fase 2 | Especificación técnica contextual patrocinada por distribuidores o marcas, siempre etiquetada como patrocinio. |
| `MicroFleetAccount` | Fase 2 | Panel B2B para negocios con `2–15` motos comerciales enfocado en recordatorios y control de gastos. |

### 3.1 Reglas de comercios y canjes (Fase 1)

1. Toda `ContextualPromotion` lleva la leyenda visible **"Promoción pagada"** y el nombre del comercio.
2. Cero estrellas, reseñas, rankings, certificaciones ni mapa/directorio público de talleres.
3. Máximo una promoción por consumible en `Amarillo`/`Rojo`; nunca en `Verde`; desactivable en Ajustes.
4. La validación de canjes nunca exige instalar software ni tener computadora en caja.
5. La prueba comercial es por volumen (`N` clientes comprobados sin costo), nunca por reloj, y solo inicia tras superar `>1,000–2,000` MAU locales.
6. En Fase 0 solo existe `HomeWorkshopTag` (local, sin transferencia de datos); `WorkshopLink` requiere consentimiento expreso, aviso de privacidad y borrado a solicitud.

### 3.2 Propiedad y número de vehículos

| Perfil | Clasificación | Producto |
| :--- | :--- | :--- |
| Dueño de 1 moto personal (incluye repartidor independiente dueño de su moto) | B2C prioritario MVP | Fase 0 gratuita (`1` moto) |
| Persona u hogar con `2+` motos personales/familiares | B2C multi-unidad | `PlusSubscription` (Fase 1) |
| Conductor de moto ajena (empleador) sin encargado de mantenimiento | B2C operador (no prioritario) | Fase 0 gratuita |
| Negocio con `2–15` motos y dueño/encargado de gestión | Prospecto B2B flotilla | `MicroFleetAccount` (Fase 2) |

## 4. Exclusiones explícitas

- `CertifiedWorkshopDirectory`: no hay directorio navegable ni calificación/certificación de talleres.
- `ExactModelPartsCatalog`: no se mantiene catálogo universal de refacciones por modelo y año.
- `HeavyDutyFleet`: camiones, tractocamiones y autobuses quedan fuera permanentemente.
- `FuelAccountingLedger`: sin registro de cargas de gasolina, consumo km/L ni contabilidad de viajes.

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
