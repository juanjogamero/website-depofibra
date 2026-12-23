/**
 * Referencias fotográficas de piscinas aportadas por Depofibra.
 * Las medidas indican la carpeta del lote, NO ficha técnica vigente confirmada.
 * No afirmar fabricación propia, stock, instalación incluida ni profundidades como definitivas.
 */
export type PoolModel = {
  slug: string;
  name: string;
  shortName: string;
  measure: string;
  intro: string;
  historicalDepth: string;
  gallery: { src: string; alt: string }[];
  quoteProduct: string;
  measureConflict: boolean;
  titleSeo: string;
  metaDescription: string;
  /** Largo y ancho nominales en metros; sirven para calcular superficie y agua, no como ficha técnica. */
  lengthM: number;
  widthM: number;
  /** Qué cambia al elegir esta medida frente a las demás. Texto propio de cada ficha. */
  fitTitle: string;
  fit: string[];
  /** Pregunta concreta de quien busca esta medida. */
  question: { q: string; a: string };
};

export const poolModels: PoolModel[] = [
  {
    "slug": "3x2",
    "titleSeo": "Piscina de poliéster 3 × 2 m | Depofibra",
    "metaDescription": "Piscina de poliéster de 3 × 2 m: fotografías y datos orientativos para comparar una opción compacta. Consulta acceso, medidas reales y presupuesto.",
    "name": "Piscina de poliéster 3 × 2 m",
    "shortName": "Piscina 3 × 2 m",
    "measure": "3 × 2 m",
    "intro": "Una opción compacta para estudiar si cuentas con un espacio exterior limitado. Consulta el acceso a la parcela y las dimensiones finales del vaso.",
    "historicalDepth": "1,00 m",
    "gallery": [
      {
        "src": "/images/piscinas/modelos/3x2/01-piscina-poliester-3x2-m-instalada-jardin-perspectiva.webp",
        "alt": "Piscina de poliéster 3 × 2 m instalada en jardín, vista en perspectiva"
      },
      {
        "src": "/images/piscinas/modelos/3x2/02-piscina-poliester-3x2-m-escalones-vista-superior.webp",
        "alt": "Piscina de poliéster 3 × 2 m con zona de acceso y vista elevada"
      }
    ],
    "quoteProduct": "Piscina de poliéster 3 × 2 m",
    "measureConflict": false,
    "lengthM": 3,
    "widthM": 2,
    "fitTitle": "Para patios donde cada metro cuenta",
    "fit": [
      "Es la medida más pequeña de las cinco: 6 m² de lámina de agua, la tercera parte que una 6 × 3. Encaja como piscina para refrescarse y para niños; no da largo para nadar.",
      "Su ventaja práctica está en la entrega. Con 2 m de ancho nominal es la referencia que menos paso necesita, así que suele ser la primera que conviene medir si la parcela tiene una puerta estrecha o un callejón de acceso."
    ],
    "question": {
      "q": "¿La piscina de 3 × 2 m se vende instalada?",
      "a": "El presupuesto parte del vaso. Excavación, base, montaje, depuración y remates son trabajos aparte salvo que figuren por escrito. Si la quieres instalada, dilo al pedir presupuesto para que se separe cada concepto."
    }
  },
  {
    "slug": "4-5x2-5",
    "titleSeo": "Piscina de poliéster 4,5 × 2,5 m | Depofibra",
    "metaDescription": "Consulta la piscina prefabricada de poliéster de 4,5 × 2,5 m. Descubre fotografías, opciones a confirmar y transporte según tu localidad.",
    "name": "Piscina de poliéster 4,5 × 2,5 m",
    "shortName": "Piscina 4,5 × 2,5 m",
    "measure": "4,5 × 2,5 m",
    "intro": "Un formato de dimensiones intermedias para valorar su integración en patios y jardines. Confirma escalones, profundidad y entrega antes del presupuesto.",
    "historicalDepth": "1,40 m",
    "gallery": [
      {
        "src": "/images/piscinas/modelos/4-5x2-5/01-piscina-poliester-4-5x2-5-m-escalones-jardin.webp",
        "alt": "Piscina de poliéster 4,5 × 2,5 m con acceso por escalones curvos en jardín"
      },
      {
        "src": "/images/piscinas/modelos/4-5x2-5/02-piscina-poliester-4-5x2-5-m-vaso-vista-superior-nave.webp",
        "alt": "Vaso de piscina de poliéster 4,5 × 2,5 m visto desde arriba en una nave"
      }
    ],
    "quoteProduct": "Piscina de poliéster 4,5 × 2,5 m",
    "measureConflict": false,
    "lengthM": 4.5,
    "widthM": 2.5,
    "fitTitle": "El paso intermedio entre una mini y una familiar",
    "fit": [
      "Con 11,25 m² casi duplica la superficie de la 3 × 2 y sigue siendo 0,5 m más estrecha que las de 6 × 3 y 7 × 3. Es la medida a comparar cuando la 3 × 2 se queda corta, pero el patio no admite 3 m de ancho.",
      "La foto de referencia muestra escalones curvos dentro del vaso. Esos escalones restan zona de baño, así que conviene pedir el plano interior antes de decidir entre esta medida y la 5 × 2,8."
    ],
    "question": {
      "q": "¿Qué diferencia hay entre la 4,5 × 2,5 y la 5 × 2,8?",
      "a": "La 5 × 2,8 suma medio metro de largo y 30 cm de ancho: 14 m² frente a 11,25 m², cerca de un 24 % más de lámina de agua. A cambio, necesita más hueco de excavación y más paso en la entrega."
    }
  },
  {
    "slug": "5x2-8",
    "titleSeo": "Piscina de poliéster 5 × 2,8 m | Depofibra",
    "metaDescription": "Piscina de poliéster de 5 × 2,8 m: consulta fotografías de referencia, escalones y requisitos a revisar antes de pedir presupuesto con transporte.",
    "name": "Piscina de poliéster 5 × 2,8 m",
    "shortName": "Piscina 5 × 2,8 m",
    "measure": "5 × 2,8 m",
    "intro": "Una referencia para quienes buscan un poco más de longitud sin ocupar una gran superficie. La disposición de escalones y el equipamiento se revisan por modelo.",
    "historicalDepth": "1,10–1,50 m",
    "gallery": [
      {
        "src": "/images/piscinas/modelos/5x2-8/01-piscina-poliester-5x2-8-m-instalada-patio-jardin.webp",
        "alt": "Piscina de poliéster 5 × 2,8 m con entrada curva instalada en patio con jardín"
      },
      {
        "src": "/images/piscinas/modelos/5x2-8/02-piscina-poliester-5x2-8-m-escalera-vista-elevada.webp",
        "alt": "Piscina de poliéster 5 × 2,8 m y escalones en extremo curvo, vista elevada"
      },
      {
        "src": "/images/piscinas/modelos/5x2-8/03-piscina-poliester-5x2-8-m-escalera-perspectiva.webp",
        "alt": "Piscina de poliéster 5 × 2,8 m con escalera curva, vista en perspectiva"
      }
    ],
    "quoteProduct": "Piscina de poliéster 5 × 2,8 m",
    "measureConflict": false,
    "lengthM": 5,
    "widthM": 2.8,
    "fitTitle": "Superficie familiar sin llegar a los seis metros",
    "fit": [
      "Sus 14 m² la sitúan en el centro de la gama. Es una alternativa a la 6 × 3 para parcelas en las que falta un metro de largo o en las que hay que respetar una distancia a muro o linde.",
      "Las fotos muestran la entrada con escalera en el extremo curvo. Decide hacia dónde quieres que quede ese acceso antes de marcar el hueco, porque el vaso llega de una pieza y no se puede cambiar después."
    ],
    "question": {
      "q": "¿Me compensa pasar de la 5 × 2,8 a la 6 × 3?",
      "a": "Si el espacio lo permite, la 6 × 3 aporta 18 m² frente a 14 m², un 29 % más. También sube el agua de llenado en la misma proporción, y con 3 m de ancho hay que estudiar mejor el acceso del transporte."
    }
  },
  {
    "slug": "6x3",
    "titleSeo": "Piscina de poliéster 6x3 metros: medidas y litros | Depofibra",
    "metaDescription": "Piscina de poliéster 6 × 3 metros: 18 m² de agua, litros según profundidad, espacio que necesitas y qué debe incluir el presupuesto. Con fotos.",
    "name": "Piscina de poliéster 6 × 3 m",
    "shortName": "Piscina 6 × 3 m",
    "measure": "6 × 3 m",
    "intro": "Una piscina de formato alargado para estudiar su encaje en el jardín y en los accesos de la parcela. Las medidas finales y la configuración requieren confirmación.",
    "historicalDepth": "1,20–1,60 m",
    "gallery": [
      {
        "src": "/images/piscinas/modelos/6x3/01-piscina-poliester-6x3-m-instalada-jardin-vista-diagonal.webp",
        "alt": "Piscina de poliéster 6 × 3 m instalada en jardín con césped, vista diagonal"
      },
      {
        "src": "/images/piscinas/modelos/6x3/02-piscina-poliester-6x3-m-jardin-vista-general.webp",
        "alt": "Piscina de poliéster 6 × 3 m en jardín, vista general vertical"
      }
    ],
    "quoteProduct": "Piscina de poliéster 6 × 3 m",
    "measureConflict": false,
    "lengthM": 6,
    "widthM": 3,
    "fitTitle": "La medida que más se compara: 18 m² de agua",
    "fit": [
      "Una piscina 6 × 3 tiene 18 m² de lámina de agua: el triple que una 3 × 2 y 3 m² menos que una 7 × 3. Es indiferente que la busques como 6 × 3 o como 3 × 6, porque se trata del mismo vaso de 6 m de largo por 3 m de ancho.",
      "Reserva más hueco que esos 6 × 3 m. Las medidas nominales no incluyen el borde, el espacio de trabajo de la excavación ni la zona de paso. Una franja de 1 m alrededor ya ocupa 8 × 5 m, es decir, 40 m² de parcela."
    ],
    "question": {
      "q": "¿Cuánto cuesta una piscina de poliéster 6 × 3?",
      "a": "No publicamos una cifra porque el importe cambia con el modelo, el equipamiento, el transporte hasta tu localidad y lo que quede incluido. Para comparar ofertas, pide por separado vaso, depuración, transporte, descarga, excavación y montaje: dos precios de una 6 × 3 solo son comparables si cubren lo mismo."
    }
  },
  {
    "slug": "7x3",
    "titleSeo": "Piscina prefabricada de poliéster 7 × 3 m | Depofibra",
    "metaDescription": "Piscina de poliéster de 7 × 3 m según lote fotográfico. Revisa la medida pendiente de confirmar, acceso a la parcela y presupuesto por destino.",
    "name": "Piscina de poliéster 7 × 3 m",
    "shortName": "Piscina 7 × 3 m",
    "measure": "7 × 3 m",
    "intro": "Una referencia fotográfica de tamaño amplio para exteriores. La medida de esta carpeta es 7 × 3 m; existe una referencia histórica anterior de 7,1 × 3 m que debemos contrastar.",
    "historicalDepth": "1,30–1,70 m",
    "gallery": [
      {
        "src": "/images/piscinas/modelos/7x3/01-piscina-poliester-7x3-m-instalada-patio-muro.webp",
        "alt": "Piscina de poliéster incluida en el lote 7 × 3 m, instalada junto a un muro y tarima"
      },
      {
        "src": "/images/piscinas/modelos/7x3/02-piscina-poliester-7x3-m-jardin-con-banistas.webp",
        "alt": "Piscina de poliéster del lote 7 × 3 m con bañistas en jardín"
      },
      {
        "src": "/images/piscinas/modelos/7x3/03-piscina-poliester-7x3-m-vaso-sobre-remolque.webp",
        "alt": "Vaso de piscina del lote 7 × 3 m preparado sobre un remolque"
      }
    ],
    "quoteProduct": "Piscina de poliéster 7 × 3 m",
    "measureConflict": true,
    "lengthM": 7,
    "widthM": 3,
    "fitTitle": "La más larga de la gama, con el mismo ancho que la 6 × 3",
    "fit": [
      "Con 21 m² ofrece un metro más de largo que la 6 × 3 sin aumentar el ancho. Por eso el paso necesario es parecido, y lo que cambia es la maniobra: un vaso de 7 m gira peor en calles estrechas y esquinas.",
      "Entre las fotos de esta referencia hay una del vaso cargado sobre un remolque. Sirve para hacerse una idea del volumen real que tiene que entrar en la parcela."
    ],
    "question": {
      "q": "¿Mide 7 o 7,1 metros?",
      "a": "Las fotografías están clasificadas como 7 × 3 m y una referencia anterior indicaba 7,1 × 3 m. Son 10 cm que importan si el hueco es justo, así que la medida exterior se confirma antes de presupuestar."
    }
  }
];

export function getPoolModel(slug: string): PoolModel | undefined {
  return poolModels.find(model => model.slug === slug);
}

/** Lámina de agua de un rectángulo con las medidas nominales. */
export const poolSurface = (model: PoolModel): number => model.lengthM * model.widthM;

/** Profundidades medias de ejemplo; no son la profundidad de ningún modelo. */
export const exampleDepths = [1.1, 1.3, 1.5];
