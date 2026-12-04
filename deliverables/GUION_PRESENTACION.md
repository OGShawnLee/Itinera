# Prototipo de Presentación — Proyecto Itinera

**Duración objetivo:** `9 min 30 s` (máximo `10:00 min`, dejando `30 s` de colchón para cambios de expositor) + `10:00 min` de preguntas y respuestas con **3 láminas ocultas de respaldo**.

**Principio visual (minimalista + context-free):**
- **Estética espejo del prototipo:** fondo blanco puro (`#FFFFFF`), bloques suaves tintados sin borde (`#F4F5F7`), botones/píldoras en carbón (`#141518`), tipografía `Satoshi` (`tabular-nums`) y color reservado exclusivamente al semáforo (`#2D935C` bien, `#D98A16` precaución, `#D94444` alerta).
- **Regla Afirmación–Evidencia:** el título de cada lámina **es la conclusión completa con dato**; el cuerpo prueba esa afirmación en **1 golpe visual** (tabla corta, KPIs o capturas reales), sin párrafos ni siglas sin traducir.

## Reparto de tiempos por expositor

| Expositor | Rol real en Itinera | Slides asignadas | Tiempo total |
| :--- | :--- | :--- | :---: |
| **Gerardo Abraham Barrón Gómez** | Dirección General, Producto y Comercial | `1`, `2`, `3`, `4`, `8`, `9`, `14`, `15`, `16`, `17` | `5 min 10 s` |
| **Alberto Villalba Figueroa** | QA, Pruebas en Campo y Soporte | `6`, `7`, `10` | `1 min 45 s` |
| **Edgar Vázquez García** | Dirección de Tecnología e Implementación | `5`, `11`, `12`, `13` | `2 min 35 s` |
| **Total exposición** | **17 slides principales (12 puntos de rúbrica)** | **`1` a `17` (+ `18–20` ocultas)** | **`9 min 30 s`** |

---

## Slide 1 · Portada (`15 s` · Gerardo)

**Título en pantalla:** Itinera
**Subtítulo:** Mantenimiento preventivo para motocicletas ligeras (`110–250 cc`)

| Equipo fundador | Área responsable |
| :--- | :--- |
| Gerardo Abraham Barrón Gómez | Dirección General, Producto y Comercial |
| Edgar Vázquez García | Dirección de Tecnología e Implementación |
| Alberto Villalba Figueroa | QA, Pruebas en Campo y Soporte |

*Universidad Veracruzana · Economía para la Toma de Decisiones · Xalapa, Veracruz · Diciembre 2026*

> **Apoyo oral (15 s):** Presentar el equipo y el objetivo: evaluar la factibilidad de mercado, técnica y financiera de Itinera con cifras verificadas y sin números maquillados.

---

## Slide 2 · Manifiesto minimalista (`15 s` · Gerardo)

*Layout en slide: fondo blanco puro `#FFFFFF`, isotipo circular carbón arriba y **una sola frase centrada de alto impacto** en tipografía grande (`Satoshi Bold`, 40–44 pt) con enorme aire alrededor y 1 micro-píldora discreta debajo.*

> **Itinera cuida las 5 piezas clave de tu moto — sin anotar gasolina, sin internet y aunque el odómetro esté roto.**

`Gratis para 1 moto · Android e iOS · Descuentos en talleres y refaccionarias`

> **Apoyo oral (15 s):** Una pausa de 2 segundos para que se lea sola. Eso es Itinera en una oración: prevención real sin fricción diaria.

---

## Slide 3 · Introducción y entorno (Punto 1 · `35 s` · Gerardo)

**Título en pantalla:** 10.55 millones de motos circulan en México sin control preventivo simple

| Alcance | Parque vehicular | Relevancia | Fuente oficial |
| :--- | :---: | :--- | :--- |
| **México** | **10,547,500** motos | ~1 de cada 6 vehículos del país | INEGI VMRC (2025) |
| **Veracruz** | **664,867** motos | 5.º lugar nacional | INEGI VMRC (2025) |
| **Xalapa (piloto)** | **23,159** registradas / **~40,000** circulantes | Topografía de pendientes y alto desgaste | CEIEG / Ayuntamiento |

**Justificación:** la moto ligera ya es herramienta diaria de trabajo y traslado en México, pero su cuidado sigue siendo informal y reactivo.

> **Apoyo oral (35 s):** La motocicleta ligera ya es transporte diario y herramienta de trabajo en todo México. Xalapa ofrece un laboratorio real exigente para validar antes de escalar por tiendas digitales.

---

## Slide 4 · Problema o necesidad (Punto 2 · `40 s` · Gerardo)

**Título en pantalla:** 57% cuida su moto de memoria o hasta que falla; 0% usa una app

| Dolor observado | Evidencia real (piloto Xalapa, `n = 14`) | Consecuencia económica |
| :--- | :--- | :--- |
| **Olvido y mantenimiento reactivo** | `35.7%` depende de la memoria · `21.4%` espera a que falle | Reparaciones correctivas mucho más caras que un cambio preventivo |
| **Fricción y odómetros rotos** | `0%` usa apps actuales (piden anotar gasolina o tienen anuncios) | El conductor abandona libretas y apps genéricas en semanas |
| **Gasto constante sin retorno al taller** | `92.9%` gasta `$200–$999/mes` · `50%` hace servicio por su cuenta | Talleres y refaccionarias pierden clientes recurrentes sin seguimiento |

> **Apoyo oral (40 s):** El problema no es falta de intención, sino fricción diaria. Nadie quiere capturar tickets de gasolina ni lidiar con anuncios cuando su chicote de odómetro ni siquiera sirve.

---

## Slide 5 · Solución y núcleo de software (Punto 3 · `45 s` · Edgar)

**Título en pantalla:** Proyecta 5 piezas críticas sin pedir kilómetros ni internet gracias a SQLite local

**Oferta de productos y servicios:** (1) **App gratuita** para 1 moto en teléfono, (2) **Itinera Pro** (multimoto, nube con fotos, silueta 2D y planeador) y (3) **Promociones comprobables** para talleres y refaccionarias.

**Flujo en 4 pasos:**
1. **Alta `< 30 s`:** elige tipo de moto y rutina semanal (sin crear cuenta).
2. **Doble criterio:** calcula desgaste por **recorrido estimado o tiempo calendario** (lo que venza primero).
3. **1 toque semanal:** *"¿La usaste como siempre?"* (`Sí / Menos / Más`) — funciona incluso con odómetro roto.
4. **Semáforo + acción:** `Verde` (`<80%`), `Amarillo` (`80–99%`, ve juntando) y `Rojo` (`>=100%`, ya toca) con descuento local opcional.

| Pieza del núcleo de software | Decisión técnica | Impacto directo en el negocio |
| :--- | :--- | :--- |
| **1 base de código multiplataforma** | Android + iOS desde versión 1.0 (CI macOS en nube) | Cubre ~99% del mercado sin duplicar desarrollo ni comprar Mac |
| **SQLite local (versión gratis)** | Datos e historial viven dentro del teléfono | **`$0` en servidores por usuario gratuito**; opera 100% sin red |
| **Nube ligera + enlace web** | Solo para suscriptores Pro y canje de códigos en mostrador | El gasto de servidor crece únicamente cuando ya hay ingresos |

> **Apoyo oral (45 s):** El corazón de software resuelve dos retos a la vez: cero fricción para el conductor y costo marginal cero en la versión gratuita. *"Cada pieza se mide por dos relojes: kilómetros proyectados según tu rutina y tiempo calendario, siempre tomando lo que venza primero. Si repartes todo el día te avisa por desgaste de recorrido; si la usas poco, te avisa por tiempo — y todo se recalibra con un toque semanal sin depender del odómetro."*

---

## Slide 6 · Mercado y su tamaño (Punto 4 · `35 s` · Alberto)

**Título en pantalla:** Mercado nacional digital (10.55M motos) + 213 comercios medidos en Xalapa

| Lado del mercado | Universo verificado | Segmento objetivo | Canal de acceso |
| :--- | :---: | :--- | :--- |
| **Motociclistas (B2C)** | **10,547,500** motos en México | Motos urbanas, trabajo y motonetas `110–250 cc` (`74%` Android / `25%` iOS) | Google Play y Apple App Store (todo el país) |
| **Talleres (B2B Xalapa)** | **88** establecimientos | Reparación de motocicletas (`SCIAN 811492`, DENUE INEGI) | Visita presencial en mostrador (piloto) |
| **Refaccionarias y motos (B2B Xalapa)** | **125** establecimientos | Venta de refacciones y motos (`SCIAN 468311`, DENUE INEGI) | Visita presencial + autoservicio web en Año 2–3 |

**Meta de escala conservadora (Año 3):** `~2,638` suscriptores Pro (`< 0.025%` del parque nacional) y `88` comercios promedio multi-ciudad.

> **Apoyo oral (35 s):** No dependemos de capturar un porcentaje irreal: menos del 0.025% de las motos del país y 213 comercios reales ya censados en Xalapa sostienen la proyección.

---

## Slide 7 · Factibilidad en el entorno y tendencias (Punto 5 · `30 s` · Alberto)

**Título en pantalla:** Cuatro tendencias reales respaldan el lanzamiento multiplataforma en 2027

| Tendencia actual verificable | Dato de respaldo | Cómo la aprovecha Itinera |
| :--- | :--- | :--- |
| **Auge de moto utilitaria y reparto** | `85.7%` en piloto rueda 5 a 7 días/semana | Mayor frecuencia de aceite, cadena/banda y frenos |
| **Base iPhone relevante en México** | `25%` nacional (StatCounter) · `28.6%` en piloto | Lanzamiento simultáneo Android + iOS desde el Mes 3 |
| **Mantenimiento en casa y refaccionarias** | `50%` cambia su propio aceite en casa | Incluimos **refaccionarias** además de talleres para captar esa mitad de compras |
| **Menor costo para arrancar formalmente** | Comisión reducida `15%` (Google/Apple) + S.A.S. en línea `$0` notario | Apertura legal y técnica completa acotada a `$14,745` iniciales únicos |

> **Apoyo oral (30 s):** Las condiciones del mercado y las tarifas preferenciales de tiendas para pequeños desarrolladores hacen viable lanzar una app formal sin inversión pesada en infraestructura.

---

## Slide 8 · Competencia y propuesta de valor (Punto 6 · `35 s` · Gerardo)

**Título en pantalla:** Ninguna app proyecta desgaste con odómetro roto ni enlaza descuentos locales

| Capacidad clave para el motociclista | **Itinera** | Drivvo | Fuelio | Libreta / Memoria |
| :--- | :---: | :---: | :---: | :---: |
| Sin anotar cargas de gasolina | **Sí** | No | No | Sí |
| Funciona con odómetro roto (doble criterio) | **Sí** | No | No | Parcial |
| Cero anuncios invasivos en versión gratis | **Sí** | No | Sí | Sí |
| Resumen exportable gratuito (`$0`) | **Sí** | Parcial | Sí | No |
| Descuentos comprobables en talleres y refaccionarias | **Sí** | No | No | No |
| Silueta 2D interactiva + planeador de ahorro | **Sí (Pro)** | No | No | No |

> **Apoyo oral (35 s):** Drivvo y Fuelio son buenas para llevar gastos de gasolina, no para prevenir fallas sin fricción. Itinera ocupa el hueco exacto de prevención cotidiana + ahorro en comercios locales.

---

## Slide 9 · Modelo de negocio y estructura (Punto 7 · `45 s` · Gerardo)

**Título en pantalla:** Modelo mixto (Gratis + Pro $49 + Comercios $399 o $35/venta) en S.A.S. remota

**Motores de ingreso (Años 1–2; ajuste inflacionario ~6% en Año 3):**

| Línea | Precio al público (c/IVA) | Ingreso neto Itinera | Regla comercial concreta |
| :--- | :---: | :---: | :--- |
| **Versión base** | `$0 MXN` | `$0 MXN` | 1 moto en teléfono, exportación gratis, motor de adopción nacional |
| **Itinera Pro** | `$49/mes` o `$449/año` | `$35.90/mes` / `$329.01/año` | **Ancla:** multimoto (`2+`) y nube con fotos; **bonos:** silueta 2D y ahorro (tras IVA y 15% tienda) |
| **Comercios locales** | **`$399/mes`** o **`$35/venta`** | `$343.97/mes` / `$30.17/venta` | **10 clientes gratis**; `$35/venta` rampa temporal → **`$399/mes`** principal (elimina fuga de códigos) |

**Estructura organizacional (S.A.S. · RESICO-PM · operación remota):**
- **3 cofundadores con roles claros** (Dirección General/Comercial + respaldo técnico secundario *Bus Factor = 2*; Tecnología `0 h` marketing; QA/Campo/Soporte y 2–3 videos cortos/sem) + **despacho contable externo (`$3,500/mes`)**.
- **`0` vacantes en Año 1–2** · **1 plaza operativa presupuestada en Jul–Dic Año 3** (`$13,458/mes` con IMSS).

> **Apoyo oral (45 s):** La versión gratuita construye escala nacional a costo `$0`; Pro retiene por utilidad real (2+ motos y respaldo en nube con fotos), mientras la silueta 2D y el ahorro actúan como bonos de conversión; y los comercios reciben primero **10 clientes comprobados gratis** antes de elegir entre `$35/venta` (rampa para talleres pequeños) o la cuota fija principal de `$399/mes`, que elimina cualquier incentivo a ocultar códigos en mostrador.

---

## Slide 10 · Clientes y resultados del estudio de mercado (Punto 8 · `40 s` · Alberto)

**Título en pantalla:** El piloto en Xalapa (`n = 14`) validó el producto y definió el modelo mixto + iOS

| Indicador medido en motociclistas reales externos | Resultado | Decisión directa tomada |
| :--- | :---: | :--- |
| **Intención positiva de uso** | **71.4%** (`5` voluntarios beta) | Confirma interés real tras ver el prototipo |
| **Aprobación semáforo y resumen exportable** | **100%** (`76.9%` toque semanal) | Conservados gratis como núcleo diferenciador |
| **Uso de iPhone** | **28.6%** (`71.4%` Android) | Cambio a desarrollo multiplataforma desde v1.0 |
| **Sensibilidad al precio (`n = 10` pagarían)** | **80% mensual** · `50%` `$35–$75+` · `50%` `<$20` | Descarta muro de pago inicial → modelo **Gratis + Pro `$49`** |
| **Mantenimiento en casa y descuentos locales** | **50% en casa** · **100%** usaría descuentos | Incorporación explícita de **refaccionarias** además de talleres |

*Transparencia metodológica: muestra piloto exploratoria (`14` válidos tras depurar pruebas); ampliación B2C (`n = 96 / 196 / 381`) y entrevistas presenciales B2B en Xalapa en curso.*

> **Apoyo oral (40 s):** No extrapolamos como si fuera censo nacional; usamos el piloto como evidencia honesta que ya corrigió decisiones clave de producto (iOS, refaccionarias, modelo mixto y silueta 2D).

---

## Slide 11 · Prototipo — Experiencia del motociclista (Punto 9 · `35 s` · Edgar)

**Título en pantalla:** Prototipo navegable probado en usuarios: del alta en 30 s al semáforo 2D interactivo

*Layout sugerido en slide: 4 teléfonos limpios lado a lado sobre fondo blanco con etiquetas cortas debajo (`Alta <30 s` · `Inicio + Silueta 2D` · `Modo oscuro` · `Resumen gratis`).*

| Alta sin kilómetros (`< 30 s`) | Inicio claro + Silueta 2D + Cápsulas | Modo oscuro nativo | Resumen exportable gratis (`$0`) |
| :---: | :---: | :---: | :---: |
| ![Alta en 30 s](../prototype/captures/captura-1.png) | ![Inicio claro](../prototype/captures/captura-2.png) | ![Modo oscuro](../prototype/captures/captura-7.png) | ![Resumen gratis](../prototype/captures/captura-4.png) |

> **Apoyo oral (35 s):** *(Mostrar las 4 pantallas brevemente o abrir el prototipo en vivo si da tiempo).* Destacar la silueta 2D con 4 tipos de moto y pines directos a cada pieza, las barras en cápsulas, el modo oscuro y la exportación gratuita sin muro de pago.

---

## Slide 12 · Prototipo — Avisos, comercios y plan Pro (Punto 9 · `30 s` · Edgar)

**Título en pantalla:** Toque semanal en pantalla bloqueada, canje comprobable en mostrador e Itinera Pro

*Layout sugerido en slide: 4 teléfonos limpios lado a lado (`Toque semanal` · `Descuento contextual` · `Portal web comercio` · `Plan Itinera Pro`).*

| Toque semanal (1 toque) | Descuento en pieza en alerta | Portal web de comercios (`4 de 10`) | Itinera Pro (`$49/mes` o `$449/año`) |
| :---: | :---: | :---: | :---: |
| ![Notificaciones](../prototype/captures/captura-3.png) | ![Aceite y promoción](../prototype/captures/captura-5.png) | ![Portal comercio](../prototype/captures/captura-6.png) | ![Itinera Pro](../prototype/captures/captura-8.png) |

> **Apoyo oral (30 s):** El taller no instala nada: abre un enlace web en su celular, teclea `ITN-482`, suma su prueba gratuita (`4 de 10`) y descarga su cartel QR de mostrador.

---

## Slide 13 · Requisitos técnicos (Punto 10 · `35 s` · Edgar)

**Título en pantalla:** Operación remota en Xalapa (`9.15/10`), cumplimiento legal completo y soporte en 3 capas

| Bloque técnico | Definición operativa verificada | Control de costo y riesgo |
| :--- | :--- | :--- |
| **Localización y operación** | Xalapa (`9.15` vs. Veracruz `7.30`, CDMX `6.30`); 3 estaciones remotas | Teletrabajo LFT/NOM-037 `$1,800/mes` (evita renta `$3,600–$8,000/mes`) |
| **Legal, PI y tiendas** | S.A.S., RESICO-PM, IMPI (Clases 9 y 42), INDAUTOR, LFPDPPP/ARCO, D-U-N-S | Inversión inicial única de `$14,745 MXN` (incluye 30 kits QR Xalapa) |
| **Infraestructura y calidad** | SQLite gratis + nube ligera/CI macOS/IA comercial (`$2,200/mes`) + QA físico | Sin compra de Mac; respaldo técnico secundario (*Bus Factor = 2*) |
| **Soporte en 3 capas** | (1) FAQ en app → (2) Correo 24–48 h (gratis) → (3) WhatsApp privado solo Pro/comercios | `$0` bots de pago; evita saturar a un equipo de 3 personas |

> **Apoyo oral (35 s):** Todo está diseñado para que 3 ingenieros operen formalmente sin quemar caja en oficina, servidores sobredimensionados ni soporte desbordado.

---

## Slide 14 · Finanzas — Gastos mensuales fijos (Punto 11 · `25 s` · Gerardo)

**Título en pantalla:** Gasto fijo mensual de $32,061 en Media Jornada Año 1 (vs. $46,434 Tiempo Completo)

| Rubro mensual Año 1 (desde Mes 3) | Media Jornada (Rec.) | Tiempo Completo (Estrés) |
| :--- | :---: | :---: |
| Nómina 3 socios + IMSS (CONASAMI 2026 / Art. 29 LSS) | `$21,561` | `$35,934` |
| Despacho contable externo (RESICO-PM, nómina, IMSS) | `$3,500` | `$3,500` |
| Difusión fija base (`+ 10%` variable sobre ingresos) | `$2,500` | `$2,500` |
| Nube, CI macOS, dominio/correo, 2 IA comerciales, tiendas | `$2,200` | `$2,200` |
| Teletrabajo NOM-037 (`$600` luz + `$1,200` internet) | `$1,800` | `$1,800` |
| Traslados locales Xalapa (`$350`) + papelería de campo (`$150`) | `$500` | `$500` |
| **Total fijo mensual Año 1 (Mes 3–12)** | **`$32,061`** | **`$46,434`** |

**Sensibilidad de oficina física (`$3,600–$8,000/mes`):** subiría el gasto fijo en `+$1,800` a `+$6,200/mes` (+`50` a `173` Pro extra). **Fondeo gradual:** `$14,745` en `t=0` + reserva `$395,255` por hitos en `19` meses (socios + capital semilla UV/SEDECOP, `$0` deuda).

> **Apoyo oral (25 s):** Antes de ver flujos y VPN, aquí está en qué se va cada peso mensual: nómina legal en media jornada, contador, difusión, nube/IA, teletrabajo NOM-037 y campo local.

---

## Slide 15 · Finanzas — Inversión, flujos y balances (Punto 11 · `40 s` · Gerardo)

**Título en pantalla:** Inversión de $410,000 con inflación (+6%/+4%), estacionalidad y 1 plaza en Año 3

**Plan operativo recomendado (Media Jornada Legal Año 1 Art. 29 LSS → Tiempo Completo Año 2–3 · `$0` deuda · ISR `30%`):**

| Indicador (MXN) | Año 1 (2027) | Año 2 (2028) | Año 3 (2029) |
| :--- | :---: | :---: | :---: |
| **Ingresos netos** (Pro + Comercios) | `$122,099` | `$591,359` | `$1,512,460` |
| **Techo fijo mensual** (con inflación `+6%` nómina / `+4%` gastos) | `$28,361`–`$32,061` | `$49,010` | `$51,733` / **`$65,191`**\* |
| **Flujo de efectivo neto anual** | **`-$267,443`** | **`-$73,962`** | **`+$461,769`** |
| **Activos = Pasivo + Capital** (`Diff = $0.00`) | `$142,557` | `$68,595` | `$530,364` |

*\*Incluye 1 plaza operativa nueva activada en Jul–Dic Año 3 (`$13,458/mes` con IMSS). Cruce de punto de equilibrio mensual: **Mes 20 (agosto Año 2)**. Gastos iniciales `t=0`: `$14,745` + reserva gradual de capital de trabajo por hitos en 19 meses: `$395,255` = **`$410,000`** (`$136,667`/socio, combinable con capital semilla UV/SEDECOP sin deuda).*

> **Apoyo oral (40 s):** No escondemos pérdidas ni quemamos `$410,000` el día uno: el arranque `t=0` cuesta `$14,745` y la reserva se libera gradualmente por hitos en 19 meses. El Año 1 y 7 meses del Año 2 son en rojo con inflación real, cuesta de enero y 1 plaza en Año 3. Todos los balances cuadran a `$0.00`.

---

## Slide 16 · Finanzas — Evaluación sin números felices (Punto 11 · `35 s` · Gerardo)

**Título en pantalla:** Tiempo completo desde Mes 1 destruye valor (-$137k); Media Jornada Año 1 logra TIR 15.08%

| Modelo formal (TREMA `12%`, ISR `30%`, `$0` deuda) | Aportación total (`/socio`) | VPN (12%) | TIR | Recuperación | Veredicto |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Recomendado:** Media Jornada Año 1 (Art. 29 LSS) → T.C. Año 2–3 | **`$410,000`** (`$136,667`) | **`+$16,183`** | **`15.08%`** | **Mes 35** | **Viable y sobrio** (`+3.1` pts sobre TREMA) |
| **Prueba de estrés:** Tiempo Completo desde Mes 1 (`$46,434/mes`) | `$585,000` (`$195,000`) | **`-$137,814`** | **No viable (`<0%`)** | `> 36` meses | **Destruye valor** sin tracción inicial |

*Ambos modelos incluyen nómina legal e IMSS desde el Mes 1 (sin omitir costo de oportunidad salarial), inflación `+6%` nómina / `+4%` gastos y 1 contratación operativa en Jul–Dic Año 3.*

> **Apoyo oral (35 s):** Nuestra prueba de estrés demuestra por qué arrancar pagando 3 jornadas completas sin ventas no es viable (`-$137,814`). La media jornada legal del Art. 29 LSS en el Año 1 vuelve viable el proyecto con una TIR sobria de `15.08%` y recuperación hasta el Mes 35.

---

## Slide 17 · Conclusiones de factibilidad (Punto 12 · `35 s` · Gerardo)

**Título en pantalla:** Factible en mercado, técnica y finanzas — condicionado a cerrar campo B2B y disciplina

| Dimensión | Estado | Fundamento clave |
| :--- | :---: | :--- |
| **Mercado** | **Factible (en validación ampliada)** | `10.55M` motos MX, `213` comercios DENUE Xalapa y `71.4%` intención piloto (`n = 14`) |
| **Técnica** | **Factible** | Prototipo navegable probado, 1 código Android+iOS, SQLite `$0` gratis y 3 cofundadores con *Bus Factor = 2* |
| **Económico-financiera** | **Factible en Media Jornada Año 1** | **VPN `+$16,183`**, **TIR `15.08%` > TREMA `12%`**, Payback Mes 35 con inflación y contratación reales |

**Condiciones antes de desplegar capital:** (1) cerrar muestra ampliada B2C y entrevistas presenciales en talleres de Xalapa, (2) calibrar el porcentaje de descuento y validar aceptación de la prueba de `10` clientes gratis (`$399/mes` o `$35/venta`), (3) mantener techo operativo de media jornada en el Año 1.

> **Apoyo oral (35 s):** Itinera es viable porque controla sus costos antes de vender y resuelve un problema cotidiano real. Quedamos atentos a sus preguntas y retroalimentación.

---

## Apéndice oculto · Respaldo para Preguntas y Respuestas (`10 min` Q&A)

### Slide 18 (Oculta) · Respaldo A · Balances Generales cuadrados (`Diff = $0.00` en 4 cortes)

| Cuenta (MXN) | Balance Inicial | Cierre Año 1 | Cierre Año 2 | Cierre Año 3 |
| :--- | :---: | :---: | :---: | :---: |
| Efectivo y bancos | `$395,255` | `$127,812` | `$53,850` | `$515,619` |
| Activo diferido (gastos `t=0` constitución/PI/QR) | `$14,745` | `$14,745` | `$14,745` | `$14,745` |
| **Total Activo** | **`$410,000`** | **`$142,557`** | **`$68,595`** | **`$530,364`** |
| Pasivo total (`$0` préstamo bancario) | `$0` | `$0` | `$0` | `$0` |
| Capital social + resultados acumulados | `$410,000` | `$142,557` | `$68,595` | `$530,364` |
| **Total Pasivo + Capital** | **`$410,000`** | **`$142,557`** | **`$68,595`** | **`$530,364`** |

### Slide 19 (Oculta) · Respaldo B · Churn (`8%–12%/mes`), anti-fuga de códigos y 4 motores sin agencia

- **Ancla real de retención Pro vs. bonos:** la permanencia en Pro se sostiene en **multimoto (`2+` motos, `35.7%` piloto) y respaldo en nube con fotos** (pierden continuidad al cancelar); la silueta 2D y el planeador de ahorro actúan como bonos de conversión, complementados por el plan anual (`$449`/`$479`).
- **Control de fuga de códigos en mostrador:** `$35/venta` es solo rampa temporal para talleres pequeños; la **cuota fija principal (`$399/mes`, `~$344` netos = ~10 usuarios Pro)** elimina el incentivo a ocultar códigos y vincula el canje al historial verificado del motociclista.
- **4 motores sin nómina de marketing en Año 1:** (1) 2–3 videos cortos orgánicos/semana (Alberto/Gerardo), (2) ASO *"Itinera: Mantenimiento de Moto"* + grupos motociclistas, (3) bucle físico (resumen exportable gratis + carteles QR en talleres), (4) pauta selectiva solo a videos ganadores + micro-creadores (`$2,500` base + `10%` variable).

### Slide 20 (Oculta) · Respaldo C · Densidad hiperlocal Xalapa, cierre de campo y kits QR

- **Circuito hiperlocal Xalapa (Meses 4–6 para entregar los `10` clientes gratis):** no depende de tráfico nacional de TikTok; concentra descargas locales mediante **carteles QR en los 25–30 talleres piloto**, comunidad **UV Xalapa** y **grupos locales de repartidores y motociclistas**.
- **Fórmula muestral B2C (`N = 40,000`, `95%` confianza):** `n = 381` (`e = 5%`), `n = 196` (`e = 7%`), `n = 96` (`e = 10%` exploratorio; abajo de `96` solo estadística descriptiva).
- **Campo B2B presencial:** corredores Lázaro Cárdenas, Ruiz Cortines, 20 de Noviembre, Revolución/Rafael Lucio y Centro (marco DENUE `213` establecimientos).
- **Kits físicos QR mostrador (Xalapa):** portamenú acrílico media carta (`$45–$60`) + inserto impreso color (`$15–$20`) = **`$65–$80 MXN/negocio`** (`30` comercios piloto = `$2,250 MXN` en `t=0`; Año 2–3 PDF descargable `$0` envío).
