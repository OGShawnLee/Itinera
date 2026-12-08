# PRESENTACION_ITINERA_2 — Prototipo Simplificado (Cero Ruido Visual)

**Objetivo de rediseño:** eliminar por completo el estilo "AI slop" (cajas redondeadas, tarjetas anidadas, ~40 píldoras/badges, banners oscuros y paredes de texto de `130–218` palabras por slide).

**Reglas estrictas de diseño v2:**
- **Lienzo limpio:** fondo blanco puro (`#FFFFFF`), tipografía `Satoshi`, **cero píldoras/badges**, **cero tarjetas bento**, solo líneas divisoras delgadas (`1px` gris muy claro) y espacio en blanco real.
- **Tope de texto en pantalla:** **`25–50` palabras por slide** y cuerpo **`≥ 16 pt`** (si no cabe a `16 pt`, se dice hablando, no se escribe).
- **16 slides principales (`9 min 15 s`, colchón de `45 s`)** cubriendo los 12 puntos de la rúbrica + 1 slide de énfasis en crecimiento a costo `$0` + **3 slides ocultas de respaldo (`17–19`)** solo para Q&A.
- **Numeración 1-a-1:** un solo número discreto arriba a la derecha (`01 / 16` .. `16 / 16`), igual al orden de PowerPoint.

## Reparto de tiempos (16 slides principales · `9 min 15 s`)

| Expositor | Slides asignadas | Tiempo |
| :--- | :--- | :---: |
| **Gerardo Abraham Barrón Gómez** | `1`, `2`, `3`, `7`, `8`, `14`, `15`, `16` | `4 min 35 s` |
| **Alberto Villalba Figueroa** | `5`, `6`, `9`, `10` | `2 min 20 s` |
| **Edgar Vázquez García** | `4`, `11`, `12`, `13` | `2 min 20 s` |
| **Total** | **`1` a `16` (+ `17–19` ocultas)** | **`9 min 15 s`** |

---

## Slide 1 · Portada (`15 s` · Gerardo)
*Layout: blanco puro, isotipo pequeño arriba a la izquierda, título grande `56 pt`, subtítulo `20 pt`, los 3 nombres en una línea horizontal limpia abajo (sin cajas).*

**En pantalla (~28 palabras):**

# Itinera
Mantenimiento preventivo para motocicletas ligeras (`110–250 cc`)

Gerardo Abraham Barrón Gómez · Edgar Vázquez García · Alberto Villalba Figueroa
Universidad Veracruzana · Economía para la Toma de Decisiones · Xalapa, Veracruz

> **Guion oral (15 s):** Buenos días. Somos el equipo de Itinera y hoy vamos a presentar la factibilidad de mercado, técnica y financiera de nuestra aplicación con cifras reales.

---

## Slide 2 · Qué es Itinera y entorno (Punto 1 · `40 s` · Gerardo)
*Layout: definición de 4 líneas (Opción 1) en tipografía grande (`24 pt`) en la mitad superior; línea delgada horizontal; 3 cifras limpias abajo sin cajas.*

**En pantalla (~52 palabras):**

Itinera es una aplicación móvil gratuita para el mantenimiento preventivo de motocicletas.
Te avisa con tiempo cuándo cambiar aceite, frenos, cadena o banda, bujía y llantas.
Calcula el desgaste según tu rutina diaria, sin depender de internet ni del odómetro.
Y cuando toca servicio, te conecta con descuentos en talleres y refaccionarias locales.

---

**10.55 M** motos en México *(INEGI 2025)* · **664,867** en Veracruz *(5.º lugar)* · **~40,000** circulantes en Xalapa

> **Guion oral (40 s):** Leer con calma la definición en 4 líneas. Destacar que la moto ligera ya es transporte diario y herramienta de trabajo en todo México, y Xalapa ofrece un entorno real exigente para validar antes de escalar por tiendas digitales.

---

## Slide 3 · El problema (Punto 2 · `40 s` · Gerardo)
*Layout: título corto arriba + 3 números gigantes (`64 pt`) en fila sobre fondo blanco, cada uno con máximo 6 palabras debajo. Sin cajas ni etiquetas.*

**En pantalla (~34 palabras):**

### La mayoría cuida su moto de memoria o hasta que falla

**57%**
Lleva su moto de memoria o hasta que falla

**0%**
Usa hoy una aplicación de mantenimiento

**50%**
Cambia su aceite en casa *(compra en refaccionaria)*

*Piloto real en Xalapa (`n = 14`) · `92.9%` gasta `$200–$999/mes`*

> **Guion oral (40 s):** El problema no es falta de interés, sino fricción diaria: las apps actuales piden anotar cada carga de gasolina, meten anuncios o dejan de servir si el odómetro está roto. Además, talleres y refaccionarias pierden clientes recurrentes por falta de recordatorio.

---

## Slide 4 · Solución y núcleo de software (Punto 3 · `40 s` · Edgar)
*Layout: 3 pasos simples en fila o columna limpia + 1 línea destacada abajo sobre la app multiplataforma.*

**En pantalla (~38 palabras):**

### Prevención sin fricción en 3 pasos

1. **Alta en `< 30 s`:** eliges tu tipo de moto y rutina semanal.
2. **Doble criterio:** proyecta km estimados o tiempo calendario *(lo que venza antes)*.
3. **1 toque semanal:** actualiza el semáforo sin odómetro ni internet.

*Una sola base de código para Android e iOS desde la versión 1.0.*

> **Guion oral (40 s):** Cada pieza se mide por dos relojes: kilómetros proyectados según tu rutina y tiempo calendario, siempre tomando lo que venza primero. Si repartes todo el día te avisa por desgaste de recorrido; si la usas poco, te avisa por tiempo — y todo se recalibra con un toque semanal sin depender del odómetro.

---

## Slide 5 · Mercado y tamaño (Punto 4 · `35 s` · Alberto)
*Layout: 2 columnas simétricas sobre fondo blanco con número gigante arriba y 2 líneas cortas abajo. Sin cajas.*

**En pantalla (~40 palabras):**

### Alcance nacional en tiendas y mercado local medido en Xalapa

**Motociclistas (Nacional)**
**10,547,500** motos en México
- Enfoque `110–250 cc` (`74%` Android · `25%` iOS).
- Meta Año 3: **`~2,638` Pro** (`< 0.025%` del parque).

**Comercios (Xalapa · DENUE INEGI)**
**213** establecimientos censados
- `88` talleres + `125` refaccionarias y motos.
- Meta Año 1: **`21` comercios** (`9.8%` local).

> **Guion oral (35 s):** Nuestras metas son conservadoras y verificables: menos del 0.025% de las motos del país en tiendas oficiales y menos del 10% de los 213 establecimientos ya censados por el INEGI en Xalapa.

---

## Slide 6 · Entorno y tendencias (Punto 5 · `35 s` · Alberto)
*Layout: 4 filas limpias con tendencia clara + fuente explícita. Sin números sueltos sin contexto.*

**En pantalla (~48 palabras):**

### Cuatro tendencias reales respaldan el lanzamiento

- **Uso intensivo de la moto ligera:** en México ya es ~1 de cada 6 vehículos *(INEGI)* y en nuestro piloto **8 de cada 10** la usan casi diario.
- **iPhone relevante en México:** **~25%** usa iOS *(StatCounter)*; lanzar Android e iOS juntos evita perder ese segmento.
- **Mantenimiento en casa:** en nuestro piloto, **la mitad (`50%`)** cambia su aceite por su cuenta y compra piezas en refaccionaria.
- **Arranque formal accesible:** tiendas cobran **15%** *(en vez de 30%)* a pequeños desarrolladores y la S.A.S. en línea cuesta `$0` de notario.

> **Guion oral (35 s):** Cuatro condiciones verificables juegan a nuestro favor: uso diario intenso que acelera el desgaste, una cuarta parte del mercado en iPhone, la mitad de motociclistas comprando directo en refaccionarias y costos de apertura legal y de tiendas mucho más bajos que antes.

---

## Slide 7 · Competencia y propuesta de valor (Punto 6 · `35 s` · Gerardo)
*Layout: 1 sola tabla minimalista, tipografía `15 pt`, mucho aire.*

**En pantalla (~42 palabras):**

### Ninguna app funciona con odómetro roto ni enlaza descuentos locales

| Capacidad | **Itinera** | Drivvo | Fuelio | Libreta |
| :--- | :---: | :---: | :---: | :---: |
| Sin anotar gasolina | **Sí** | No | No | Sí |
| Funciona con odómetro roto | **Sí** | No | No | Parcial |
| Cero anuncios en gratis | **Sí** | No | Sí | Sí |
| Descuentos en talleres/refaccionarias | **Sí** | No | No | No |
| Silueta 2D + planeador de ahorro | **Sí (Pro)** | No | No | No |

> **Guion oral (35 s):** Drivvo y Fuelio están hechas para llevar gastos de gasolina, no para prevenir fallas sin fricción. Itinera ocupa el hueco exacto entre prevención diaria y ahorro real en comercios locales.

---

## Slide 8 · Modelo de negocio y equipo (Punto 7 · `40 s` · Gerardo)
*Layout: arriba tabla simple de 3 filas; abajo una línea limpia de organización. Sin sidebar ni cajas.*

**En pantalla (~50 palabras):**

### Modelo mixto (Gratis + Pro + Comercios) en S.A.S. remota

| Línea | Precio público | Neto Itinera | Propuesta clave |
| :--- | :---: | :---: | :--- |
| **Base** | `$0` | `$0` | `1` moto local + resumen PDF gratis |
| **Itinera Pro** | `$49/mes` · `$449/año` | `$35.90` · `$329` | `2+` motos, nube con fotos, silueta 2D y ahorro |
| **Comercios** | `$399/mes` o `$35/venta` | `$344` · `$30.17` | **`10` clientes gratis** de prueba · SPEI + CFDI 4.0 |

**Equipo S.A.S.:** 3 cofundadores *(Gerardo Comercial/Dirección, Edgar Tecnología, Alberto QA/Campo/Soporte)* + despacho contable externo (`$3,500/mes`) · 1 plaza nueva hasta Jul–Dic Año 3.

> **Guion oral (40 s):** La versión gratis trae escala nacional; Pro retiene a quienes tienen 2 o más motos y respaldo en nube con fotos; y los comercios reciben 10 clientes comprobados gratis antes de elegir `$35/venta` (rampa temporal) o cuota fija de `$399/mes`, que conviene desde ~12 canjes y elimina cualquier incentivo a ocultar códigos.

---

## Slide 9 · Énfasis: crecer gratis y con marketing ligero (`35 s` · Alberto)
*Layout: 2 columnas muy limpias separadas por línea vertical fina. Izquierda: número gigante **`$0`** en servidores. Derecha: los 4 motores de difusión en 4 líneas cortas.*

**En pantalla (~46 palabras):**

### Regalar Itinera nos cuesta `$0` en servidores — así crecemos sin agencia

**`$0` por usuario gratuito**
- Todo el historial gratuito vive **dentro del teléfono del usuario** *(SQLite local)*.
- `1,000` o `100,000` usuarios gratis no disparan gastos de nube; el servidor solo crece con clientes de pago.

**Cómo crecemos (marketing contemplado)**
- **Video corto orgánico:** `2–3` videos/sem *(TikTok, Reels, Shorts)*.
- **Tiendas y grupos:** búsqueda ASO + comunidades de repartidores.
- **Bucle físico local:** carteles QR en talleres de Xalapa + marca en PDF gratis.
- **Pauta selectiva:** `$2,500/mes` solo a videos ganadores + `10%` variable de ingresos.

> **Guion oral (35 s):** Aquí está la ventaja clave del modelo: como la versión gratuita guarda todo en el teléfono del usuario, regalarla no nos cuesta servidores. Eso nos permite usarla como puerta de entrada masiva y crecer con el marketing ya presupuestado: videos orgánicos de mecánica práctica, carteles QR en mostradores de Xalapa y pauta dirigida únicamente a los videos que ya funcionaron.

---

## Slide 10 · Resultados del estudio de mercado (Punto 8 · `35 s` · Alberto)
*Layout: 4 cifras grandes en fila (sin cajas) + 1 línea destacada y honesta abajo sobre lo que falta fortalecer en el estudio.*

**En pantalla (~48 palabras):**

### El piloto real en Xalapa (`n = 14`) validó el producto y definió el modelo

- **71.4%** — Usaría Itinera (`5` voluntarios beta)
- **100%** — Aprobó el semáforo y el resumen gratis
- **28.6%** — Usa iPhone *(definió lanzar Android + iOS)*
- **80% mensual · 50% `$35–$75+`** — Validó Gratis + Pro `$49`

**Pendiente por fortalecer:** ampliar el estudio de mercado con muestras más representativas tanto en motociclistas como en talleres y refaccionarias para respaldar con mayor certeza las proyecciones.

> **Guion oral (35 s):** Este piloto de 14 motociclistas ya nos sirvió para corregir decisiones clave (iOS, refaccionarias y modelo mixto), pero somos conscientes de que todavía debemos fortalecer el estudio de mercado con una muestra mucho más representativa tanto de motociclistas como de talleres y refaccionarias en Xalapa para afinar nuestras cifras.

---

## Slide 11 · Prototipo: experiencia del motociclista (Punto 9 · `35 s` · Edgar)
*Layout: **3 teléfonos grandes** lado a lado sobre blanco puro (más grandes y legibles que 4 apretados), con etiqueta de 3 palabras debajo.*

**En pantalla (~20 palabras):**

### Del alta en 30 segundos al semáforo interactivo y resumen gratis

| Alta sin kilómetros (`< 30 s`) | Semáforo y silueta 2D | Resumen exportable gratis (`$0`) |
| :---: | :---: | :---: |
| ![Alta](../prototype/captures/captura-1.png) | ![Inicio claro](../prototype/captures/captura-2.png) | ![Resumen gratis](../prototype/captures/captura-4.png) |

> **Guion oral (35 s):** Mostrar el flujo principal del conductor: alta rápida sin pedir kilómetros, pantalla de inicio con silueta 2D tocable para 4 tipos de moto y cápsulas de desgaste, y resumen PDF exportable sin costo. *(Mencionar que también incluye modo oscuro nativo pedido en el piloto).*

---

## Slide 12 · Prototipo: toque semanal, comercios y Pro (Punto 9 · `35 s` · Edgar)
*Layout: **3 teléfonos grandes** lado a lado sobre blanco puro.*

**En pantalla (~22 palabras):**

### Aviso semanal, canje sin instalar software e Itinera Pro

| Toque semanal en bloqueo | Descuento en pieza en alerta | Portal web comercio (`4 de 10`) |
| :---: | :---: | :---: |
| ![Notificaciones](../prototype/captures/captura-3.png) | ![Descuento](../prototype/captures/captura-5.png) | ![Portal comercio](../prototype/captures/captura-6.png) |

> **Guion oral (35 s):** Cada semana un solo toque actualiza el desgaste sin abrir la app. Cuando una pieza entra en alerta aparece un descuento local opcional; el taller no instala nada, abre su enlace web, teclea el código `ITN-482`, suma su avance de 10 clientes gratis y descarga su cartel QR.

---

## Slide 13 · Requisitos técnicos (Punto 10 · `30 s` · Edgar)
*Layout: 3 columnas tipográficas limpias con encabezados en negrita y 2 líneas cortas cada una. Cero tarjetas, cero siglas innecesarias.*

**En pantalla (~42 palabras):**

### Operación remota en Xalapa, formalidad legal y soporte ligero

**Operación**
- Arrancamos en **Xalapa** *(nuestra ciudad base)* desde 3 estaciones remotas (`$1,800/mes`, sin rentar oficina).

**Legal y tiendas**
- Apertura única **`$14,745`**: S.A.S., marca IMPI, código INDAUTOR, tiendas y 30 kits QR.
- Datos cifrados y borrado de cuenta.

**Calidad y soporte**
- Pruebas en teléfonos Android y iPhone reales antes de publicar.
- Soporte en 3 capas *(FAQ → correo → WhatsApp solo Pro/comercios)*.

> **Guion oral (30 s):** Empezamos en Xalapa porque aquí vivimos y podemos visitar talleres en persona sin viáticos. Operamos de forma remota cumpliendo teletrabajo, compilamos iOS en la nube sin comprar Mac y cuidamos la calidad con pruebas en celulares reales y soporte en 3 capas.

---

## Slide 14 · Finanzas: inversión, costos y flujos (Punto 11 · `35 s` · Gerardo)
*Layout: gráfica limpia de barras a la izquierda (Ingresos netos vs. Flujo efectivo Año 1–3) + 3 cifras grandes limpias a la derecha (sin tabla repetitiva ni caja oscura).*

**En pantalla (~38 palabras):**

### Inversión gradual de `$410,000` y equilibrio operativo en el Mes 20

*[Gráfica limpia: Ingresos `$122k → $591k → $1,513k` vs. Flujo `-$267k → -$74k → +$462k`]*

- **`$410,000` inversión** — `$14,745` en `t=0` + reserva gradual en 19 meses (`$0` deuda).
- **`$32,061/mes` techo Año 1** — Media jornada legal + inflación `+6%/+4%` + 1 plaza Año 3.
- **`+$461,769` flujo Año 3** — 4 Balances Generales cuadrados (`Diff = $0.00`).

> **Guion oral (35 s):** No maquillamos pérdidas: Año 1 y 7 meses del Año 2 son en rojo con inflación real, cuesta de enero y 1 contratación en Año 3. Los `$410k` no se queman el día uno; `$14,745` son de arranque y el resto se libera por hitos en 19 meses. *(Si piden el desglose de los `$32,061`, saltar a Slide 17).*

---

## Slide 15 · Evaluación financiera: VPN y TIR (Punto 11 · `35 s` · Gerardo)
*Layout: 1 sola tabla minimalista de 2 filas (Recomendado vs. Estrés), tipografía grande (`16 pt`), cero tarjetas anidadas.*

**En pantalla (~42 palabras):**

### Media Jornada Año 1 logra TIR `15.08%`; Tiempo Completo desde Mes 1 destruye valor

| Modelo formal (TREMA `12%` · ISR `30%` · `$0` deuda) | Inversión | VPN (12%) | TIR | Recuperación |
| :--- | :---: | :---: | :---: | :---: |
| **Recomendado:** Media Jornada Año 1 → T.C. Año 2–3 | **`$410,000`** | **`+$16,183`** | **`15.08%`** | **Mes 35** |
| **Estrés:** Tiempo Completo desde Mes 1 | `$585,000` | **`-$137,814`** | **No viable** | `> 36` meses |

*Ambos modelos pagan nómina legal e IMSS desde el Mes 1.*

> **Guion oral (35 s):** Nuestra prueba de estrés demuestra por qué pagar 3 sueldos completos sin tracción inicial destruye valor (`-$137k`). Usar la media jornada legal del Art. 29 LSS el primer año vuelve viable el proyecto con TIR de `15.08%` (`+3.1` puntos sobre TREMA) y margen disciplinado.

---

## Slide 16 · Conclusiones de factibilidad (Punto 12 · `30 s` · Gerardo)
*Layout: 3 líneas limpias con estado en negrita (verde/ámbar) + 1 frase final de cierre. Sin cajas ni banners.*

**En pantalla (~42 palabras):**

### Itinera es factible con disciplina de costos y cierre de campo en Xalapa

- **Mercado · Factible (en validación ampliada):** `10.55M` motos MX, `213` comercios DENUE y `71.4%` intención piloto.
- **Técnica · Factible:** prototipo probado, 1 código Android + iOS y `$0` en servidores gratis.
- **Financiera · Factible en Media Jornada Año 1:** VPN `+$16,183`, TIR `15.08%` y Payback Mes 35.

**Siguiente paso:** cerrar muestra ampliada B2C y entrevistas presenciales B2B en Xalapa antes de desplegar capital.

> **Guion oral (30 s):** Itinera es viable porque resuelve un problema cotidiano real y controla sus costos antes de vender. Muchas gracias, quedamos atentos a sus preguntas.

---

## Apéndice oculto · Solo para Preguntas y Respuestas (`Slides 17–19`)

### Slide 17 (Oculta) · Desglose de gastos mensuales fijos (`$32,061` vs. `$46,434`)
- Nómina 3 socios + IMSS (`$21,561` Media Jornada / `$35,934` T.C.) · Despacho contable (`$3,500`) · Difusión base (`$2,500` + `10%` variable) · Nube/CI/IA/tiendas (`$2,200`) · Teletrabajo NOM-037 (`$1,800`) · Traslados y papelería Xalapa (`$500`).
- Sensibilidad oficina física (`$3,600–$8,000/mes`): subiría gasto fijo `+$1,800` a `+$6,200/mes` (`+50` a `173` Pro extra).

### Slide 18 (Oculta) · 4 Balances Generales cuadrados (`Diff = $0.00`)
- Activos = Pasivo (`$0`) + Capital: Inicial `$410,000` (`$395,255` banco + `$14,745` `t=0`) → Año 1 `$142,557` → Año 2 `$68,595` *(mínimo Mes 19: `+$11,697`)* → Año 3 `$530,364`.

### Slide 19 (Oculta) · Retención Pro, anti-fuga de códigos y circuito hiperlocal Xalapa
- **Circuito hiperlocal Xalapa (Meses 4–6):** QR en 25–30 mostradores piloto + comunidad UV + grupos locales de repartidores para cumplir los `10` clientes gratis por taller sin depender de tráfico nacional.
- **Ancla Pro y anti-fuga:** retención en `2+` motos y nube con fotos; cuota fija `$399/mes` elimina el incentivo a ocultar códigos en mostrador.
