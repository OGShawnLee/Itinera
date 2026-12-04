# Estudio Económico-Financiero y Planificación Comercial — Proyecto Itinera

Universidad Veracruzana, Licenciatura en Ingeniería de Software
Economía para la Toma de Decisiones — Proyecto Itinera
Xalapa, Veracruz, diciembre de 2026
Integrantes: Gerardo Abraham Barrón Gómez, Edgar Vázquez García y Alberto Villalba Figueroa

## Contexto comercial y línea base operativa

Itinera es una aplicación móvil multiplataforma (una sola base de código para teléfonos Android y iPhone) enfocada en el mantenimiento preventivo de motocicletas ligeras urbanas, de trabajo y motonetas de 110 a 250 centímetros cúbicos, con una plantilla editable para otras cilindradas. Su propuesta elimina la fricción de anotar cargas de gasolina o llevar libretas: tras una configuración de menos de 30 segundos basada en la rutina cotidiana, estima el desgaste de cinco consumibles críticos (aceite de motor, cadena o banda de motoneta, frenos, bujía y llantas) mediante cálculo por doble criterio (kilómetros aproximados proyectados o tiempo calendario, lo que ocurra primero, manteniéndose útil incluso cuando el odómetro físico está roto), solicita una confirmación semanal en un toque, muestra un semáforo de tres colores y permite exportar gratuitamente el historial del vehículo.

La operación comercial parte de la estructura consolidada en los estudios organizacional, de mercado y técnico. El primer año se divide en una etapa preoperativa ágil de dos meses (Meses 1 y 2) para concluir las encuestas ampliadas con motociclistas y talleres, constituir la Sociedad por Acciones Simplificada (S.A.S.), completar trámites ante SAT, banco y tiendas, y construir la versión 1.0 apoyándose en el prototipo existente y herramientas comerciales de IA asistida; seguida del lanzamiento simultáneo en Google Play Store y Apple App Store a partir del Mes 3. Desde el primer día de publicación en tiendas están activos tanto la versión gratuita (almacenamiento local en SQLite dentro del teléfono para impulsar adopción nacional sin pagar servidores) como la suscripción mensual Itinera Pro ($49 MXN al mes), activando durante los Meses 4 y 5 la prueba por volumen con los primeros talleres y refaccionarias piloto en Xalapa para iniciar facturación comercial desde el Mes 6.

Los supuestos de precio, preferencia de pago y plataformas ya cuentan con una primera señal empírica del corte piloto exploratorio en Xalapa y su zona conurbada (14 motociclistas reales externos, en proceso de ampliación): 28.6% usa iPhone, 50% realiza su cambio de aceite por cuenta propia y compra piezas en refaccionaria, 71.4% muestra intención positiva de uso, 80% de quienes pagarían prefiere cuota mensual y la mitad acepta un rango de $35 a $75 MXN o más, mientras 100% usaría descuentos contextuales de comercios locales. Las cifras de conversión nacional, porcentaje de descuento comercial y número exacto de clientes en la prueba gratuita por volumen se calibrarán de manera definitiva al cerrar el levantamiento ampliado de motociclistas y las entrevistas presenciales con talleres y refaccionarias.

## Establecimiento de precios de productos y servicios

Entre las tres estrategias clásicas de fijación de precios (basada en costos, en la competencia o en la demanda y valor percibido), Itinera adopta la estrategia basada en la demanda y el valor percibido bajo un modelo mixto de dos lados (por un lado los motociclistas y por el otro los talleres y refaccionarias).

La fijación basada en costos resulta inapropiada para un producto de software móvil. La inversión principal corresponde a nómina de desarrollo, cumplimiento legal y operación mensual fija, mientras que atender a un usuario gratuito adicional que guarda su historial en SQLite dentro de su propio teléfono tiene un costo marginal prácticamente nulo. Intentar prorratear la inversión inicial cobrando una tarifa obligatoria de entrada a conductores de ingresos bajos o medios frenaría la adopción, pues el usuario percibe como sustitutos gratuitos la memoria, una libreta o notas en su celular.

La fijación basada en la competencia tampoco ofrece una referencia directa suficiente. Aplicaciones como Drivvo o Fuelio se concentran en la contabilidad de gastos y la captura manual de cargas de gasolina, sin proyectar desgaste mecánico ni enlazar descuentos verificables con talleres y refaccionarias locales. Replicar sus esquemas o introducir publicidad invasiva para monetizar desde el inicio reproduciría las barreras que alejan al motociclista utilitario.

Bajo la estrategia basada en la demanda y valor percibido, el precio se diferencia según la utilidad económica que recibe cada segmento.

| Producto o servicio | Precio al público (IVA incluido) | Ingreso neto estimado para Itinera | Justificación económica y valor percibido |
| :--- | :---: | :---: | :--- |
| Versión base (1 motocicleta) | $0 MXN | $0 MXN | Elimina barreras de entrada, respeta la sensibilidad al precio observada en el piloto (mitad de encuestados prefiere opciones sin costo para una sola moto) y construye la base nacional que alimenta conversiones a Pro y tráfico a comercios. Incluye resumen exportable gratuito y cero publicidad invasiva. |
| Suscripción Itinera Pro | $49 MXN/mes (principal) o $449 MXN/año (opcional, ahorro ~2.5 meses) | ~$35.90 MXN/mes o ~$329.01 MXN netos adelantados por plan anual (tras IVA 16% y 15% de tiendas) | Dirigida a usuarios con dos o más motos (35.7% en el piloto) o mayor capacidad de pago (50% dispuestos a $35–$75+). Mantiene el cobro mensual como opción principal (80% de preferencia en piloto) y agrega el pago anual opcional para adelantar flujo de caja en el arranque y reducir cancelaciones mensuales. Incluye multimoto, respaldo en nube con fotos, silueta 2D interactiva y planeador de ahorro. |
| Promociones locales para talleres y refaccionarias | $399 MXN/mes (o tarifa por venta comprobada tras prueba gratuita por volumen) | ~$343.97 MXN/mes (tras IVA 16%, factura CFDI 4.0 sin comisión de tiendas) | Los comercios sí tienen margen económico directo para atraer clientes en el momento exacto en que necesitan aceite, frenos, cadena, bujía o llantas. La prueba gratuita por volumen elimina el riesgo percibido antes de pagar la primera cuota. |

## Aplicación de la ley de oferta y demanda a tres años

En una plataforma digital de dos lados, la ley de oferta y demanda se manifiesta mediante la relación entre la masa de motociclistas activos y el valor comercial de conectar esa demanda preventiva con talleres y refaccionarias, ajustando precios y alcance a lo largo de tres años sin penalizar a los primeros usuarios.

Durante el Año 1, mantener la versión base en $0 MXN maximiza la cantidad demandada en todo México desde el Mes 3 a través de Google Play Store y Apple App Store (diez meses activos en el primer año). Al mismo tiempo, ofrecer Itinera Pro ($49 MXN al mes) desde el primer día de lanzamiento captura de inmediato la disposición a pagar de usuarios con necesidades avanzadas en cualquier ciudad del país, sin esperar a consolidar una sola plaza. En el lado comercial de Xalapa, durante los primeros meses posteriores al lanzamiento la oferta de tráfico hacia talleres todavía está en construcción, por lo que se utiliza la prueba gratuita por volumen (primeros clientes comprobados sin costo) para demostrar resultados reales antes de cobrar la mensualidad de $399 MXN o el pago por venta comprobada a partir del Mes 6.

Durante el Año 2, al consolidar la base nacional de usuarios activos y la densidad de motociclistas en Xalapa, aumenta el valor percibido de las alertas contextuales para talleres y refaccionarias. El precio de $0 MXN de la versión base se respeta de forma permanente para conservar retención y recomendación boca a boca, mientras la mayor demanda permite consolidar las renovaciones comerciales en Xalapa y abrir un portal web de autoservicio para negocios en otras ciudades mexicanas que alcancen masa crítica de usuarios.

Durante el Año 3, con una base consolidada en múltiples plazas del país, la actualización de precios responde a tres criterios objetivos: ajuste anual moderado conforme a la inflación nacional, revisión de tarifas comerciales por ciudad según el volumen comprobado de canjes generados y evaluación de nuevas funciones de valor agregado (como soporte para automóviles si la demanda lo respalda), manteniendo fuera del alcance inicial segmentos complejos no validados como las micro-flotillas empresariales.

## Análisis de precios de la competencia y ventaja de valor

En tiendas móviles no existe un competidor directo enfocado en desgaste preventivo sin captura de gasolina ni promociones comprobables con talleres y refaccionarias locales en México, pero tres aplicaciones internacionales compiten de manera indirecta por la atención del motociclista.

| Competidor | Enfoque principal | Modelo y precios de referencia | Ventaja de precio y propuesta de valor de Itinera |
| :--- | :--- | :--- | :--- |
| Drivvo | Contabilidad de gastos vehiculares, cargas de combustible, rendimiento y flotas | Versión gratuita con anuncios intrusivos y registro obligatorio; planes anuales de pago en México alrededor de $174.90 a $499.90 MXN | Versión base gratuita ($0 MXN) sin anuncios de video ni banners (cero AdMob), sin registro obligatorio, sin capturar cargas de gasolina y funcional al 100% sin internet. |
| Fuelio | Registro de cargas de combustible, consumo, precios de gasolineras y exportación en CSV | Versión gratuita sin anuncios; complementos o planes opcionales de referencia entre $4.99 y $15.99 USD al año | En lugar de depender del registro en gasolineras, proyecta desgaste de cinco piezas críticas con confirmación semanal en un toque, opera con odómetro roto y diferencia cadena de banda CVT. |
| MotoLog / MotorApp | Bitácora vehicular detallada, historial por unidad y registro de rutas para gama media y alta | Plan gratuito limitado y suscripciones anuales de referencia entre $19.90 y $39.90 USD al año | Mantiene en $0 MXN todo lo necesario para una moto de 110 a 250 cc incluido el resumen exportable, y ofrece en Pro ($49 MXN/mes) silueta 2D interactiva y planeador de ahorro en español cotidiano. |

Aunque la suscripción anual equivalente de Itinera Pro ($588 MXN al año en pago mensual) se ubica ligeramente por encima de algunos planes anuales básicos de Drivvo, la propuesta de valor supera a la competencia por cuatro razones verificables: elimina la fricción diaria de anotar combustible, resuelve el problema real del odómetro descompuesto mediante proyección por doble criterio, integra descuentos locales verificables en talleres y refaccionarias justo cuando vence una pieza (con lo cual un solo descuento aprovechado al año puede compensar varios meses de suscripción) y conserva la versión base completamente gratuita y libre de publicidad invasiva.

## Previsión de ventas y escenarios financieros a tres años

La estimación comercial parte de indicadores oficiales verificados y reconoce la diferencia entre alcance nacional en tiendas digitales (para Itinera Pro) y cobertura local presencial inicial en Xalapa (para talleres y refaccionarias).

La capacidad de mercado nacional asciende a 10,547,500 motocicletas registradas en circulación en México al cierre de 2025 según el INEGI (664,867 en Veracruz, quinto lugar nacional). En Xalapa, ciudad piloto, el padrón oficial más reciente del CEIEG e INEGI contabiliza 23,159 motocicletas registradas (2021) y estimaciones de Movilidad Urbana del Ayuntamiento sitúan el parque circulante real cerca de 40,000 unidades. En el lado comercial, la consulta directa al DENUE del INEGI en el municipio de Xalapa arroja 213 unidades económicas relevantes: 88 talleres de reparación de motocicletas (SCIAN 811492) y 125 comercios al por menor de motocicletas y refacciones (SCIAN 468311). El potencial de mercado abarca tanto usuarios Android (74.11% nacional según StatCounter; 71.4% en el piloto) como usuarios iPhone (alrededor de 25% nacional; 28.6% en el piloto) al lanzarse de forma multiplataforma desde la versión 1.0.

La siguiente previsión de ventas a tres años corresponde a un pronóstico preliminar conservador (sujeto a calibración al concluir las encuestas ampliadas B2C y las entrevistas B2B en Xalapa), calculado con el ingreso neto real por unidad ($35.90 MXN mensuales por suscriptor Pro y $343.97 MXN mensuales por comercio aliado).

| Horizonte | Escenario | Promedio suscriptores Pro | Promedio comercios pagando | Ingreso neto anual estimado | Situación frente a costos fijos operativos |
| :--- | :--- | :---: | :---: | :---: | :--- |
| Año 1 (Meses 3 a 12 Pro; Meses 6 a 12 comercios) | Conservador | 100 | 8 | ~$55,162 MXN | Arranque financiado con capital de trabajo; prioridad en validar retención y canjes. |
| Año 1 (Meses 3 a 12 Pro; Meses 6 a 12 comercios) | Base | 180 (cierre ~350) | 14 (cierre ~20) | ~$98,329 MXN | Amortigua parcialmente el déficit inicial gracias a 10 meses activos en tiendas. |
| Año 1 (Meses 3 a 12 Pro; Meses 6 a 12 comercios) | Optimista | 300 | 22 | ~$160,671 MXN | Acelera caja en el segundo semestre y reduce requerimiento de capital de trabajo. |
| Año 2 (12 meses completos) | Conservador | 480 | 22 | ~$297,592 MXN | Exige operar en media jornada legal ($32,061/mes) mientras se alcanza equilibrio. |
| Año 2 (12 meses completos) | Base | 750 (cierre ~1,100) | 35 | ~$467,567 MXN | Cruza punto de equilibrio mensual ($46,434/mes) en el segundo semestre (~959 Pro + 35 comercios). |
| Año 2 (12 meses completos) | Optimista | 1,150 | 50 | ~$701,802 MXN | Flujo operativo positivo durante todo el año y recuperación acelerada del capital inicial. |
| Año 3 (12 meses completos) | Conservador | 1,100 | 50 | ~$680,262 MXN | Opera por encima del punto de equilibrio en tiempo completo sin contratar aún nuevas plazas. |
| Año 3 (12 meses completos) | Base | 1,800 (< 0.018% nacional) | 85 (autoservicio multi-ciudad) | ~$1,126,289 MXN | Cubre costo fijo anual ($557,208), 10% variable de difusión y habilita las 2 vacantes condicionadas. |
| Año 3 (12 meses completos) | Optimista | 2,800 | 140 | ~$1,784,110 MXN | Escalamiento rentable consolidado con margen para expansión de producto. |

Para contextualizar el esfuerzo de liquidez del arranque, en el escenario base de tiempo completo el costo fijo mensual es de $42,734 MXN durante la etapa preoperativa acotada (Meses 1 y 2: tres salarios mínimos CONASAMI 2026 con carga social de $35,934 MXN, apoyo de teletrabajo de $1,800 MXN, despacho contable de $3,500 MXN y $1,500 MXN de herramientas técnicas preoperativas) y de $46,434 MXN a partir del lanzamiento en el Mes 3 (sumando $2,500 MXN mensuales de infraestructura en nube, compilación CI macOS, dominio/correo corporativo, dos licencias comerciales de IA asistida y colchón cambiario, $200 MXN de provisión de tiendas y $2,500 MXN base de difusión, más una reinversión variable de 10% de los ingresos en crecimiento). Acortar la preoperativa de cuatro a dos meses reduce en cerca de $79,500 MXN el desembolso previo a ventas y habilita diez meses de cobranza en el Año 1. Los gastos iniciales únicos suman aproximadamente $12,500 MXN (constitución S.A.S. en línea sin costo notarial, asesoría única de estatutos y alta SAT/IMSS de $4,000 MXN, registro IMPI en dos clases en línea por ~$5,628 MXN, INDAUTOR por $367 MXN y licencias iniciales de tiendas por $25 USD y $99 USD). Como válvula de amortiguación financiera durante el Año 1, operar legalmente en media jornada conforme al Artículo 29, fracción III de la Ley del Seguro Social reduce la nómina a $21,561 MXN y el techo operativo a $32,061 MXN mensuales (bajando el equilibrio a cerca de 558 suscriptores Pro con 35 comercios), disminuyendo en aproximadamente $172,500 MXN el capital de trabajo necesario durante el primer año.

La previsión incorpora de forma explícita la tasa de abandono mensual (churn), un riesgo habitual en suscripciones móviles que en aplicaciones de consumo suele ubicarse entre 8% y 12% mensual (permanencia promedio de 8 a 12 meses). Para sostener y hacer crecer la base neta frente a ese desgaste, el modelo combina cuatro amortiguadores: la modalidad anual opcional de Itinera Pro ($449 MXN al año, ~$329 MXN netos adelantados por suscriptor) que asegura doce meses de retención y mejora la liquidez temprana; el anclaje en funciones recurrentes que pierden continuidad al cancelar (gestión simultánea de dos o más motos, historial con comprobantes y planeador quincenal); la estabilidad del lado comercial, donde cada taller o refaccionaria ($343.97 MXN netos mensuales) equivale a casi diez suscriptores Pro; y el ajuste automático del gasto variable de difusión (10% de los ingresos) junto con la válvula de media jornada legal ($32,061 MXN/mes) si la conversión resultara menor a la proyectada.

## Situaciones a controlar y gestión de riesgos

### Riesgos técnicos y de producto

El primer riesgo es sobredimensionar servidores antes de tener ingresos suficientes; se controla manteniendo la versión gratuita 100% en SQLite local (costo de servidor cero por usuario gratuito) y escalando la nube ligera únicamente con los suscriptores Pro que pagan su propia operación. El segundo riesgo es el abandono por cansancio al capturar datos o fallas del tablero físico; se mitiga con configuración en menos de 30 segundos, confirmación semanal de un toque, proyección por doble criterio (recorrido o tiempo calendario) y política estricta de cero publicidad invasiva (sin AdMob). El tercer riesgo es la concentración del desarrollo cotidiano en un solo desarrollador principal; se mitiga elevando la continuidad operativa a dos integrantes técnicos mediante Gerardo Abraham Barrón Gómez como respaldo técnico secundario (con formación en Ingeniería de Software, manejo de herramientas de IA asistida y acceso corporativo al repositorio Git, documentación técnica y cuentas de tiendas de la S.A.S. para contingencias), manteniendo el alcance acotado (silueta 2D vectorial ligera en lugar de 3D, sin micro-flotillas iniciales) y ejecutando pruebas QA fijas en teléfonos Android y iPhone reales antes de cada publicación.

### Riesgos comerciales y de modelo de negocio

El mayor riesgo comercial es intentar cobrar por el seguimiento básico de una sola moto o lanzar pruebas por calendario en talleres que terminen sin clientes reales. Se controla manteniendo gratuita la versión de una moto, activando Itinera Pro desde el Mes 3 solo para funciones de valor adicional y ofreciendo a talleres y refaccionarias una prueba gratuita por volumen validada mediante enlace web con código corto. Para evitar daño reputacional o responsabilidad mecánica, Itinera excluye reseñas, estrellas o certificaciones de talleres y etiqueta toda oferta de forma visible como promoción pagada, permitiendo desactivarla en ajustes. Asimismo, dado que la encuesta piloto reveló que la mitad de los motociclistas cambia su aceite por cuenta propia, la propuesta integra tanto talleres como refaccionarias para no perder la mitad de la demanda de consumibles.

### Riesgos operativos, financieros y de carga del equipo

Con tres cofundadores, abrir soporte abierto por WhatsApp para miles de usuarios gratuitos o intentar sostener una agenda de publicidad masiva colapsaría la operación. El soporte se controla mediante tres capas sin bots de pago ni nómina adicional: autoservicio en la app (preguntas frecuentes y videos cortos), correo o formulario asíncrono para usuarios gratuitos (respuesta en 24 a 48 horas hábiles) y WhatsApp Business gratuito con enlace privado reservado exclusivamente a comercios aliados e incidencias de suscriptores Pro (visible solo dentro del portal de comercios y en cuentas Pro, con etiquetas y redirección automática para contactos no registrados). El riesgo financiero de liquidez durante los primeros meses sin equilibrio operativo se mitiga mediante capital de trabajo inicial presupuestado, preoperativa ágil de dos meses, gasto escalonado (sin contrataciones en el Año 1) y la alternativa legal de arranque en media jornada durante el primer año ($32,061 MXN mensuales conforme al Artículo 29, fracción III de la Ley del Seguro Social). Asimismo, se identifica de forma explícita el riesgo operativo y presupuestal del esquema de teletrabajo ($600 MXN mensuales por socio, $1,800 MXN en total): aunque se ubica dentro del promedio corporativo en México bajo la NOM-037-STPS-2023 ($400 a $600 MXN mensuales por proporción laboral de luz e internet sin cruzar el umbral fiscal de simulación salarial), si en una etapa posterior o por criterio operativo se requiriera arrendar una oficina física pequeña en Xalapa ($3,600 a $8,000 MXN mensuales más servicios), el costo fijo mensual subiría entre $1,800 y $6,200 MXN adicionales, exigiendo entre 50 y 173 suscriptores Pro extra para mantener el equilibrio.

### Riesgos legales, fiscales y de privacidad

Constituir la empresa sin acompañamiento o descuidar obligaciones recurrentes genera multas ante el SAT o el IMSS. Se controla integrando desde el arranque la S.A.S. en línea con una asesoría única inicial ($4,000 MXN) para estatutos, e.firma, sellos digitales y registro patronal IMSS, respaldada por un despacho contable externo ($3,500 MXN mensuales) que atiende declaraciones mensuales ISR/IVA bajo RESICO-PM, timbrado de nómina, cuotas bimestrales IMSS e Infonavit y declaración anual. Los intangibles se protegen mediante registro de marca IMPI (Clases 9 y 42), registro de código en INDAUTOR y convenios internos de cesión de derechos, mientras que la privacidad cumple la LFPDPPP con almacenamiento local en la versión gratuita y cifrado TLS/HTTPS, AES-256 y borrado definitivo de cuenta (derechos ARCO) en Itinera Pro.

## Estrategia general y de crecimiento

Itinera compite mediante una estrategia de diferenciación enfocada en el segmento de motocicletas ligeras de 110 a 250 centímetros cúbicos en México. Frente a aplicaciones genéricas de contabilidad vehicular, su ventaja radica en la simplicidad cotidiana y el lenguaje mecánico práctico; frente a soluciones improvisadas en papel o memoria, ofrece prevención automatizada y respaldo organizado del historial.

Para crecer a nivel nacional con tres cofundadores sin inflar los costos fijos de mercadotecnia ni contratar una agencia externa en el Año 1, la adquisición opera sobre cuatro motores complementarios:

Primero, contenido orgánico de video corto en TikTok, Instagram Reels, Facebook Reels y YouTube Shorts enfocado en mecánica práctica para motociclistas y repartidores mexicanos (dos a tres videos semanales grabados y editados con celular por el área operativa bajo guiones definidos por Dirección Comercial, manteniendo al área de tecnología libre de carga de mercadotecnia).

Segundo, posicionamiento orgánico en búsquedas de tiendas digitales (ASO) incorporando un subtítulo descriptivo claro en Google Play y App Store (por ejemplo, Itinera: Mantenimiento de Moto) para captar descargas directas de usuarios que buscan control de aceite o mantenimiento, complementado con difusión en grupos de motociclistas y repartidores en Facebook y WhatsApp.

Tercero, bucle físico y recomendación boca a boca mediante dos activos propios: la marca discreta de Itinera en el resumen exportable gratuito cuando el motociclista comparte su historial o vende su unidad, y los carteles de mostrador con código QR instalados en talleres y refaccionarias aliados de Xalapa para que sus clientes descarguen la aplicación gratuita.

Cuarto, inversión pagada selectiva con techo controlado: una partida fija base de $2,500 MXN mensuales para cubrir material impreso piloto y el impulso pagado únicamente de videos orgánicos que ya demostraron alta respuesta, complementada conforme entran ingresos con una reinversión variable de 10% de las ventas destinada a campañas de instalación y colaboraciones puntuales con micro-creadores motociclistas en México (canales de nicho que aportan producción propia y audiencia afín sin abrir plazas fijas). A partir del Año 2 y Año 3, el crecimiento comercial escala fuera de Xalapa mediante un portal web de autoservicio para negocios en ciudades con masa crítica y, solo tras confirmar flujo positivo sostenido, se incorpora la vacante condicionada de Atención a Comercios y Marketing Digital.

## Estrategia de ventas, medios de venta y formas de pago

La estrategia comercial combina autoservicio digital a escala nacional para conductores con venta consultiva ligera para comercios locales, evitando costos de fuerza de ventas foránea.

Para los motociclistas en todo México, el medio de venta único son las tiendas oficiales Google Play Store y Apple App Store. El conductor descarga gratis la versión base, experimenta el valor del semáforo y la confirmación semanal sin fricción y puede activar Itinera Pro ($49 MXN al mes) directamente dentro de la aplicación mediante el sistema oficial de compras y suscripciones de Google Play o Apple App Store (con tarjeta de débito, crédito, saldo de tienda o facturación telefónica según cada plataforma). Ambas tiendas retienen la comisión reducida del 15% aplicable a pequeños desarrolladores y liquidan mensualmente el saldo neto en la cuenta bancaria corporativa de la S.A.S.

Para talleres y refaccionarias en Xalapa durante el segundo semestre del Año 1, la captación se realiza mediante visitas presenciales en mostrador lideradas por Dirección General usando la lista depurada del DENUE (213 unidades económicas). El argumento de cierre es la prueba gratuita por volumen: el negocio no paga nada por adelantado hasta comprobar en mostrador los primeros clientes reales validados con código corto desde un enlace web en su propio celular. Cada comercio aliado recibe además un kit físico de mostrador con código QR para descarga de la app gratuita, integrado por un portamenú de acrílico tamaño media carta ($45 a $60 MXN en compras por paquete en distribuidores nacionales) más un inserto impreso a color en cartulina gruesa ($15 a $20 MXN), con un costo unitario real de $65 a $80 MXN por negocio. Un lote piloto de 25 a 35 comercios en Xalapa representa entre $1,875 y $2,625 MXN totales, absorbidos dentro de la partida de difusión sin afectar la liquidez.

Una vez completado el cupo de prueba por volumen, el comercio elige entre la cuota mensual fija de $399 MXN o el pago por venta comprobada, liquidando mediante transferencia bancaria directa (SPEI) a la cuenta corporativa de la S.A.S. contra factura electrónica CFDI 4.0 emitida bajo RESICO-PM, sin comisión de tiendas digitales. Al expandirse en los Años 2 y 3 hacia otras ciudades mexicanas mediante el portal web de autoservicio, cada negocio registra su oferta en línea y descarga en PDF su cartel con código QR listo para imprimir localmente, eliminando costos de envío físico y viáticos foráneos.

## Glosario de términos económicos y comerciales

ASO (Optimización en Tiendas de Aplicaciones): Prácticas de título, subtítulo descriptivo y palabras clave en Google Play y App Store para aparecer en búsquedas orgánicas de usuarios sin pagar por cada clic.

CFDI 4.0: Comprobante Fiscal Digital por Internet en su versión vigente; formato oficial de factura electrónica exigido por el SAT en México.

Comisión reducida de tiendas (15%): Tarifa preferencial que Google Play y Apple App Store (Small Business Program) cobran sobre suscripciones digitales a empresas con ingresos anuales menores a un millón de dólares, en lugar de la comisión estándar del 30%.

DENUE: Directorio Estadístico Nacional de Unidades Económicas del INEGI, base oficial que registra talleres y refaccionarias por municipio y clave de actividad SCIAN.

Estrategia de precios basada en valor percibido: Fijación de tarifas determinada por el beneficio económico y práctico que percibe cada segmento de clientes, en lugar de depender únicamente del costo de producción.

Media jornada legal con piso mínimo IMSS: Esquema permitido por la Ley Federal del Trabajo (cuatro horas diarias con salario proporcional) que, conforme al Artículo 29, fracción III de la Ley del Seguro Social, cotiza ante el IMSS sobre la base mínima de un salario mínimo general diario.

Prueba gratuita por volumen: Modalidad comercial para talleres y refaccionarias donde los primeros clientes comprobados mediante código en mostrador no tienen costo; el cobro inicia únicamente tras demostrar resultados reales.

Punto de equilibrio operativo: Nivel mensual de suscripciones Pro y comercios aliados necesario para que los ingresos netos cubran exactamente la totalidad de los costos fijos mensuales de la empresa.

RESICO-PM: Régimen Simplificado de Confianza para Personas Morales del SAT, aplicable a sociedades constituidas por personas físicas con ingresos anuales menores a 35 millones de pesos.

S.A.S.: Sociedad por Acciones Simplificada, figura mercantil mexicana constituida en línea ante la Secretaría de Economía sin costo notarial.

SPEI: Sistema de Pagos Electrónicos Interbancarios del Banco de México, utilizado para recibir transferencias directas de talleres y refaccionarias sin comisión de tiendas de aplicaciones.

SQLite: Base de datos local integrada en el teléfono del usuario que permite ofrecer la versión gratuita sin gastos de servidores en la nube.

Tasa de abandono (churn): Porcentaje de suscriptores o comercios que cancelan su plan cada mes; en Itinera se contempla explícitamente entre 8% y 12% mensual en Pro y se amortigua mediante la opción anual de $449 MXN, el valor recurrente multimoto y los ingresos de comercios aliados.

## Referencias

Apple Inc. (2026). App Store Small Business Program (comisión reducida de 15%) y membresía Apple Developer Program ($99 USD anuales). https://developer.apple.com/app-store/small-business-program/

Cámara de Diputados del H. Congreso de la Unión. (2026). Ley General de Sociedades Mercantiles (S.A.S.), Ley Federal del Trabajo (Artículo 330-E), Ley del Seguro Social (Artículo 29, fracción III) y Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). https://www.diputados.gob.mx/LeyesBiblio/

Comisión Nacional de los Salarios Mínimos (CONASAMI). (2026). Salarios mínimos generales vigentes a partir del 1 de enero de 2026 ($315.04 MXN diarios). https://www.gob.mx/conasami

Comité Estatal de Información Estadística y Geográfica de Veracruz (CEIEG / SEFIPLAN). (2022–2026). Cuadernillos Municipales — Municipio de Xalapa. https://www.ceieg.veracruz.gob.mx/cuadernillos-municipales/

Drivvo — CTN Cardoso. (2026). Drivvo — Control de gastos de vehículos y planes en México. https://www.drivvo.com/es-MX/

Fuelio — Sygic. (2026). Fuelio: control de combustible y gastos vehiculares. https://fuel.io/

GesMexa. (2026). Cómo abrir una empresa en México (S.A.S.): costos de constitución, asesoría inicial y obligaciones fiscales continuas. https://gesmexa.com/blog/abrir-empresa-mexico-sas/

Google LLC. (2026). Google Play Console Help — Registro ($25 USD pago único) y tarifas de servicio (nivel de 15%). https://support.google.com/googleplay/android-developer

Instituto Mexicano de la Propiedad Industrial (IMPI). (2026). Marca en Línea y tarifas oficiales de registro de signos distintivos. https://www.gob.mx/impi

Instituto Nacional de Estadística y Geografía (INEGI). (2025). Vehículos de Motor Registrados en Circulación (VMRC) — Estadística anual Nacional y Veracruz. https://www.inegi.org.mx/programas/vehiculosmotor/

Instituto Nacional de Estadística y Geografía (INEGI). (2026). Directorio Estadístico Nacional de Unidades Económicas (DENUE) — Claves SCIAN 811492 y 468311, Municipio 30087 Xalapa, Veracruz. https://www.inegi.org.mx/app/mapa/denue/default.aspx

Instituto Nacional del Derecho de Autor (INDAUTOR). (2026). Registro Público del Derecho de Autor — Programas de computación (RPDA-01). https://www.indautor.gob.mx/

MotoLog / MotorApp. (2026). Aplicaciones de bitácora para motocicletas. https://www.motorapp.net/

Secretaría de Economía. (2026). Portal Tu Empresa — Constitución de Sociedad por Acciones Simplificada (S.A.S.). https://www.gob.mx/tuempresa

Servicio de Administración Tributaria (SAT). (2026). Régimen Simplificado de Confianza para Personas Morales (RESICO-PM) y facturación CFDI 4.0. https://www.sat.gob.mx/

StatCounter GlobalStats. (2026). Mobile Operating System Market Share Mexico. https://gs.statcounter.com/os-market-share/mobile/mexico
