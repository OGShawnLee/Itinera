# Estudio de Mercado — Proyecto Itinera

Universidad Veracruzana, Licenciatura en Ingeniería de Software
Economía para la Toma de Decisiones — Proyecto Itinera
Xalapa, Veracruz, diciembre de 2026
Integrantes: Gerardo Abraham Barrón Gómez, Edgar Vázquez García y Alberto Villalba Figueroa

## Objetivo del estudio

Validar la viabilidad de mercado (si existe suficiente demanda real, frecuencia de mantenimiento y capacidad de pago entre motociclistas y comercios), conductual (si el usuario realmente adopta la aplicación, responde confirmaciones semanales y confía en las alertas y descuentos mostrados tras ver el prototipo) y comercial (qué precio de suscripción, porcentaje de descuento, esquema de cobro y cupo de prueba por volumen permiten generar ingresos sostenibles) de Itinera, una aplicación móvil multiplataforma (Android e iOS) enfocada en el mantenimiento preventivo de motocicletas ligeras urbanas, de trabajo y motonetas de 110 a 250 centímetros cúbicos, con una plantilla editable para otras cilindradas. El proyecto opera bajo un modelo mixto: una versión gratuita almacenada en SQLite (base de datos local dentro del propio teléfono que evita pagar servidores y facilita la difusión boca a boca) para una motocicleta, una suscripción opcional llamada Itinera Pro ($49 MXN al mes o plan anual opcional de $449 MXN para dos o más motos, respaldo en la nube con fotos, silueta visual interactiva en 2D y planeador de ahorro), y promociones locales comprobables en mostrador para talleres y refaccionarias ($399 MXN al mes o $35 MXN por venta comprobada tras una prueba gratuita de 10 clientes comprobados).

La recolección directa de encuestas y entrevistas con usuarios reales se realiza en Xalapa, Veracruz como ciudad piloto, mientras que la distribución digital en Google Play Store y Apple App Store habilita descargas en todo México. Del lado de los conductores, el estudio perfila a todos los motociclistas sin descartarlos por cilindrada, mide cómo cuidan su unidad y, tras mostrarles el prototipo, evalúa la intención de uso, cada función y su disposición a pagar. Del lado comercial, el instrumento dirigido a talleres y refaccionarias mide volumen de clientes, servicios más pedidos, temporadas bajas y condiciones de pago y descuento para activar la prueba gratuita por volumen.

## Metodología y fuentes secundarias verificadas

Al conectar dos tipos de usuarios (por un lado los motociclistas y por el otro los talleres y refaccionarias), el estudio emplea dos formularios independientes en Google Forms que presentan las capturas del prototipo antes de cualquier pregunta de validación (ver Anexos A y B). El Instrumento A (motociclistas) consta de 45 reactivos con saltos condicionales que se responden en 7 a 8 minutos. El Instrumento B (talleres y refaccionarias) consta de 31 reactivos aplicados de forma presencial en mostrador con el dueño o encargado, en 8 a 10 minutos.

### Indicadores oficiales de contexto

Según la estadística de Vehículos de Motor Registrados en Circulación (VMRC) del INEGI, al cierre de 2025 se registraron 10,547,500 motocicletas en México (alrededor de una de cada seis unidades vehiculares del país) y 664,867 en Veracruz, quinto lugar nacional. En el municipio de Xalapa, el padrón oficial más reciente del CEIEG e INEGI contabilizó 23,159 motocicletas registradas (2021), mientras que estimaciones locales del Ayuntamiento de Xalapa y prensa estatal sitúan el parque real circulante cerca de 40,000 unidades al considerar motos con placas foráneas o pendientes de regularización.

En el lado comercial, la consulta directa al Directorio Estadístico Nacional de Unidades Económicas (DENUE) del INEGI para el municipio de Xalapa (entidad 30, municipio 087) arroja 88 establecimientos en la clase SCIAN 811492 (reparación y mantenimiento de motocicletas) y 125 establecimientos en la clase SCIAN 468311 (comercio al por menor de motocicletas y refacciones), sumando 213 unidades económicas en el municipio. Dado que la clase 468311 agrupa tanto refaccionarias especializadas como agencias de venta de motocicletas, el levantamiento presencial filtra a talleres, refaccionarias y negocios mixtos con mostrador activo. Incluir refaccionarias junto a los talleres resulta esencial porque la mitad de los motociclistas en el sondeo piloto realiza su propio cambio de aceite en casa y compra piezas directamente en refaccionaria.

En tecnología móvil, StatCounter reporta una participación en México de 74.11% para Android frente a cerca de 25% para iOS (octubre 2025 a octubre 2026). Para preguntar el nivel económico sin resultar invasivo para el encuestado, el reactivo A4 se expresa en rangos de salarios mínimos percibidos, tomando como referencia institucional el salario mínimo general vigente en 2026 publicado por la CONASAMI ($315.04 MXN diarios, equivalentes a $9,582.47 MXN mensuales).

### Contraste con competidores digitales y sustitutos analógicos

En Google Play Store y Apple App Store existen aplicaciones consolidadas como Drivvo y Fuelio, orientadas principalmente a la contabilidad de gastos y al registro manual de cada carga de combustible. Drivvo incluye anuncios intrusivos en su versión gratuita, exige crear cuenta y cobra suscripciones anuales en México (alrededor de $174.90 a $499.90 MXN); Fuelio es gratuita sin anuncios, pero gira en torno al consumo de gasolina y no proyecta desgaste mecánico sin capturas frecuentes. MotoLog y MotorApp apuntan a motociclistas de gama media y alta con bitácoras detalladas que asumen tableros funcionales.

Frente a estas opciones y a los métodos manuales habituales (memoria, libretas, stickers de taller o notas en WhatsApp), Itinera se diferencia por su baja fricción: configuración en menos de 30 segundos a partir de la rutina diaria, cálculo automático por doble criterio (la aplicación estima el desgaste tanto por los kilómetros aproximados recorridos según la rutina del usuario como por los meses transcurridos desde el último servicio, y avisa por lo que ocurra primero, de modo que sigue funcionando incluso si el velocímetro u odómetro está roto), confirmación semanal de un toque sin pedir kilómetros exactos y cero publicidad invasiva al abrir la aplicación.

## Prototipo utilizado en la validación

Antes de responder las preguntas de evaluación, cada encuestado observa capturas limpias del prototipo interactivo navegable (en formato móvil de 390 por 844 píxeles, con datos simulados de Xalapa y sin jerga técnica).

| Captura | Contenido mostrado al encuestado | Instrumento |
| :--- | :--- | :--- |
| Captura 1 | Configuración inicial rápida: tipo de moto y rutina diaria de uso | Motociclistas |
| Captura 2 | Pantalla principal con el semáforo de las cinco piezas críticas | Ambos |
| Captura 3 | Aviso semanal de un toque y alerta preventiva en pantalla de bloqueo | Motociclistas |
| Captura 4 | Bitácora histórica de servicios y resumen exportable gratuito | Motociclistas |
| Captura 5 | Tarjeta de promoción pagada dentro de una pieza en amarillo con código corto | Ambos |
| Captura 6 | Vista web del comercio para comprobar códigos, avance de prueba por volumen y cartel QR | Comercios |

## Universo, embudo de demanda y diseño muestral

### Embudo de demanda y alcance geográfico

Para la validación local en Xalapa se parte de un universo estimado de 40,000 motocicletas en circulación (con cota censal conservadora de 23,159 unidades), mientras que la distribución en tiendas digitales cubre el mercado nacional de 10.5 millones de motocicletas. En el embudo local cada filtro se calcula con proporciones medidas en la encuesta: proporción en cilindrada principal (110 a 250 cc), proporción con teléfono inteligente Android o iOS con tienda oficial (sin excluir a usuarios de iPhone) e intención positiva de uso ajustada por prudencia comercial. Dentro de esa base se distinguen dos segmentos clave para el modelo de ingresos: los dueños de una motocicleta que usan la versión gratuita (generando adopción y tráfico local hacia promociones) y los motociclistas con dos o más motos o necesidad de respaldo en la nube, perfil natural de Itinera Pro ($49 MXN al mes).

En el lado comercial local, el marco de referencia en Xalapa lo integran los 88 talleres de la clase SCIAN 811492 más las refaccionarias activas filtradas de los 125 establecimientos de la clase SCIAN 468311.

### Cálculo de muestra y criterio estadístico

Para definir el tamaño objetivo de la encuesta a motociclistas en Xalapa se aplica la fórmula de muestreo para poblaciones finitas:

n = (z^2 * N * p * q) / [e^2 * (N - 1) + z^2 * p * q]

Con universo N = 40,000, nivel de confianza de 95% (z = 1.96), varianza máxima (p = q = 0.50) y margen de error de 5% (e = 0.05), se requieren 381 encuestas válidas (378 si se toma la cota censal de 23,159). Como metas intermedias de levantamiento, un margen de 7% requiere 196 encuestas y un nivel exploratorio de 10% requiere 96.

Al no existir un padrón público abierto para realizar un sorteo aleatorio puro, el levantamiento combina encuestas presenciales en puntos de alta afluencia en Xalapa con difusión mediante código QR en grupos locales de motociclistas y comunidad universitaria. Por rigor metodológico, mientras la muestra permanezca por debajo de 96 respuestas se aplica únicamente análisis descriptivo (frecuencias, porcentajes y cruces simples) declarando su carácter exploratorio; las pruebas inferenciales (como chi-cuadrada de independencia) se reservan exclusivamente para cuando el levantamiento alcance suficiente volumen. En talleres y refaccionarias se busca entrevistar al mayor número posible de los establecimientos activos en Xalapa y reportar sus resultados mediante frecuencias y rangos reales.

## Resultados preliminares del sondeo piloto

Con total transparencia metodológica, se reporta el corte preliminar obtenido al 3 de diciembre de 2026 con una muestra piloto exploratoria reducida, mientras se amplía el levantamiento B2C y se ejecutan las entrevistas presenciales a talleres (Instrumento B, actualmente pendiente de aplicación antes del lanzamiento). Se recibieron 16 respuestas en Google Forms; tras depurar 1 registro de prueba interna del equipo y 1 persona que no maneja motocicleta, el análisis preliminar se basa en 14 motociclistas reales externos (13 completaron la sección de validación de producto y precios).

| Dimensión evaluada | Resultado observado en muestra piloto | Lectura para el proyecto |
| :--- | :--- | :--- |
| Perfil y uso (n = 14) | 78.6% en Xalapa y 14.3% zona conurbada; 85.7% maneja motos de 110 a 250 cc; 85.7% es dueño de su moto; 85.7% la usa 5 a 7 días por semana; 35.7% cuida 2 o más motos | Confirma el enfoque en motos de 110 a 250 cc de uso frecuente y revela un nicho fuerte (35.7%) para la función multi-moto de Itinera Pro |
| Hábitos y dolor actual (n = 14) | 0% usa una aplicación; 57.1% depende de la memoria (35.7%) o actúa hasta que falla (21.4%); 92.9% gasta entre $200 y $999 MXN al mes; 50% cambia aceite en taller y 50% por cuenta propia (DIY) | Valida el problema real, demuestra que $49 MXN equivale a menos de 10% a 15% de su gasto mensual y justifica incluir tanto talleres como refaccionarias |
| Sistema operativo (n = 14) | 71.4% usa Android (Google Play) y 28.6% usa iPhone (App Store) | Confirma la observación docente y coincide con StatCounter: motivó cambiar a desarrollo multiplataforma Android e iOS desde el inicio |
| Validación del prototipo (n = 13; intención sobre n = 14) | 71.4% usaría Itinera (42.9% definitivamente sí; 28.6% probablemente sí); 100% aprobó el semáforo y el resumen exportable; 76.9% aprobó el toque semanal sin kilómetros; 35.7% (5 de 14) dejó contacto voluntario para beta | Fuerte validación de usabilidad; los comentarios abiertos inspiraron incorporar una silueta visual 2D interactiva y modo oscuro |
| Precios y promociones (n = 13) | 76.9% dijo que pagar depende del precio y 23.1% dijo no (pero 100% de ellos la usaría gratis y 66.7% pagaría por extras). Entre quienes pagarían (n = 10): 80% prefiere pago mensual; 50% pagaría menos de $20 y 50% entre $35 y $75+. Además, 100% usaría descuentos locales y 76.9% acepta ver promociones a cambio de la app gratis | Descarta cobrar $49 MXN obligatorios desde el día uno (perdería a la mitad sensible al precio) y respalda el esquema mixto: versión gratuita con promociones + Itinera Pro ($49/mes) |
| Canales y soporte (n = 13) | Descubrimiento principal en redes sociales y videos cortos (46.2%), grupos de Facebook/WhatsApp (38.5%) y recomendación de conocidos (30.8%); soporte preferido por WhatsApp (38.5%) y ayuda dentro de la app (38.5%) | Orienta la pauta digital acotada hacia videos cortos y grupos locales, manteniendo soporte ligero |

## Matriz FODA y enlaces con los estudios técnico y financiero

| Origen | Factores positivos | Factores negativos |
| :--- | :--- | :--- |
| Interno (producto y equipo) | Fortalezas: aplicación multiplataforma Android e iOS con base local en SQLite ($0 en servidores para usuarios gratuitos), configuración en menos de 30 segundos sin pedir kilómetros, operación sin internet y con odómetro roto, respaldo técnico secundario de continuidad entre dos socios con formación en Ingeniería de Software y prototipo funcional ya probado con usuarios. | Debilidades: desarrollo cotidiano concentrado en un desarrollador principal en el arranque, muestra piloto inicial todavía reducida en motociclistas y ausencia de entrevistas concluidas en talleres locales antes de cerrar precios B2B. |
| Externo (mercado) | Oportunidades: parque nacional superior a 10.5 millones de motocicletas (664,867 en Veracruz y cerca de 40,000 circulantes en Xalapa), 213 establecimientos registrados en DENUE Xalapa (88 talleres y 125 comercios de motos y refacciones) y ausencia de apps enfocadas en desgaste preventivo sin capturar gasolina. | Amenazas: hábito arraigado de esperar a la falla mecánica, resistencia al pago mensual en segmentos de menor ingreso, necesidad de financiar el arranque con capital de trabajo y riesgo de baja conversión si no se consolida la difusión digital. |

### Vínculo con los estudios posteriores

Para el Estudio Técnico, los resultados preliminares ya definieron tres decisiones clave: adoptar arquitectura multiplataforma Android e iOS (ante el 28.6% en iPhone), mantener almacenamiento local SQLite para la versión gratuita con respaldo ligero en nube únicamente para suscriptores Pro, e incorporar la silueta visual interactiva en 2D pedida por los encuestados sin caer en el costo de modelos 3D. Cuando concluya el Instrumento B en talleres y refaccionarias, la pregunta sobre uso de celular o computadora en mostrador confirmará el canal más simple para validar códigos.

Para el Estudio Económico-Financiero, el mercado nacional en tiendas digitales permite proyectar la meta de suscripciones Pro ($49 MXN al mes, aproximadamente $35.90 MXN netos tras IVA y 15% de comisión de tienda, complementado con una modalidad anual opcional de $449 MXN equivalente a ~$329 MXN netos adelantados para fortalecer la liquidez de arranque y amortiguar la tasa de abandono), mientras que Xalapa sostiene el piloto presencial de promociones con talleres y refaccionarias ($399 MXN al mes, aproximadamente $343.97 MXN netos con factura CFDI 4.0). La adquisición nacional se apoya en cuatro palancas combinadas sin abrir nómina adicional en el Año 1: videos cortos orgánicos de mecánica práctica (TikTok, Reels y Shorts), posicionamiento en búsquedas de tiendas y comunidades motociclistas, bucle físico-orgánico (carteles QR en talleres y resumen exportable) y una partida base de $2,500 MXN mensuales complementada con reinversión variable de 10% de los ingresos en pauta a videos ganadores y colaboraciones puntuales con micro-creadores motociclistas. Con costos fijos mensuales en escenario base de tiempo completo de $46,434 MXN desde el lanzamiento en el Mes 3 (tres salarios mínimos CONASAMI 2026 con carga social, apoyo proporcional de teletrabajo, despacho contable con nómina e IMSS, nube ligera con CI macOS y licencias comerciales de IA, tiendas y difusión base), el punto de equilibrio se ubica alrededor de 959 suscriptores Pro nacionales combinados con 35 comercios aliados (o cerca de 1,294 únicamente en suscripciones, alrededor de 0.012% del parque nacional). Como alternativa de amortiguación durante el primer año, operar en media jornada legal conforme al Artículo 29, fracción III de la Ley del Seguro Social reduce el techo operativo a $32,061 MXN al mes y baja el equilibrio a cerca de 558 suscriptores Pro con 35 comercios. El levantamiento ampliado B2C y las entrevistas B2B pendientes terminarán de calibrar la tasa de conversión conservadora, el descuento tolerable y el número exacto de clientes gratuitos en la prueba por volumen.

## Glosario de términos del estudio

DENUE: Directorio Estadístico Nacional de Unidades Económicas del INEGI; base oficial que permite contar y ubicar negocios registrados por municipio y giro económico.

DIY (auto-mantenimiento): Práctica de realizar cambios básicos (como aceite, bujía o ajuste de cadena) por cuenta propia en casa en lugar de acudir a un taller mecánico.

Muestra piloto exploratoria: Levantamiento inicial con un número reducido de participantes utilizado para detectar fallos tempranos, validar supuestos clave y ajustar el producto antes de realizar inferencia estadística formal.

Prueba gratuita por volumen: Esquema promocional para talleres y refaccionarias donde el negocio recibe sus primeros clientes comprobados con código sin costo; solo al completarse ese cupo elige un plan de pago, evitando que una prueba por tiempo calendario expire sin resultados.

SCIAN: Sistema de Clasificación Industrial de América del Norte, catálogo de claves numéricas que usa el INEGI para agrupar giros económicos (como 811492 para talleres de motocicletas y 468311 para venta de motocicletas y refacciones).

SQLite: Base de datos ligera guardada directamente en la memoria del teléfono del usuario, que permite operar sin conexión y sin pagar servidores en la versión gratuita.

VMRC: Estadística de Vehículos de Motor Registrados en Circulación publicada anualmente por el INEGI.

## Referencias

Apple Inc. (2026). App Store Small Business Program y requisitos de membresía Apple Developer. https://developer.apple.com/app-store/small-business-program/

Comisión Nacional de los Salarios Mínimos (CONASAMI). (2026). Salarios mínimos generales vigentes a partir del 1 de enero de 2026 ($315.04 MXN diarios). https://www.gob.mx/conasami

Comité Estatal de Información Estadística y Geográfica de Veracruz (CEIEG / SEFIPLAN). (2022–2026). Cuadernillos Municipales — Municipio de Xalapa. https://www.ceieg.veracruz.gob.mx/cuadernillos-municipales/

Drivvo — CTN Cardoso. (2026). Drivvo — Control de gastos de vehículos. https://www.drivvo.com/es-MX/

Fuelio — Sygic. (2026). Fuelio: control de combustible y gastos vehiculares. https://fuel.io/

Google LLC. (2026). Google Play Console Help — Registro y tarifas de servicio. https://support.google.com/googleplay/android-developer

Instituto Nacional de Estadística y Geografía (INEGI). (2025). Vehículos de Motor Registrados en Circulación (VMRC) — Estadística anual Nacional y Veracruz. https://www.inegi.org.mx/programas/vehiculosmotor/

Instituto Nacional de Estadística y Geografía (INEGI). (2026). Directorio Estadístico Nacional de Unidades Económicas (DENUE) — Claves SCIAN 811492 y 468311, Municipio 30087 Xalapa, Veracruz. https://www.inegi.org.mx/app/mapa/denue/default.aspx

MotoLog / MotorApp. (2026). Aplicaciones de bitácora para motocicletas. https://www.motorapp.net/

StatCounter GlobalStats. (2026). Mobile Operating System Market Share Mexico. https://gs.statcounter.com/os-market-share/mobile/mexico

## Anexo A: Instrumento para motociclistas

Nota metodológica: el instrumento refleja dos ajustes por retroalimentación docente para el levantamiento ampliado respecto al corte piloto inicial de 14 respuestas: en A1 se habilita campo abierto para especificar el nombre de la ciudad cuando el encuestado vive fuera de Xalapa y su zona conurbada (evitando pérdida de información), y en A4 el nivel económico se formula únicamente en rangos de salarios mínimos percibidos en lugar de montos directos en pesos para no resultar invasivo. Asimismo, tras observar 28.6% de usuarios en iPhone, la versión definitiva del producto amplía el alcance a Android e iOS.

Título del formulario: Cuidado y mantenimiento de motocicletas en Xalapa.

Presentación: Somos estudiantes de Ingeniería de Software de la Universidad Veracruzana. Estamos diseñando Itinera, una aplicación gratuita para celular que te avisa cuándo le toca servicio a tu moto (aceite, cadena o banda, frenos, bujía y llantas) sin que tengas que anotar nada todos los días. Con esta encuesta queremos saber cómo cuidas tu moto hoy y qué opinas de nuestro prototipo. Es anónima, con fines académicos, y toma de 7 a 8 minutos.

### Para empezar

- A0. ¿Manejas motocicleta actualmente?
  - Sí
  - No (termina la encuesta)
- A1. ¿En qué zona usas tu moto la mayor parte del tiempo?
  - Xalapa
  - Zona conurbada (Banderilla, Coatepec, Emiliano Zapata, Tlalnelhuayocan u otra cercana)
  - Otra ciudad (campo abierto mediante opción "Otro" para especificar cuál)

### Sobre ti

- A2. ¿Cuál es tu edad?
  - Menor de 18 años (termina la encuesta)
  - 18 a 24
  - 25 a 34
  - 35 a 44
  - 45 a 59
  - 60 o más
- A3. ¿Con qué género te identificas?
  - Mujer
  - Hombre
  - Otro
  - Prefiero no decirlo
- A4. ¿En qué rango de salarios mínimos se ubica tu ingreso mensual aproximado?
  - Menos de medio salario mínimo
  - Entre medio y 1 salario mínimo
  - De 1 a 2 salarios mínimos
  - De 2 a 3 salarios mínimos
  - Más de 3 salarios mínimos
  - Prefiero no decirlo
- A5. ¿Cuál es tu ocupación principal?
  - Estudiante
  - Empleado(a)
  - Repartidor(a) por aplicación
  - Negocio propio o trabajo independiente
  - Otro

### Tu moto y cómo la usas

- A6. ¿Qué tipo de moto usas principalmente?
  - Motoneta automática (scooter, sin cambios)
  - De calle o de trabajo (con cambios)
  - Doble propósito (calle y terracería)
  - Deportiva o de alta cilindrada
  - Otro
- A7. ¿De cuántos cc es tu moto?
  - Menos de 110 cc
  - De 110 a 125 cc
  - De 126 a 250 cc
  - Más de 250 cc
  - No sé
- A8. ¿De qué marca es? (opcional)
  - Italika
  - Honda
  - Yamaha
  - Bajaj
  - Vento
  - Suzuki
  - Otra
- A9. ¿Para qué usas principalmente tu moto?
  - Moverme en mi vida diaria (mandados, visitas)
  - Ir a la escuela o al trabajo
  - Reparto o mensajería por aplicación
  - Trabajo para un negocio (entregas, cobranza, visitas)
  - Paseo o recreación
  - Otro
- A10. ¿De quién es la moto que manejas?
  - Mía
  - De mi propio negocio
  - De la persona o empresa para la que trabajo
  - De un familiar
  - Otro
- A11. ¿Cómo usas tu moto en un día normal?
  - Traslados cortos dentro de mi zona (1 o 2 viajes al día)
  - Cruzo la ciudad de ida y vuelta (escuela o trabajo)
  - Varios viajes en el día (trabajo, mandados o clientes)
  - Reparto o uso continuo casi todo el día
- A12. ¿Cuántos días a la semana la usas?
  - 1 o 2 días
  - 3 o 4 días
  - 5 o 6 días
  - Todos los días
- A13. ¿Cuántas motos manejas o te toca cuidar, contando la tuya?
  - 1
  - 2
  - 3 a 5
  - 6 o más

### Cómo cuidas tu moto hoy

- A14. ¿Cada cuánto le haces cada uno de estos servicios a tu moto? (cuadrícula con una respuesta por fila)
  - Filas: cambio de aceite; cadena o banda; frenos o balatas; bujía; llantas
  - Columnas: cada mes o antes; cada 2 o 3 meses; cada 4 a 6 meses; más de 6 meses; solo cuando falla; no sé
- A15. ¿Hay algún otro servicio que le hagas seguido? (respuesta corta, opcional)
- A16. ¿Quién suele hacer cada servicio? (cuadrícula con las mismas filas)
  - Columnas: yo mismo(a); un taller; la agencia; un familiar o conocido; no se le hace
- A17. Si tú haces algún servicio, ¿por qué lo haces tú? (opción múltiple)
  - Me sale más barato
  - Me gusta y sé hacerlo
  - No confío en los talleres
  - No tengo tiempo de llevarla
  - No hago ningún servicio yo
- A18. Si llevas tu moto a taller o agencia, ¿por qué la llevas? (opción múltiple)
  - No sé hacerlo
  - No tengo herramienta o espacio
  - Por la garantía
  - Confío en mi mecánico
  - No la llevo a taller
- A19. En promedio, ¿cuánto gastas al mes en el mantenimiento de tu moto?
  - Menos de $200
  - $200 a $499
  - $500 a $999
  - $1,000 a $1,999
  - $2,000 o más
  - No sé
- A20. Hoy, ¿cómo sabes cuándo le toca servicio a tu moto?
  - No llevo control; la atiendo cuando falla o suena raro
  - Me acuerdo de memoria (calculo por semanas o meses)
  - Lo anoto en una libreta, ticket o etiqueta del taller
  - Lo anoto en el celular o en un chat de WhatsApp
  - Uso una aplicación
  - El taller o la agencia me avisa
  - Hay un encargado en la empresa o negocio que lo controla
  - Otro

### Conoce Itinera

Se muestran la Captura 1 y la Captura 2 del prototipo antes de responder.

- A21. Con lo que viste, ¿usarías Itinera para tu moto?
  - Definitivamente sí
  - Probablemente sí
  - No estoy seguro(a)
  - Probablemente no (pasa a A21b)
  - Definitivamente no (pasa a A21b)
- A21b. Solo para quien no la usaría: ¿por qué no la usarías? (después pasa a A35)
  - No me interesa llevar control
  - Mi taller ya me avisa
  - No me gusta instalar aplicaciones
  - Me preocupa el espacio o los datos del celular
  - Otro

### Avisos y semáforo

Se muestra la Captura 3 del prototipo.

- A22. ¿Te parece adecuado actualizar la app con ese toque semanal?
  - Sí
  - No
- A22b. Si respondiste que no, ¿cómo lo preferirías? (opcional)
  - Abrir la app solo cuando yo quiera
  - Que solo me avise cuando toque un servicio
  - Anotar de vez en cuando los kilómetros del tablero
  - Otro
- A23. ¿Te parece útil el semáforo con estos avisos?
  - Sí (pasa a A24)
  - No (pasa a A23b)
- A24. Solo si el semáforo parece útil: ¿con cuánta anticipación te gustaría recibir el aviso amarillo?
  - Una semana antes
  - Dos semanas antes
  - Un mes antes
  - Solo cuando ya toque
- A23b. Solo si el semáforo no parece útil: ¿de qué otra forma te gustaría que te avisara? (respuesta corta)

### Bitácora y resumen

Se muestra la Captura 4 del prototipo.

- A25. ¿Te parece útil poder guardar y compartir este resumen?
  - Sí
  - No
- A25b. ¿Qué más te gustaría que incluyera? (respuesta corta, opcional)
- A26. ¿Qué le cambiarías o agregarías a Itinera? (párrafo, opcional)

### Tu taller y promociones

Se muestra la Captura 5 del prototipo antes de A28.

- A27. ¿Te gustaría que tu taller de confianza pudiera recordarte por medio de la app cuando te toque servicio?
  - Sí
  - No
  - No tengo un taller fijo
- A28. ¿Usarías una promoción así cuando te toque servicio?
  - Sí
  - Depende del descuento o del lugar
  - No

### Pago

- A29. ¿Estarías dispuesto(a) a pagar por usar una app como Itinera?
  - Sí (pasa a A30)
  - Depende del precio (pasa a A30)
  - No (pasa a A31a)
- A30. Solo si pagarías: ¿cuánto pagarías al mes como máximo?
  - Menos de $20
  - $20 a $34
  - $35 a $49
  - $50 a $74
  - $75 o más
- A30b. ¿Cómo preferirías pagar? (después pasa a A32)
  - Cada mes
  - Una vez al año
  - Un solo pago
- A31a. Solo si no pagarías: ¿la usarías si fuera gratis?
  - Sí
  - No
- A31b. ¿Pagarías solo por funciones extra, como llevar varias motos o guardar tu información en la nube? (después pasa a A32)
  - Sí
  - No
- A32. Para todos: ¿aceptarías ver promociones de negocios de tu zona a cambio de usar la app gratis?
  - Sí
  - No

### Canales, ayuda y celular

- A33. ¿Cómo te enteras normalmente de aplicaciones nuevas? (opción múltiple)
  - Me la recomiendan conocidos o compañeros
  - Grupos de motociclistas en Facebook o WhatsApp
  - Redes sociales o videos cortos
  - Buscando en la tienda de aplicaciones
  - Un cartel o código QR en el taller o refaccionaria
  - Otro
- A34. Si tuvieras una duda o problema con la app, ¿por dónde te gustaría recibir ayuda?
  - Ayuda y preguntas frecuentes dentro de la app
  - WhatsApp
  - Videos cortos de cómo usarla
  - Correo electrónico
  - Redes sociales
- A35. ¿Qué celular usas?
  - Android (Samsung, Motorola, Xiaomi, Oppo u otro)
  - Huawei
  - iPhone
  - No tengo celular inteligente
- A36. ¿Desde dónde descargas tus aplicaciones?
  - Google Play
  - App Store (iPhone)
  - Tienda de la marca del celular (AppGallery, Galaxy Store u otra)
  - No descargo aplicaciones
- A37. Si quieres probar Itinera gratis antes que nadie, déjanos tu WhatsApp o correo. Solo lo usaremos para invitarte a la prueba piloto. (opcional)

## Anexo B: Instrumento para talleres y refaccionarias

Aplicación presencial en mostrador con dueño o encargado en corredores de Xalapa (Av. Lázaro Cárdenas, Blvd. Adolfo Ruiz Cortines, Av. 20 de Noviembre, zona Revolución y Rafael Lucio, y Centro), tomando como marco las unidades económicas del DENUE (SCIAN 811492 y 468311).

Presentación: Somos estudiantes de Ingeniería de Software de la Universidad Veracruzana. Diseñamos Itinera, una aplicación gratuita que avisa a los motociclistas cuándo le toca servicio a su moto. Queremos conocer cómo trabaja su negocio y qué opina de una forma de atraer clientes con la app mediante una prueba gratuita por volumen. Sus respuestas son confidenciales y con fines académicos.

### Su negocio

- B1. ¿Qué tipo de negocio es?
  - Taller de motos
  - Refaccionaria
  - Taller y refaccionaria
- B2. ¿Qué puesto tiene usted?
  - Dueño(a)
  - Encargado(a)
  - Empleado(a)
- B3. ¿Cuántas personas trabajan en el negocio?
  - 1
  - 2 o 3
  - 4 a 6
  - 7 o más
- B4. ¿En qué colonia o zona está el negocio? (respuesta corta)
- B5. En el mostrador, ¿usan celular o computadora para el negocio?
  - Celular
  - Computadora
  - Ambos
  - Ninguno

### Clientes y servicios

- B6. Aproximadamente, ¿cuántos clientes con moto atienden al mes?
  - Menos de 50
  - 50 a 100
  - 101 a 200
  - 201 a 400
  - Más de 400
- B7. ¿Sabe más o menos cuántos de sus clientes son repartidores y cuántos particulares?
  - Sí (pasa a B8)
  - No (pasa a B9)
- B8. ¿Cómo se reparten?
  - La mayoría son repartidores
  - Mitad y mitad
  - La mayoría son particulares
- B9. ¿Cuáles son los tres servicios o piezas que más le piden en motos? (máximo tres)
  - Cambio de aceite
  - Cadena o kit de arrastre
  - Banda de motoneta
  - Frenos o balatas
  - Afinación o bujía
  - Llantas
  - Parte eléctrica
  - Reparación de motor
  - Otro
- B10. ¿Cuánto cobra normalmente por un cambio de aceite con mano de obra (o kit de aceite en refaccionaria) para moto de trabajo? (opcional)
  - Menos de $150
  - $150 a $249
  - $250 a $349
  - $350 a $499
  - $500 o más
- B11. ¿En qué parte del mes llegan más clientes?
  - Primera semana
  - Alrededor de la quincena
  - Fin de mes
  - Es igual todo el mes
- B12. ¿En qué parte del mes llegan menos clientes?
  - Primera semana
  - Alrededor de la quincena
  - Fin de mes
  - Es igual todo el mes
- B13. ¿Qué meses del año son más flojos? (opción múltiple)
  - Enero a diciembre (selección por mes)
  - Es igual todo el año

### Recordatorios a sus clientes

- B14. ¿Tiene alguna forma de recordar a sus clientes cuándo les toca servicio?
  - Sí (pasa a B15)
  - No (pasa a B17)
- B15. ¿Cuál?
  - Etiqueta o sticker en la moto
  - Mensaje de WhatsApp o llamada
  - Libreta o registro
  - Un programa o sistema
  - Otro
- B16. Con ese recordatorio, ¿sus clientes regresan a tiempo?
  - Casi siempre
  - A veces
  - Casi nunca
- B17. Normalmente, ¿cuánto tiempo de más dejan pasar sus clientes antes de regresar por su servicio?
  - Llegan a tiempo
  - Una o dos semanas de más
  - Un mes o más
  - Hasta que algo falla

### Conoce Itinera y condiciones comerciales

Se muestran la Captura 2, la Captura 5 y la Captura 6 del prototipo antes de B18.

- B18. ¿Le parece adecuada esta forma de atraer clientes?
  - Sí
  - No
  - Comentarios (respuesta corta, opcional)
- B19. ¿Estaría dispuesto(a) a invertir en promocionar su negocio dentro de Itinera para atraer clientes nuevos?
  - Sí
  - Tal vez
  - No (pasa a B20)
- B20. ¿Por qué no? (respuesta corta; después pasa a B26)
- B21. Después de sus primeros clientes comprobados gratis (prueba por volumen), ¿qué forma de pago le conviene más?
  - Cuota fija al mes (pasa a B22)
  - Pagar por cada cliente que llegue con su código y compre (pasa a B23)
  - Ninguna (pasa a B24)
  - No sé (pasa a B24)
- B22. ¿Cuánto pagaría al mes como máximo?
  - Menos de $150
  - $150 a $299
  - $300 a $499
  - $500 a $799
  - $800 o más
- B23. ¿Cuánto pagaría por cada cliente que llegue con su código y compre?
  - Menos de $10
  - $10 a $19
  - $20 a $39
  - $40 a $59
  - $60 o más
- B24. ¿Qué descuento o beneficio podría ofrecer a esos clientes sin perder margen?
  - 5%
  - 10%
  - 15% o más
  - Revisión gratis
  - Otro
- B25. ¿Cuántos clientes comprobados gratis necesitaría ver llegar para decidir si continúa?
  - 5
  - 10
  - 20
  - Más de 20

### Difusión en mostrador, beneficios y cierre

- B26. ¿Le parece adecuado poner un cartel con código QR o compartir un enlace para que sus clientes descarguen la app gratis?
  - Sí
  - No
- B27. ¿Por qué otros medios la daría a conocer? (opción múltiple)
  - WhatsApp de sus clientes
  - Redes sociales del negocio
  - En la nota o ticket
  - Sticker en la moto del cliente
  - De palabra
  - Otro
- B28. De estos beneficios, elija los tres más importantes para animarse a participar en la prueba gratuita por volumen:
  - No instalar nada en caja
  - Comprobante de cada cliente que llegó por la app
  - Reporte mensual de clientes
  - Promoción solo para motociclistas de su zona
  - Poder cancelar cuando quiera
  - Recordatorio a sus propios clientes de su próximo servicio
- B29. ¿Qué otra función le gustaría? (respuesta corta)
- B30. ¿Pagaría un poco más por esa función?
  - Sí
  - No
  - Depende
- B31. Si le interesa participar en la prueba piloto, ¿por qué medio prefiere que lo contactemos?
  - WhatsApp
  - Llamada
  - Visita
  - Correo
  - No me interesa participar
