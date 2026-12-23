/**
 * Depofibra · fichas de familias de depósitos.
 * Datos editoriales públicos, sin precios privados, stock, medidas no verificadas ni certificaciones genéricas.
 * Fotografías de referencia organizadas por familia: una portada y una galería por producto.
 */

export type DepositFamily = {
  slug: string;
  name: string;
  shortName: string;
  eyebrow: string;
  intro: string;
  installation: string;
  geometry: string;
  application: string;
  quoteProduct: string;
  gallery: { src: string; alt: string; kind: 'Fotografía de referencia' | 'Dibujo orientativo' }[];
  titleSeo: string;
  metaDescription: string;
  highlights: { title: string; text: string }[];
  description: string[];
  installationPoints: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  capacityChoices?: { label: string; product: string }[];
};

export const depositFamilies: DepositFamily[] = [
  {
    slug: 'vertical-base-plana',
    name: 'Depósitos verticales de poliéster de base plana',
    shortName: 'Vertical de base plana',
    eyebrow: 'Depósitos · Instalación en superficie',
    intro: 'Depósitos verticales de poliéster (PRFV) de base plana, también llamados de fondo plano, para almacenar agua y otros líquidos compatibles en superficie. La tabla orientativa de esta familia recoge referencias de 5.000 a 60.000 litros; hay fichas individuales de 5.000, 10.000, 15.000, 20.000 y 30.000 litros. Compara volumen, diámetro, apoyo, conexiones y transporte. Depofibra comercializa modelos de fabricantes externos: las medidas definitivas y el suministro se comprueban para cada referencia antes del presupuesto.',
    installation: 'En superficie',
    geometry: 'Vertical · Base plana',
    application: 'Agua y riego, según referencia',
    quoteProduct: 'Depósito vertical de base plana',
    gallery:[
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-escala-frontal.webp',alt:'Depósito vertical blanco de poliéster con base plana y escala de nivel frontal',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verde-escala-frontal.webp',alt:'Depósito vertical verde de poliéster de base plana con escala frontal',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-escala-instalado.webp',alt:'Depósito vertical blanco de poliéster con escala sobre una plataforma de obra',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verde-alto-escala.webp',alt:'Depósito vertical verde de poliéster con escala de nivel sobre base de hormigón',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-compacto-escala.webp',alt:'Depósito vertical blanco compacto con escala de nivel frontal',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verde-escala-en-exterior.webp',alt:'Depósito vertical verde con escala de nivel instalado en una parcela',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-izado-grua.webp',alt:'Depósito vertical blanco de poliéster suspendido mediante grúa durante una maniobra',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verdes-conjunto-diferentes-tamanos.webp',alt:'Varios depósitos verticales verdes de distintas alturas colocados en línea',kind:'Fotografía de referencia'},
    ],
    titleSeo: 'Depósitos verticales de poliéster fondo plano | Depofibra',
    metaDescription:'Depósitos verticales de poliéster de 5.000 a 60.000 L con tabla de medidas, para agua y riego, con tapa, rebosadero y medidor. Presupuesto sin compromiso.',
    highlights:[
      {title:'Amplia variedad de capacidades',text:'La tabla orientativa recoge varias capacidades entre 5.000 y 60.000 litros. Se verifican las dimensiones y la posibilidad real de suministro por modelo.'},
      {title:'Medidas y accesos',text:'Comprueba diámetro exterior, altura total, portones y superficie de apoyo antes del pedido.'},
      {title:'Uso y conexiones',text:'Indica si almacenarás agua de riego u otro líquido. Entradas, salidas y compatibilidad se verifican por modelo.'},
    ],
    description:[
      'Un depósito vertical de poliéster con base plana o fondo plano es una opción para almacenar agua de riego en superficie cuando se dispone de una base adecuada y altura suficiente. Los dos términos describen esta familia, no dos modelos distintos. A diferencia del formato horizontal, hay que comparar diámetro y altura exterior del modelo elegido, no solo los litros.',
      'Para elegir una capacidad, calcula el consumo previsto y cada cuánto podrás reponer el agua. Las tablas de trabajo incluyen diversos volúmenes, también por encima de 15.000 litros. Después revisa el espacio disponible, las conexiones y el acceso del transporte. Las medidas son orientativas: el modelo y el equipamiento se verifican con el proveedor antes de presupuestar.',
      'En los verticales de base plana se contemplan tapadera superior, rebosadero, medidor de capacidad y anillas de elevación. Depofibra también permite estudiar colores y conexiones en posición y diámetro según la instalación; la configuración definitiva, el refuerzo estructural y cualquier suplemento se concretan por referencia.',
    ],
    installationPoints:[
      {title:'Instalación en superficie',text:'El depósito debe apoyarse sobre una base adecuada al modelo y dejar espacio para acceso y mantenimiento. No es un depósito concebido para enterrar.'},
      {title:'Medidas y recorrido',text:'Contrasta el diámetro y la altura exterior definitivos, así como las puertas, caminos y obstáculos hasta el lugar de instalación.'},
      {title:'Entrega y descarga',text:'Facilita localidad y código postal. La descarga requiere medios adecuados y no está incluida por defecto en el transporte estándar.'},
    ],
    faqs:[
      {q:'¿Qué capacidades puedo consultar en los depósitos verticales de base plana?',a:'La tabla orientativa de esta familia incluye referencias de 5.000 a 60.000 litros, con distintas geometrías. Puedes consultar fichas individuales de 5.000, 10.000, 15.000, 20.000 y 30.000 litros, pero no son el límite del catálogo ni una confirmación de disponibilidad actual. Para elegir se revisan consumo, reposiciones, espacio, medidas y la referencia que pueda suministrarse.'},
      {q:'¿Depósito vertical de base plana y depósito de fondo plano son lo mismo?',a:'En esta familia son dos maneras de describir el formato vertical que se apoya sobre una base plana para su uso en superficie. La coincidencia de nombre no significa que las medidas, accesorios o aptitud para un líquido sean idénticos entre fabricantes. Consulta el plano de la referencia antes de decidir.'},
      {q:'¿Es adecuado para agua potable?',a:'Solo si la referencia concreta es apta para agua de consumo humano y cuenta con la documentación exigible para ese uso.'},
      {q:'¿Necesito medidas exactas antes de pedir precio?',a:'Para una primera consulta basta con indicar uso, capacidad aproximada, código postal y posibles límites de acceso. Confirmaremos las dimensiones exteriores y las conexiones de la referencia que se presupuestará.'},
      {q:'¿Se puede enterrar un depósito vertical de base plana?',a:'No debe enterrarse un depósito diseñado para superficie sin documentación expresa que autorice ese uso. Consulta las referencias específicamente enterrables para instalaciones bajo tierra.'},
      {q:'¿El presupuesto incluye transporte y descarga?',a:'Podemos estudiar el transporte según el modelo y el lugar de entrega. La descarga no forma parte del transporte estándar salvo que se acuerde y confirme expresamente.'},
      {q:'¿Qué equipamiento y opciones de personalización tienen los verticales de base plana?',a:'La oferta de la familia contempla tapadera, rebosadero, medidor de capacidad y anillas de elevación. Se pueden estudiar colores de la gama y entradas y salidas según diámetro y ubicación solicitados. Cada elemento y posible suplemento se confirman en el presupuesto del modelo concreto.'},
      {q:'¿Los refuerzos y la garantía son iguales en todos los tamaños?',a:'Depofibra comunica refuerzos estructurales mejorados y garantía para esta familia, pero el alcance técnico y las condiciones aplicables deben verificarse por referencia y recogerse por escrito antes del pedido. No se afirma una resistencia superior a la competencia.'},
    ],
    capacityChoices: [
      { label: '5.000 L', product: 'Depósito vertical de base plana 5.000 L' },
      { label: '10.000 L', product: 'Depósito vertical de base plana 10.000 L' },
      { label: '15.000 L', product: 'Depósito vertical de base plana 15.000 L' },
    ],
  },
  {
    slug:'horizontal-con-cunas',
    name:'Depósito horizontal con cunas',
    shortName:'Horizontal con cunas',
    eyebrow:'Depósitos · Instalación en superficie',
    intro:'Depósitos horizontales de poliéster con cunas para instalación en superficie. Compara capacidad, número de apoyos y longitud, y consulta opciones de color y conexiones antes de presupuestar.',
    installation:'En superficie', geometry:'Horizontal · Con apoyos', application:'Almacenamiento según uso',
    quoteProduct:'Depósito horizontal con cunas',
    gallery:[
      {src:'/images/depositos/horizontal-con-cunas/deposito-poliester-horizontal-con-cunas-verde-vista-perspectiva.webp',alt:'Depósito horizontal verde de poliéster con apoyos visto en perspectiva',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-con-cunas/deposito-poliester-horizontal-con-cunas-verde-vista-lateral.webp',alt:'Depósito horizontal verde con cunas de apoyo visto de lado',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-con-cunas/deposito-poliester-horizontal-con-cunas-verde-vista-extremo.webp',alt:'Depósito horizontal verde con cunas de apoyo visto desde un extremo',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-con-cunas/deposito-poliester-horizontal-con-cunas-blanco-en-transporte.webp',alt:'Depósito horizontal blanco con soportes durante el transporte en camión',kind:'Fotografía de referencia'},
    ],
    titleSeo:'Depósitos horizontales de poliéster con cunas | Depofibra',
    metaDescription:'Depósitos horizontales de poliéster con cunas para superficie. Consulta capacidades, apoyos, medidor, colores y conexiones configurables. Presupuesto.',
    highlights:[
      {title:'Formato bajo',text:'Interesante cuando el espacio en altura condiciona la instalación.'},
      {title:'Apoyos específicos',text:'El número y disposición de las cunas se comprueban según modelo.'},
      {title:'Equipamiento configurable',text:'Se contemplan medidor de capacidad, tapadera, rebosadero y anillas, con colores y conexiones según referencia y presupuesto.'},
    ],
    description:[
      'Los depósitos horizontales con cunas se colocan en superficie sobre apoyos adecuados a su geometría. Son una alternativa a los verticales cuando conviene distribuir el volumen de forma longitudinal.',
      'Para seleccionar la referencia conviene conocer la capacidad, la longitud disponible, las conexiones y las condiciones de descarga. Un depósito horizontal de superficie no debe confundirse con un depósito enterrable.',
      'La oferta de horizontales con cunas contempla tapadera superior, rebosadero, medidor de capacidad y anillas de elevación. Es posible estudiar colores, diámetros y posiciones de las entradas y salidas; la inclusión efectiva, el refuerzo y los suplementos se confirman para cada referencia.',
    ],
    installationPoints:[
      {title:'Longitud útil',text:'Revisar el espacio horizontal disponible, las distancias de acceso y las posibles interferencias.'},
      {title:'Cunas y base',text:'Los apoyos deben corresponder al modelo concreto y sus condiciones de instalación.'},
      {title:'Transporte y descarga',text:'Confirmar la llegada del vehículo y los medios de descarga según las dimensiones.'},
    ],
    faqs:[
      {q:'¿Un horizontal con cunas puede enterrarse?',a:'No debe darse por supuesto. Para enterrar un depósito hay que elegir una referencia diseñada expresamente para ese uso.'},
      {q:'¿Las cunas están incluidas?',a:'Los elementos incluidos se confirman al presupuestar la referencia y el conjunto de apoyos correspondiente.'},
      {q:'¿Puedo consultar otra capacidad?',a:'Sí. La capacidad, dimensiones y configuración se verifican según el modelo que se estudie.'},
      {q:'¿Los horizontales con cunas llevan medidor de capacidad?',a:'Según la oferta de Depofibra, esta familia contempla medidor de capacidad junto con tapadera, rebosadero y anillas de elevación. El equipo concreto y su inclusión deben constar en el presupuesto.'},
      {q:'¿Se pueden elegir el color y las conexiones de un horizontal con cunas?',a:'Se ofrecen colores de gama y puede estudiarse la ubicación y el diámetro de las tomas para cada instalación. Es necesario confirmar viabilidad técnica y suplementos con el proveedor.'},
    ],
  },
  {
    slug:'horizontal-enterrable',
    name:'Aljibe prefabricado de poliéster para enterrar',
    shortName:'Horizontal enterrable',
    eyebrow:'Depósitos · Instalación enterrada',
    intro:'Aljibes prefabricados de poliéster reforzado con fibra de vidrio (PRFV) para instalaciones que requieren depósito horizontal enterrable. No se deben confundir con los horizontales con cunas para superficie: la referencia debe estar concebida para enterramiento y verificarse frente a terreno, cargas, profundidad y uso del agua.',
    installation:'Enterrado · Bajo proyecto',geometry:'Horizontal · Enterrable',application:'Agua y otros usos compatibles',
    quoteProduct:'Depósito horizontal para enterrar',
    gallery:[
      {src:'/images/depositos/horizontal-enterrable/deposito-poliester-horizontal-enterrable-gris-registro-lateral.webp',alt:'Depósito horizontal gris de poliéster con registro lateral circular, en superficie',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-enterrable/deposito-poliester-horizontal-enterrable-gris-lateral-cielo.webp',alt:'Vista lateral de depósito horizontal gris de poliéster con cielo azul de fondo',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-enterrable/deposito-poliester-horizontal-enterrable-gris-vista-frontal.webp',alt:'Vista frontal de depósito horizontal gris con boca de acceso superior',kind:'Fotografía de referencia'},
      {src:'/images/depositos/horizontal-enterrable/deposito-poliester-horizontal-enterrable-gris-en-zanja-instalacion.webp',alt:'Depósito horizontal gris colocado en una zanja con boca de acceso superior',kind:'Fotografía de referencia'},
    ],
    titleSeo:'Aljibes prefabricados de poliéster para enterrar | Depofibra',
    metaDescription:'Aljibes de poliéster para enterrar: el agua se mantiene fresca y la parcela queda libre. Compara medidas por capacidad y pide presupuesto sin compromiso.',
    highlights:[
      {title:'Uso enterrado',text:'La elección debe partir de un modelo diseñado expresamente para enterramiento.'},
      {title:'Terreno y cargas',text:'Condiciones del suelo y profundidad requieren verificación técnica.'},
      {title:'Sin medidor visible',text:'El modelo enterrable no incorpora el medidor externo de capacidad previsto en los modelos de superficie; consulta accesos y conexiones.'},
    ],
    description:[
      'Un aljibe prefabricado de poliéster para enterrar puede estudiarse para una finca donde se necesita reservar agua sin ocupar superficie visible, según el uso permitido por su documentación. No es intercambiable con un depósito horizontal con cunas, que está pensado para superficie.',
      'El terreno, la profundidad, la presencia de agua subterránea y las cargas previstas condicionan la solución. La instalación debe seguir la documentación y las prescripciones técnicas aplicables al modelo.',
      'Según las tablas facilitadas, las referencias enterrables comparten parejas de diámetro y longitud con los horizontales con cunas, pero no son el mismo depósito ni llevan sus apoyos de superficie. En el enterrable no se incluye medidor de capacidad visible. Se estudian tapadera, rebosadero, anillas, colores y conexiones personalizadas según viabilidad técnica de la referencia y las exigencias del enterramiento.',
    ],
    installationPoints:[
      {title:'Nivel freático y cargas del terreno',text:'Antes de comprar, indica si existe agua subterránea, profundidad prevista y posible paso de vehículos. La referencia y el proyecto deben validar cargas, flotación y condiciones especiales, sin suponer aptitud genérica.'},
      {title:'Instalación según ficha del modelo',text:'Revisar con el responsable técnico el apoyo, los rellenos, el acceso al registro y las instrucciones específicas del fabricante. No copiar la solución de un depósito de superficie ni de otra referencia.'},
      {title:'Acceso de camión, descarga y excavación',text:'Comunica código postal, acceso a la obra, espacio de maniobra y medios de descarga. El porte estándar no incluye descarga; excavación, izado y montaje se coordinan por separado.'},
    ],
    faqs:[
      {q:'¿Puedo enterrar un depósito horizontal convencional?',a:'No se debe hacer. Solo debe enterrarse una referencia diseñada y validada para ese uso.'},
      {q:'¿Qué revisar si necesito un aljibe prefabricado en una finca?',a:'Concreta capacidad nominal y volumen útil requerido, uso y procedencia autorizada del agua, condiciones del terreno, nivel freático, profundidad, cargas, accesos y descarga. La ficha y la instalación deben validarse para el modelo enterrable concreto.'},
      {q:'¿Qué diferencia hay entre un aljibe de poliéster y una fosa séptica?',a:'El aljibe se plantea para almacenar agua con el uso permitido por su ficha; una fosa séptica tiene una función de saneamiento y una documentación diferente. No son productos intercambiables ni puede darse por apto cualquier aljibe para agua potable.'},
      {q:'¿El precio incluye excavación e instalación?',a:'No se presuponen esos trabajos. Se concretarán por separado si correspondiese, y siempre según condiciones acordadas.'},
      {q:'¿Es obligatorio un proyecto?',a:'Los requisitos técnicos y administrativos dependen del uso y la instalación. Deben revisarse para cada caso.'},
      {q:'¿Puede enterrarse el aljibe si hay nivel freático alto o paso de vehículos?',a:'No puede confirmarse para cualquier modelo. El agua subterránea puede generar empuje de flotación y el tráfico añade cargas; la profundidad, el tipo de terreno y la necesidad de refuerzo o anclaje deben estudiarse con la documentación del fabricante y el técnico responsable. No se presupone que una referencia estándar sirva en esas condiciones.'},
      {q:'¿Los depósitos horizontales enterrables llevan medidor de capacidad?',a:'No llevan el medidor de capacidad visible que se contempla en los verticales y los horizontales con cunas. La forma de acceso, inspección y mantenimiento debe estudiarse según el modelo y la instalación enterrada.'},
      {q:'¿Tienen las mismas medidas que los horizontales con cunas?',a:'La documentación facilitada recoge las mismas combinaciones de diámetro y longitud, pero no son productos intercambiables. El enterrable debe estar diseñado y validado específicamente para las condiciones del suelo y las cargas del proyecto.'},
      {q:'¿Se pueden personalizar las entradas y salidas de un enterrable?',a:'Se estudian las conexiones en el diámetro y la posición necesarios, pero su viabilidad y estanqueidad deben confirmarse para la referencia y las condiciones de instalación enterrada.'},
    ],
  },
  {
    slug:'vertical-con-patas',
    name:'Depósito vertical con patas',
    shortName:'Vertical con patas',
    eyebrow:'Depósitos · Instalación elevada',
    intro:'Un depósito vertical de poliéster con patas eleva el agua para sacarla por gravedad, sin bomba: cada metro de altura aporta unos 0,1 bar de presión. Se usa para llenar rápido la cuba del tractor, abastecer bebederos o tener una salida a la altura que necesitas. La estructura y la altura se estudian para cada capacidad.',
    installation:'Superficie · Estructura elevada',geometry:'Vertical · Con patas',application:'Llenado por gravedad, cubas y bebederos',
    quoteProduct:'Depósito vertical con patas',
    gallery:[
      {src:'/images/depositos/vertical-con-patas/deposito-poliester-vertical-con-patas-verde-con-estructura-metalica.webp',alt:'Depósito vertical verde elevado sobre estructura de apoyo metálica azul',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-con-patas/deposito-poliester-vertical-con-patas-verde-con-cubierta-solar.webp',alt:'Depósito vertical verde con patas bajo una cubierta con paneles solares',kind:'Fotografía de referencia'},
      {src:'/images/depositos/vertical-con-patas/deposito-poliester-vertical-con-patas-verde-lateral-con-cubierta.webp',alt:'Vista lateral de depósito vertical verde elevado sobre apoyos metálicos',kind:'Fotografía de referencia'},
    ],
    titleSeo:'Depósitos verticales de poliéster con patas | Depofibra',
    metaDescription:'Depósitos verticales con patas metálicas para sacar el agua por gravedad. Qué altura necesitas, cuánto pesan llenos y diferencias con los de base plana.',
    highlights:[
      {title:'Altura de instalación',text:'La altura y el tipo de soporte se estudian según las necesidades del proyecto.'},
      {title:'Apoyo y estabilidad',text:'Es necesario revisar la superficie, la estructura y las cargas correspondientes.'},
      {title:'Conexiones',text:'La posición de entradas y salidas se comprueba para cada referencia.'},
    ],
    description:[
      'Los depósitos verticales con patas son útiles cuando la salida del agua debe quedar a una altura determinada. El caso más habitual en el campo es llenar la cuba de tratamientos o un remolque cisterna por gravedad: se abre la válvula y el agua cae sin necesidad de bomba ni electricidad.',
      'La presión que da la altura es limitada: unos 0,1 bar por cada metro de diferencia entre el nivel del agua y la salida. Basta para llenar cubas, abastecer bebederos o un riego por goteo de baja presión, pero no para la presión de una vivienda, que suele necesitar un grupo de presión.',
      'No todas las configuraciones usan los mismos soportes ni alcanzan las mismas alturas. Los detalles de la estructura, la capacidad y las conexiones se verifican con el proveedor para cada referencia.',
    ],
    installationPoints:[
      {title:'Base y estructura',text:'Comprobar el soporte necesario y la estabilidad del conjunto.'},
      {title:'Altura disponible',text:'Revisar la altura total de depósito y patas frente a las limitaciones de espacio.'},
      {title:'Montaje y descarga',text:'Planificar el acceso y los medios adecuados para manejar el conjunto.'},
    ],
    faqs:[
      {q:'¿Para qué sirve un depósito con patas?',a:'Para sacar el agua por gravedad a la altura que necesitas: llenar la cuba del tractor o un remolque cisterna, abastecer bebederos o alimentar un riego de baja presión sin bomba.'},
      {q:'¿Qué presión da un depósito elevado?',a:'Aproximadamente 0,1 bar por cada metro de altura entre el nivel del agua y la salida. Un depósito con el fondo a 3 metros da unos 0,3 bar en la salida, suficiente para llenar una cuba pero no para la presión de una casa.'},
      {q:'¿Puedo elegir la altura de las patas?',a:'La altura y el material de los apoyos deben confirmarse con la configuración concreta.'},
      {q:'¿Todos tienen la misma estructura?',a:'No. El sistema de apoyo depende de la referencia, la capacidad y el diseño.'},
      {q:'¿Incluye la instalación?',a:'No se presuponen trabajos de instalación; cualquier condición se confirmaría en el presupuesto.'},
    ],
  },
  {
    slug:'tipo-vaso',
    name:'Depósito de poliéster tipo vaso',
    shortName:'Tipo vaso',
    eyebrow:'Depósitos · Formatos específicos',
    intro:'Depósitos de poliéster tipo vaso, con tapa, de 110 a 4.000 litros: las capacidades de referencia incluyen 1.030, 2.120, 3.100 y 4.000 litros. Son la opción para reservas pequeñas en casas, huertos, naves o explotaciones, donde un depósito de 5.000 litros sobra. Las medidas de cada capacidad están en la tabla y el uso compatible se confirma por modelo.',
    installation:'Según modelo',geometry:'Tipo vaso',application:'Agua y usos compatibles por modelo',
    quoteProduct:'Depósito tipo vaso',
    gallery:[
      {src:'/images/depositos/tipo-vaso/deposito-poliester-tipo-vaso-blanco-con-tapa.webp',alt:'Depósito de poliéster tipo vaso blanco con tapa superior circular',kind:'Fotografía de referencia'},
      {src:'/images/depositos/tipo-vaso/deposito-poliester-tipo-vaso-blanco-tronconico-con-tapa.webp',alt:'Depósito tipo vaso blanco de forma troncocónica con tapa',kind:'Fotografía de referencia'},
      {src:'/images/depositos/tipo-vaso/deposito-poliester-tipo-vaso-blancos-vista-interior.webp',alt:'Dos recipientes tipo vaso blancos, uno tumbado para mostrar su interior',kind:'Fotografía de referencia'},
    ],
    titleSeo:'Depósitos de poliéster de 110 a 4.000 litros | Depofibra',
    metaDescription:'Depósitos de poliéster tipo vaso con tapa de 110 a 4.000 L, entre ellos de 1.000, 2.000, 3.000 y 4.000 litros. Consulta medidas, uso y transporte.',
    highlights:[
      {title:'Geometría diferente',text:'Su forma se diferencia de las familias verticales y horizontales cerradas.'},
      {title:'De 110 a 4.000 litros',text:'Ocho capacidades de referencia con diámetro y alto en la tabla de medidas.'},
      {title:'Uso compatible',text:'Antes de decidir es necesario conocer qué líquido contendrá y cómo se instalará.'},
    ],
    description:[
      'Los depósitos tipo vaso cubren las capacidades pequeñas que no alcanzan los verticales de base plana, que empiezan en 5.000 litros. Como referencia, el de 1.030 litros mide 1.140 mm de diámetro y 1.280 mm de alto; el de 2.120 litros, 1.600 × 1.250 mm; el de 3.100 litros, 1.770 × 1.630 mm; y el de 4.000 litros, 1.870 × 1.850 mm.',
      'Por su tamaño caben en patios, cocheras o junto a una nave, y se transportan con más facilidad que un depósito grande. Su adecuación depende del volumen, la forma y las conexiones solicitadas.',
      'En esta familia no conviene suponer que todos los productos comparten medidas, tapa, accesorios o resistencia. La propuesta se prepara con datos de la referencia concreta.',
    ],
    installationPoints:[
      {title:'Definir uso y líquido',text:'Especificar las condiciones reales de uso para revisar la compatibilidad.'},
      {title:'Espacio disponible',text:'Concretar el hueco, la altura y el tipo de apoyo.'},
      {title:'Accesorios',text:'Consultar entradas, salidas o elementos adicionales antes del presupuesto.'},
    ],
    faqs:[
      {q:'¿Qué medidas tiene un depósito de poliéster de 1.000 litros?',a:'La referencia tipo vaso de 1.030 litros mide 1.140 mm de diámetro y 1.280 mm de alto de ficha. La altura total con tapa y los accesorios se confirman con el modelo antes del pedido.'},
      {q:'¿Qué capacidades hay por debajo de 5.000 litros?',a:'En tipo vaso hay referencias de 110, 210, 310, 530, 1.030, 2.120, 3.100 y 4.000 litros. A partir de 5.000 litros se pasa a los depósitos verticales de base plana.'},
      {q:'¿Todos los tipo vaso son iguales?',a:'No. La geometría, capacidad y accesorios dependen del modelo.'},
      {q:'¿Puedo elegir una capacidad concreta?',a:'Sí, puedes indicarnos los litros aproximados que necesitas y se revisará qué referencia encaja.'},
      {q:'¿Se pueden utilizar para cualquier líquido?',a:'No debe suponerse. La compatibilidad con el contenido se comprueba expresamente; para agua de consumo humano el modelo necesita documentación que acredite su aptitud.'},
    ],
  },
  {
    slug:'cuadrados-rectangulares',
    name:'Depósito cuadrado o rectangular',
    shortName:'Cuadrado o rectangular',
    eyebrow:'Depósitos · Aprovechamiento de espacio',
    intro:'Modelos con geometría cuadrada o rectangular para estudiar instalaciones donde el espacio condiciona la elección.',
    installation:'En superficie · Según modelo',geometry:'Cuadrado / rectangular',application:'Almacenamiento compatible',
    quoteProduct:'Depósito cuadrado o rectangular',
    gallery:[
      {src:'/images/depositos/rectangulares/deposito-poliester-rectangulares-blanco-abierto-vista-interior.webp',alt:'Depósito rectangular blanco de poliéster abierto con vista de su interior',kind:'Fotografía de referencia'},
      {src:'/images/depositos/rectangulares/deposito-poliester-rectangulares-blanco-con-junto-circular.webp',alt:'Depósito rectangular blanco de poliéster junto a otro recipiente circular',kind:'Fotografía de referencia'},
    ],
    titleSeo:'Depósitos cuadrados y rectangulares | Depofibra',
    metaDescription:'Depósitos cuadrados y rectangulares de poliéster para espacios condicionados. Consulta modelos, accesorios y presupuesto.',
    highlights:[
      {title:'Geometría definida',text:'Permite estudiar huecos donde una forma cilíndrica no encaja bien.'},
      {title:'Medidas por modelo',text:'Ancho, largo y altura requieren confirmación en la referencia concreta.'},
      {title:'Conexiones',text:'Las tomas y accesorios se revisan según uso y posibilidades de configuración.'},
    ],
    description:[
      'Los depósitos cuadrados y rectangulares se valoran cuando importa aprovechar un espacio con condicionantes geométricos. No todos ofrecen las mismas dimensiones o configuraciones.',
      'Para orientar una consulta es útil conocer las medidas máximas del hueco, la capacidad aproximada, el líquido y el modo de instalación previsto.',
    ],
    installationPoints:[
      {title:'Tomar medidas',text:'Identificar las dimensiones interiores y de acceso al lugar de instalación.'},
      {title:'Base compatible',text:'Comprobar que el apoyo es adecuado para el modelo elegido.'},
      {title:'Entrada y salida',text:'Revisar ubicación y diámetros de conexiones según la configuración.'},
    ],
    faqs:[
      {q:'¿Puedo pedir un depósito rectangular para un hueco exacto?',a:'Puedes enviarnos las dimensiones máximas y estudiaremos las referencias que puedan encajar; no se garantiza fabricación a medida sin confirmación.'},
      {q:'¿Son aptos para cualquier líquido?',a:'La compatibilidad de materiales y la documentación técnica deben verificarse según el contenido.'},
      {q:'¿Puedo solicitar presupuesto con transporte?',a:'Sí. Conviene facilitar destino, acceso y medidas disponibles para valorar la entrega.'},
    ],
  },
];

export const getDepositFamily = (slug: string): DepositFamily | undefined => depositFamilies.find(family => family.slug === slug);
