# NOTES — Ideas en evaluación y fuentes verificadas

Archivo vivo para registrar ideas de producto/negocio antes de incorporarlas al dominio o a los entregables, y concentrar las referencias verificadas de costos, trámites y mercado.

## 1. Ideas y decisiones en evaluación

| Tema | Idea / decisión registrada | Estado | Dónde incorporarlo |
| :--- | :--- | :--- | :--- |
| Publicidad en la app | **Cero publicidad tradicional/invasiva** (AdMob, banners o videos al abrir): rompe la experiencia `< 3 s` y en una app de bajo uso genera centavos en México (`~$10–$35 MXN` por 1,000 vistas). Conservar únicamente tarjetas contextuales de descuento dentro de `/consumable/:id` en Amarillo/Rojo, desactivables en Ajustes. | Confirmada | `DOMAIN.md`, `ROUTES.md`, `ESTUDIO_TECNICO.md`, `ESTUDIO_TECNICO_FINANCIERO.md` |
| Interfaz visual de estado | **Silueta 2D interactiva (SVG)** por tipo de moto (4 vistas) con las 5 zonas iluminadas en Verde/Amarillo/Rojo. Responde al comentario de la encuesta piloto evitando el peso y costo de modelos 3D. | Por incorporar | `DOMAIN.md`, `ROUTES.md`, `ESTUDIO_TECNICO.md`, plan Pro |
| Planeador de ahorro preventivo | Mostrar cuánto apartar por semana o quincena para cubrir el próximo servicio preventivo sin desbalancear liquidez (argumento de valor para Itinera Pro `$49/mes`). | Por incorporar | `DOMAIN.md`, `ESTUDIO_TECNICO_FINANCIERO.md` |
| Compilación iOS sin comprar Mac | Usar servicio de integración continua en la nube con entorno macOS (pago por uso dentro de la partida de `$1,500/mes` de nube/herramientas) para compilar y firmar paquetes iOS. | Incorporada en Organizacional | Replicar en `ESTUDIO_TECNICO.md` y `ESTUDIO_TECNICO_FINANCIERO.md` |
| Alcance de micro-flotillas | Mantener fuera del alcance inicial para evitar complejidad sin validación; reevaluar solo tras consolidar B2C y talleres. | Por confirmar en alineación del lunes | `DOMAIN.md`, `ESTUDIO_TECNICO_FINANCIERO.md` |
| Nombre comercial | Un encuestado piloto comentó que "Itinera" no remite directamente a motos. Evaluar si se conserva por registro/identidad o se refuerza con subtítulo descriptivo en tienda (*"Itinera: Mantenimiento de Moto"*). | En observación | Estrategia ASO en tiendas |
| Trabajo remoto vs. renta de oficina | Pendiente confirmar con la profesora si acepta modalidad remota con apoyo proporcional de luz e internet (`$1,800/mes`, Art. 330-E LFT / NOM-037-STPS-2023) o exige presupuestar renta de oficina física en Xalapa (`$3,600–$8,000/mes`). | Pendiente de validar | `ESTUDIO_ORGANIZACIONAL.md`, `ESTUDIO_TECNICO.md`, `ESTUDIO_TECNICO_FINANCIERO.md` |

## 2. Fuentes verificadas (costos, trámites y mercado)

### Tiendas de aplicaciones y distribución

| Dato | Cifra / regla verificada | Fuente oficial |
| :--- | :--- | :--- |
| Registro Google Play Console | `$25 USD` pago único (no renovable anualmente) | Google Play Console Help — *How to use Play Console*: https://support.google.com/googleplay/android-developer |
| Comisión Google Play (nivel reducido) | `15%` sobre el primer `$1M USD` anual de ingresos digitales (requiere crear Account Group e inscribirse) | Google Play Console Help — *Service fees*: https://support.google.com/googleplay/android-developer |
| Membresía Apple Developer Program | `$99 USD` anuales | Apple Developer — *How Membership Works*: https://developer.apple.com/programs/how-it-works/ |
| Número D-U-N-S (cuenta de organización Apple) | Gratuito tramitándolo vía Apple / Dun & Bradstreet (obligatorio para personas morales) | Apple Developer — *D-U-N-S Number*: https://developer.apple.com/support/D-U-N-S/ |
| App Store Small Business Program | Comisión reducida de `15%` (en lugar de `30%`) para ingresos netos `<= $1M USD` anuales | Apple Developer — *App Store Small Business Program*: https://developer.apple.com/app-store/small-business-program/ |

### Salarios, constitución legal, fiscal y propiedad intelectual (México)

| Dato | Cifra / regla verificada | Fuente oficial |
| :--- | :--- | :--- |
| Salario mínimo general 2026 (resto del país) | `$315.04 MXN` diarios (`~$9,582.47 MXN/mes` base; `$440.87` en ZLFN), vigente desde 1 ene 2026 | CONASAMI / Diario Oficial de la Federación: https://www.gob.mx/conasami |
| Sociedad por Acciones Simplificada (S.A.S.) | `$0 MXN` en costos notariales; constitución 100% en línea con e.firma de los accionistas | Secretaría de Economía — Portal *Tu Empresa*: https://www.gob.mx/tuempresa |
| Estratificación MiPyMEs (Microempresa de servicios) | Hasta `10` trabajadores y ventas anuales hasta `$4 MDP` (tope combinado `4.6`) | Secretaría de Economía — Acuerdo de Estratificación (DOF, 30 jun 2009): https://www.dof.gob.mx/ |
| Régimen fiscal RESICO Personas Morales | Personas morales constituidas por personas físicas con ingresos `< 35 MDP` anuales; facturación CFDI 4.0 | SAT — Régimen Simplificado de Confianza: https://www.sat.gob.mx/ |
| Registro de marca ante IMPI (por clase Niza) | `$2,695.18 + IVA` (`~$3,126.41 MXN`) presencial; **10% descuento en línea** (`$2,425.66 + IVA ≈ $2,813.77 MXN` por clase; Clases 9 y 42 ≈ `$5,627.54 MXN`). Vigencia 10 años | IMPI — *Marca en Línea* / Tarifas oficiales: https://www.gob.mx/impi |
| Registro de programa de computación (INDAUTOR) | `$367.00 MXN` por obra (formato RPDA-01, Art. 184 Ley Federal de Derechos) | INDAUTOR — Registro Público del Derecho de Autor: https://www.indautor.gob.mx/ |
| Protección de datos personales y derechos ARCO | Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP) | Cámara de Diputados — Leyes Federales Vigentes: https://www.diputados.gob.mx/LeyesBiblio/ |
| Teletrabajo (apoyo proporcional luz e internet) | Obligación patronal de cubrir parte proporcional de electricidad e internet en modalidad remota (>40% tiempo): Art. 330-E fracc. III LFT y NOM-037-STPS-2023 (`$600/socio = $1,800/mes` frente a `$3,600–$8,000/mes` oficina privada en Xalapa) | LFT / DOF NOM-037-STPS-2023: https://www.diputados.gob.mx/LeyesBiblio/ y https://www.dof.gob.mx/ |

### Mercado y plataforma móvil

| Dato | Cifra verificada | Fuente |
| :--- | :--- | :--- |
| Parque vehicular de motocicletas | `10,547,500` en México y `664,867` en Veracruz (cierre 2025); `23,159` registradas en Xalapa (cota censal INEGI/CEIEG 2021) | INEGI — Vehículos de Motor Registrados en Circulación (VMRC): https://www.inegi.org.mx/programas/vehiculosmotor/ |
| Parque circulante estimado en Xalapa | `~40,000` motocicletas circulantes (~50% sin placas locales o en regularización) | Departamento de Movilidad Urbana del Ayuntamiento de Xalapa (oct–nov 2026, prensa estatal) |
| Talleres y refaccionarias en Xalapa | `88` talleres de reparación de motocicletas (`SCIAN 811492`) y `125` establecimientos de comercio al por menor de motocicletas y refacciones (`SCIAN 468311`) = `213` unidades económicas en Xalapa | INEGI — DENUE (consulta directa municipio 30087 Xalapa): https://www.inegi.org.mx/app/mapa/denue/default.aspx |
| Participación Android / iOS en México | `74.11%` Android (oct 2025–oct 2026) vs. `89.13%` (2024); encuesta piloto Itinera (`n = 14`): `71.4%` Android / `28.6%` iPhone | StatCounter GlobalStats — Mobile OS Mexico: https://gs.statcounter.com/os-market-share/mobile/mexico |
