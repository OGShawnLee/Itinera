# Estudio Técnico — Proyecto Itinera

Universidad Veracruzana, Licenciatura en Ingeniería de Software
Economía para la Toma de Decisiones — Proyecto Itinera
Xalapa, Veracruz, diciembre de 2026
Integrantes: Gerardo Abraham Barrón Gómez, Edgar Vázquez García y Alberto Villalba Figueroa

## Alcance técnico del proyecto

El estudio técnico determina si es operativa y tecnológicamente viable construir, publicar y sostener Itinera sin sobredimensionar la inversión inicial ni comprometer la calidad del servicio. Al tratarse de una microempresa de desarrollo de software móvil multiplataforma (una sola base de código que funciona en teléfonos Android y iPhone) y no de una planta manufacturera, los criterios clásicos de localización, espacio físico, recursos, cumplimiento legal y control operativo se adaptan a una operación digital remota con arranque comercial en Xalapa, Veracruz.

Este documento se alinea directamente con la estructura organizacional y el estudio de mercado del proyecto. El primer año se divide en una etapa preoperativa ágil de dos meses (Meses 1 y 2), acelerada por el prototipo interactivo ya construido y herramientas de inteligencia artificial asistida para desarrollo, durante la cual se completan en paralelo las encuestas, la constitución de la sociedad, los trámites de tiendas y la versión 1.0; seguida del lanzamiento simultáneo en Google Play Store y Apple App Store a partir del Mes 3. Desde el primer día de publicación están activos tanto la versión gratuita (almacenamiento local en el teléfono para impulsar adopción) como la suscripción mensual Itinera Pro ($49 MXN al mes) en todo México, incorporando a partir del segundo trimestre los primeros talleres y refaccionarias piloto en Xalapa con prueba gratuita por volumen.

## Localización geográfica y justificación

### Macrolocalización

En un producto de software distribuido mediante tiendas digitales, el costo marginal de transporte físico hacia usuarios de cualquier estado del país es igual a cero, por lo que no resulta aplicable el método cuantitativo de transporte (Vogel). La elección de la sede operativa y ciudad piloto se sustentó en el Método Cualitativo por Puntos en una escala de 1 a 10, ponderando cinco factores verificables: proximidad al equipo fundador y a la comunidad de la Universidad Veracruzana (0.30), costo operativo de arranque y viáticos de campo (0.25), densidad accesible de talleres y refaccionarias para entrevistas y acuerdos presenciales (0.20), conectividad de banda ancha y cobertura móvil (0.15) y condiciones urbanas de desgaste real para validar la aplicación (0.10).

| Criterio de evaluación | Peso | Xalapa (Calif.) | Xalapa (Pond.) | Puerto de Veracruz (Calif.) | Puerto de Veracruz (Pond.) | Ciudad de México (Calif.) | Ciudad de México (Pond.) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Proximidad al equipo fundador y red inicial UV | 0.30 | 10 | 3.00 | 6 | 1.80 | 4 | 1.20 |
| Costo operativo de arranque y viáticos de campo | 0.25 | 9 | 2.25 | 8 | 2.00 | 4 | 1.00 |
| Acceso presencial a talleres y refaccionarias | 0.20 | 9 | 1.80 | 8 | 1.60 | 9 | 1.80 |
| Conectividad de banda ancha y cobertura móvil | 0.15 | 8 | 1.20 | 8 | 1.20 | 10 | 1.50 |
| Condiciones urbanas de desgaste y prueba en campo | 0.10 | 9 | 0.90 | 7 | 0.70 | 8 | 0.80 |
| Total ponderado | 1.00 | — | 9.15 | — | 7.30 | — | 6.30 |

Aunque la Ciudad de México supera a Xalapa en conectividad general e iguala la disponibilidad comercial, Xalapa obtiene el puntaje más alto (9.15 frente a 7.30 del Puerto de Veracruz y 6.30 de la Ciudad de México) por tres razones concretas. Concentra a los tres cofundadores y su red inmediata en la Universidad Veracruzana sin gastos de traslado foráneo; dispone de un universo verificado de 213 unidades económicas locales en el Directorio Estadístico Nacional de Unidades Económicas (DENUE) del INEGI (88 talleres de reparación de motocicletas y 125 establecimientos de venta de motocicletas y refacciones) junto con alrededor de 40,000 motocicletas circulantes estimadas en la ciudad; y presenta una topografía de pendientes pronunciadas y tráfico denso que exige de manera constante a frenos, transmisión y aceite en motocicletas de 110 a 250 centímetros cúbicos.

### Microlocalización

La sociedad fija su domicilio administrativo en Xalapa, Veracruz, operando bajo modalidad de trabajo remoto sin arrendamiento de local comercial ni oficina abierta al público. Rentar una oficina privada pequeña en Xalapa representa entre $3,600 y $8,000 MXN mensuales (en modalidad de espacio compartido o local independiente, más depósitos y mobiliario), lo que presionaría innecesariamente la liquidez inicial de un servicio digital. En sustitución de esa renta, la empresa cubre un apoyo proporcional mensual de electricidad e internet en el domicilio de cada socio ($600 MXN por integrante, equivalentes a $1,800 MXN mensuales en total) en cumplimiento del Artículo 330-E, fracción III de la Ley Federal del Trabajo y la NOM-037-STPS-2023 sobre teletrabajo. La operación remota se complementa con recorridos presenciales en corredores urbanos de Xalapa y espacios académicos de la Universidad Veracruzana para aplicar encuestas, visitar talleres y validar acuerdos comerciales piloto.

## Especificaciones del espacio de trabajo y distribución operativa

Debido a que Itinera no almacena mercancía física ni atiende clientes en ventanilla, el proyecto no requiere planos arquitectónicos de una planta ni adecuaciones de obra civil. En su lugar, la distribución operativa se estructura en tres estaciones domésticas de trabajo conectadas mediante herramientas colaborativas en la nube y un componente de trabajo presencial en campo dentro de Xalapa. Cada estación debe cumplir requisitos técnicos mínimos de ergonomía, iluminación, conectividad y protección eléctrica conforme a los lineamientos de seguridad y salud de la NOM-037-STPS-2023.

| Estación o nodo operativo | Área y responsable | Requisitos de espacio y mobiliario | Equipamiento e infraestructura mínima |
| :--- | :--- | :--- | :--- |
| Estación 1 — Gestión y operación comercial | Dirección General, Producto y Relación Comercial (Gerardo Abraham Barrón Gómez) | Escritorio con superficie libre mínima de 1.20 por 0.60 metros, silla ergonómica y espacio ventilado con iluminación adecuada para videollamadas. | Computadora portátil personal, teléfono móvil, internet doméstico de banda ancha igual o superior a 50 Mbps y regulador o supresor de picos eléctrico. |
| Estación 2 — Ingeniería y publicación móvil | Dirección de Tecnología e Implementación (Edgar Vázquez García) | Escritorio ergonómico con espacio para equipo principal y dispositivos de prueba conectados por cable, iluminación sin reflejos y respaldo de energía básico. | Computadora portátil de desarrollo, teléfonos Android e iOS reales para pruebas físicas, internet igual o superior a 50 Mbps para compilar y subir versiones, y regulador eléctrico. |
| Estación 3 — Calidad y soporte acotado | Aseguramiento de Calidad, Pruebas en Campo y Soporte (Alberto Villalba Figueroa) | Escritorio doméstico ergonómico con espacio ordenado para pruebas en dispositivo y registro de incidencias. | Computadora portátil personal, teléfonos de prueba Android e iOS, internet doméstico igual o superior a 50 Mbps y regulador eléctrico. |
| Nodos de campo en Xalapa | Equipo fundador en actividades presenciales | No requieren inmueble propio; operan en corredores de talleres y refaccionarias de Xalapa y espacios de la Universidad Veracruzana. | Teléfonos móviles con el prototipo o versión beta instalada, encuestas digitales o impresas y carteles con código QR para talleres piloto. |

## Recursos técnicos para el arranque, desarrollo y operación del servicio

Para mantener coherencia directa con el estudio organizacional y el estudio financiero, los recursos necesarios se separan entre los elementos requeridos durante la etapa preoperativa de arranque (Meses 1 y 2) y los recursos recurrentes que sostienen la producción continua y la operación comercial una vez publicada la aplicación en tiendas (a partir del Mes 3).

### Recursos de arranque en etapa preoperativa (Meses 1 y 2)

Durante los primeros dos meses el equipo aprovecha hardware propio ya disponible para evitar compras innecesarias, ejecuta en paralelo los trámites legales, fiscales y de tiendas (S.A.S., cita de e.firma ante el SAT, cuenta bancaria empresarial, D-U-N-S e IMPI/INDAUTOR), cierra las encuestas B2C y B2B y construye la versión 1.0 lista para cobrar suscripciones Pro desde su lanzamiento, apoyándose en el prototipo existente y en herramientas comerciales de IA asistida para desarrollo.

| Categoría | Recurso requerido | Cantidad o alcance | Costo estimado en etapa preoperativa |
| :--- | :--- | :--- | :--- |
| Hardware existente | Computadoras portátiles personales y teléfonos Android e iOS de prueba | 3 laptops y dispositivos móviles propios | $0 MXN adicionales (activos propios de los socios) |
| Software base y herramientas preop | Entorno multiplataforma, SQLite, Git, entorno de pruebas en nube, compilación CI macOS, dominio y licencias comerciales de IA asistida | Entorno completo de construcción y pruebas | $1,500 MXN/mes en Meses 1 y 2 (repositorios Git y telemetría de fallos en capa gratuita) |
| Constitución legal | Creación de la Sociedad por Acciones Simplificada (S.A.S.) en línea, alta SAT, sellos digitales CSD y registro patronal IMSS | 1 sociedad constituida con asesoría única | $0 MXN en gastos notariales más $4,000 MXN de asesoría única de estatutos y alta fiscal/IMSS |
| Propiedad intelectual | Registro de marca Itinera ante el IMPI en línea (Clases 9 y 42) y obra de programa de computación ante INDAUTOR | 2 clases de marca y 1 registro de código | ~$5,628 MXN ante IMPI (con 10% descuento en línea) y $367 MXN ante INDAUTOR |
| Tiendas digitales | Cuenta corporativa en Google Play Console y membresía inicial de Apple Developer Program con número D-U-N-S gratuito | 2 tiendas oficiales (Android e iOS) | $25 USD pago único (Google Play) y $99 USD anuales (Apple Developer) |
| Talento, teletrabajo y contabilidad | Nómina base de 3 socios a salario mínimo CONASAMI 2026 con carga patronal (25%), apoyo de luz e internet y despacho contable (timbrado de nómina, declaraciones mensuales y cuotas IMSS bimestrales) | 3 plazas de tiempo completo más despacho externo | $35,934 MXN/mes de nómina, $1,800 MXN/mes de teletrabajo y $3,500 MXN/mes de contabilidad ($42,734 MXN/mes sumando herramientas preop) |

### Recursos para producción continua y operación comercial (a partir del Mes 3)

Al salir a Google Play Store y Apple App Store al inicio del Mes 3 operan los recursos completos de nube, compilación remota, correo corporativo, licencias comerciales de IA y difusión acotada. En conjunto con la nómina, el apoyo de teletrabajo y el despacho contable, la estructura fija mensual de operación asciende a $46,434 MXN al mes, sin abrir nuevas vacantes laborales durante el primer año.

| Categoría | Recurso operativo y función técnica | Presupuesto mensual operativo (Mes 3 en adelante) |
| :--- | :--- | :--- |
| Talento humano base | Tres cofundadores en sus áreas (Dirección General/Comercial, Tecnología e Implementación, y QA/Campo/Soporte) con carga patronal incluida. | $35,934 MXN/mes |
| Operación remota | Apoyo proporcional de electricidad e internet en las tres estaciones de teletrabajo (Art. 330-E LFT y NOM-037-STPS-2023; sujeto a riesgo operativo si se exigiera oficina física). | $1,800 MXN/mes |
| Operación fiscal externa | Despacho contable por honorarios para declaraciones mensuales ISR/IVA bajo RESICO-PM, contabilidad electrónica, timbrado de 3 nóminas, cuotas bimestrales IMSS e Infonavit y emisión CFDI 4.0. | $3,500 MXN/mes |
| Infraestructura en nube, CI, IA y gastos de campo | Desglose real: base de datos y almacenamiento de fotos Pro más portal de comercios (~$500 MXN, tipo Supabase Pro), compilación CI macOS para iOS (~$400 MXN), dominio y correo corporativo (~$200 MXN), dos licencias comerciales de IA asistida (~$800 MXN), provisión de tiendas ($200 MXN), papelería e impresión de campo ($150 MXN), traslados locales en Xalapa para encuestas y talleres ($350 MXN) y colchón cambiario (~$100 MXN). Git, notificaciones locales y Crashlytics en $0 MXN. | $2,700 MXN/mes |
| Difusión y material piloto | Presupuesto fijo base para reposición de carteles QR en Xalapa e impulso a videos orgánicos ganadores, complementado desde la generación de ingresos con una reinversión variable de 10% de las ventas en pauta y micro-creadores motociclistas (sin abrir nómina de marketing en Año 1). | $2,500 MXN/mes fijos (+ 10% variable de ingresos) |
| Total operativo mensual | Suma de recursos fijos mensuales en Año 1 (Mes 3 en adelante): $46,434 MXN/mes en jornada completa de referencia, o $32,061 MXN/mes en el esquema recomendado de media jornada legal (Art. 29 LSS). Años 2 y 3 incorporan inflación (+6% nómina, +4% gastos) y 1 plaza nueva en Jul–Dic del Año 3. | $32,061 MXN/mes (M.J. Año 1) / $46,434 MXN/mes (T.C.) |

Las dos vacantes operativas previstas para el crecimiento (un desarrollador móvil de apoyo y un perfil de atención a comercios y marketing digital) permanecen en $0 MXN durante el primer año y solo se activan en los Años 2 o 3 cuando los ingresos superen de manera sostenida el punto de equilibrio operativo. Asimismo, el plan contempla como alternativa de amortiguación en el Año 1 operar en media jornada legal (cuatro horas diarias por socio, 60 horas semanales combinadas suficientes para sostener la aplicación acotada a cinco consumibles, la atención en campo y el contenido orgánico corto). Respetando el Artículo 29, fracción III de la Ley del Seguro Social (salario proporcional de medio tiempo más cotización patronal IMSS calculada sobre el piso de un salario mínimo diario), la nómina legal baja de $35,934 a $21,561 MXN al mes y el techo operativo mensual del primer año desciende a $32,061 MXN, pasando a tiempo completo en el Año 2.

## Especificaciones legales y normativas para la producción y operación

Para desarrollar, distribuir y cobrar legalmente la aplicación en México sin exponer a la sociedad a sanciones fiscales, rechazos en tiendas o disputas de autoría, la operación técnica incorpora cinco bloques normativos.

En materia societaria y fiscal, la constitución como Sociedad por Acciones Simplificada (S.A.S.) conforme a la Ley General de Sociedades Mercantiles y el alta ante el Servicio de Administración Tributaria (SAT) en el Régimen Simplificado de Confianza para Personas Morales (RESICO-PM, para ingresos menores a 35 millones de pesos anuales) son requisitos indispensables para abrir cuenta bancaria empresarial, recibir liquidaciones de las tiendas digitales y emitir facturas CFDI 4.0 a talleres y refaccionarias aliadas.

En propiedad intelectual y licenciamiento de software, la empresa resguarda el nombre y logotipo ante el Instituto Mexicano de la Propiedad Industrial (IMPI) en las Clases 9 (software descargable) y 42 (servicios tecnológicos) y deposita el código fuente ante el Instituto Nacional del Derecho de Autor (INDAUTOR). Adicionalmente, el área de tecnología mantiene un inventario de las librerías de código abierto utilizadas en la aplicación para asegurar que todas cuenten con licencias compatibles con explotación comercial, respaldado por convenios internos de cesión de derechos patrimoniales firmados por los tres cofundadores.

En protección de datos personales, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), la arquitectura aplica el principio de privacidad desde el diseño. La versión gratuita guarda la bitácora y fotografías exclusivamente dentro de SQLite (base de datos local alojada en la memoria del teléfono), de modo que no recolecta datos personales en servidores externos ni exige crear cuenta. Para usuarios de Itinera Pro que activan respaldo en la nube, el sistema exige consentimiento expreso mediante Aviso de Privacidad visible, protege las comunicaciones con cifrado en tránsito (TLS/HTTPS) y cifrado en reposo (AES-256), y ofrece un mecanismo directo para descargar o borrar definitivamente la cuenta en ejercicio de los derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO).

En materia laboral de teletrabajo, la dotación de apoyo proporcional para luz e internet y la verificación periódica de condiciones ergonómicas y eléctricas en las tres estaciones domésticas cumplen con el Artículo 330-E de la Ley Federal del Trabajo y la NOM-037-STPS-2023.

Finalmente, la distribución comercial exige acatar los lineamientos técnicos de ambas tiendas digitales. Google Play Store solicita verificación fiscal corporativa, empaquetado firmado en formato Android App Bundle (.aab), actualización al nivel de sistema objetivo vigente y llenado exacto de la declaración de Seguridad de Datos. Apple App Store exige número D-U-N-S corporativo, compilación firmada en entorno macOS (resuelta mediante integración continua en la nube) y uso obligatorio de su sistema de compras dentro de la aplicación para suscripciones digitales. Ambas plataformas ofrecen un nivel de comisión reducida del 15% para desarrolladores con ingresos menores a un millón de dólares anuales, sujeto a registro formal en sus respectivos programas.

## Requisitos técnicos para la operación administrativa, comercial y financiera

### Arquitectura funcional y proceso de prestación del servicio

La encuesta piloto realizada en Xalapa y su zona conurbada (14 motociclistas reales externos en esta fase inicial) mostró que 28.6% utiliza iPhone y 71.4% Android, proporción consistente con los datos nacionales de StatCounter (cerca de 25% iOS y 74.11% Android en México). Por ello la aplicación se construye con una sola base de código multiplataforma orientada a ambos sistemas desde la versión 1.0, evitando duplicar el esfuerzo de programación.

El núcleo del servicio reside en SQLite local para la versión gratuita, donde se almacenan el perfil de la motocicleta (plantillas base para trabajo, urbana o motoneta de 110 a 250 centímetros cúbicos, con variante de cadena o banda de motoneta CVT y opción editable para otras cilindradas), cinco consumibles críticos (aceite de motor, cadena o banda, frenos, bujía y llantas), el historial con fotografía local opcional y el resumen exportable gratuito. El motor local aplica dos reglas matemáticas simples: una proyección adaptativa de recorrido definida como Km proyectado(t) = Km base + (Tasa diaria × días transcurridos), calibrada con una confirmación semanal en un solo toque sin pedir kilómetros; y una regla dual por lo que ocurra primero, expresada como Fecha de alerta = mín(tiempo por recorrido, tiempo calendario). El semáforo muestra Verde por debajo de 80% de desgaste, Amarillo entre 80% y 99% para anticipar presupuesto, y Rojo a partir de 100%.

El siguiente flujo adapta la simbología estándar de procesos ASME (Operación, Inspección, Almacenamiento, Demora controlada y Transporte) para describir el ciclo completo de prestación del servicio dentro de la aplicación, sustituyendo la pérdida de recibos o el olvido por interacciones breves y medibles.

| Paso del proceso | Tipo ASME | Descripción técnica de la actividad | Tiempo objetivo |
| :--- | :--- | :--- | :--- |
| Configuración inicial | Operación y Almacenamiento | El usuario selecciona tipo de motocicleta, transmisión y rutina cotidiana de uso; los datos se guardan en SQLite local sin requerir cuenta. | Menor a 30 segundos |
| Proyección y confirmación semanal | Operación combinada | La aplicación actualiza la estimación en segundo plano y solicita un toque semanal indicando si se rodó menos, igual o más de lo habitual. | Menor a 5 segundos |
| Evaluación de desgaste | Inspección | El motor local compara el desgaste proyectado por recorrido y por tiempo calendario frente a los umbrales del semáforo (Verde, Amarillo o Rojo). | Automático en dispositivo |
| Alerta preventiva y planeación | Operación y Demora controlada | Al entrar una pieza en Amarillo o Rojo se emite una notificación local; el usuario planifica su gasto o consulta un descuento contextual disponible si tiene las promociones activas. | Ventana preventiva de varios días |
| Registro de mantenimiento | Operación y Almacenamiento | Al realizar el servicio en taller o por cuenta propia, el usuario captura el cambio, el costo y una fotografía opcional del comprobante. | Menor a 15 segundos |
| Exportación y respaldo | Transporte y Almacenamiento | En versión gratuita se genera un resumen legible exportable en el teléfono; en Itinera Pro el historial y las fotos se respaldan automáticamente en la nube. | Menor a 5 segundos |

Desde el Mes 3 la suscripción Itinera Pro ($49 MXN al mes o $449 MXN en pago anual opcional) habilita en la misma aplicación cuatro capacidades técnicas adicionales: administración de dos o más motocicletas en una sola cuenta, sincronización y respaldo en la nube con fotografías, una silueta visual interactiva en dos dimensiones (gráfico vectorial ligero, sin el peso de modelos tridimensionales) que ilumina las cinco zonas de la motocicleta según su semáforo, y un planeador de ahorro preventivo que calcula cuánto apartar por semana o quincena para el próximo servicio.

Por el lado comercial, el módulo de promociones locales conecta a talleres y refaccionarias con motociclistas de su ciudad únicamente cuando una pieza entra en Amarillo o Rojo. La aplicación genera un código corto único para la oferta y el encargado del negocio lo valida abriendo un enlace web sencillo desde su propio teléfono celular, sin instalar programas ni comprar equipo de cómputo. Este mecanismo permite contabilizar clientes comprobados durante la prueba gratuita por volumen y operar de forma transparente sin publicidad invasiva ni anuncios de video (como AdMob), además de entregar un cartel impreso con código QR para descargar la aplicación gratuita en el mostrador del comercio.

### Infraestructura administrativa, financiera y de soporte

Además de la aplicación móvil, la operatividad diaria de la empresa exige cuatro procesos técnicos administrativos y financieros bien definidos desde el lanzamiento en el Mes 3.

Para la gestión financiera y cobranza, la sociedad mantiene una cuenta bancaria corporativa vinculada a la S.A.S. donde se reciben las liquidaciones mensuales de Google Play y Apple App Store por suscripciones Itinera Pro, así como las transferencias directas de los comercios aliados. El área administrativa concilia mensualmente los ingresos netos de ambas fuentes: en suscripciones Pro ($49 MXN con IVA) se descuenta el IVA y la comisión reducida del 15% de las tiendas (rendimiento neto aproximado de $35.90 MXN por suscriptor); en comercios aliados ($399 MXN con IVA tras completar la prueba por volumen) no existe comisión de tiendas y se emite factura CFDI 4.0 con el despacho contable (rendimiento neto aproximado de $343.97 MXN por comercio).

Para el control administrativo y comercial, Dirección General lleva un registro centralizado de presupuestos mensuales frente al techo operativo de $46,434 MXN, altas y renovaciones de talleres piloto en Xalapa, evidencias de códigos canjeados y calendario de obligaciones fiscales y de seguridad social con el contador externo (declaraciones mensuales de ISR, IVA y contabilidad electrónica, cuotas bimestrales de IMSS e Infonavit, declaración anual y renovación de e.firma cada cuatro años).

Para la atención a usuarios y cumplimiento ARCO sin saturar a un equipo de tres personas ni contratar bots de pago, el soporte opera en tres capas. Primero, autoservicio dentro de la aplicación mediante preguntas frecuentes breves y videos cortos para resolver la mayoría de dudas comunes. Segundo, correo electrónico o formulario asíncrono dentro de la aplicación para usuarios gratuitos (atendido en bloque por el área operativa en horario definido, con respuesta en 24 a 48 horas hábiles). Tercero, un canal en WhatsApp Business gratuito con mensaje automático de bienvenida, respuestas rápidas y horario laboral fijo reservado exclusivamente a talleres aliados e incidencias de suscriptores Pro: el número no se publica en las tiendas digitales ni en la versión gratuita, sino que solo se entrega mediante enlace privado dentro del portal web de comercios y en la sección de cuenta activa Pro (prellenando el identificador del negocio o folio de cuenta, usando etiquetas para comercios registrados y redirigiendo automáticamente al formulario a cualquier contacto externo). Toda incidencia técnica se canaliza a ingeniería y cualquier solicitud de derechos ARCO queda registrada de forma trazable.

## Requisitos adicionales de resiliencia, calidad y escalamiento

El diseño técnico incorpora cuatro salvaguardas operativas adaptadas al uso real de motocicletas en México. Primero, la versión gratuita opera al 100% sin conexión a internet para registrar servicios, consultar el semáforo y responder la confirmación semanal sin consumir datos móviles. Segundo, cada consumible se evalúa mediante un cálculo de doble criterio que combina dos relojes simultáneos: los kilómetros proyectados según la rutina del usuario y el tiempo calendario transcurrido, tomando siempre el límite que venza primero; así, si un repartidor rueda todo el día la aplicación le avisa por desgaste de recorrido, mientras que si alguien usa poco la motocicleta le avisa por tiempo calendario, recalibrando la proyección con un toque semanal sin depender del odómetro físico cuando este se encuentra descompuesto. Tercero, la exportación gratuita del resumen del historial garantiza que el motociclista conserve su información sin quedar atrapado por muros de pago. Cuarto, la política estricta de cero publicidad invasiva protege la rapidez de apertura en menos de tres segundos y evita que el usuario abandone la aplicación por anuncios molestos.

En aseguramiento de calidad y continuidad técnica, ninguna actualización se publica en tiendas sin superar previamente una lista fija de verificación ejecutada por el área de QA en teléfonos Android y iPhone reales, comprobando apertura sin red, alertas con odómetro roto, flujos de cobro Pro y validación de códigos de talleres. El código fuente se respalda de forma continua en un repositorio Git con documentación técnica de arquitectura y despliegue, y la aplicación integra un reporte anónimo y ligero de cierres inesperados para detectar errores técnicos en teléfonos de gama diversa sin recopilar datos personales. Para eliminar el riesgo de dependencia de una sola persona, Gerardo Abraham Barrón Gómez funge como respaldo técnico secundario de continuidad con acceso corporativo al repositorio Git, credenciales de nube y cuentas de tiendas de la S.A.S., garantizando atención a fallos críticos o continuidad de entregas si el desarrollador principal se ausenta temporalmente, mientras Alberto Villalba Figueroa permanece acotado a QA, pruebas en campo y soporte.

En cuanto a capacidad y escalamiento durante los primeros tres años, la arquitectura evita cuellos de botella prematuros. Al ejecutar la versión gratuita en SQLite dentro de cada teléfono, el costo marginal por usuario gratuito adicional es prácticamente nulo. El consumo de servidor en la nube crece únicamente en proporción a los suscriptores Pro de pago y a las validaciones de códigos de comercios, por lo que la infraestructura se financia con el propio ingreso que genera. Durante el Año 2 y Año 3, una vez consolidada la tracción en Xalapa y alcanzado el punto de equilibrio operativo, se habilita un portal web de autoservicio para registrar talleres y refaccionarias en otras ciudades mexicanas con suficiente masa de usuarios activos, manteniendo fuera del alcance inicial tanto las micro-flotillas comerciales como el soporte a automóviles hasta comprobar demanda y capacidad operativa.

## Glosario de términos técnicos y normativos

AES-256: Estándar de cifrado avanzado que protege los archivos y datos guardados en servidores en la nube para que sean ilegibles ante accesos no autorizados.

Android App Bundle (.aab): Formato oficial de empaquetado exigido por Google Play para publicar aplicaciones Android de forma optimizada según el modelo de cada teléfono.

ARCO: Derechos de Acceso, Rectificación, Cancelación y Oposición que otorga la legislación mexicana para que los usuarios controlen o soliciten la eliminación de sus datos personales.

ASME: Estándar de clasificación de actividades de un proceso (Operación, Inspección, Almacenamiento, Demora y Transporte) utilizado en ingeniería para analizar y simplificar flujos de trabajo.

CFDI 4.0: Comprobante Fiscal Digital por Internet en su versión vigente; formato oficial de factura electrónica exigido por el SAT en México.

CVT (transmisión variable continua): Sistema de transmisión automática por banda común en motonetas, cuyo mantenimiento difiere del kit de cadena y piñones de las motocicletas estándar.

DENUE: Directorio Estadístico Nacional de Unidades Económicas del INEGI, registro oficial de negocios activos en México clasificados por actividad económica y municipio.

D-U-N-S: Identificador internacional de nueve dígitos emitido por Dun & Bradstreet para verificar la existencia legal de una empresa ante Apple App Store; su trámite mediante Apple es gratuito.

Git: Herramienta de control de versiones que guarda el historial completo de cambios del código de programación y permite respaldar y coordinar el desarrollo sin perder trabajo.

Integración continua (CI) en la nube: Servicio automatizado que compila y empaqueta la aplicación en servidores remotos (incluyendo equipos macOS para iOS), evitando comprar computadoras Apple especializadas en el arranque.

LFPDPPP: Ley Federal de Protección de Datos Personales en Posesión de los Particulares, marco jurídico mexicano que regula la privacidad de usuarios en empresas privadas.

NOM-037-STPS-2023: Norma Oficial Mexicana de la Secretaría del Trabajo y Previsión Social sobre teletrabajo; regula las condiciones de ergonomía, seguridad eléctrica y apoyo proporcional de luz e internet junto con el Artículo 330-E de la Ley Federal del Trabajo.

RESICO-PM: Régimen Simplificado de Confianza para Personas Morales del SAT, esquema fiscal aplicable a sociedades integradas por personas físicas con ingresos menores a 35 millones de pesos anuales.

S.A.S.: Sociedad por Acciones Simplificada, figura mercantil mexicana que se constituye en línea ante la Secretaría de Economía sin costo notarial.

SQLite: Base de datos ligera integrada dentro de la memoria del teléfono del usuario. Permite que la versión gratuita funcione sin internet y sin generar gastos de servidores.

TLS/HTTPS: Protocolo de cifrado en tránsito que protege la información enviada entre el teléfono del usuario y los servidores en la nube del plan Pro.

## Referencias

Apple Inc. (2026). How Membership Works — Apple Developer Program ($99 USD anuales). https://developer.apple.com/programs/how-it-works/

Apple Inc. (2026). D-U-N-S Number — Apple Developer Support. https://developer.apple.com/support/D-U-N-S/

Apple Inc. (2026). App Store Small Business Program (comisión reducida de 15%). https://developer.apple.com/app-store/small-business-program/

Baca Urbina, G. (2013). Evaluación de proyectos (7.ª ed.). McGraw-Hill Education.

Cámara de Diputados del H. Congreso de la Unión. (2026). Ley General de Sociedades Mercantiles (S.A.S.), Ley Federal del Trabajo (Artículo 330-E sobre teletrabajo), Ley del Seguro Social (Artículo 29, fracción III sobre jornada reducida) y Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). https://www.diputados.gob.mx/LeyesBiblio/

Comisión Nacional de los Salarios Mínimos (CONASAMI). (2026). Salarios mínimos generales vigentes a partir del 1 de enero de 2026 ($315.04 MXN diarios). https://www.gob.mx/conasami

GesMexa. (2026). Cómo abrir una empresa en México (S.A.S.): costos de constitución, asesoría inicial y obligaciones fiscales continuas. https://gesmexa.com/blog/abrir-empresa-mexico-sas/

Google LLC. (2026). Google Play Console Help — Registro de cuenta de desarrollador ($25 USD pago único) y tarifas de servicio (nivel de 15%). https://support.google.com/googleplay/android-developer

Instituto Mexicano de la Propiedad Industrial (IMPI). (2026). Marca en Línea y tarifas oficiales de registro de signos distintivos. https://www.gob.mx/impi

Instituto Nacional de Estadística y Geografía (INEGI). (2026). Directorio Estadístico Nacional de Unidades Económicas (DENUE) — Consulta de talleres y comercio de motocicletas en Xalapa (SCIAN 811492 y 468311). https://www.inegi.org.mx/app/mapa/denue/default.aspx

Instituto Nacional del Derecho de Autor (INDAUTOR). (2026). Registro Público del Derecho de Autor — Programas de computación (formato RPDA-01 y tarifas conforme a la Ley Federal de Derechos). https://www.indautor.gob.mx/

Secretaría de Economía. (2026). Portal Tu Empresa — Constitución de Sociedad por Acciones Simplificada (S.A.S.). https://www.gob.mx/tuempresa

Secretaría del Trabajo y Previsión Social (STPS). (2023). Norma Oficial Mexicana NOM-037-STPS-2023, Teletrabajo — Condiciones de seguridad y salud en el trabajo. Diario Oficial de la Federación. https://www.dof.gob.mx/

Servicio de Administración Tributaria (SAT). (2026). Régimen Simplificado de Confianza para Personas Morales (RESICO-PM) y facturación CFDI 4.0. https://www.sat.gob.mx/

StatCounter GlobalStats. (2026). Mobile Operating System Market Share Mexico. https://gs.statcounter.com/os-market-share/mobile/mexico
