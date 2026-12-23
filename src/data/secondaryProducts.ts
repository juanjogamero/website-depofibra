/**
 * Fichas informativas de fosas y cubas: datos comerciales tomados de las
 * categorías actuales de Depofibra. No son fichas técnicas confirmadas.
 * Cada ficha muestra un esquema orientativo propio, disponible en el catálogo.
 * La imagen social rasterizada puede seguir siendo genérica por familia.
 */
export interface SecondaryProduct {
  slug: string;
  family: 'fosas' | 'cubas';
  title: string;
  eyebrow: string;
  summary: string;
  details: string;
  image: string;
  imageAlt: string;
  selectionNotes?: string[];
  faqs?: { question: string; answer: string }[];
  quoteProduct: string;
  titleSeo: string;
  metaDescription: string;
}

export const secondaryProducts: SecondaryProduct[] = [
  {
    slug: 'fosa-estanca', family: 'fosas', title: 'Fosa séptica estanca',
    titleSeo: 'Fosa séptica estanca de poliéster | Depofibra',
    metaDescription: 'Fosa séptica estanca para almacenar aguas residuales: características generales, vaciado periódico y datos necesarios para solicitar presupuesto.',
    eyebrow: 'ALMACENAMIENTO SIN VERTIDO',
    summary: 'Fosa de poliéster PRFV que guarda las aguas residuales sin verter nada al terreno y se vacía con camión cisterna. Es la solución cuando no se autoriza el vertido o el terreno no permite infiltrar.',
    details: 'Una fosa estanca no depura: almacena las aguas residuales hasta que un gestor autorizado las retira. Por eso su tamaño decide cada cuánto hay que vaciarla. Con 4 personas y unos 200 litros por persona y día entran unos 800 litros diarios: una estanca de 10.000 litros se llenaría en unos 12 días, y una de 20.000 litros en unos 25. En casas de fin de semana el uso baja y los vaciados se espacian. Antes de elegir conviene calcular ese ritmo, prever el acceso del camión cisterna y revisar la documentación de la referencia.',
    selectionNotes: [
      'Uso, ocupación prevista y volumen de acumulación que indique el proyecto.',
      'Gestión y frecuencia prevista de vaciado; acceso para los trabajos de mantenimiento.',
      'Modelo de la fosa y documentación técnica exigible para esa referencia.',
      'Código postal de entrega, cotas de acceso y medios de descarga disponibles.'
    ],
    image: '/images/fosas-septicas/estanca.svg',
    imageAlt: 'Esquema ilustrativo de fosa estanca para almacenar aguas residuales sin vertido; no es una ficha técnica',
    faqs: [
      { question: "¿Una fosa estanca depura el agua residual?", answer: "No. Su función es almacenar aguas residuales sin vertido hasta su retirada. La capacidad, el mantenimiento y la frecuencia de vaciado se estudian según el uso y las condiciones de la instalación." },
      { question: "¿Qué datos hacen falta para elegir una fosa estanca?", answer: "Uso, ocupación prevista, volumen que indique el proyecto, acceso para mantenimiento y frecuencia de vaciado estimada; además, código postal y condiciones de descarga para estudiar el transporte." },
      { question: "¿Cada cuánto hay que vaciar una fosa estanca?", answer: "Depende de su capacidad y del agua que entra. Como orientación, 4 personas con uso habitual generan unos 800 litros diarios, así que una estanca de 10.000 litros se llenaría en unas dos semanas. Con más capacidad o menos uso, los vaciados se espacian." },
      { question: "¿Cuándo conviene una fosa estanca en vez de una con filtro biológico?", answer: "Cuando no se puede verter: no hay autorización, el terreno no infiltra, hay pozos o cauces cerca, o el uso es muy esporádico. Si el vertido está autorizado y la vivienda se usa a diario, una fosa con filtro biológico suele exigir menos vaciados." },
      { question: "¿Incluye excavación o descarga?", answer: "No se consideran incluidas por defecto. El transporte estándar no incluye descarga y cualquier trabajo de excavación o instalación necesitaría confirmación aparte." },
    ],
    quoteProduct: 'Fosa séptica',
  },
  {
    slug: 'fosa-biologica', family: 'fosas', title: 'Fosa séptica con filtro biológico',
    titleSeo: 'Fosa séptica con filtro biológico de poliéster | Depofibra',
    metaDescription: 'Cómo funciona una fosa séptica con filtro biológico, en qué se diferencia de una estanca y qué documentos pedir antes de comprar. Pide presupuesto.',
    eyebrow: 'TRATAMIENTO BIOLÓGICO',
    summary: 'Fosa séptica de poliéster PRFV que decanta los sólidos y trata el agua en un filtro donde actúan las bacterias. Es la opción habitual para casas de campo y viviendas aisladas con vertido autorizado.',
    details: 'Funciona en dos fases: primero las aguas residuales reposan para que los sólidos se depositen en el fondo, y después el agua pasa por un lecho filtrante donde las bacterias degradan parte de la materia orgánica, normalmente sin aporte de aire ni electricidad. A diferencia de la fosa estanca, no hay que vaciarla cada pocas semanas: se retiran los lodos acumulados cuando corresponde, mediante un gestor autorizado. Para elegir el tamaño se parte de los habitantes equivalentes; como orientación, una vivienda de 4 personas suele partir de unos 1.500 a 2.000 litros útiles, que se confirman con la tabla del fabricante. El vertido del agua tratada necesita autorización según el destino.',
    selectionNotes: [
      'Habitantes equivalentes, caudal de diseño y uso estacional o permanente de la instalación.',
      'Destino del efluente y exigencias de vertido indicadas por proyecto y administración.',
      'Ficha del modelo, marcado CE y declaración de prestaciones cuando sean exigibles.',
      'Accesos, emplazamiento, mantenimiento, código postal y descarga prevista.'
    ],
    image: '/images/fosas-septicas/filtro-biologico.svg',
    imageAlt: 'Esquema ilustrativo de fosa con filtro biológico; la configuración real depende del fabricante',
    faqs: [
      { question: "¿Es lo mismo una fosa con filtro biológico que una fosa estanca?", answer: "No. La estanca almacena el agua residual sin salida de vertido; una unidad con filtro biológico incorpora una etapa de tratamiento. La elección depende del proyecto, las condiciones del vertido y la referencia concreta." },
      { question: "¿Basta el número de personas para elegir el tamaño?", answer: "No. Los habitantes equivalentes orientan el dimensionamiento, pero también deben revisarse caudal, uso estacional y documentación técnica del equipo." },
      { question: "¿Qué tamaño de fosa con filtro biológico necesito para una casa de 4 personas?", answer: "Como orientación, una vivienda de 4 personas con uso habitual parte de unos 1.500 a 2.000 litros útiles. El tamaño final depende del uso permanente o de fin de semana y de la tabla del fabricante para el modelo concreto." },
      { question: "¿Necesita electricidad una fosa con filtro biológico?", answer: "Normalmente no: el filtro trabaja sin aporte de aire. Si se exige un agua de salida de mejor calidad, se plantea una depuradora de oxidación total, que sí necesita un equipo eléctrico de aireación." },
      { question: "¿Cada cuánto hay que vaciar una fosa con filtro biológico?", answer: "Depende del volumen y del uso. Los lodos que se acumulan en el fondo se retiran periódicamente mediante un gestor autorizado; el fabricante indica el mantenimiento y la revisión del filtro para cada modelo." },
      { question: "¿Todas las fosas con filtro biológico tienen marcado CE?", answer: "No debe afirmarse de forma genérica. Hay que comprobar el modelo, las normas aplicables y la declaración de prestaciones y marcado CE cuando sean exigibles." },
    ],
    quoteProduct: 'Fosa séptica',
  },
  {
    slug: 'oxidacion-total', family: 'fosas', title: 'Depuradora de oxidación total',
    titleSeo: 'Depuradora de oxidación total de poliéster | Depofibra',
    metaDescription: 'Depuradora de oxidación total: tratamiento mediante aireación, mantenimiento y datos de instalación que conviene revisar antes de solicitar presupuesto.',
    eyebrow: 'DEPURACIÓN CON AIREACIÓN',
    summary: 'Depuradora compacta de poliéster PRFV que trata las aguas residuales inyectando aire para que las bacterias degraden la materia orgánica. Se plantea cuando se exige un agua de salida de más calidad que la de una fosa con filtro biológico.',
    details: 'Funciona por etapas: una primera cámara retiene los sólidos, en la de aireación un equipo eléctrico (soplante) aporta oxígeno para que las bacterias degraden la materia orgánica, y al final se decanta el fango antes de la salida. Necesita suministro eléctrico continuo, revisión del soplante y retirada periódica de fangos por un gestor autorizado. Se dimensiona por habitantes equivalentes y por el caudal, que cambia mucho si la vivienda se usa de forma estacional. El vertido del agua tratada necesita autorización y la documentación del modelo debe acreditar su rendimiento.',
    selectionNotes: [
      'Habitantes equivalentes y caudal estimados en proyecto, con variación estacional.',
      'Necesidades de aireación, energía, mantenimiento y rendimiento a justificar por la referencia.',
      'Destino del vertido, requisitos administrativos y documentación exigible del equipo.',
      'Emplazamiento, acceso de transporte, código postal y medios de descarga.'
    ],
    image: '/images/fosas-septicas/oxidacion-total.svg',
    imageAlt: 'Esquema ilustrativo de depuradora por oxidación total; no representa un equipo certificado concreto',
    faqs: [
      { question: "¿Una depuradora de oxidación total necesita electricidad?", answer: "El tratamiento mediante aireación suele requerir alimentación eléctrica. Los equipos incluidos, el consumo y el mantenimiento se confirman en la ficha de cada referencia." },
      { question: "¿Qué diferencia hay con una fosa con filtro biológico?", answer: "La fosa con filtro biológico trata el agua sin aporte de aire; la oxidación total la airea con un equipo eléctrico, lo que suele permitir un agua de salida de mejor calidad a cambio de consumo eléctrico y más mantenimiento. La exigencia de vertido de tu caso decide cuál conviene." },
      { question: "¿Funciona bien en una casa de fin de semana?", answer: "Las bacterias necesitan una entrada de agua regular. Con usos muy esporádicos el rendimiento puede bajar al volver a arrancar; indícalo al pedir presupuesto para estudiar el modelo y el mantenimiento adecuados." },
      { question: "¿Puedo escogerla solo por el número de habitantes?", answer: "No. También deben valorarse caudal y carga de entrada, uso previsto, mantenimiento y requisitos de vertido del proyecto." },
      { question: "¿La compra del equipo autoriza el vertido?", answer: "No. La documentación del equipo no sustituye los permisos, el proyecto ni los controles que correspondan según la instalación y la administración competente." },
    ],
    quoteProduct: 'Fosa séptica',
  },
  {
    slug: 'cuba-remolque', family: 'cubas', title: 'Cuba o cisterna de poliéster para remolque agrícola',
    titleSeo: 'Cisternas de poliéster para remolques agrícolas | Depofibra',
    metaDescription: 'Cuba de poliéster para remolque agrícola: consulta solo el recipiente PRFV, sin vehículo. Compara medidas, apoyos y entrega según destino.',
    eyebrow: 'APLICACIÓN AGRÍCOLA',
    summary: 'Cuba de poliéster PRFV para montar en tu remolque agrícola, con capacidades de referencia de 600 a 12.000 litros. Sirve para llevar agua de riego a olivos y frutales jóvenes, al ganado en el campo o a puntos sin red. Suministramos solo el recipiente, adaptado a tu remolque.',
    details: 'Antes de elegir los litros, calcula el peso: un litro de agua pesa un kilo, así que una cuba de 3.000 litros llena carga unas 3 toneladas más el peso del recipiente, y debe caber en la carga admisible del remolque y del tractor. Pregunta también si el modelo lleva rompeolas, que reducen el golpe del agua al frenar con la cuba a medio llenar. Si quieres sustituir solo la cuba de un remolque agrícola, indica las medidas útiles de largo, ancho y alto, la carga admisible y el líquido previsto. Compara la geometría de la nueva cisterna, sus bocas, apoyos y anclajes con la instalación existente, sin asumir que dos recipientes de igual capacidad son intercambiables. El fabricante debe confirmar el modelo y el profesional de montaje los requisitos de fijación y circulación. Ni el remolque ni la instalación están incluidos por defecto.',
    selectionNotes: [
      'Capacidad aproximada y líquido que llevará la cuba.',
      'Medidas útiles, carga admisible y modelo del remolque existente o previsto, si se conocen.',
      'Tipo de apoyo, anclajes y conexiones a estudiar con el fabricante.',
      'Localidad y código postal de entrega, accesos y medios para descargar.'
    ],
    image: '/images/cubas/cuba-remolque.svg',
    imageAlt: 'Esquema orientativo de cuba de poliéster para montaje en remolque agrícola; remolque no incluido',
    faqs: [
      { question: "¿Puedo comprar la cisterna sin comprar un remolque?", answer: "Sí, puede estudiarse el suministro de la cuba o recipiente PRFV por separado. El chasis, el remolque completo y el montaje no se consideran incluidos por defecto." },
      { question: "¿Cómo saber si una cuba encaja en mi remolque?", answer: "Hay que comprobar medidas útiles, carga admisible, apoyos, anclajes y líquido a transportar. El fabricante y el profesional responsable del montaje deben validar la compatibilidad." },
      { question: "¿Qué capacidad de cuba aguanta mi remolque?", answer: "Suma el peso del agua (1 kilo por litro) y el de la cuba vacía, y compáralo con la carga admisible del remolque y la capacidad de arrastre del tractor. Una cuba de 3.000 litros llena supone unas 3 toneladas solo de agua." },
      { question: "¿Para qué se usa una cuba de agua en el campo?", answer: "Para regar plantaciones jóvenes o sin goteo, llevar agua al ganado en parcelas sin punto de agua, abastecer casetas o fincas sin red y tareas de limpieza. Para fitosanitarios, abonos o agua de consumo hace falta confirmar la compatibilidad del modelo." },
      { question: "¿El precio incluye montaje o descarga?", answer: "No se presuponen esos servicios. El presupuesto debe concretar qué incluye el suministro y cómo se resolverán el transporte y la descarga." },
    ],
    quoteProduct: 'Cuba de poliéster para remolque agrícola',
  },
  {
    slug: 'cisterna-camion', family: 'cubas', title: 'Cisterna de poliéster para camión o plataforma',
    titleSeo: 'Cisternas de poliéster para camión y plataforma | Depofibra',
    metaDescription: 'Cisterna de poliéster para camión o plataforma. Estudiamos el recipiente PRFV sin vehículo: espacio útil, apoyos, cargas y entrega por destino.',
    eyebrow: 'PLATAFORMA / CAMIÓN',
    summary: 'Cisterna de poliéster PRFV para camión o plataforma, para transporte y reparto de agua o reserva móvil en obras, fincas y servicios. Es más ligera que una cisterna metálica de igual capacidad y no se oxida. Si ya dispones de una plataforma o camión y necesitas solo la cisterna de poliéster, podemos estudiar el recipiente PRFV según capacidad, espacio útil y uso. El vehículo y el montaje no se incluyen por defecto.',
    details: 'Para sustituir una cisterna existente o estudiar su montaje sobre una plataforma, no basta con saber los litros: deben revisarse la longitud, la anchura y la altura disponibles, la carga admisible con el conjunto lleno, los puntos de apoyo y anclaje, las conexiones y el líquido. El proveedor confirmará las características de la referencia y el profesional competente deberá validar el montaje y las exigencias de circulación. No se presume incluido el chasis, el vehículo, la instalación ni la descarga.',
    selectionNotes: [
      'Vehículo o plataforma previstos, espacio útil (largo, ancho y alto) y carga admisible.',
      'Capacidad nominal orientativa, líquido y frecuencia o condiciones de desplazamiento.',
      'Croquis o foto de apoyos, fijaciones y posición de las conexiones, para revisión del profesional responsable.',
      'Accesorios y conexiones solicitados, código postal, accesos y medios de descarga.'
    ],
    image: '/images/cubas/cisterna-camion.svg',
    imageAlt: 'Esquema orientativo de cisterna de poliéster sobre plataforma; vehículo no incluido',
    faqs: [
      { question: "¿Sirve cualquier cisterna de poliéster para una plataforma?", answer: "No. Deben validarse dimensiones, reparto de cargas, soportes, fijaciones y requisitos aplicables al vehículo y a su circulación." },
      { question: "¿Qué datos necesito facilitar para pedir presupuesto?", answer: "Tipo de plataforma o camión, medidas útiles, capacidad y líquido previstos, apoyos y conexiones requeridos, código postal y medios de descarga." },
      { question: "¿Por qué una cisterna de poliéster y no de acero?", answer: "El PRFV pesa menos que el acero para la misma capacidad, lo que deja más margen de carga útil, y no se oxida con el agua. La resistencia, los apoyos y la compatibilidad con el líquido se confirman para cada referencia." },
      { question: "¿El suministro incluye vehículo y montaje?", answer: "No se consideran incluidos por defecto. La oferta debe especificar el recipiente, accesorios confirmados y cualquier servicio adicional contratado." },
    ],
    quoteProduct: 'Cisterna de poliéster para camión o plataforma',
  },
  {
    slug: 'cuba-especial', family: 'cubas', title: 'Cuba de configuración especial',
    titleSeo: 'Cubas de poliéster con configuración especial | Depofibra',
    metaDescription: 'Cubas de poliéster con accesorios o configuración especial a consultar. Indica uso, capacidad y soporte para estudiar un presupuesto adaptado.',
    eyebrow: 'CONFIGURACIÓN A CONSULTAR',
    summary: 'Cubas de poliéster con configuración a medida: sistema multilift, escaleras, barandillas, bocas de hombre o conexiones especiales. Las estudiamos con el fabricante según capacidad, uso y soporte.',
    details: 'Una cuba especial parte de una necesidad concreta: cargarla y descargarla con un camión multilift, acceder a la parte superior con escalera y barandilla, colocar bocas o tomas en una posición determinada o adaptarla a un hueco del vehículo. Envíanos un croquis o una foto del soporte y la lista de accesorios: el fabricante confirma qué es viable y su coste. Los accesorios no se consideran incluidos por defecto.',
    selectionNotes: [
      'Uso previsto, líquido y capacidad aproximada.',
      'Conexiones, bocas de acceso y accesorios que se solicitan expresamente.',
      'Necesidades de soporte, acceso o manipulación particulares.',
      'Destino de entrega y medios disponibles para descargar.'
    ],
    image: '/images/cubas/cuba-configurable.svg',
    imageAlt: 'Esquema ilustrativo de cuba de poliéster configurable; accesorios y medidas por confirmar',
    faqs: [
      { question: "¿Se pueden pedir conexiones o accesorios especiales?", answer: "Pueden estudiarse según el fabricante y la referencia. No todos los accesorios están incluidos ni cualquier cambio es técnicamente viable." },
      { question: "¿Puede utilizarse para productos químicos?", answer: "Solo si se confirma documentalmente la compatibilidad del modelo con la sustancia, concentración y temperatura previstas. No se debe asumir por ser un recipiente PRFV." },
      { question: "¿Qué datos conviene enviar para estudiar una cuba especial?", answer: "Capacidad, uso y líquido, croquis o espacio disponible, conexiones y accesorios solicitados, código postal y condiciones para la descarga." },
    ],
    quoteProduct: 'Cuba o cisterna',
  },
];

// Evita volver a asignar una portada idéntica a fichas distintas.
const images = secondaryProducts.map(item => item.image);
if (new Set(images).size !== images.length) {
  throw new Error('Las fichas de fosas y cubas deben usar ilustraciones de portada diferentes.');
}
