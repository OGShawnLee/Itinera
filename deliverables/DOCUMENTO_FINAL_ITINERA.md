# Proyecto: Emprendimiento Tecnológico Empresarial — Itinera

Aplicación móvil para el mantenimiento preventivo de motocicletas ligeras  
Universidad Veracruzana · Licenciatura en Ingeniería de Software  
Economía para la Toma de Decisiones  
Integrantes · Gerardo Abraham Barrón Gómez, Edgar Vázquez García y Alberto Villalba Figueroa  
Xalapa, Ver., diciembre de 2026

## Introducción

### Antecedentes y justificación

Itinera es una aplicación móvil gratuita para el mantenimiento preventivo de motocicletas ligeras de 110 a 250 cc. A partir de la rutina diaria de cada conductor, avisa cuándo toca atender o cambiar el aceite, los frenos, la cadena o banda CVT, la bujía y las llantas. El seguimiento funciona sin depender de internet ni de la lectura del odómetro. Cuando se acerca un servicio, la aplicación también puede mostrar descuentos de talleres y refaccionarias locales, según si el conductor busca mano de obra o prefiere comprar los insumos y hacer el trabajo en casa.

En octubre de 2026 empezamos con una idea más amplia. Queríamos llevar un historial de mantenimiento para automóviles particulares, motocicletas y vehículos utilizados para reparto. Los primeros ejercicios mostraron que esos casos tenían algo en común, pues una avería afecta el presupuesto y deja a la persona sin un medio de transporte que necesita. Sin embargo, cada tipo de vehículo exige criterios de servicio distintos y el seguimiento de unidades de una empresa agrega trabajo de coordinación. La revisión docente nos llevó a precisar qué problema podíamos atender primero y qué versión mínima tendría utilidad por sí misma.

La pregunta pasó a ser cómo ayudar a que el conductor recuerde y programe el servicio sin sumar una tarea a cada traslado. En noviembre, la revisión del cuestionario ayudó a separar la propiedad de la moto, el uso que se le da y la frecuencia de los recorridos. También se amplió el rango inicial para incluir las motos de 110 cc y se conservó la participación de conductores de otras cilindradas en el estudio. Al 3 de diciembre, el piloto reunió 14 respuestas válidas de motociclistas externos, principalmente de Xalapa y su zona conurbada. De ellos, 12 conducían motos de 110 a 250 cc y 12 usaban su unidad de cinco a siete días por semana. Esas respuestas respaldaron concentrar la primera versión en motos ligeras de uso frecuente.

La dimensión del parque vehicular justifica explorar ese alcance. La estadística de Vehículos de Motor Registrados en Circulación del INEGI reportó 10,547,500 motocicletas en México al cierre de 2025. Veracruz registró 664,867 y ocupó el quinto lugar nacional. Para Xalapa, el padrón de 2021 retomado por el CEIEG contabilizó 23,159 motocicletas registradas. La estimación local de unas 40,000 unidades circulantes incorpora motos con placas de otros lugares o pendientes de regularización. El padrón y la estimación sirven como referencias de distinto alcance para ubicar el piloto y dimensionar el trabajo de campo.

Un aviso oportuno le da al conductor margen para apartar dinero, conseguir una refacción o elegir cuándo puede prescindir de la moto para llevarla al taller. Ese margen importa cuando la unidad se usa para llegar a clases, trabajar o hacer entregas. Para los comercios, el mismo aviso abre la posibilidad de atender una compra o un servicio que ya hace falta. Por eso elegimos Xalapa para probar el seguimiento con motociclistas y estudiar en mostrador si esa necesidad puede traducirse en visitas comprobables.

## Análisis del Entorno

### Macroentorno

El crecimiento del parque motociclista amplía la base de vehículos que requieren servicios periódicos. En México, el registro pasó de 8,953,446 motocicletas en 2024 a 10,547,500 en 2025, según la serie de Vehículos de Motor Registrados en Circulación del INEGI. Para el proyecto importa cómo se usan esas unidades. La motocicleta sirve para traslados a la escuela o al trabajo y permite realizar entregas y mensajería en la ciudad. En el reparto urbano un día con la moto detenida puede representar ingresos perdidos. Los registros vehiculares permiten dimensionar el parque total, mientras que el estudio de mercado recoge el uso de cada unidad para entender qué tan frecuente puede ser su mantenimiento.

En el periodo de octubre de 2025 a octubre de 2026, StatCounter reportó en México una participación móvil de 74.11% para Android y de alrededor de 25% para iOS. Android concentra la mayor parte de los dispositivos y el grupo que usa iPhone justifica cubrir también esa plataforma. Diseñar para ambas tiendas con una sola base de código permite compartir el cálculo de desgaste y la bitácora. La publicación contempla pruebas en teléfonos de ambos sistemas, en particular para comprobar que los avisos y el guardado local funcionen aun cuando se pierda la conexión.

El salario mínimo general de 2026, publicado por la Comisión Nacional de los Salarios Mínimos (CONASAMI), es de $315.04 MXN diarios. El estudio lo utiliza como referencia para formular rangos de ingreso y presupuestar el trabajo de los socios. Para formalizar la empresa se plantea una Sociedad por Acciones Simplificada (S.A.S.), cuyo trámite en línea ante la Secretaría de Economía tiene un costo notarial de $0 y requiere la firma electrónica de los socios. En la distribución digital, el modelo financiero contempla una comisión de 15% en las suscripciones bajo las condiciones aplicables de Google Play y del programa para pequeñas empresas de Apple. Esa deducción se considera al calcular cuánto recibe Itinera por cada suscripción.

### Microentorno

La consulta al Directorio Estadístico Nacional de Unidades Económicas (DENUE) del INEGI identifica 213 establecimientos de interés en el municipio de Xalapa. Son 88 talleres de reparación y mantenimiento de motocicletas de la clase SCIAN 811492 y 125 comercios al por menor de motocicletas y refacciones de la clase 468311. La segunda categoría incluye agencias de venta, por lo que el conteo sirve como punto de partida para localizar refaccionarias y negocios mixtos con atención en mostrador. Los contactos con cada establecimiento permitirán saber cuáles manejan los consumibles del proyecto y cuáles tienen interés en probar una promoción.

Drivvo y Fuelio son competidores indirectos porque ya ofrecen registro de gastos, combustible y servicios. Su aportación es mayor para quien mantiene una bitácora detallada y registra cargas o lecturas con regularidad. MotoLog se acerca más al usuario de motocicleta mediante un historial específico de la unidad. En la práctica también competimos con la memoria, la libreta, las notas en WhatsApp y los adhesivos que deja un taller. Son recursos que el usuario conoce y tiene a la mano, aunque su utilidad depende de que anote y vuelva a consultar el registro cuando corresponda.

### Matriz FODA

| Factor | Implicaciones para Itinera |
| -- | -- |
| Fortalezas | Prototipo navegable evaluado con motociclistas. Seguimiento gratuito en Android e iOS, con datos en el teléfono y avisos que pueden calcularse con el odómetro averiado. |
| Oportunidades | Parque motociclista en crecimiento y 213 establecimientos registrados en los giros de interés en Xalapa. Posibilidad de dirigir las promociones tanto a quien contrata un servicio como a quien compra la pieza por su cuenta. |
| Debilidades | Piloto exploratorio de 14 motociclistas y entrevistas con talleres y refaccionarias pendientes. El desarrollo cotidiano se concentra en un integrante, con respaldo técnico de otro socio. |
| Amenazas | Hábito de esperar a que falle la moto, resistencia al pago mensual entre usuarios sensibles al precio y baja llegada de clientes a los comercios si la difusión local resulta insuficiente. |

Xalapa reúne usuarios y comercios para probar la propuesta en un mismo municipio. Las tiendas de aplicaciones permiten una distribución más amplia, mientras que los canjes deben comprobarse en cada plaza. Para cerrar las condiciones comerciales hace falta ampliar el levantamiento y contrastar con los encargados el descuento viable y el cobro que aceptarían después de la prueba.

## Detección de Necesidades

### Planteamiento del Problema/Necesidad detectada

En la revisión de octubre, la profesora señaló que el planteamiento debía centrarse en la eficiencia del seguimiento. Ya existen libretas, recordatorios y aplicaciones de registro. La necesidad es contar con un sistema que convierta una rutina de uso y la fecha del último servicio en un aviso oportuno, con el mínimo de pasos en el día a día. Cuando el control depende de anotar recorridos o buscar el último comprobante, resulta fácil posponerlo hasta que aparezca un ruido, una pérdida de rendimiento o una falla.

En el piloto de 14 motociclistas, 57.1% declaró que lleva el mantenimiento de memoria o actúa hasta que hay una falla. Ninguno utilizaba una aplicación y 28.6% recurría a una libreta o WhatsApp. Una dificultad técnica que se discutió durante el diseño fue el odómetro descompuesto. Una bitácora basada en lecturas exactas se vuelve difícil de sostener cuando el contador deja de funcionar o el conductor rara vez lo consulta. El estado del odómetro se retiró del cuestionario comercial durante la revisión de noviembre, por lo que la muestra aporta datos sobre hábitos de control y el diseño recoge la avería como un caso que debe poder atender.

La mitad de los encuestados cambia el aceite por cuenta propia y la otra mitad va al taller. La necesidad incluye decidir cómo hacer el servicio y encontrar la pieza cuando se necesita. Del lado del taller, si el conductor olvida el siguiente servicio, el comercio pierde la oportunidad de atender a ese cliente de forma recurrente. Algo similar puede ocurrir en la refaccionaria si la compra termina por hacerse de urgencia donde haya disponibilidad. El alcance de ese efecto comercial sigue pendiente de medir en campo.

### Análisis de Problema: causas y efectos

| Causa raíz | Efecto para el motociclista | Efecto potencial para el comercio |
| -- | -- | -- |
| Fechas dispersas entre recibos, memoria y notas, o falta de un hábito de registro | Cuesta reconstruir cuándo se hizo el último servicio y se puede exceder el intervalo de uso de una pieza. | Menos oportunidades de dar seguimiento al cliente que ya compró o recibió servicio. |
| Dependencia de una lectura de kilometraje poco consultada o de un odómetro averiado | El control por kilometraje pierde continuidad y el desgaste puede pasar inadvertido. | La visita tiende a responder a un síntoma o una urgencia, con menos margen para programar la atención. |
| Poco tiempo para llevar la moto al taller y presupuesto limitado para anticipar gastos | El conductor aplaza el servicio y puede afrontar una reparación más costosa o perder horas de trabajo. | La entrada de servicios preventivos resulta menos previsible. |
| Incertidumbre sobre la pieza necesaria, el costo o el lugar de compra | Se invierte tiempo en buscar recomendaciones y cotizar, sea para un trabajo en casa o en taller. | El negocio tiene pocas oportunidades de ofrecer la pieza o el servicio justo antes de que el cliente decida dónde comprar. |

Conviene distinguir la decisión de atender la moto de la posibilidad de pagar o hacer el trabajo en ese momento. Una fecha anotada ayuda a reconstruir el historial, pero un aviso con anticipación permite reservar parte del presupuesto y elegir un día para el servicio. La encuesta da evidencia directa de las formas actuales de control y de quién cambia el aceite. Para conocer qué pasa entre una visita y la siguiente desde el mostrador, el estudio comercial pregunta si el establecimiento envía recordatorios, cómo identifica a los clientes que regresan y cuánto tiempo suelen dejar pasar antes de volver.

## Clientes/Usuarios

### Detección y caracterización de clientes

En la Fase 1 concentramos el producto en motocicletas ligeras. Los automóviles amplían el catálogo de piezas e intervalos de servicio que tendríamos que documentar y probar desde la primera entrega. Las microflotillas empresariales agregan necesidades de control por vehículo, coordinación entre quien conduce y quien autoriza el gasto, y consulta de historiales de varias unidades. Cada caso exige trabajo de campo propio. Para esta fase, el piloto ya permite examinar una tarea individual de principio a fin, desde el aviso de una pieza hasta el registro del servicio o la compra en un comercio.

El segmento de consumidores finales (motociclistas) comprende a motociclistas urbanos y de trabajo o reparto independiente que usan unidades de 110 a 250 cc, incluidas las motonetas. El perfil prioritario es de ingreso bajo a medio y se concentra desde los 18 años hasta mediados de los treinta, con apertura a conductores de mayor edad. El ingreso es un criterio de diseño para que el seguimiento básico sea accesible. En el piloto, 92.9% tenía entre 18 y 34 años y la misma proporción reportó destinar entre $200 y $999 MXN al mes al mantenimiento. El primer dato orienta el perfil de arranque y el segundo ayuda a entender el gasto que el usuario ya tiene que cubrir.

Dentro de ese segmento cambia el costo de quedarse sin la moto. Para alguien que la usa para ir a la escuela o al trabajo, una falla altera sus traslados. Para una persona que hace entregas por su cuenta, limita además su capacidad de generar ingresos durante el día. En ambos casos observamos una base para el seguimiento por rutina. En el piloto, 85.7% era dueño de su motocicleta y la misma proporción la usaba de cinco a siete días por semana. La propiedad y la frecuencia se preguntaron por separado para entender quién usa la moto y quién puede decidir cuándo atenderla.

Otra distinción es quién hace el servicio y cuántas unidades tiene a su cargo. Quien cambia el aceite en casa necesita recordar la fecha, conseguir el insumo y conservar el registro. Quien acude a un taller necesita destinar tiempo y presupuesto para la visita. En el sondeo, 35.7% declaró que cuida dos motos o más. Ese grupo y el que necesita un respaldo de su historial en caso de cambiar de teléfono componen el perfil inicial de Itinera Pro, mientras que el seguimiento de una unidad se ofrece de forma gratuita.

El segmento comercial (talleres y refaccionarias) lo integran dueños y encargados de talleres y refaccionarias con mostrador activo en Xalapa. El dueño es quien puede decidir qué descuento ofrecer y cuánto invertir en la promoción. El encargado puede operarla al recibir a un cliente y comprobar el código desde su teléfono. En un taller, la visita puede convertirse en un servicio, mientras que en una refaccionaria puede convertirse en la venta de un consumible que el motociclista montará por su cuenta. Hay negocios que atienden ambas necesidades. En las entrevistas se busca precisar cuáles son los servicios o piezas más solicitados, en qué periodos baja la afluencia y qué condiciones permitirían hacer una prueba.

### Análisis de Empatía

En octubre hicimos tres mapas para explorar el mantenimiento desde la perspectiva de quien tenía un automóvil, un motociclista joven y un conductor que trabajaba con su vehículo. La observación docente sobre el mapa de motocicleta nos llevó a incorporar a los talleres y las agencias como posibles fuentes de ingresos. Para el alcance actual, reunimos las situaciones de movilidad y trabajo independiente en un solo mapa de motociclistas y construimos otro para talleres y refaccionarias. Ambos se presentan por rangos de edad, tipo de uso y papel en el servicio donde corresponde, sin asignar nombres ficticios a los perfiles.

Mapa de empatía 1. Motociclistas urbanos y de trabajo de 110 a 250 cc (18 a 35 años o más).

| Dimensión | Observaciones del segmento |
| -- | -- |
| Qué piensa y siente | La moto es su transporte diario o herramienta de trabajo y si se detiene pierde clases o ingresos. Siente incertidumbre sobre cuándo le toca cada servicio y desconfía de cobros sorpresa o cambios innecesarios en talleres. |
| Qué oye | Compañeros y repartidores le recomiendan cambiar el aceite con frecuencia antes de dañar el motor. En refaccionarias le sugieren comprar las piezas para hacerlo en casa y en su familia le insisten en revisar frenos y llantas con lluvia. |
| Qué ve | Calles con pendientes, baches y lluvias frecuentes que aceleran el desgaste. Velocímetros u odómetros descompuestos en motos de uso rudo y aplicaciones actuales con anuncios o que obligan a anotar cada carga de gasolina. |
| Qué dice y hace | Dice que llevará la moto cuando tenga tiempo, pero suele guiarse por la memoria, notas dispersas o esperar a que falle. La mitad cambia su aceite en casa comprando en refaccionaria y ninguno usa una aplicación de mantenimiento. |
| Esfuerzos y frustraciones | Afrontar reparaciones correctivas caras por olvido, ajustar el presupuesto mensual del mantenimiento y evitar quedarse sin transporte mientras la unidad está parada. |
| Resultados esperados | Recibir avisos tempranos en el celular sin internet ni odómetro, confirmar su uso en un toque, apartar el gasto con tiempo y contar con un historial gratuito y descuentos locales. |

Para el motociclista, la preocupación que organiza el mapa es poder seguir usando la unidad al día siguiente. Piensa en cuándo le toca el cambio de aceite o la revisión de los frenos y teme un cobro imprevisto o gastar en una pieza que aún sirve. De otros motociclistas oye recomendaciones sobre cada cuánto cambiar el aceite. En casa le recuerdan revisar los frenos y las llantas cuando llueve, y en la refaccionaria le sugieren comprar el insumo si puede hacer el cambio en casa. En sus recorridos se encuentra con pendientes, baches y lluvia. Si el odómetro se descompone, pierde una referencia para relacionar esos recorridos con el desgaste.

El conductor puede decir que hará el servicio cuando tenga tiempo y, en la práctica, dejarlo a la memoria o guardar una nota que necesita buscar después. También puede comprar aceite y completar el trabajo en casa. Sus esfuerzos consisten en hacer espacio en el presupuesto, conseguir la pieza y evitar quedarse sin transporte mientras la moto está parada. El mapa apunta a un aviso temprano que funcione sin conexión, una confirmación de uso que requiera un toque y un historial que se pueda compartir. Entre las 13 personas que evaluaron esas funciones del prototipo, las 13 encontraron útil el semáforo y el resumen exportable.

Mapa de empatía 2. Dueños y encargados de talleres mecánicos y refaccionarias locales en Xalapa.

| Dimensión | Observaciones del segmento |
| -- | -- |
| Qué piensa y siente | Le preocupa que sus clientes no regresen a tiempo y vuelvan solo cuando la moto ya trae una falla grave. Busca atraer ventas constantes en semanas flojas sin gastar en publicidad incierta ni instalar programas complejos. |
| Qué oye | Clientes que piden descuentos por acudir con frecuencia o comprar el kit completo. Otros comerciantes que dudan del retorno de anuncios en redes sociales y proveedores que sugieren rotar consumibles básicos. |
| Qué ve | Alta competencia en los corredores comerciales de Xalapa, motociclistas que compran piezas para mantenimiento en casa y temporadas bajas marcadas al inicio del año y en semanas de lluvia fuerte. |
| Qué dice y hace | Atiende directamente en mostrador con su celular, anota servicios en libreta sin recordatorios automáticos y evalúa cualquier herramienta comercial por los clientes reales que entran a comprar. |
| Esfuerzos y frustraciones | Riesgo de pagar una cuota fija sin comprobar visitas nuevas, falta de tiempo en horas pico para capturar datos en computadora y rechazo a reseñas públicas injustas. |
| Resultados esperados | Comprobar primeros diez clientes reales sin costo antes de pagar, validar códigos en segundos desde un enlace web en su celular y contar con una tarifa clara y predecible. |

Para el comercio, el mapa plantea que al dueño le preocupa que los clientes dejen pasar el servicio y regresen hasta que la moto falla. Ve otros negocios en la zona, personas que buscan un taller de confianza y compradores de piezas para servicio en casa. En mostrador puede oír solicitudes de descuento y, de otros negocios, dudas sobre cuánto rinde la publicidad en redes. El mapa recoge la atención desde el celular y el registro en libreta como formas de trabajo que debemos contrastar. Las entrevistas preguntan en qué semanas baja la afluencia y si el encargado acostumbra recordar el siguiente servicio.

Los esfuerzos previstos son sostener un descuento, evitar otra tarea de captura en horas de mucho trabajo y saber si una promoción pagada se refleja en ventas. La prueba por volumen permite comprobar la llegada de clientes con un código que se valida desde el celular. El cartel con código QR facilita que el comercio recomiende la aplicación en el mostrador. El resultado esperado es que el dueño vea cuántas visitas se concretan y pueda decidir si le conviene pagar por seguir participando. Del lado de los conductores, 61.5% de los 13 que evaluaron el prototipo expresó interés en un recordatorio de su taller de confianza. Del lado comercial, la respuesta sigue pendiente de las entrevistas.

## Análisis de Oportunidades y Propuesta de Solución

### Descripción de Oportunidad(es) de Solución

Cuatro de los 14 motociclistas del piloto usaban iPhone, lo que equivale a 28.6%. Esto dio una razón concreta para diseñar desde el inicio para Android e iOS. También vimos una oportunidad en la compra de piezas, ya que 50% cambiaba el aceite en casa. Al sumar refaccionarias, el aviso puede llevar a una compra de insumos para esa persona y a una visita al taller para quien necesita que le hagan el servicio.

La avería del odómetro se puede atender con dos criterios de seguimiento. La aplicación estima el recorrido a partir de la rutina declarada y mide cuánto tiempo ha pasado desde el último servicio. El aviso llega cuando se cumple primero uno de los dos intervalos. Una confirmación semanal de un toque actualiza la rutina sin pedir kilómetros exactos. En el piloto, 10 de las 13 personas que revisaron esa función aprobaron el mecanismo.

El uso de SQLite permite guardar el historial directamente en el teléfono. Así, el seguimiento gratuito puede funcionar sin conexión y con $0 de costo de servidor para el almacenamiento y cálculo de cada usuario de esa versión. El respaldo en la nube y la comprobación de promociones tienen infraestructura propia. Esta decisión permite ofrecer el recordatorio y la bitácora desde el inicio y reservar el costo de sincronizar historiales para las cuentas que lo necesitan.

### Propuesta de Solución

La aplicación gratuita permite registrar una moto y mantener sus datos en el teléfono. El semáforo muestra en verde las piezas al corriente, en amarillo las que se acercan al servicio y en rojo las que ya alcanzaron el intervalo previsto. El conductor puede registrar lo que hizo en casa o en el taller y exportar gratis su historial en PDF. Así tiene a la mano la fecha y el tipo de servicio cuando necesita consultar o compartir esa información.

Itinera Pro cuesta $49 MXN al mes o $449 MXN en pago anual. La suscripción se centra en administrar dos o más motos y respaldar en la nube el historial y las fotos de los comprobantes para recuperarlos al cambiar de teléfono. Incluye como complementos una silueta interactiva en dos dimensiones, que ubica las piezas y muestra su estado, y un planeador que calcula cuánto apartar por semana o quincena para el siguiente servicio.

Las promociones locales vinculan el aviso amarillo o rojo con una oferta de un taller o refaccionaria. El usuario lleva un código corto y el encargado lo valida desde un enlace web en el celular. El comercio recibe gratis a los primeros 10 clientes comprobados por este medio. Después puede contratar la cuota principal de $399 MXN al mes o usar temporalmente el esquema de $35 MXN por venta comprobada mientras evalúa el volumen. El descuento y las condiciones de cobro se contrastarán en las entrevistas comerciales. La oferta aparece identificada como promoción pagada para que el motociclista pueda decidir si le conviene usarla.

## La Empresa

Itinera S.A.S. es una microempresa de base tecnológica dedicada al mantenimiento preventivo de motocicletas ligeras. Desarrolla una aplicación móvil que estima cuándo conviene atender cinco consumibles, avisa con anticipación y guarda el historial de cada servicio. El seguimiento de una moto es gratuito. La empresa vende una suscripción opcional para quienes requieren administrar varias motos o respaldar sus registros y cobra a talleres y refaccionarias por publicar promociones locales con canjes comprobables.

El domicilio administrativo y la operación piloto se ubican en Xalapa, Veracruz. Los tres socios trabajan de forma remota y realizan en campo las pruebas y visitas a comercios de la zona. Google Play y Apple App Store permiten distribuir la aplicación en todo México desde el lanzamiento. La presencia comercial se desarrolla ciudad por ciudad, empezando por Xalapa, donde el equipo puede visitar los mostradores y acompañar las primeras validaciones.

### Misión

Prevenir las fallas mecánicas, los gastos correctivos imprevistos y la pérdida de movilidad asociados con la mala gestión del mantenimiento en motocicletas ligeras en México, por medio de una aplicación móvil sencilla y sin fricción que anticipa los servicios según la rutina diaria, conserva el historial del vehículo sin cobros de entrada y acerca descuentos comprobables en talleres y refaccionarias locales.

### Visión

Consolidar en tres años una microempresa tecnológica rentable y reconocida en México por el cuidado preventivo de motocicletas ligeras, con ingresos propios provenientes de suscripciones nacionales y promociones comprobables con talleres y refaccionarias en las principales ciudades del país.

### Filosofía/Valores

Nuestra filosofía parte del minimalismo aplicado desde la ingeniería de software. Como ingenieros sabemos que mientras más código y funciones se agregan sin necesidad, mayor es la superficie de error y más difícil resulta mantener un producto confiable. Ese principio guía tanto el diseño limpio de la aplicación, las presentaciones y los diagramas, como las decisiones de negocio: limitar la primera etapa únicamente a motocicletas ligeras reduce la superficie operativa y logística para que un equipo de tres personas pueda atenderla con calidad.

Creemos que es mejor elegir un problema pequeño y resolverlo bien antes que intentar abarcar demasiado desde el inicio. Buscamos crecer de forma paciente y constante, como un árbol de pino al que se riega poco a poco, se cuida con regularidad y se deja fortalecer con el tiempo. Esa misma convicción explica por qué trabajamos con escenarios financieros conservadores, presupuestamos el trabajo de los socios desde el primer mes y condicionamos cualquier nueva contratación a que los ingresos puedan sostenerla.

A ello se suman la transparencia comercial y la privacidad desde el diseño. El usuario debe conocer con claridad qué es gratuito, qué cuesta la suscripción y cuándo una oferta corresponde a una promoción pagada antes de tomar cualquier decisión, manteniendo su historial gratuito en el teléfono y el control total sobre sus datos si decide activar o borrar el respaldo en la nube.

### Políticas de la empresa

Los socios y colaboradores deben tratar con respeto a usuarios y comercios, documentar las incidencias y resguardar los accesos corporativos. Antes de publicar una actualización, el equipo prueba en teléfonos Android y iOS reales que la aplicación abra y guarde registros sin internet y que los avisos sigan funcionando cuando el odómetro de la moto esté descompuesto. Quienes participen en el desarrollo firman acuerdos de confidencialidad y cesión de derechos a favor de la sociedad. La Dirección General autoriza el gasto conforme al presupuesto y al avance de la operación.

El seguimiento de una moto, su bitácora y el resumen exportable se mantienen gratuitos. Itinera prescinde de AdMob y de publicidad invasiva como banners y anuncios intersticiales. Las ofertas de talleres y refaccionarias se identifican con la leyenda «Promoción pagada» y el nombre del comercio. Aparecen dentro del detalle del consumible en amarillo o rojo, se pueden desactivar en Ajustes y se muestran sin reseñas, estrellas, clasificaciones ni certificaciones de talleres. Antes de contratar Pro, el usuario puede consultar el precio, la periodicidad y las condiciones de cancelación.

El tratamiento de datos se rige por la Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). La versión gratuita funciona sin cuenta y guarda el historial en el teléfono. El respaldo en la nube requiere consentimiento expreso y solo utiliza la información necesaria para prestar el servicio. Se prohíbe vender datos personales y se ofrece un medio directo para ejercer los derechos de Acceso, Rectificación, Cancelación y Oposición (ARCO).

El teletrabajo se organiza conforme a la NOM-037-STPS-2023. La empresa revisa las condiciones de ergonomía y seguridad eléctrica y aporta $600 MXN mensuales por socio para luz e internet. La atención se presta en tres capas sin bots de pago. Las dudas comunes se resuelven con preguntas frecuentes y videos dentro de la app. Los usuarios gratuitos pueden escribir por correo o formulario, con respuesta prevista en 24 a 48 horas hábiles. El WhatsApp Business privado se reserva a comercios aliados e incidencias de cuentas Pro activas.

### Organigrama

![Organigrama y plazas de Itinera S.A.S.](figuras/organigrama_itinera.png)

La estructura de arranque distribuye la responsabilidad de la empresa en tres niveles. Dirección General decide las prioridades y conduce la relación con comercios. Tecnología se encarga de construir y publicar el producto, mientras que Aseguramiento de Calidad prueba las entregas y atiende incidencias. Cada área tiene un titular desde el inicio. Los tres socios trabajan cuatro horas diarias durante el Año 1 y pasan a tiempo completo en el Año 2.

| Nivel | Área o puesto | Plazas activas en Años 1–2 | Vacantes iniciales | Previsión de plazas |
| -- | -- | -- | -- | -- |
| Alta dirección | Dirección General, Producto y Relación Comercial | 1 | 0 | Continúa en el Año 3 |
| Dirección intermedia | Dirección de Tecnología e Implementación | 1 | 0 | Continúa en el Año 3 |
| Nivel operativo | Aseguramiento de Calidad, Pruebas en Campo y Soporte | 1 | 0 | Continúa en el Año 3 |
| Nivel operativo | Atención a Comercios y Marketing Digital | 0 | 0 | 1 plaza condicionada de julio a diciembre del Año 3 |
| Nivel operativo | Desarrollo móvil de apoyo | 0 | 0 | Segunda plaza diferida al Año 4 |
| Apoyo externo | Contabilidad, nómina y cumplimiento fiscal y patronal | Servicio externo | 0 | Honorarios de $3,500 MXN al mes desde la constitución |

En alta dirección, Gerardo Abraham Barrón Gómez ocupa la Dirección General, Producto y Relación Comercial. Representa a la sociedad, ordena las prioridades de desarrollo, administra el presupuesto y coordina al despacho contable. En Xalapa dirige las entrevistas y los acuerdos iniciales con talleres y refaccionarias. También define los guiones de los videos y decide qué contenidos ameritan pauta o una colaboración con creadores. Como respaldo técnico secundario, cuenta con acceso corporativo al repositorio, a la documentación, a los servicios en la nube y a las cuentas de tiendas para atender fallos críticos o dar continuidad a una entrega durante una ausencia de Edgar.

En dirección intermedia, Edgar Vázquez García dirige Tecnología e Implementación. Es responsable de la base de código para Android e iOS, el almacenamiento local en SQLite y el cálculo de los avisos por recorrido y tiempo. También implementa el respaldo en la nube, los cobros de Pro y el portal comercial, y se encarga de la seguridad, el control de versiones y la publicación en tiendas. Su puesto queda libre de carga de marketing para concentrar el tiempo de desarrollo en las entregas y en corregir las incidencias que detecte el área operativa.

En el nivel operativo, Alberto Villalba Figueroa está a cargo de Aseguramiento de Calidad (QA), Pruebas en Campo y Soporte. Prueba las versiones en dispositivos Android y iOS reales, reproduce los fallos que reportan los usuarios y entrega a Tecnología los pasos para verificarlos. Aplica encuestas en Xalapa, recoge observaciones de los motociclistas y prepara guías breves a partir de dudas frecuentes. Atiende el correo y el canal privado conforme a las reglas de soporte y graba de dos a tres videos cortos por semana con guiones de Dirección Comercial.

El despacho contable externo timbra la nómina, prepara las declaraciones y da seguimiento a las cuotas de seguridad social. La primera plaza adicional, Atención a Comercios y Marketing Digital, apoyará el alta y seguimiento de negocios y la difusión. El estudio financiero presupuesta $13,458 MXN mensuales con carga patronal del IMSS de julio a diciembre del Año 3. La plaza se abre si el flujo operativo se sostiene por encima del punto de equilibrio. El puesto de desarrollo móvil de apoyo se difiere al Año 4.

### Estructura Legal-Fiscal

Itinera se constituirá como Sociedad por Acciones Simplificada (S.A.S.) en línea ante la Secretaría de Economía, con la firma electrónica de los socios. El presupuesto prevé $0 MXN en gastos notariales y $4,000 MXN por una sola asesoría para estatutos, alta fiscal y registro patronal. La sociedad contará con una cuenta bancaria corporativa para recibir las liquidaciones de las tiendas y los pagos de comercios.

El plan contempla el alta ante el Servicio de Administración Tributaria (SAT) en el Régimen Simplificado de Confianza para Personas Morales (RESICO-PM), con trámite del RFC, la e.firma de la sociedad y los certificados de sello digital (CSD). Los talleres y refaccionarias liquidarán sus cuotas por transferencia SPEI y recibirán un CFDI 4.0. El despacho contable atenderá el timbrado de nómina, las declaraciones mensuales, la declaración anual y el entero de las cuotas que correspondan.

En materia laboral, se contempla el alta patronal ante el IMSS y el cumplimiento de las obligaciones con el Infonavit. El Año 1 se presupuesta a media jornada, con sueldo proporcional por socio y cotización al IMSS sobre el piso de un salario mínimo general conforme al artículo 29, fracción III, de la Ley del Seguro Social. La nómina de los tres socios, incluida la carga patronal estimada, asciende a $21,561 MXN mensuales. El paso a jornada completa se incorpora al presupuesto del Año 2.

Para proteger la marca, se prevé registrar el nombre y logotipo ante el Instituto Mexicano de la Propiedad Industrial (IMPI) en las clases 9, para software descargable, y 42, para servicios tecnológicos. El costo estimado de ambas clases en línea es de $5,628 MXN. El registro del programa de computación ante el Instituto Nacional del Derecho de Autor (INDAUTOR) se presupuesta en $367 MXN mediante el formato RPDA-01. Los tres socios firmarán la cesión de derechos patrimoniales a favor de la sociedad.

El aviso de privacidad explica el tratamiento de datos conforme a la LFPDPPP. Cuando se activa el respaldo de Pro, la aplicación solicita consentimiento expreso, cifra el envío de información con TLS/HTTPS y protege los datos almacenados en la nube con AES-256. La cuenta y el historial respaldado se pueden borrar de forma definitiva mediante la opción prevista para ejercer los derechos ARCO.

Google Play requiere una cuenta corporativa de desarrollador con un pago único de $25 USD, verificación de la empresa, un paquete Android App Bundle firmado y la declaración de Seguridad de Datos. Apple exige una membresía de $99 USD al año en el Apple Developer Program, el número D-U-N-S de la S.A.S., que se tramita sin costo, y una compilación firmada en macOS. Las suscripciones se cobran dentro de la aplicación. El presupuesto toma la comisión reducida de 15% prevista para Apple mediante el App Store Small Business Program y para Google Play conforme a su esquema aplicable.

Con esta estructura, Itinera puede presupuestar salarios desde el arranque, contratar con comercios a nombre de la sociedad y mantener bajo una misma titularidad el software, la marca y las cuentas de distribución.

## Modelo de Negocio

### Modelo de Negocio Canvas

Resumen del modelo de negocio en sus nueve módulos.

| Módulo | Resumen operativo de Itinera |
| -- | -- |
| 1) Segmento de Clientes | Motociclistas urbanos y de trabajo independiente con unidades de 110 a 250 cc en México, junto con dueños y encargados de talleres y refaccionarias locales iniciando en Xalapa. |
| 2) Propuesta de Valor | Seguimiento preventivo gratuito de cinco consumibles por rutina y tiempo, sin internet ni odómetro y sin anuncios; suscripción opcional para varias motos y respaldo en nube; y visitas comprobables para comercios locales tras diez clientes de prueba sin costo. |
| 3) Canal de Distribución | Google Play y Apple App Store a escala nacional, difusión orgánica en video corto, búsqueda en tiendas, carteles con código QR en mostradores, pauta selectiva y visitas directas en Xalapa que luego pasan a un portal web de autoservicio. |
| 4) Relación con el Cliente | Atención escalonada en tres capas sin bots de pago: guías y preguntas frecuentes en la aplicación, correo para usuarios gratuitos y WhatsApp Business privado reservado a comercios aliados y cuentas Pro activas. |
| 5) Flujos de Ingreso | Versión base gratuita, suscripción Itinera Pro ($49 MXN al mes o $449 al año en Años 1 y 2; $52 o $479 en Año 3) y promociones locales ($399 MXN al mes o $35 por venta comprobada tras la prueba de diez clientes, liquidados por SPEI con factura CFDI 4.0). |
| 6) Recursos Clave | Base de código única para Android e iOS, almacenamiento local SQLite a costo cero de servidor en la versión gratuita, equipo fundador de tres socios, propiedad intelectual registrada y capital de trabajo inicial. |
| 7) Actividades Clave | Desarrollo y pruebas físicas en dispositivos reales, levantamiento de campo, afiliación y acompañamiento de comercios en Xalapa, producción de video corto semanal y cumplimiento fiscal y de privacidad. |
| 8) Aliados Clave | Talleres y refaccionarias aliados en Xalapa, despacho contable externo, Google Play y Apple App Store, proveedores de nube y compilación remota, y microcreadores motociclistas. |
| 9) Estructura de Costos | Gastos iniciales únicos de $14,745 MXN y costos fijos mensuales en media jornada de $28,361 MXN en etapa preoperativa y $32,061 MXN desde el Mes 3, con inflación anual en Años 2 y 3, reinversión variable de 10% sobre ingresos y una plaza adicional en el segundo semestre del Año 3. |

1) Segmento de Clientes

El primer grupo lo forman quienes tienen una motocicleta ligera urbana, de trabajo o una motoneta de 110 a 250 cc. Incluye a estudiantes, personas que se trasladan al trabajo y repartidores independientes que son dueños de su unidad y cubren su mantenimiento. La aplicación parte de rutinas distintas de uso y admite una plantilla editable para otras cilindradas. En el piloto exploratorio con 14 motociclistas, ninguno usaba una app para llevar el control y 57.1% confiaba en su memoria o atendía la moto hasta que fallaba. Ese hábito orienta la propuesta gratuita hacia avisos sencillos y un historial fácil de consultar.

Dentro de ese grupo, Itinera Pro atiende a quienes administran dos o más motocicletas de uso personal o familiar o necesitan conservar recibos y registros al cambiar de teléfono. Ambos perfiles llegan por las mismas tiendas y pueden empezar con una sola unidad antes de decidir si la suscripción les conviene.

El segmento comercial reúne talleres, refaccionarias y negocios mixtos con mostrador. Los talleres pueden recibir a quien necesita un servicio y las refaccionarias a quien compra la pieza para hacer el trabajo por su cuenta. Xalapa permite reunir ambos públicos en una misma zona. Para el comercio, la propuesta depende de que existan motociclistas activos cerca y de que la validación vincule sus visitas con una promoción concreta.

2) Propuesta de Valor

Itinera convierte la rutina de manejo en una fecha estimada de mantenimiento. Al configurar la motocicleta, el usuario indica cómo y cuántos días la usa. Con esa información, la aplicación estima el recorrido y lo compara con el tiempo transcurrido para cada consumible. El semáforo muestra qué piezas están bien, cuáles conviene presupuestar y cuáles ya requieren atención. La confirmación semanal toma un toque y el criterio por calendario sigue funcionando cuando el odómetro está descompuesto. La bitácora guarda trabajos hechos en casa o en taller y permite compartir el resumen sin costo.

Para quienes tienen varias motos, Pro reúne el historial de cada unidad en una cuenta y respalda en la nube los registros y las fotos de comprobantes. La silueta interactiva ayuda a localizar la pieza y el planeador de ahorro traduce la próxima fecha de servicio en un monto que se puede apartar por semana o quincena. Estas funciones complementan el control que ya se ofrece desde la versión gratuita.

Para talleres y refaccionarias, la app muestra la oferta cuando el usuario consulta un consumible próximo a vencer o vencido en la zona del negocio. El código comprobado en mostrador permite medir cuántos clientes llegaron por esa oferta. Así, el aviso aporta al motociclista información para actuar y al comercio una visita atribuible a su promoción.

3) Canal de Distribución

Google Play y Apple App Store distribuyen la versión gratuita y permiten activar Pro en todo México desde el Mes 3. En el Año 1, el equipo opera cuatro vías de adquisición sin contratar una agencia. La primera combina el posicionamiento orgánico en las tiendas (ASO) con presencia en comunidades motociclistas de Facebook y WhatsApp. La segunda publica videos cortos de mecánica práctica en TikTok, Reels y Shorts. La tercera aprovecha la recomendación entre personas mediante el PDF gratuito y los carteles con código QR. La cuarta impulsa con pauta los videos que ya mostraron buena respuesta y contempla colaboraciones puntuales con microcreadores motociclistas.

Entre los Meses 4 y 6, el equipo combina visitas a mostradores con un circuito hiperlocal en Xalapa. Los carteles QR de 25 a 30 comercios piloto acercan la app a su clientela habitual. La difusión en la comunidad universitaria de la UV y en grupos locales de repartidores y motociclistas se complementa con pauta segmentada a la ciudad. Concentrar la difusión ayuda a reunir usuarios cerca de los negocios que necesitan completar los primeros diez canjes de prueba. En los Años 2 y 3, el portal de autoservicio y el cartel descargable permiten replicar el canal en ciudades con suficientes usuarios activos.

4) Relación con el Cliente

La atención se organiza para que el equipo pueda cubrirla con tres socios. La primera capa es de autoservicio y ofrece preguntas frecuentes y videos cortos dentro de la app, por ejemplo, para entender una alerta o registrar un cambio de aceite. La segunda recibe consultas por correo o formulario para usuarios gratuitos, con un plazo previsto de 24 a 48 horas hábiles. La tercera usa WhatsApp Business gratuito, con horario fijo y un enlace privado que aparece únicamente en el portal de comercios y en las cuentas Pro activas. Esta capa atiende a los negocios aliados y las incidencias de la suscripción sin contratar bots de pago.

Aseguramiento de Calidad recibe los reportes y envía a Tecnología los fallos que puede reproducir. Las preguntas recurrentes alimentan las guías y los videos, que también sirven como material de difusión. Para un comercio, resolver una duda sobre el código evita interrumpir la atención en mostrador y ayuda a conservar un registro confiable para la prueba y la facturación.

La relación también depende de explicar qué se cobra y qué datos se guardan. El usuario conoce las condiciones antes de suscribirse, puede desactivar las ofertas locales y dispone de un medio para solicitar la eliminación de sus datos respaldados.

5) Flujos de Ingreso

La versión base cuesta $0 MXN y cubre el historial, los avisos y el resumen de una motocicleta. Su función comercial es facilitar la adopción y dar alcance a las ofertas locales en las plazas activas. Itinera Pro cuesta $49 MXN al mes o $449 MXN al año en los Años 1 y 2. En el Año 3 pasa a $52 MXN mensuales o $479 MXN anuales. El pago mensual es la modalidad principal. El anual adelanta liquidez y cubre doce meses de servicio. La permanencia se apoya en el uso continuo de dos o más motos y en el respaldo en la nube con fotos. El cobro se realiza dentro de la app mediante las tiendas.

Los talleres y refaccionarias reciben una prueba gratuita de diez clientes comprobados en mostrador. El piloto comercial se activa en los Meses 4 y 5, con facturación prevista desde el Mes 6 para los negocios que completen la prueba. La modalidad principal es la cuota fija de $399 MXN al mes durante los Años 1 y 2, y de $429 MXN en el Año 3. Al desligar el cobro de cada canje, la cuota elimina el incentivo económico de omitir códigos o aplicar descuentos por fuera. La tarifa de $35 MXN por venta comprobada funciona como rampa temporal para negocios con poco volumen. Los pagos comerciales se reciben por SPEI contra CFDI 4.0.

6) Recursos Clave

El código multiplataforma permite mantener una sola implementación para Android e iOS. La versión gratuita guarda en SQLite, dentro del teléfono, el perfil de la moto, los intervalos y la bitácora. Sus avisos y el resumen se generan localmente. Ese diseño representa $0 MXN en servidores por usuario gratuito y vincula la decisión de ofrecer un plan de entrada a costo cero con la capacidad de sostener su crecimiento. El servicio en la nube se destina al respaldo de Pro y a la operación de los códigos comerciales, que corresponden a los dos flujos de ingreso.

Los tres cofundadores aportan su trabajo, tres computadoras portátiles y teléfonos de prueba Android e iOS. El repositorio y las cuentas bajo control de la sociedad permiten a Tecnología publicar actualizaciones y a Dirección General intervenir como respaldo técnico si es necesario. La marca, el registro del programa y los convenios de cesión respaldan la titularidad del producto que la sociedad distribuye y cobra.

El capital de trabajo permite cubrir nómina, contabilidad, pruebas y trabajo de campo durante el periodo en que todavía se construye la base de suscriptores y comercios. El prototipo navegable y los contactos con la comunidad de la UV ayudan a probar los recorridos de uso antes de terminar la versión de tiendas.

7) Actividades Clave

Antes del lanzamiento, el equipo completa en paralelo las encuestas a motociclistas, las entrevistas a comercios, los trámites de la sociedad y la construcción de la versión 1.0. Las entrevistas en mostrador sirven para revisar qué descuentos puede sostener cada negocio y cómo se validará un código durante una venta. Tecnología implementa la proyección de recorrido, los avisos, los registros locales y las funciones que usan la nube. Aseguramiento de Calidad prueba el alta, el registro de servicios y los avisos en dispositivos reales antes de cada publicación, incluida la operación sin internet y con odómetro descompuesto.

Tras publicar en el Mes 3, el equipo mantiene la aplicación, atiende incidencias y prepara contenido corto para captar usuarios. En Xalapa, Dirección General conduce las visitas, explica la prueba por volumen y entrega los materiales de mostrador. Durante la prueba, el comercio valida códigos y puede ver cuántos clientes se han comprobado. Ese registro permite dar seguimiento a las primeras renovaciones y, si el negocio elige pagar por venta, respaldar la facturación.

El despacho contable procesa las obligaciones fiscales y patronales mientras Dirección General sigue el presupuesto. Junto con las renovaciones Pro y comerciales, ese control ayuda a decidir cuándo ampliar la captación y cuándo existen ingresos suficientes para sostener la nueva plaza.

8) Aliados Clave

Google y Apple aportan los canales de descarga y la infraestructura de cobro de las suscripciones. Sus requisitos de publicación orientan el empaquetado, las pruebas y las declaraciones de privacidad. La comisión de tienda se incorpora al cálculo del ingreso neto de Pro. Los proveedores de nube y compilación remota cubren el respaldo de fotos, el portal comercial y la compilación de iOS en macOS. Estos servicios permiten concentrar el gasto técnico en las funciones que requieren conexión y en entregar el producto a ambas tiendas.

Los talleres y refaccionarias aliados son a la vez clientes y puntos de distribución. Con la validación de códigos comprueban si la oferta generó una visita. Con el cartel QR invitan a su clientela habitual a descargar la versión gratuita. Esa doble participación ayuda a que haya más usuarios cerca de los comercios y a que las ofertas se muestren donde se pueden canjear. Los microcreadores participan en colaboraciones puntuales para difundir contenidos prácticos entre públicos afines.

El despacho contable externo aporta experiencia fiscal y de nómina al equipo fundador. Su trabajo permite timbrar la nómina, calcular cuotas y emitir facturas a los negocios. Es un costo fijo desde la constitución y sostiene tanto la relación laboral con los socios como el cobro comercial por SPEI.

9) Estructura de Costos

El gasto inicial, en el momento cero, es de $14,745 MXN. Comprende $4,000 MXN de asesoría para la S.A.S. y las altas, $5,628 MXN del registro de marca, $367 MXN del registro ante INDAUTOR, $2,500 MXN presupuestados para las licencias de tiendas y $2,250 MXN para 30 kits piloto de mostrador. La nómina del Año 1 se presupuesta a media jornada en $21,561 MXN mensuales, con carga patronal. El techo fijo asciende a $28,361 MXN en cada uno de los dos meses preoperativos y a $32,061 MXN al mes desde el Mes 3.

Al iniciar la operación, el gasto fijo incorpora contabilidad, apoyo de teletrabajo, herramientas técnicas, difusión base y trabajo de campo. La pauta adicional se financia con una reinversión variable de 10% de los ingresos netos. Así, el esfuerzo del canal pagado se ajusta al ingreso de suscripciones y promociones. El almacenamiento local evita agregar un costo de servidor por cada descarga gratuita.

En los Años 2 y 3, el presupuesto incorpora un aumento anual de 6% en nómina y 4% en gastos fijos no salariales. Desde el Año 2, los socios pasan a tiempo completo. De julio a diciembre del Año 3 se prevén $13,458 MXN mensuales para la plaza condicionada de Atención a Comercios y Marketing Digital. La segunda plaza se difiere al Año 4.

El modelo depende de que la versión gratuita sea útil para una moto, de que Pro resuelva necesidades continuas y de que los comercios puedan comprobar las visitas que reciben. Los canales, el soporte y la estructura de costos se diseñaron para sostener esas tres condiciones con el equipo fundador. El crecimiento comercial y la contratación se escalonan conforme se comprueben los canjes, las renovaciones y el flujo operativo.

## Prototipo

El prototipo navegable presenta el recorrido del motociclista desde la configuración inicial hasta el registro y la exportación de un servicio. También muestra cómo un taller o una refaccionaria valida una promoción. Las capturas corresponden a la demostración web y usan datos de ejemplo. La versión móvil prevista comparte una base de código para Android e iOS y conserva en SQLite el perfil, los intervalos y el historial de la versión gratuita, incluso cuando el teléfono está sin internet.

### Configuración, tablero y avisos

![Configuración inicial en menos de 30 segundos](../prototype/captures/captura-1.png)

La primera captura muestra el segundo de tres pasos del alta, cuyo objetivo es completarse en menos de 30 segundos. La persona elige cómo usa su moto en un día normal, cuántos días la maneja y si funciona su odómetro. La lectura del tablero sirve como punto de partida cuando está disponible. Con un odómetro descompuesto, la estimación parte de la rutina y conserva el respaldo del calendario. Según el tipo de moto, Itinera asigna cadena o banda CVT y deja corregir esa selección en Ajustes. Esto permite aplicar tareas distintas desde el inicio. La cadena requiere lubricación y ajuste, mientras que para una banda CVT corresponden la inspección y el reemplazo en sus intervalos.

![Pantalla de inicio con silueta 2D y semáforo de cinco piezas](../prototype/captures/captura-2.png)

El tablero resume el estado del aceite, la transmisión, los frenos, la bujía y las llantas. Para cada consumible, el motor compara el avance por recorrido estimado y por tiempo desde el último servicio. Se toma el criterio que llegue primero al límite. El verde indica que el avance está por debajo de 80%, el amarillo abre la ventana para presupuestar a partir de 80% y el rojo indica que se llegó al intervalo de servicio. En la captura, la cadena tiene prioridad por estar vencida y el aceite aparece como un gasto próximo. Registrar el servicio actualiza el ciclo de los consumibles atendidos.

La silueta vectorial de Pro tiene cuatro variantes que corresponden a motoneta automática, moto de calle o trabajo, doble propósito y deportiva o de alta cilindrada. Los pines ubican las piezas, reflejan su semáforo y abren el detalle al tocarlos. El planeador de Pro muestra cuánto conviene apartar por quincena para el próximo servicio. El monto que aparece en la captura pertenece al ejemplo. La vista reúne la próxima tarea y su presupuesto para facilitar la decisión de cuándo atenderla.

![Confirmación semanal en pantalla de bloqueo](../prototype/captures/captura-3.png)

La tercera captura simula la notificación en la pantalla de bloqueo. Con «Sí», «Menos» o «Más», el usuario indica si su rutina cambió durante la semana sin escribir kilómetros ni abrir la aplicación. La respuesta ajusta la estimación con una media móvil de cuatro semanas. La segunda tarjeta muestra un aviso distinto, emitido al entrar el aceite en la ventana preventiva. La confirmación mantiene al día la proyección y el aviso convierte ese dato en una tarea con una fecha aproximada.

### Historial y promociones en mostrador

![Resumen de mantenimiento exportable gratuito](../prototype/captures/captura-4.png)

El resumen muestra el estado actual de los cinco consumibles y los servicios registrados, con su fecha y quién los realizó. La persona puede generar un PDF con los últimos seis meses o con todo el historial y decidir si incluye los montos. Puede guardar una copia, mostrarla para cotizar o compartirla al vender la motocicleta. La exportación se genera localmente y permanece disponible en el plan base. La marca discreta de Itinera en el documento facilita que quien recibe el historial conozca la aplicación.

![Detalle de consumible en alerta con promoción local opcional](../prototype/captures/captura-5.png)

En el detalle del aceite se ve por qué apareció el aviso amarillo. En el ejemplo, el avance es de 82% por recorrido y 58% por tiempo, con vencimiento primero por recorrido. La pantalla ofrece indicaciones breves de revisión y una acción para registrar el servicio. Debajo de la alerta aparece una oferta de ejemplo identificada como «Promoción pagada», con el nombre del comercio, la vigencia y el código de canje. Se muestra como máximo una oferta por consumible en amarillo o rojo dentro de la zona del comercio. El usuario puede desactivar las promociones desde Ajustes. El usuario conserva a la vista la información de mantenimiento que motivó la consulta.

![Portal web de validación para talleres y refaccionarias](../prototype/captures/captura-6.png)

El encargado abre un enlace web desde su celular y escribe el mismo código que muestra la app. El portal confirma si el código es válido y actualiza el avance de la prueba por volumen. La captura ilustra el proceso con cuatro de diez clientes ya comprobados y un cartel con QR para descargar la app. Las cantidades del ejemplo son datos de demostración. La validación prescinde de instalar software o disponer de una computadora en caja. Para el negocio, el registro respalda el conteo de la prueba y, cuando aplique, las ventas facturadas por canje. El cartel de mostrador permite que la clientela habitual entre al mismo circuito desde la versión gratuita.

### Modo oscuro y suscripción

![Modo oscuro nativo en pantalla de inicio](../prototype/captures/captura-7.png)

El modo oscuro conserva la jerarquía del tablero. La cadena vencida y el aceite próximo a servicio mantienen sus colores, iconos y etiquetas, y el botón para registrar un servicio sigue visible. La distinción entre «Bien», «Ve juntando» y «Ya toca» se puede leer por texto además del color. El tema oscuro responde a una petición del piloto y mantiene el mismo recorrido de consulta y registro.

![Pantalla transparente de suscripción Itinera Pro](../prototype/captures/captura-8.png)

La pantalla de Pro presenta los precios de los Años 1 y 2, $49 MXN al mes o $449 MXN al año. Enumera la gestión de dos o más motos, el respaldo con fotos, la silueta interactiva y el planeador de ahorro. La sección de la versión gratuita confirma qué se conserva con una moto, incluido el semáforo y el resumen exportable a $0 MXN. También informa que el cobro se realiza por Google Play o App Store, que la suscripción se puede cancelar sin penalización y que es posible borrar los datos respaldados. El usuario puede revisar estas condiciones antes de decidir si le conviene pagar.

### Ajustes a partir del piloto

Los comentarios del piloto pidieron modo oscuro y una imagen de la moto que mostrara dónde está cada pieza y cómo cambia su estado. El equipo incorporó el tema oscuro y resolvió la ubicación con la silueta 2D en cuatro tipos de moto. Los 13 participantes que completaron la validación consideraron útil el resumen, lo que respaldó mantener su exportación gratuita. La mitad de los 14 motociclistas consultados cambiaba su propio aceite. Ese hábito motivó incluir refaccionarias junto con talleres para cubrir tanto la compra de una pieza como la contratación del servicio.

La aceptación del semáforo por los 13 participantes que evaluaron el producto respaldó un tablero limpio, con estados y acciones legibles de un vistazo. La oferta comercial quedó dentro del detalle de la pieza en alerta, donde tiene relación con la consulta. El piloto orientó estas decisiones de interfaz y de alcance. La respuesta de los negocios y el volumen de canjes se comprobarán en mostrador durante la fase comercial de Xalapa.

## Estudio de Mercado

### Metodología

El estudio buscó conocer cómo mantienen su moto los conductores, qué funciones de Itinera usarían después de ver el prototipo y cuánto estarían dispuestos a pagar. Para talleres y refaccionarias, el objetivo fue diseñar un levantamiento que permita medir su flujo de clientes y evaluar qué descuentos y formas de cobro pueden sostener. La distribución de la aplicación se proyecta para todo México. El sondeo piloto se centró en Xalapa y su zona conurbada. Las visitas a comercios se programaron dentro del municipio de Xalapa.

El marco nacional de referencia son los 10,547,500 registros de motocicletas de la estadística VMRC del INEGI para 2025. En Xalapa se estiman alrededor de 40,000 motocicletas circulantes. El estudio de mercado distingue esta estimación del antecedente de 23,159 unidades registradas en 2021 que retoma del CEIEG y el INEGI. Para los comercios, la consulta municipal al DENUE identificó 213 establecimientos, con 88 talleres de reparación y mantenimiento de motocicletas (SCIAN 811492) y 125 comercios de motocicletas y refacciones (SCIAN 468311). Las visitas permitirán identificar cuáles de estos últimos tienen un mostrador de refacciones activo.

La meta de levantamiento con motociclistas se calculó con la fórmula para población finita n = (z² × N × p × q) / [e² × (N − 1) + z² × p × q]. Con N = 40,000, z = 1.96 para 95% de confianza y p = q = 0.50, el cálculo da n = 381 para e = 5%, n = 196 para e = 7% y n = 96 para e = 10%. Son metas de tamaño bajo el supuesto de muestreo probabilístico. El piloto se recabó en Google Forms con una muestra de conveniencia de 14 motociclistas externos. Su análisis se limita a frecuencias y porcentajes descriptivos. Alcanzar una de las metas calculadas por sí solo tampoco daría representatividad a un levantamiento por conveniencia.

### Instrumento de evaluación

El Instrumento A tiene 45 reactivos con saltos según las respuestas. Recaba datos de la persona, su moto y sus hábitos de mantenimiento. Antes de las preguntas de valoración, presenta capturas embebidas de la configuración, el semáforo, el aviso semanal, la bitácora, el resumen y una promoción local. Tras la retroalimentación docente, el reactivo A1 incorporó un campo abierto para quienes viven fuera de Xalapa y su zona conurbada. El A4 pasó a preguntar el ingreso en rangos de salarios mínimos, con referencia a CONASAMI.

El Instrumento B tiene 31 reactivos y está diseñado para aplicarse en mostrador con el dueño o encargado de un taller o refaccionaria. Pregunta por afluencia, servicios, temporadas bajas y condiciones comerciales. Incluye capturas de la promoción y de la página de validación, y presenta una prueba gratuita por volumen que termina al comprobar el cupo de clientes atendidos. Los cuestionarios completos están en los anexos A y B del estudio de mercado. La aplicación del Instrumento B sigue pendiente.

### Análisis de datos

![Resultados del estudio piloto en motociclistas de Xalapa (n = 14)](figuras/graficas_piloto_mercado.png)

Al 3 de diciembre de 2026 se habían recibido 16 respuestas. Se retiraron un registro de prueba del equipo y el de una persona que no manejaba motocicleta. Quedaron 14 respuestas externas válidas. El 0% reportó usar una aplicación para llevar el control del mantenimiento y 57.1% dijo guiarse por la memoria o actuar hasta que aparece una falla. El 50% cambia el aceite por su cuenta en casa y 28.6% usa iPhone.

Diez de los 14 motociclistas (71.4%) manifestaron intención positiva de usar Itinera y cinco dejaron su contacto para la beta. Trece completaron el bloque de valoración del prototipo. El 100% de ese grupo consideró útil tanto el semáforo de cinco consumibles como el resumen exportable gratuito. El 76.9% aceptó el toque semanal sin tener que indicar kilómetros. El 100% contemplaría usar descuentos locales al momento del servicio. En ese último resultado, 53.8% respondió que sí y 46.2% dijo que dependería del descuento o del lugar.

Entre las diez personas que considerarían pagar según el precio, 80% prefirió un cobro mensual y 50% señaló un monto máximo entre $35 y $75 o más. La otra mitad indicó menos de $20. La respuesta respalda ensayar la suscripción opcional de $49 MXN al mes. El piloto mide intención declarada y todavía queda por observar cuántos usuarios contratan y renuevan.

### Conclusiones Testeo y acercamiento al mercado

El piloto llevó a conservar el semáforo, el resumen exportable y la confirmación semanal de un toque en la versión gratuita para una moto. La presencia de usuarios de iPhone motivó el lanzamiento simultáneo en Android y iOS. La diferencia en disposición a pagar respalda una suscripción opcional con respaldo en la nube y manejo de varias motos. Una sugerencia del piloto llevó a incorporar en Pro una silueta 2D que señala las piezas por color. El cambio de aceite por cuenta propia justifica incorporar refaccionarias junto con los talleres en las visitas y en las promociones.

El corte todavía queda por debajo de las 50 personas o empresas que pide la plantilla. Antes de desplegar la reserva de capital se debe ampliar el levantamiento de motociclistas hacia la meta muestral, documentar cómo se seleccionó a los participantes y realizar las entrevistas presenciales en los corredores de Xalapa. Con esas entrevistas se podrán ajustar el descuento, el precio comercial y el cupo de la prueba.

## Estudio Técnico

### Localización

Xalapa, Veracruz, es la ciudad base. Los tres cofundadores viven ahí y estudian Ingeniería de Software en la Universidad Veracruzana. La cabecera se ubica aproximadamente a 19°32' N y 96°55' O. El clima templado húmedo y las lluvias frecuentes pueden acelerar el desgaste de la cadena y los frenos. Las pendientes del relieve urbano accidentado también exigen más a los frenos y la transmisión. Estas condiciones permiten evaluar las alertas con recorridos habituales de la ciudad. El INEGI documenta suelos con acumulación de arcilla en el centro del municipio. El proyecto utilizará viviendas existentes para sus estaciones de trabajo, por lo que el suelo no requiere adecuaciones para la operación.

El DENUE registra 213 establecimientos de los dos giros seleccionados en el municipio. Para las visitas se priorizan los corredores de Lázaro Cárdenas, Ruiz Cortines y 20 de Noviembre, junto con la calle Revolución y la zona Centro. Su cercanía permite volver a los comercios para probar canjes y resolver dudas de los encargados. El domicilio administrativo estará en Xalapa y el equipo operará desde tres estaciones domésticas. Esta modalidad evita una renta estimada de $3,600 a $8,000 MXN mensuales. Se presupuestan $600 MXN de apoyo por socio para luz e internet y se prevé verificar las condiciones de cada estación conforme al artículo 330-E de la Ley Federal del Trabajo y a la NOM-037-STPS-2023.

### Diagrama de distribución de espacios

![Diagrama de distribución y acotaciones de estación remota NOM-037](figuras/distribucion_espacios.png)

El diagrama muestra una estación doméstica con escritorio principal de 1.40 × 0.70 m (superior al mínimo ergonómico de 1.20 × 0.60 m), zona para silla ergonómica y espacio para colocar dispositivos y ordenar el cableado. Cada estación requiere ventilación, iluminación sin reflejos, conexión de 50 Mbps o más y protección mediante regulador o supresor de picos. El código y la documentación se respaldan en un repositorio Git con acceso corporativo. Los respaldos Pro se protegen con cifrado en tránsito y en almacenamiento.

### Requisitos materiales e inmateriales

| Equipo o recurso | Cantidad y uso | Costo previsto |
| :- | :- | -: |
| Computadoras, teléfonos y mobiliario propios | Tres laptops, teléfonos Android y iPhone para pruebas y tres estaciones domésticas | $0 de compra inicial |
| Entorno multiplataforma, SQLite y Git | Desarrollo, datos locales y control de versiones | $0 en licencias de base |
| Nube Pro | Base de datos, respaldo de fotos y portal de comercios | ≈ $500/mes |
| Compilación en macOS en la nube | Integración continua y compilación de versiones para iOS | ≈ $400/mes |
| Dominio y correo corporativo | Portal web y cuentas de operación y soporte | ≈ $200/mes |
| Software comercial de IA | Dos licencias para asistir el desarrollo | ≈ $800/mes |
| Google Play y Apple Developer | Dos cuentas para distribuir la aplicación | $2,500 de alta inicial y $200/mes de provisión |
| Colchón cambiario | Variaciones de servicios cotizados en moneda extranjera | ≈ $100/mes |

Los importes mensuales de infraestructura corresponden al presupuesto desde el Mes 3. La compilación de iOS se contrata como servicio en la nube, lo que evita comprar una Mac.

| Insumo | Cantidad o frecuencia | Costo en MXN |
| :- | :- | -: |
| Papelería e impresiones para encuestas | Una partida mensual | $150/mes |
| Traslados en Xalapa para encuestas y visitas | Una partida mensual | $350/mes |
| Apoyo proporcional de luz e internet | Tres apoyos mensuales de $600 | $1,800/mes |
| Kits físicos con código QR para comercios piloto | Un lote de 30 kits en t = 0, a $75 por unidad | $2,250 |

### Procesos

El desarrollo y la publicación parten de una base de código para Android y iOS. Antes de publicar cada versión, el área de calidad prueba en teléfonos Android y iPhone reales la apertura sin red, las alertas con odómetro descompuesto, el cobro de Pro y la validación de códigos. La aprobación de las pruebas es obligatoria para subir la versión a las tiendas.

La prestación del servicio gratuito ocurre en el teléfono. SQLite conserva la bitácora y permite consultar el semáforo, recibir avisos, anotar cambios y exportar el resumen sin conexión. La aplicación lleva dos cuentas desde el último servicio. Una estima los kilómetros por la rutina de manejo y se ajusta con la confirmación semanal. La otra cuenta los días del calendario. El primero de los dos límites que se cumple determina la alerta de cada pieza.

Para captar comercios, el equipo visita talleres y refaccionarias y les muestra cómo comprobar cada canje desde un enlace web en su propio teléfono. Los códigos validados cuentan para el cupo de la prueba por volumen. El soporte se atiende en tres capas mediante ayuda y videos dentro de la aplicación, correo o formulario para usuarios de la versión gratuita y WhatsApp Business privado para comercios aliados e incidencias de Pro. El proyecto es técnicamente viable con el equipo disponible mientras se mantengan acotadas las funciones iniciales y cada publicación pase por pruebas físicas.

## Estudio Económico Financiero

El plan recomendado compromete $410,000 MXN de capital, equivalentes a $136,667 por socio al redondear al peso. En t = 0 se destinan $14,745 MXN a asesoría de constitución y altas, marca, registro de software, tiendas y kits QR. Los $395,255 MXN restantes forman la reserva de capital de trabajo. Se prevé liberarla gradualmente durante los primeros 19 meses conforme avance el trabajo de campo, se publique la versión 1.0 y comiencen a registrarse suscripciones Pro y renovaciones de comercios.

El Escenario Base proyecta el ingreso de Pro en todo México a partir del Mes 3 y la facturación a comercios de Xalapa desde el Mes 6. Calcula ingresos netos de IVA y de la comisión de las tiendas sobre suscripciones. Incorpora la desaceleración de enero y febrero, así como un ajuste de precios de alrededor de 6% en el Año 3.

| Escenario Base | Pro mensuales promedio / planes anuales vendidos | Comercios que pagan, promedio | Ingresos netos (MXN) | Flujo neto (MXN) |
| :- | -: | -: | -: | -: |
| Año 1 (2027) | 162 / 95 | 14 | $122,099 | −$267,443 |
| Año 2 (2028) | 718 / 369 | 39 | $591,359 | −$73,962 |
| Año 3 (2029) | 1,833 / 805 | 88 | $1,512,460 | +$461,769 |

![Proyección de ingresos netos y flujo de efectivo a tres años](figuras/grafica_flujos_financieros.png)

En la gráfica anterior, el eje horizontal presenta los tres años de operación proyectados (2027, 2028 y 2029) y el eje vertical muestra los montos anuales en miles de pesos mexicanos. La línea del cero separa las entradas y saldos favorables de los déficits operativos que se cubren con la reserva de capital durante los primeros dos años. Las barras oscuras representan los ingresos netos cobrados y las barras de color muestran el resultado de efectivo después de pagar nómina, gastos e impuestos.

Resumen interpretativo de los indicadores principales del plan recomendado.

| Indicador | Resultado proyectado | Significado para el proyecto |
| -- | -- | -- |
| Inversión total comprometida | $410,000 MXN | Se compone de $14,745 MXN para abrir la empresa y los primeros materiales de campo, más $395,255 MXN de reserva que se liberan gradualmente durante 19 meses conforme se cumplen hitos, sin recurrir a préstamos bancarios. |
| Valor Presente Neto (TREMA 12%) | +$16,183 MXN | Indica que, descontando los flujos al rendimiento mínimo exigido, el proyecto recupera el capital y deja un excedente positivo pero sobrio, cercano a 4% de la inversión, lo que obliga a cuidar el presupuesto desde el primer año. |
| Tasa Interna de Retorno | 15.08% anual | Supera en 3.08 puntos porcentuales la tasa mínima aceptable de 12%, confirmando que el arranque en media jornada legal genera un rendimiento viable frente a la alternativa de tiempo completo desde el Mes 1. |
| Recuperación y balances | Mes 35 y diferencia $0.00 | Los flujos acumulados permiten recuperar la inversión antes de cerrar el tercer año y los cuatro balances generales cuadran exactamente, con un saldo mínimo positivo en bancos durante el Mes 19. |

Los gastos fijos en media jornada ascienden a $28,361 MXN al mes durante los Meses 1 y 2 y a $32,061 desde el Mes 3. La cotización de la jornada reducida considera el piso de un salario mínimo previsto en el artículo 29, fracción III de la Ley del Seguro Social. Desde el Año 2, el paso a tiempo completo y los ajustes de 6% en nómina y 4% en gastos elevan el costo fijo a $49,010 mensuales. En el Año 3 sube a $51,733 de enero a junio y a $65,191 de julio a diciembre con la plaza de atención a comercios y marketing digital de $13,458 mensuales. El primer mes con flujo positivo es el Mes 20. El Año 2 cierra con déficit acumulado en el ejercicio y el Año 3 genera $461,769 de flujo neto tras considerar ISR de 30%.

La fuente principal de financiamiento son las aportaciones escalonadas de los tres socios, sin deuda bancaria. Las convocatorias de capital semilla de la Universidad Veracruzana o los apoyos estatales de SEDECOP Veracruz podrían complementar las aportaciones según sus reglas y disponibilidad. El escenario se sostiene con capital propio. Financiar la reserva con un crédito bancario para pymes cargaría intereses a la etapa de mayor déficit y, si su valor presente excede $16,183, volvería negativo el VPN. El margen del escenario base es demasiado estrecho para presupuestar ese crédito.

### Balance general

| Corte | Activo total | Pasivo total | Capital contable | Pasivo + capital | Diff |
| :- | -: | -: | -: | -: | -: |
| Inicial | $410,000 | $0 | $410,000 | $410,000 | $0.00 |
| Año 1 | $142,557 | $0 | $142,557 | $142,557 | $0.00 |
| Año 2 | $68,595 | $0 | $68,595 | $68,595 | $0.00 |
| Año 3 | $530,364 | $0 | $530,364 | $530,364 | $0.00 |

El balance inicial reconoce el capital total comprometido. Los cuatro cortes cuadran y muestran que los socios absorben las pérdidas de arranque con su aportación. Al cierre del Año 2 quedan $68,595 de activos, de los cuales $53,850 están en bancos. Dentro de ese año, la caja toca su mínimo en el Mes 19, con un saldo positivo de $11,697 expresado en pesos enteros hacia abajo. En el Año 3, el flujo positivo aumenta tanto el efectivo como el capital contable.

### TIR

La tasa interna de retorno del plan recomendado es de 15.08%, 3.08 puntos porcentuales por encima de la tasa mínima aceptable de rendimiento (TREMA) de 12%. Los flujos proyectados alcanzan el rendimiento exigido con el arranque en media jornada. En la prueba de estrés, el tiempo completo desde el Mes 1 eleva la pérdida inicial con el mismo pronóstico de ventas. El anexo califica la TIR de ese caso como «No viable (<0%)».

### Valor Presente Neto

El plan recomendado tiene un VPN de +$16,183 MXN a la TREMA de 12%. La recuperación de los desembolsos netos ocurre en el Mes 35. La evaluación descuenta $14,745 en t = 0 y reconoce el uso de la reserva conforme se generan los déficits de operación. Así, cada salida de efectivo se incorpora una sola vez. Con tiempo completo desde el Mes 1, el VPN cae a −$137,814 MXN y la recuperación rebasa los 36 meses. El VPN del plan recomendado equivale a cerca de 4% del capital comprometido. Ese margen exige respetar los costos previstos y sujetar las contrataciones al avance comercial.

### Anexo: Tablas

Gastos fijos mensuales del Año 1 (MXN).

| Concepto | Media jornada | Tiempo completo |
| :- | -: | -: |
| Nómina de los tres socios con carga IMSS | $21,561 | $35,934 |
| Gastos fijos no salariales en Meses 1 y 2 | $6,800 | $6,800 |
| Total en Meses 1 y 2 | $28,361 | $42,734 |
| Gastos fijos no salariales desde el Mes 3 | $10,500 | $10,500 |
| Total desde el Mes 3 | $32,061 | $46,434 |
| Incremento mensual si la renta sustituye el apoyo remoto | +$1,800 a +$6,200 | +$1,800 a +$6,200 |
| Total desde el Mes 3 con esa renta, antes de servicios | $33,861 a $38,261 | $48,234 a $52,634 |

Evaluación de los dos modelos formales de arranque.

| Indicador | Media jornada en Año 1 | Tiempo completo desde Mes 1 |
| :- | -: | -: |
| Capital total requerido | $410,000 | $585,000 |
| Aportación por socio, redondeada | $136,667 | $195,000 |
| Flujo neto del Año 1 | −$267,443 | −$439,919 |
| VPN a TREMA de 12% | +$16,183 | −$137,814 |
| TIR | 15.08% | No viable (<0%) |
| Recuperación | Mes 35 | Más de 36 meses |

El anexo ESTADOS_FINANCIEROS_ITINERA.xlsx contiene 25 hojas con el pronóstico de ventas, los gastos, los estados de resultados, los flujos mensuales, los cuatro balances y la comparativa de escenarios.

## Conclusiones

Al integrar los cuatro estudios del proyecto resulta evidente que, más allá de cualquier hoja de cálculo, Itinera atiende un problema cotidiano frente a un público que crece a simple vista: basta salir a las calles de Xalapa o de cualquier ciudad mexicana para ver pasar decenas de motocicletas cada día, muchas de ellas utilizadas como medio de transporte diario o herramienta de trabajo sin un seguimiento preventivo sencillo.

Cada estudio deja conclusiones concretas. En lo organizacional, constituir una S.A.S. con tres socios, roles bien repartidos y salarios presupuestados desde el primer mes evita improvisaciones y da formalidad para facturar a comercios y proteger el software. En el estudio de mercado, el piloto con 14 motociclistas confirmó que existe un dolor real (ninguno usaba una aplicación y más de la mitad dependía de la memoria o esperaba a que la moto fallara) y orientó decisiones prácticas como lanzar en Android e iOS y sumar refaccionarias; al mismo tiempo, dejó claro que todavía debemos ampliar la muestra de conductores y realizar las entrevistas presenciales con talleres y refaccionarias. En lo técnico, resolver la versión gratuita de forma local dentro del teléfono del usuario permite operar sin internet y escalar sin que los servidores se vuelvan una carga, usando conexión mínima únicamente para respaldos de cuentas Pro y para mostrar promociones de talleres o refaccionarias cuando una pieza entra en alerta. En lo económico-financiero, el contraste entre los dos escenarios demuestra que arrancar con tres jornadas completas desde el Mes 1 destruye valor, mientras que la media jornada legal durante el primer año logra una TIR de 15.08%, un VPN positivo de $16,183 MXN y cuatro balances generales cuadrados.

Si evaluáramos el proyecto como inversionistas, el veredicto sería favorable condicionado. Somos conscientes de que toda proyección a tres años puede tener imprecisiones y que el margen del VPN es estrecho, pero apostamos por la viabilidad del proyecto por tres razones de fondo: resuelve una necesidad real en un parque vehicular en constante crecimiento, su arquitectura local en el teléfono hace muy fácil escalar a miles de usuarios sin disparar costos fijos, y las proyecciones actuales se construyeron con supuestos deliberadamente conservadores. Precisamente por eso, con inversión externa ordenada y mayor respaldo en publicidad digital para acelerar la llegada de usuarios, Itinera podría crecer más rápido que en el escenario base aprovechando que cada usuario gratuito adicional casi no genera gasto de servidor. La condición para liberar el capital por etapas sería completar la muestra ampliada de mercado, validar en mostrador las condiciones con talleres y refaccionarias de Xalapa y mantener disciplina estricta de costos durante el primer año.

Por último, el comportamiento de la proyección a tres años responde de forma lógica a cómo arranca un producto digital real. Durante todo el Año 1 y los primeros siete meses del Año 2 el flujo es negativo porque los dos primeros meses son preoperativos (se pagan nómina y gastos sin ventas todavía), las suscripciones despegan de manera gradual, los comercios pasan por una prueba gratuita de diez clientes antes de facturar en el Mes 6 y el inicio del Año 2 combina la cuesta de enero con el paso a tiempo completo. A partir del Mes 20, el efecto acumulado de suscriptores mensuales y anuales junto con los comercios que renuevan supera los costos fijos mensuales, permitiendo que en el Año 3 la operación alcance un flujo positivo de $461,769 MXN aun absorbiendo inflación anual, impuestos y la contratación de una plaza adicional.

## Referencias

Apple Inc. (2026). App Store Small Business Program (comisión reducida de 15%) y membresía Apple Developer Program ( USD anuales). https://developer.apple.com/app-store/small-business-program/

Baca Urbina, G. (2013). Evaluación de proyectos (7.ª ed.). McGraw-Hill Education.

Cámara de Diputados del H. Congreso de la Unión. (2026). Ley General de Sociedades Mercantiles (S.A.S.), Ley Federal del Trabajo (Artículo 330-E), Ley del Seguro Social (Artículo 29, fracción III) y Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP). https://www.diputados.gob.mx/LeyesBiblio/

Comisión Nacional de los Salarios Mínimos (CONASAMI). (2026). Salarios mínimos generales vigentes a partir del 1 de enero de 2026 (.04 MXN diarios). https://www.gob.mx/conasami

Comité Estatal de Información Estadística y Geográfica de Veracruz (CEIEG / SEFIPLAN). (2022–2026). Cuadernillos Municipales — Municipio de Xalapa. https://www.ceieg.veracruz.gob.mx/cuadernillos-municipales/

Drivvo — CTN Cardoso. (2026). Drivvo: control de gastos de vehículos y planes en México. https://www.drivvo.com/es-MX/

Fuelio — Sygic. (2026). Fuelio: control de combustible y gastos vehiculares. https://fuel.io/

GesMexa. (2026). Cómo abrir una empresa en México (S.A.S.): costos de constitución, asesoría inicial y obligaciones fiscales continuas. https://gesmexa.com/blog/abrir-empresa-mexico-sas/

Google LLC. (2026). Google Play Console Help: registro ( USD pago único) y tarifas de servicio (nivel de 15%). https://support.google.com/googleplay/android-developer

Instituto Mexicano de la Propiedad Industrial (IMPI). (2026). Marca en Línea y tarifas oficiales de registro de signos distintivos. https://www.gob.mx/impi

Instituto Nacional de Estadística y Geografía (INEGI). (2025). Vehículos de Motor Registrados en Circulación (VMRC) — Estadística anual Nacional y Veracruz. https://www.inegi.org.mx/programas/vehiculosmotor/

Instituto Nacional de Estadística y Geografía (INEGI). (2026). Directorio Estadístico Nacional de Unidades Económicas (DENUE) — Claves SCIAN 811492 y 468311, Municipio 30087 Xalapa, Veracruz. https://www.inegi.org.mx/app/mapa/denue/default.aspx

Instituto Nacional del Derecho de Autor (INDAUTOR). (2026). Registro Público del Derecho de Autor — Programas de computación (RPDA-01). https://www.indautor.gob.mx/

MotoLog / MotorApp. (2026). Aplicaciones de bitácora para motocicletas. https://www.motorapp.net/

Secretaría de Economía. (2026). Portal Tu Empresa — Constitución de Sociedad por Acciones Simplificada (S.A.S.). https://www.gob.mx/tuempresa

Secretaría del Trabajo y Previsión Social (STPS). (2023). Norma Oficial Mexicana NOM-037-STPS-2023, Teletrabajo — Condiciones de seguridad y salud en el trabajo. Diario Oficial de la Federación. https://www.dof.gob.mx/

Servicio de Administración Tributaria (SAT). (2026). Régimen Simplificado de Confianza para Personas Morales (RESICO-PM) y facturación CFDI 4.0. https://www.sat.gob.mx/

StatCounter GlobalStats. (2026). Mobile Operating System Market Share Mexico. https://gs.statcounter.com/os-market-share/mobile/mexico
