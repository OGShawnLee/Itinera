# Estudio Organizacional — Proyecto Itinera

Universidad Veracruzana, Licenciatura en Ingeniería de Software
Economía para la Toma de Decisiones — Proyecto Itinera
Xalapa, Veracruz, diciembre de 2026
Integrantes: Gerardo Abraham Barrón Gómez, Edgar Vázquez García y Alberto Villalba Figueroa

## La empresa

### Clasificación y perfil organizacional

Conforme al Acuerdo de Estratificación de las Micro, Pequeñas y Medianas Empresas emitido por la Secretaría de Economía en el Diario Oficial de la Federación, Itinera se clasifica por su tamaño como una microempresa (hasta 10 trabajadores y ventas anuales de hasta 4 millones de pesos; inicia con tres socios fundadores). Por su actividad económica pertenece al sector terciario, dentro del subsector de servicios de tecnologías de la información y desarrollo de aplicaciones móviles. Por el origen de su capital y finalidad es una empresa privada con fines de lucro, de base tecnológica y operación remota, constituida bajo la figura jurídica de Sociedad por Acciones Simplificada (S.A.S., sociedad mercantil creada en línea sin costo notarial).

### Base del negocio y funcionalidades del producto

Itinera desarrolla y opera una aplicación móvil diseñada para prevenir fallas mecánicas y gastos imprevistos en motocicletas ligeras urbanas, de trabajo y motonetas de 110 a 250 centímetros cúbicos, con una plantilla editable para otras cilindradas. El proyecto responde a un hábito observado en un sondeo piloto exploratorio realizado en Xalapa y su zona conurbada (muestra inicial reducida de 14 motociclistas reales externos, en proceso de ampliación): ninguno utiliza hoy una aplicación de seguimiento y más de la mitad depende de la memoria o acude al taller hasta que la motocicleta falla.

La versión gratuita está pensada para eliminar barreras de entrada y facilitar su difusión boca a boca. Toda la información se guarda en SQLite (una base de datos local almacenada dentro del propio teléfono del usuario, lo que evita pagar servidores para la versión gratuita y permite crecer sin que el costo de infraestructura se dispare). Esta versión incluye configuración inicial en menos de 30 segundos a partir de la rutina diaria de uso, proyección automática del desgaste de cinco piezas críticas (aceite de motor, cadena o banda de motoneta, frenos, bujía y llantas) evaluadas por recorrido o por tiempo calendario, semáforo visual de tres colores (verde, amarillo para ir juntando presupuesto y rojo cuando vence el servicio), respaldo por tiempo cuando el odómetro físico está descompuesto, confirmación semanal en un solo toque sin pedir kilómetros, registro rápido de servicios hechos en taller o por cuenta propia con foto guardada en el teléfono y exportación gratuita del historial en resumen legible.

La suscripción opcional Itinera Pro ($49 MXN al mes como opción principal, o $449 MXN en pago anual opcional con ahorro equivalente a dos meses y medio para fortalecer la liquidez inicial y la retención) añade funciones orientadas a usuarios con mayor necesidad de control: administración de dos o más motocicletas en una sola cuenta, respaldo automático en la nube (servidores externos que protegen el historial y las fotografías de comprobantes si el usuario cambia o pierde su teléfono), una silueta visual interactiva en dos dimensiones que ilumina las zonas de la motocicleta según su desgaste y un planeador de ahorro preventivo que indica cuánto conviene apartar cada semana o quincena para el siguiente servicio.

De forma complementaria, la plataforma contempla un esquema de promociones locales para talleres y refaccionarias, cuyo porcentaje de descuento tolerable y número de clientes de prueba se calibrarán previamente mediante entrevistas presenciales con talleres de Xalapa. El funcionamiento es directo: el comercio registra su oferta en el sistema y, cuando a un motociclista de esa zona le entra una pieza en amarillo o rojo, la aplicación le muestra la oferta con un código corto único (por ejemplo, ITN-482). Al acudir al negocio, el encargado valida ese código desde un enlace web en su propio celular sin instalar programas ni necesitar computadora, contabilizando un cliente comprobado. Para que el comercio no asuma riesgo al inicio, se ofrece una prueba gratuita por volumen de 10 clientes comprobados: los primeros 10 clientes que lleguen con código no tienen costo, y solo al completar ese cupo el comercio elige pagar una cuota mensual fija de $399 MXN o $35 MXN por cada venta comprobada (tarifa de referencia sujeta a calibración con las entrevistas B2B). Adicionalmente, cada negocio aliado recibe un cartel impreso con código QR para su mostrador, pensado exclusivamente para que sus propios clientes descarguen la aplicación gratuita.

### Ubicación y esquema operativo

La empresa fija su domicilio administrativo en Xalapa, Veracruz, bajo una modalidad de trabajo remoto sin arrendamiento de local físico, ya que el servicio es digital y no requiere atención presencial al público. En lugar de asumir una renta de oficina privada pequeña en Xalapa (que oscila entre $3,600 y $8,000 MXN mensuales en coworking o local independiente, más mobiliario y depósitos), la sociedad cubre un apoyo mensual proporcional de electricidad e internet en los hogares de los socios ($600 MXN por socio, equivalentes a $1,800 MXN mensuales en total), cumpliendo así con el Artículo 330-E, fracción III de la Ley Federal del Trabajo y la NOM-037-STPS-2023 en materia de teletrabajo. Xalapa opera como ciudad piloto para completar encuestas, entrevistar talleres y validar los primeros acuerdos comerciales en persona, mientras que Google Play Store y Apple App Store permiten descargas de autoservicio en todo México sin sucursales foráneas. Cuando el esquema de promociones escale a otras ciudades mexicanas, el alta de negocios operará mediante un portal web de autoservicio activado solo en plazas con volumen suficiente de usuarios activos.

### Misión

Ofrecer a los motociclistas en México una aplicación móvil sencilla y confiable para anticipar el mantenimiento preventivo de su unidad, reducir reparaciones costosas por descuido y conservar su historial mecánico sin fricción diaria ni cobros obligatorios de entrada.

### Visión

Consolidarse en un plazo de tres años como una microempresa tecnológica rentable y reconocida en México en el cuidado preventivo de motocicletas ligeras, financieramente autosuficiente mediante suscripciones digitales a nivel nacional y promociones verificables con talleres y refaccionarias en las principales ciudades del país.

### Valores organizacionales

La operación del equipo se rige por cuatro principios concretos. El primero es la simplicidad práctica: ninguna función se incorpora si complica el uso cotidiano o supera la capacidad técnica real del equipo. El segundo es la transparencia comercial: las ofertas de talleres o refaccionarias siempre se identifican como promociones pagadas por dichos negocios para que el usuario sepa que se trata de un descuento comercial y no de una calificación ni certificación mecánica emitida por Itinera. El tercero es la privacidad desde el diseño: en la versión gratuita la información nunca sale del teléfono del usuario, y en el plan con respaldo en la nube el usuario conserva control total para borrar sus datos. El cuarto es la disciplina financiera: no se autorizan rentas, compras de equipo innecesarias ni nuevas plazas laborales antes de comprobar ingresos que las cubran.

## Políticas organizacionales

Las siguientes cinco políticas guían el trabajo diario de los socios y futuros colaboradores y están diseñadas para ser cumplibles desde el primer año.

La política de privacidad y resguardo de datos establece que la versión gratuita funciona de manera local en el teléfono sin exigir crear una cuenta ni recopilar datos personales. Cuando el usuario contrata Itinera Pro para respaldar su historial en la nube, la empresa recaba únicamente la información indispensable para operar la cuenta, la protege mediante cifrado, prohíbe su venta a terceros y ofrece una opción directa para borrar la cuenta y ejercer los derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO).

La política de transparencia en cobros y promociones asegura que el seguimiento básico de una motocicleta se mantiene siempre gratuito. Antes de autorizar cualquier pago del plan Pro, el usuario visualiza con claridad el precio mensual y las condiciones de cancelación. Asimismo, cualquier descuento de un taller o refaccionaria aparece visiblemente rotulado como promoción pagada, puede desactivarse desde los ajustes de la aplicación y declara de forma expresa que Itinera no certifica la calidad de los talleres.

La política de pruebas previas a cada publicación exige que ninguna versión nueva se suba a las tiendas sin antes probarse en teléfonos Android y iOS reales siguiendo una lista fija de verificación. En cada revisión se comprueba que la aplicación abra y guarde registros sin internet, que los avisos funcionen aun cuando el velocímetro u odómetro físico de la motocicleta esté roto y que las notificaciones lleguen sin errores.

La política de propiedad intelectual determina que el código de programación, los diseños visuales, la documentación y el nombre Itinera pertenecen a la empresa y no a un socio en lo individual. Los tres cofundadores y cualquier colaborador futuro firman acuerdos de confidencialidad y cesión de derechos a favor de la sociedad, además de verificar que todas las herramientas o librerías externas utilizadas permitan su uso comercial legal.

La política de control presupuestal y gasto escalonado prohíbe asumir gastos fijos innecesarios antes de operar. Durante la etapa previa al lanzamiento en tiendas no se contrata publicidad pagada ni infraestructura de producción masiva, manteniendo únicamente los costos indispensables de nómina base, teletrabajo y cumplimiento fiscal/IMSS de la sociedad; la contratación de personal adicional queda estrictamente condicionada a superar el punto de equilibrio operativo.

## Estructura organizacional y perfiles de puesto

### Organigrama por niveles, puestos, vacantes y nómina base

Para mantener una operación esbelta sin duplicar mandos, los tres niveles clásicos de una organización (alta dirección, dirección intermedia y nivel operativo) se cubren en el arranque de forma compacta mediante los tres socios fundadores, con cero vacantes abiertas durante el primer año. Para reflejar el costo real de oportunidad del trabajo de los socios en la evaluación financiera, cada cofundador percibe desde el inicio un salario mínimo general vigente en México según la Comisión Nacional de los Salarios Mínimos (CONASAMI) para 2026: $315.04 MXN diarios ($9,582.47 MXN mensuales de sueldo base por socio; $28,747.41 MXN entre los tres). Sumando una carga patronal estimada de 25% por seguridad social y prestaciones de ley, la nómina fija mensual asciende aproximadamente a $35,934 MXN, a la cual se agrega el apoyo proporcional de teletrabajo ($1,800 MXN mensuales entre los tres socios) y un despacho contable externo por honorarios ($3,500 MXN mensuales desde la constitución de la sociedad, ya que cubrir tres nóminas exige timbrado mensual, declaraciones fiscales en RESICO-PM y cálculo bimestral de cuotas IMSS e Infonavit).

| Nivel organizacional | Área y puesto | Titular / estado | Plazas ocupadas | Vacantes | Costo mensual base (sin carga social) |
| :--- | :--- | :--- | :---: | :---: | :---: |
| Alta dirección | Dirección General, Producto y Relación Comercial | Gerardo Abraham Barrón Gómez | 1 | 0 | $9,582.47 MXN |
| Dirección intermedia | Dirección de Tecnología e Implementación (desarrollo principal) | Edgar Vázquez García | 1 | 0 | $9,582.47 MXN |
| Nivel operativo | Aseguramiento de Calidad (QA), Pruebas en Campo y Soporte | Alberto Villalba Figueroa | 1 | 0 | $9,582.47 MXN |
| Nivel operativo (condicional Año 2–3) | Desarrollador móvil de apoyo y perfil de atención a comercios y marketing digital | Puestos diferidos hasta superar punto de equilibrio | 0 | 2 condicionadas | $0 MXN en Año 1 |
| Apoyo externo | Servicios contables, nómina y cumplimiento IMSS/SAT | Despacho contable por honorarios | Externo | 0 | $3,500.00 MXN mensuales |

No se abre ninguna vacante fija durante el primer año. Las dos vacantes operativas condicionadas únicamente se activan a partir del segundo o tercer año si la empresa sostiene flujo operativo positivo por encima del punto de equilibrio.

Como mecanismo de amortiguación financiera recomendado para el primer año —y considerando que los cofundadores cursan la recta final de la licenciatura en la Universidad Veracruzana—, la sociedad arranca en jornada reducida (medio tiempo, cuatro horas diarias por socio, 60 horas efectivas semanales en conjunto) antes de pasar a tiempo completo en el Año 2. Conforme a la Ley Federal del Trabajo y al Artículo 29, fracción III de la Ley del Seguro Social (el salario puede pactarse proporcional al medio tiempo en $4,791.24 MXN mensuales por socio, pero la cotización patronal ante el IMSS se calcula obligatoriamente sobre el piso de un salario mínimo general completo), la nómina legal en media jornada asciende aproximadamente a $21,561 MXN mensuales en lugar de $35,934 MXN, reduciendo el techo operativo del Año 1 a $32,061 MXN al mes (un ahorro de $14,373 MXN mensuales que hace financieramente viable el proyecto a tres años frente a la prueba de estrés en tiempo completo). En los Años 2 y 3 se contempla tiempo completo con ajuste inflacionario anual (+6% en nómina y +4% en gastos fijos) y la activación de la primera plaza operativa condicionada (Atención a Comercios y Marketing Digital) de julio a diciembre del Año 3.

### Conocimientos, contactos y recursos del equipo

La capacidad inicial de ejecución se respalda en las competencias, redes locales y activos con los que ya cuentan los tres cofundadores al momento de arrancar el proyecto.

| Dimensión | Capacidades reales disponibles en el equipo |
| :--- | :--- |
| Conocimientos | Formación en Licenciatura en Ingeniería de Software (Universidad Veracruzana), desarrollo de aplicaciones móviles multiplataforma y web (evidenciado en el prototipo interactivo ya construido), diseño de bases de datos locales (SQLite) y en la nube, pruebas funcionales de software, diseño de encuestas y análisis básico de viabilidad económica. Las brechas fiscales y contables se cubren desde el inicio con un despacho contable externo por honorarios. |
| Contactos y red inicial | Acceso directo a la comunidad estudiantil de la Universidad Veracruzana en Xalapa (motociclistas universitarios y red de difusión inicial), contacto con grupos locales de motociclistas y repartidores en Xalapa y zona conurbada (con 5 interesados voluntarios ya registrados en la encuesta piloto para pruebas beta) y cercanía física con talleres y refaccionarias locales para entrevistas presenciales y primeros acuerdos piloto. |
| Recursos propios | Tres computadoras portátiles personales de los cofundadores, teléfonos Android e iOS propios para pruebas reales en dispositivo, estaciones de trabajo remotas con internet doméstico de banda ancha (cubierto proporcionalmente en el presupuesto de teletrabajo), prototipo funcional navegable ya desarrollado y capital de trabajo inicial (aportación de socios y financiamiento documentado en el estudio financiero). |

### Perfiles y responsabilidades de los tres cofundadores

La Dirección General, Producto y Relación Comercial, a cargo de Gerardo Abraham Barrón Gómez, representa legalmente a la sociedad, define las prioridades del producto, conduce las entrevistas y acuerdos iniciales con talleres y refaccionarias en Xalapa, coordina la difusión digital acotada y colaboraciones puntuales con micro-creadores motociclistas, administra el presupuesto y coordina al contador externo para cumplir con el Servicio de Administración Tributaria (SAT) y el IMSS. Además, gracias a su formación avanzada en Ingeniería de Software y manejo de herramientas de desarrollo asistido por IA, funge como respaldo técnico secundario de continuidad con acceso corporativo al repositorio Git, documentación y cuentas de tiendas para atender contingencias críticas si el desarrollador principal se ausenta temporalmente. El perfil corresponde a un estudiante avanzado o egresado de Ingeniería de Software con visión de negocio, capacidad de trato comercial, solvencia técnica de respaldo y manejo básico de planeación financiera.

La Dirección de Tecnología e Implementación, a cargo de Edgar Vázquez García, concentra la arquitectura y construcción técnica de la aplicación. Sus funciones incluyen el desarrollo multiplataforma (una sola base de código que funciona tanto en Android como en iOS), la implementación de SQLite (base de datos local en el teléfono que hace viable la versión gratuita sin costo de servidores), el motor de cálculo del semáforo de desgaste, el respaldo ligero en la nube y cobros de suscripción del plan Pro, la compilación automatizada en la nube para ambas tiendas, la seguridad técnica y el control de versiones, manteniéndose libre de carga operativa de mercadotecnia. El perfil corresponde a un estudiante avanzado o egresado de Ingeniería de Software con dominio de desarrollo móvil, bases de datos y publicación en tiendas digitales.

El área de Aseguramiento de Calidad (QA), Pruebas en Campo y Soporte, a cargo de Alberto Villalba Figueroa, desempeña un rol operativo concreto y acotado que protege la estabilidad del producto sin bloquear decisiones técnicas ni financieras. Sus tareas consisten en probar cada pantalla de la aplicación en teléfonos Android y iOS reales antes de cada actualización, aplicar encuestas y recopilar retroalimentación de motociclistas en Xalapa, documentar fallos de forma ordenada para el área técnica, elaborar guías breves de uso, operar el soporte por capas bajo guiones definidos (correo asíncrono y canal privado de WhatsApp Business para comercios e incidencias Pro) y grabar dos a tres videos cortos semanales de mantenimiento práctico con guiones proporcionados por Dirección Comercial. El perfil corresponde a un estudiante avanzado o egresado de Ingeniería de Software con orden para ejecutar pruebas, trato respetuoso en campo y claridad para documentar reportes.

## Estructura legal, fiscal y propiedad intelectual

### Figura societaria y régimen fiscal

Para proteger el patrimonio personal de los tres socios sin incurrir en gastos notariales, la empresa se constituye como Sociedad por Acciones Simplificada (S.A.S.) en línea a través del portal Tu Empresa de la Secretaría de Economía, trámite gubernamental gratuito ($0 MXN en acta, denominación, Registro Público de Comercio, e.firma y sellos digitales CFDI) que requiere únicamente la firma electrónica vigente de los socios; de forma preventiva se presupuesta una asesoría contable-legal única de $4,000 MXN (referencia de mercado de $3,500 a $8,000 MXN) para estructurar correctamente los estatutos, el alta fiscal y el registro patronal ante el IMSS. Esta figura permite operar formalmente con cuenta bancaria corporativa y contratos comerciales, reservando un cambio posterior a S.A.P.I. de C.V. solo si en el futuro se buscara inversión externa.

Una vez constituida la sociedad, se tramitan el Registro Federal de Contribuyentes (RFC), la e.firma corporativa y los sellos digitales ante el SAT, inscribiéndola en el Régimen Simplificado de Confianza para Personas Morales (RESICO-PM, aplicable a empresas formadas por personas físicas con ingresos anuales menores a 35 millones de pesos). Desde el alta de la sociedad y la nómina de los tres cofundadores, el contador externo atiende las obligaciones continuas: declaraciones mensuales de ISR, IVA, retenciones y contabilidad electrónica, cuotas bimestrales del IMSS e Infonavit, emisión de facturas electrónicas (CFDI 4.0) al iniciar operaciones comerciales y declaración anual de ISR.

### Propiedad intelectual y protección de datos personales

Para evitar conflictos legales sobre el nombre o el software, la empresa contempla tres medidas sencillas de resguardo antes de escalar comercialmente. Primero, registrar el nombre y logotipo de Itinera como marca ante el Instituto Mexicano de la Propiedad Industrial (IMPI) en dos categorías: la Clase 9 (aplicaciones de software descargables) y la Clase 42 (servicios tecnológicos), realizando antes una búsqueda para confirmar que no exista una marca igual; el trámite en línea otorga 10% de descuento y tiene un costo aproximado de $2,813.77 MXN con IVA por cada clase, con vigencia de diez años. Segundo, registrar el código de programación y sus manuales ante el Instituto Nacional del Derecho de Autor (INDAUTOR) como obra de programa de computación ($367.00 MXN por registro), lo que otorga un certificado oficial de titularidad en caso de disputas. Tercero, firmar un convenio interno entre los tres socios donde conste que todo el desarrollo pertenece a la sociedad y no a una persona por separado.

En materia de privacidad, conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), la aplicación integra un Aviso de Privacidad claro y accesible. En la versión gratuita no se recaban datos personales en servidores externos porque todo vive en el teléfono del usuario. Cuando un usuario activa el respaldo en la nube del plan Pro o una vinculación opcional con su taller, debe aceptar de forma expresa el tratamiento de sus datos y cuenta con una opción directa para descargar o eliminar de manera permanente su cuenta e historial en ejercicio de sus derechos ARCO.

## Cumplimiento normativo en tiendas digitales

Aunque la encuesta piloto cuenta todavía con una muestra exploratoria reducida (14 motociclistas reales externos en Xalapa y zona conurbada), 28.6% (4 de 14) indicó utilizar iPhone frente a 71.4% en Android, proporción consistente con los datos nacionales de StatCounter (alrededor de 25% iOS y 74% Android en México). Para no dejar fuera a cerca de una cuarta parte del mercado, Itinera se construye con una sola base de código multiplataforma dirigida a ambas tiendas oficiales desde su lanzamiento.

Para publicar en Google Play Store (Android) se requiere una cuenta corporativa de desarrollador mediante un pago único de $25 USD (sin renovación anual), verificación de identidad fiscal de la empresa, entrega del archivo de instalación firmado en formato Android App Bundle (.aab) y llenado de la declaración de Seguridad de Datos. Para suscripciones y compras digitales dentro de la aplicación, Google Play permite inscribirse en su esquema de comisión reducida del 15% sobre el primer millón de dólares de ingresos anuales.

Para publicar en Apple App Store (iOS) se requiere la membresía anual del Apple Developer Program por $99 USD y un número D-U-N-S (identificador internacional de nueve dígitos emitido por Dun & Bradstreet para comprobar que la empresa existe legalmente, trámite gratuito al solicitarlo mediante Apple). Las suscripciones digitales en iPhone deben cobrarse mediante el sistema de compras dentro de la aplicación de Apple; al inscribirse en el App Store Small Business Program (aplicable a desarrolladores con ingresos menores a un millón de dólares al año), la comisión se reduce del 30% al 15%. Finalmente, como Apple exige compilar la aplicación en un sistema operativo macOS, el equipo utiliza un servicio de integración continua en la nube con máquinas macOS de pago por uso en lugar de comprar equipo Apple costoso en el arranque.

## Modelo de negocio Canvas

La siguiente tabla resume el modelo de negocio de Itinera y sirve como base única para alinear los estudios de mercado, técnico y financiero.

| Bloque del Canvas | Definición operativa en Itinera |
| :--- | :--- |
| Segmento de clientes | Propietarios de motocicletas ligeras urbanas, de trabajo y motonetas (110 a 250 cc, con plantilla editable para otras cilindradas) en México, iniciando con validación piloto en Xalapa. En el lado comercial, talleres y refaccionarias locales en Xalapa (y posteriormente en otras ciudades con masa crítica) interesados en atraer clientes que necesitan servicio preventivo inmediato. |
| Propuesta de valor | Seguimiento preventivo de cinco consumibles críticos sin anotar cargas de gasolina ni requerir conexión permanente: alta en menos de 30 segundos por rutina cotidiana, semáforo visual, confirmación semanal de un toque sin kilómetros, respaldo por tiempo si el odómetro está roto y resumen exportable gratuito. El plan Pro agrega manejo de dos o más motos, respaldo en la nube con fotos, silueta visual interactiva en 2D y planeador de ahorro preventivo. |
| Canales | Cuatro motores combinados sin abrir nómina de marketing en Año 1: posicionamiento orgánico en búsquedas de Google Play y App Store (ASO) junto con comunidades motociclistas en Facebook y WhatsApp; videos cortos orgánicos de mecánica práctica (TikTok, Reels y Shorts); recomendación boca a boca mediante el resumen exportable y carteles con código QR en mostradores de talleres aliados; e impulso pagado selectivo más colaboraciones puntuales con micro-creadores motociclistas en México. |
| Relación con clientes | Soporte por capas para operar con tres personas sin saturarse: autoservicio en la app (preguntas frecuentes y videos cortos), correo o formulario asíncrono para usuarios gratuitos, y WhatsApp Business gratuito con respuestas rápidas y horario fijo reservado únicamente a talleres aliados e incidencias Pro (enlace privado visible solo en el portal de comercios y en cuentas Pro). Transparencia comercial sin publicidad invasiva ni calificaciones de talleres. |
| Fuentes de ingresos | Esquema mixto: versión base gratuita (1 moto, almacenamiento local en SQLite) orientada a adopción masiva; suscripción opcional Itinera Pro ($49 MXN al mes como modalidad principal, aproximadamente $35.90 MXN netos tras IVA y 15% de comisión de tiendas, o plan anual opcional de $449 MXN con ~$329 MXN netos adelantados para fortalecer liquidez y reducir cancelaciones); y promociones trazables para talleres y refaccionarias tras prueba gratuita de 10 clientes comprobados ($399 MXN al mes, aproximadamente $343.97 MXN netos con factura CFDI 4.0, o $35 MXN por venta comprobada equivalente a ~$30.17 MXN netos; porcentaje de descuento calibrado mediante la encuesta B2B). |
| Recursos clave | Código fuente multiplataforma Android e iOS, base de datos local SQLite, servidor ligero en la nube para suscriptores Pro, marca y obra registradas ante IMPI e INDAUTOR, los tres cofundadores y capital de trabajo inicial para financiar el arranque. |
| Actividades clave | Levantamiento previo de encuestas B2C y B2B, desarrollo y mantenimiento de la aplicación, pruebas funcionales en dispositivos reales antes de publicar, afiliación inicial de talleres en Xalapa, difusión digital acotada y cumplimiento fiscal. |
| Socios clave | Google y Apple como tiendas de distribución y cobro, proveedor de nube ligera e integración continua macOS, despacho contable externo y talleres o refaccionarias aliadas. |
| Estructura de costos | Nómina base de tres cofundadores a salario mínimo CONASAMI 2026 con carga patronal ($35,934 MXN/mes en escenario base de tiempo completo; con alternativa de amortiguación en Año 1 a media jornada legal bajo Art. 29 LSS en $21,561 MXN/mes), apoyo proporcional de teletrabajo conforme a la LFT y NOM-037 ($1,800 MXN/mes, sujeto al riesgo de ajuste si se requiriera oficina física) y despacho contable externo con nómina, declaraciones mensuales y cuotas IMSS ($3,500 MXN/mes desde la constitución). En preoperativa (Meses 1 y 2) se contemplan $1,500 MXN/mes para herramientas técnicas base (CI, dominio y licencias comerciales de IA asistida); al lanzar en el Mes 3 operan infraestructura en la nube, compilación CI macOS, dominio/correo y licencias comerciales de IA ($2,500 MXN/mes), provisión de tiendas ($200 MXN/mes) y difusión base ($2,500 MXN/mes fijos más reinversión variable de 10% de ingresos), sumando un costo fijo operativo base de $46,434 MXN/mes (o $32,061 MXN/mes en arranque a media jornada). Gastos iniciales únicos: constitución S.A.S. ($0 notarial) más asesoría de estatutos y alta SAT/IMSS ($4,000 MXN), IMPI dos clases (~$5,628 MXN en línea) e INDAUTOR ($367 MXN). |

## Plan organizacional y de arranque a tres años

Para mitigar el riesgo de liquidez que implica cubrir tres salarios mínimos y cumplimiento fiscal-IMSS durante el arranque sin quemar capital en ciclos largos de desarrollo, el primer año se divide en una etapa preoperativa ágil de dos meses (Meses 1 y 2, acelerada por el prototipo ya construido y herramientas de inteligencia artificial asistida para desarrollo, mientras se completan encuestas y trámites legales/tiendas en paralelo) seguida del lanzamiento en el Mes 3 con activación temprana de ambos motores de ingreso (suscripciones Pro nacionales desde el Mes 3 y primeros talleres aliados en Xalapa). El déficit inicial mientras se alcanza el punto de equilibrio se financia mediante capital de trabajo inicial (aportación de socios y financiamiento o fondo semilla documentado en el estudio financiero).

| Horizonte | Hitos organizacionales y legales | Hitos de producto, encuestas y operación | Enfoque financiero y de equipo |
| :--- | :--- | :--- | :--- |
| Año 1 — Etapa preoperativa (Meses 1 y 2) | Constitución de la S.A.S. con asesoría de estatutos, trámite de RFC, e.firma, sellos CSD, cuenta bancaria, D-U-N-S y registro patronal IMSS; solicitud de marca en IMPI y registro de código en INDAUTOR; convenios entre socios y Aviso de Privacidad. | Cierre de encuestas B2C con muestra ampliada y levantamiento presencial con talleres en Xalapa (Instrumento B) en paralelo a la construcción y pruebas QA de la versión 1.0 (Android e iOS) con SQLite local, silueta 2D y plan Pro, apoyados en el prototipo existente y licencias comerciales de IA asistida. | Equipo fijo de 3 cofundadores a salario mínimo, apoyo de teletrabajo, despacho contable (nómina e IMSS) y herramientas técnicas base cubiertos con capital de trabajo inicial ($42,734 MXN/mes por 2 meses). Sin gasto de pauta digital antes del lanzamiento. |
| Año 1 — Lanzamiento y tracción inicial (Meses 3 a 12) | Inicio de facturación electrónica CFDI 4.0 a comercios, declaraciones mensuales regulares y formalización de primeros acuerdos simples con talleres de Xalapa. | Publicación oficial en Google Play y App Store al inicio del Mes 3 (10 meses activos en todo México) con difusión orgánica y acotada. Activación temprana de los primeros talleres aliados en Xalapa mediante prueba gratuita por volumen, código de validación web y cartel QR. | Primeros ingresos combinados (suscripciones Pro nacionales desde Mes 3 + 10 a 25 comercios piloto en Xalapa facturando en el segundo semestre) para reducir el déficit del primer año cubierto con capital de trabajo. |
| Año 2 (Consolidación y punto de equilibrio) | Operación fiscal regular, seguimiento de derechos ARCO en cuentas con respaldo en la nube y control de renovaciones de comercios aliados. | Optimización de retención y conversión de usuarios gratuitos a Pro; consolidación de comercios en Xalapa y apertura del portal web de autoservicio para registrar talleres en otras ciudades con masa crítica. | Alcance del punto de equilibrio operativo (~$46,434 MXN/mes) mediante mezcla de ingresos (referencia: ~959 suscriptores Pro + 35 comercios, o ~1,294 solo en suscripciones). Sin contrataciones adicionales hasta confirmar flujo positivo sostenido. |
| Año 3 (Escalamiento nacional) | Formalización de contrataciones de apoyo según flujo operativo y actualización de políticas y registros conforme al crecimiento. | Expansión del modelo de promociones autoservicio a nuevas ciudades mexicanas con densidad suficiente; evaluación de soporte ampliado a automóviles si la demanda lo justifica. | Operación rentable por encima del punto de equilibrio. Incorporación condicional de hasta 1 desarrollador móvil de apoyo y 1 perfil de atención a comercios y marketing digital financiados con utilidad operativa. |

## Glosario de términos técnicos y legales

ARCO: Derechos de Acceso, Rectificación, Cancelación y Oposición que otorga la ley mexicana a cualquier persona para controlar, corregir o pedir la eliminación de sus datos personales.

CFDI 4.0: Comprobante Fiscal Digital por Internet en su versión vigente; es el formato oficial de factura electrónica exigido por el SAT en México.

D-U-N-S: Número único de nueve dígitos emitido por la agencia internacional Dun & Bradstreet para verificar la existencia legal de una empresa; Apple lo solicita de forma obligatoria (y gratuita vía su registro) para cuentas corporativas.

IMPI: Instituto Mexicano de la Propiedad Industrial, organismo encargado de registrar marcas comerciales y logotipos en México.

INDAUTOR: Instituto Nacional del Derecho de Autor, institución donde se registran obras literarias, artísticas y programas de computación (código fuente) para acreditar titularidad.

Integración continua (CI) en la nube: Servicio automatizado que compila y empaqueta el código de la aplicación en servidores remotos (incluyendo equipos macOS para iOS), evitando que una microempresa deba comprar computadoras especializadas costosas al inicio.

LFPDPPP: Ley Federal de Protección de Datos Personales en Posesión de los Particulares, marco legal que regula cómo las empresas privadas deben proteger y gestionar los datos de sus usuarios en México.

NOM-037-STPS-2023: Norma Oficial Mexicana de la Secretaría del Trabajo y Previsión Social sobre teletrabajo; junto con el Artículo 330-E de la Ley Federal del Trabajo establece la obligación de cubrir la parte proporcional de electricidad e internet en modalidad remota.

Nube (almacenamiento en la nube): Servidores remotos accesibles por internet donde se guardan copias de seguridad del historial y fotografías de los suscriptores del plan Pro, evitando pérdida de datos si cambian de teléfono.

RESICO-PM: Régimen Simplificado de Confianza para Personas Morales del SAT, esquema fiscal simplificado para empresas constituidas por personas físicas con ingresos menores a 35 millones de pesos anuales.

S.A.S.: Sociedad por Acciones Simplificada, tipo de empresa mercantil en México que se constituye en línea ante la Secretaría de Economía sin costo notarial.

SQLite: Base de datos ligera que vive directamente dentro de la memoria del teléfono del usuario. Permite que la versión gratuita de Itinera funcione sin internet y sin generar gastos de servidores, haciendo viable ofrecerla sin costo para impulsar su adopción.

## Referencias

Apple Inc. (2026). How Membership Works — Apple Developer Program ($99 USD anuales). https://developer.apple.com/programs/how-it-works/

Apple Inc. (2026). D-U-N-S Number — Apple Developer Support. https://developer.apple.com/support/D-U-N-S/

Apple Inc. (2026). App Store Small Business Program (comisión reducida de 15%). https://developer.apple.com/app-store/small-business-program/

Cámara de Diputados del H. Congreso de la Unión. (2026). Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP), Ley General de Sociedades Mercantiles (S.A.S.), Ley Federal del Trabajo (Artículo 330-E sobre teletrabajo) y Ley del Seguro Social (Artículo 29, fracción III sobre salario base de cotización en jornada reducida). https://www.diputados.gob.mx/LeyesBiblio/

Comisión Nacional de los Salarios Mínimos (CONASAMI). (2026). Salarios mínimos generales vigentes a partir del 1 de enero de 2026 ($315.04 MXN diarios). https://www.gob.mx/conasami

GesMexa. (2026). Cómo abrir una empresa en México (S.A.S.): costos de constitución, asesoría inicial y obligaciones fiscales continuas. https://gesmexa.com/blog/abrir-empresa-mexico-sas/

Google LLC. (2026). Google Play Console Help — Registro de cuenta de desarrollador ($25 USD pago único) y tarifas de servicio (nivel de 15%). https://support.google.com/googleplay/android-developer

Instituto Mexicano de la Propiedad Industrial (IMPI). (2026). Marca en Línea y tarifas oficiales de registro de signos distintivos. https://www.gob.mx/impi

Instituto Nacional del Derecho de Autor (INDAUTOR). (2026). Registro Público del Derecho de Autor — Programas de computación (RPDA-01 y tarifas conforme a la Ley Federal de Derechos). https://www.indautor.gob.mx/

Secretaría de Economía. (2009). Acuerdo por el que se establece la estratificación de las micro, pequeñas y medianas empresas. Diario Oficial de la Federación (30 de junio de 2009). https://www.dof.gob.mx/

Secretaría de Economía. (2026). Portal Tu Empresa — Constitución de Sociedad por Acciones Simplificada (S.A.S.). https://www.gob.mx/tuempresa

Secretaría del Trabajo y Previsión Social (STPS). (2023). Norma Oficial Mexicana NOM-037-STPS-2023, Teletrabajo — Condiciones de seguridad y salud en el trabajo. Diario Oficial de la Federación. https://www.dof.gob.mx/

Servicio de Administración Tributaria (SAT). (2026). Régimen Simplificado de Confianza para Personas Morales (RESICO-PM) y facturación CFDI 4.0. https://www.sat.gob.mx/

StatCounter GlobalStats. (2026). Mobile Operating System Market Share Mexico. https://gs.statcounter.com/os-market-share/mobile/mexico
