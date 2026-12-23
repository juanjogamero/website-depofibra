import type { GuideBlock } from '../components/ProductGuide.astro';

/**
 * Guías de las fichas con impresiones y sin clics (Search Console, 23/12/2026).
 * Sin rendimientos, capacidades de catálogo, homologaciones ni plazos: no hay ficha
 * vigente del fabricante. Los pesos son aritmética (1 litro de agua = 1 kg).
 */
const kg = (value: number) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: 0, useGrouping: 'always' }).format(value) + ' kg';
const loadRow = (litres: number) => [
  new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(litres) + ' litros',
  kg(litres), kg(litres / 4), kg(litres / 6),
];

export const legsGuide: GuideBlock[] = [
  {
    title: 'Patas metálicas: qué se ve en las fotos',
    text: [
      'El depósito de las fotografías descansa sobre una estructura metálica pintada en azul. Los montantes van unidos entre sí con travesaños y terminan en placas apoyadas sobre una losa de hormigón.',
      'El fondo no es plano: se curva y queda suspendido entre los apoyos. Por eso un depósito de base plana no se convierte en uno con patas poniéndole una estructura debajo. Cuerpo y soporte se eligen juntos.',
    ],
  },
  {
    title: 'Cuánto pesa lleno y qué recibe cada pata',
    text: ['Un litro de agua pesa un kilo. En un depósito de base plana ese peso se reparte por todo el fondo; con patas se concentra en unos pocos puntos del suelo.'],
    table: {
      caption: 'Ejemplo de reparto del peso del agua entre los apoyos',
      head: ['Agua', 'Peso total', 'Con 4 patas', 'Con 6 patas'],
      rows: [5000, 10000, 15000].map(loadRow),
    },
    after: ['El cálculo supone un reparto perfecto y no suma el depósito, la estructura ni el viento. No indica capacidades en catálogo. La losa y los anclajes los debe definir un técnico con los datos del modelo y del terreno.'],
  },
  {
    title: 'Qué altura necesitas',
    text: ['Empieza por el punto que quieres llenar y mide su altura desde el suelo. La salida del depósito tiene que quedar por encima.'],
    list: [
      '<strong>Cuba o atomizador:</strong> mide hasta la boca de llenado y deja margen para la manguera.',
      '<strong>Bebederos:</strong> cuenta el desnivel del terreno; si el depósito está en alto, quizá te basten unas patas cortas.',
      '<strong>Goteo:</strong> compara la presión que pide el gotero con los 0,1 bar que aporta cada metro de altura.',
    ],
    after: ['El caudal baja a medida que se vacía el depósito, porque también baja el nivel del agua. Si necesitas llenar deprisa, el diámetro de la salida importa tanto como la altura.'],
  },
  {
    title: '¿Con patas o de base plana?',
    table: {
      caption: 'Diferencias para decidir',
      head: ['', 'Con patas', 'Base plana'],
      rows: [
        ['Salida del agua', 'Elevada, por gravedad', 'A ras de suelo; suele necesitar bomba'],
        ['Peso en el suelo', 'Concentrado en los apoyos', 'Repartido en toda la base'],
        ['Altura del conjunto', 'Depósito más estructura', 'Solo el depósito'],
        ['Encaja si…', 'No hay electricidad o llenas cubas a menudo', 'Ya tienes grupo de presión o buscas más litros'],
      ],
    },
    after: ['Si te encaja la segunda opción, compara los <a href="/depositos/vertical-base-plana/">depósitos verticales de base plana</a>. Si buscabas un depósito tumbado sobre apoyos, se llama <a href="/depositos/horizontal-con-cunas/">horizontal con cunas</a>.'],
  },
];

export const biologicalFilterGuide: GuideBlock[] = [
  {
    title: 'Cómo funciona, paso a paso',
    list: [
      '<strong>Entrada y reposo.</strong> El agua de la vivienda llega a la primera zona y se frena. Lo pesado cae al fondo como lodo; grasas y flotantes quedan arriba.',
      '<strong>Filtro.</strong> El agua intermedia, con menos sólidos, atraviesa un relleno sobre el que crecen las bacterias que consumen parte de la materia orgánica.',
      '<strong>Salida.</strong> El agua tratada sale hacia el destino autorizado. Conviene prever una arqueta para poder tomar muestras.',
    ],
    after: ['Los lodos se quedan dentro y hay que retirarlos. Si se acumulan demasiado, pasan al filtro y lo obstruyen.'],
  },
  {
    title: 'Filtro biológico, estanca u oxidación total',
    table: {
      caption: 'Qué cambia entre los tres sistemas',
      wide: true,
      head: ['', 'Filtro biológico', 'Estanca', 'Oxidación total'],
      rows: [
        ['¿Trata el agua?', 'Sí', 'No, la almacena', 'Sí, con aire'],
        ['¿Hay vertido?', 'Sí, con autorización', 'No', 'Sí, con autorización'],
        ['Electricidad', 'Normalmente no', 'No', 'Sí, continua'],
        ['Retirada', 'Lodos, periódica', 'Todo el contenido, frecuente', 'Fangos, periódica'],
      ],
    },
    after: ['Fichas: <a href="/fosas-septicas/fosa-estanca/">fosa séptica estanca</a> y <a href="/fosas-septicas/oxidacion-total/">depuradora de oxidación total</a>. Antes de elegir, pregunta si tu parcela puede verter: según el <a href="https://www.miteco.gob.es/es/agua/temas/concesiones-y-autorizaciones/vertidos-de-aguas-residuales/autorizacion-vertido.html" rel="noopener noreferrer" target="_blank">Ministerio para la Transición Ecológica</a>, la autorización corresponde al organismo de cuenca cuando el vertido afecta a aguas superficiales o subterráneas.'],
  },
  {
    title: 'Cuál es la mejor para tu casa',
    text: ['No hay un modelo mejor para todos. Para comparar dos fosas de poliéster con filtro biológico, pide lo mismo a cada vendedor:'],
    list: [
      'Habitantes equivalentes para los que está ensayada, no solo los litros.',
      'Declaración de prestaciones con la norma del equipo. En la serie UNE-EN 12566, la parte 1 trata de fosas sépticas prefabricadas, la 3 de depuradoras domésticas completas y la 6 de unidades que tratan el agua que sale de una fosa.',
      'Medidas exteriores, peso en vacío y profundidad de los tubos de entrada y salida.',
      'Instrucciones de enterramiento, y qué ocurre si hay agua en el terreno o pasan vehículos por encima.',
      'Qué incluye el precio: equipo, transporte, descarga, excavación y conexión.',
    ],
  },
  {
    title: '¿Ya tienes fosa y quieres añadir un filtro?',
    text: [
      'A veces se puede colocar una unidad de tratamiento después de la fosa existente, en lugar de cambiarla entera. Depende de que la fosa esté en buen estado y de que haya desnivel suficiente para que el agua pase de una a otra.',
      'Envíanos los litros de la fosa actual, la profundidad del tubo de salida, cuántas personas usan la casa y una foto de las tapas. Con eso consultaremos si hay un equipo compatible.',
    ],
  },
  {
    title: 'Qué no debe llegar a la fosa',
    text: ['El filtro depende de bacterias vivas. Evita estos vertidos:'],
    list: [
      'Lejía o desinfectantes en grandes cantidades, disolventes y pinturas.',
      'Toallitas, compresas y restos que no se deshacen.',
      'Aceite de cocina.',
      'Agua de lluvia de tejados y patios: arrastra los lodos hacia el filtro.',
    ],
  },
];
