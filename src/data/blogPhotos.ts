/** Imágenes editoriales de contexto con licencia comercial y fotografías de referencia
 * ya utilizadas en el catálogo. Las imágenes de referencia no acreditan fabricación
 * propia ni una capacidad, instalación o entrega específica.
 */
export interface BlogPhoto {
  src: string; alt: string; fallback: string; credit: string; creditUrl: string;
}
export const blogPhotos: Record<string, BlogPhoto> = {
  "cuanta-agua-bebe-el-ganado-deposito": {
    src: "/images/depositos/horizontal-con-cunas/deposito-poliester-horizontal-con-cunas-verde-vista-lateral.webp",
    alt: "Depósito horizontal verde de poliéster apoyado sobre cunas, fotografía de referencia del catálogo",
    fallback: "/images/productos/categoria-depositos.jpg",
    credit: "Fotografía de referencia del catálogo",
    creditUrl: "https://depofibra.com/depositos/horizontal-con-cunas/",
  },
  "deposito-regar-olivos-litros-por-olivo": {
    src: "/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verde-escala-en-exterior.webp",
    alt: "Depósito vertical verde de poliéster con escala de nivel hasta 15.000 litros sobre base de hormigón en el exterior, fotografía de referencia del catálogo",
    fallback: "/images/productos/categoria-depositos.jpg",
    credit: "Fotografía de referencia del catálogo",
    creditUrl: "https://depofibra.com/depositos/vertical-base-plana/",
  },
  "distancia-fosa-septica-casa-vecino-pozo": {
    src: "/images/productos/fosas-septicas.jpg",
    alt: "Fosa de polietileno negro con boca de entrada y dos depósitos de poliéster gris en una nave, fotografía de referencia del catálogo",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Fotografía de referencia del catálogo",
    creditUrl: "https://depofibra.com/fosas-septicas/",
  },
  "cuanto-tarda-en-llenarse-una-fosa-septica": {
    src: "https://images.pexels.com/photos/4741887/pexels-photo-4741887.jpeg?auto=compress&dpr=1&h=750&w=1260",
    alt: "Vista aérea de una instalación de tratamiento de aguas, imagen de contexto, no de una fosa comercializada",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Pok Rie",
    creditUrl: "https://www.pexels.com/photo/wastewater-treatment-plant-with-round-ponds-in-factory-4741887/",
  },
  "limpiar-deposito-agua-poliester": {
    "src": "/images/depositos/tipo-vaso/deposito-poliester-tipo-vaso-blancos-vista-interior.webp",
    "alt": "Dos depósitos blancos de poliéster, uno tumbado que muestra la superficie interior; fotografía de referencia del catálogo",
    "fallback": "/images/productos/categoria-depositos.jpg",
    "credit": "Fotografía de referencia del catálogo",
    "creditUrl": "https://depofibra.com/depositos/tipo-vaso/"
  },
  "poliester-vs-plastico-pehd": {
    "src": "/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-escala-frontal.webp",
    "alt": "Depósito vertical blanco de poliéster reforzado con fibra de vidrio del catálogo, fotografía ilustrativa de PRFV; no se muestra un depósito PEHD",
    "fallback": "/images/productos/categoria-depositos.jpg",
    "credit": "Fotografía de referencia del catálogo",
    "creditUrl": "https://depofibra.com/depositos/vertical-base-plana/"
  },
  "deposito-agua-riego-por-turnos-comunidad-regantes": {
    "src": "/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-blanco-escala-instalado.webp",
    "alt": "Depósito vertical blanco de poliéster con escala de nivel apoyado sobre plataforma, fotografía de catálogo sin relación con un turno concreto de riego",
    "fallback": "/images/productos/categoria-depositos.jpg",
    "credit": "Fotografía de referencia del catálogo",
    "creditUrl": "https://depofibra.com/depositos/vertical-base-plana/"
  },
  "depositos-gran-capacidad-20000-60000-litros": {
    "src": "/images/depositos/vertical-base-plana/deposito-poliester-vertical-base-plana-verdes-conjunto-diferentes-tamanos.webp",
    "alt": "Conjunto de depósitos verticales verdes de poliéster de distintas alturas, fotografía de referencia de catálogo; sin capacidad exacta identificada",
    "fallback": "/images/productos/categoria-depositos.jpg",
    "credit": "Fotografía de referencia del catálogo",
    "creditUrl": "https://depofibra.com/depositos/vertical-base-plana/"
  },
  "como-elegir-deposito-poliester-riego": {
    src: "https://images.pexels.com/photos/3351909/pexels-photo-3351909.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Riego por aspersión sobre un campo verde",
    fallback: "/images/productos/categoria-depositos.jpg",
    credit: "Q. Hưng Phạm",
    creditUrl: "https://www.pexels.com/photo/3351909/",
  },
  "deposito-vertical-horizontal-diferencias": {
    src: "https://images.pexels.com/photos/40650630/pexels-photo-40650630.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Instalación de riego en cultivo agrícola, imagen de contexto",
    fallback: "/images/productos/deposito-horizontal.jpg",
    credit: "Jon Champaigne",
    creditUrl: "https://www.pexels.com/photo/40650630/",
  },
  "depositos-poliester-agua-potable-documentacion": {
    src: "https://images.pexels.com/photos/36251665/pexels-photo-36251665.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Agua saliendo de una conducción agrícola, imagen ilustrativa",
    fallback: "/images/productos/tipos-depositos-referencia.jpg",
    credit: "Dr Photographer",
    creditUrl: "https://www.pexels.com/photo/36251665/",
  },
  "transporte-descarga-depositos-poliester": {
    src: "https://images.pexels.com/photos/5410923/pexels-photo-5410923.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Camión de transporte circulando por una carretera",
    fallback: "/images/productos/categoria-cubas.jpg",
    credit: "Ahmet Polat",
    creditUrl: "https://www.pexels.com/photo/5410923/",
  },
  "fosa-estanca-filtro-biologico-oxidacion-total": {
    src: "https://images.pexels.com/photos/12634302/pexels-photo-12634302.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Vista aérea de instalación de tratamiento de aguas",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Jakob Schlothane",
    creditUrl: "https://www.pexels.com/photo/12634302/",
  },
  "piscina-poliester-antes-de-comprar": {
    src: "https://images.pexels.com/photos/17591079/pexels-photo-17591079.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Piscina exterior en un jardín residencial",
    fallback: "/images/productos/piscina-poliester.jpg",
    credit: "Musa Ortaç",
    creditUrl: "https://www.pexels.com/photo/17591079/",
  },
  "cuba-cisterna-poliester-remolque-agricola": {
    src: "https://images.pexels.com/photos/27351043/pexels-photo-27351043.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Riego agrícola en un campo al atardecer",
    fallback: "/images/productos/categoria-cubas.jpg",
    credit: "Aydın Photography",
    creditUrl: "https://www.pexels.com/photo/27351043/",
  },
  "separador-hidrocarburos-como-elegir": {
    src: "https://images.pexels.com/photos/35425762/pexels-photo-35425762.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Vista aérea de una planta de tratamiento de aguas",
    fallback: "/images/productos/fosas-septicas.jpg",
    credit: "Giant Asparagus",
    creditUrl: "https://www.pexels.com/photo/35425762/",
  },
  "calcular-capacidad-deposito-agua-riego": {
    src: "https://images.pexels.com/photos/3351909/pexels-photo-3351909.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Riego por aspersión sobre cultivo verde, fotografía ilustrativa",
    fallback: "/images/productos/categoria-depositos.jpg",
    credit: "Q. Hưng Phạm",
    creditUrl: "https://www.pexels.com/photo/3351909/",
  },
  "conexiones-y-accesorios-depositos-poliester": {
    src: "https://images.pexels.com/photos/36251665/pexels-photo-36251665.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Agua saliendo de una conducción agrícola, fotografía ilustrativa de tubería",
    fallback: "/images/productos/tipos-depositos-referencia.jpg",
    credit: "Dr Photographer",
    creditUrl: "https://www.pexels.com/photo/36251665/",
  },
  "mantenimiento-piscina-poliester": {
    src: "https://images.pexels.com/photos/17591079/pexels-photo-17591079.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Piscina exterior en un jardín, imagen de contexto",
    fallback: "/images/productos/piscina-poliester.jpg",
    credit: "Musa Ortaç",
    creditUrl: "https://www.pexels.com/photo/17591079/",
  },
  "que-es-prfv-depositos-fibra-vidrio": {
    src: "https://images.pexels.com/photos/36251665/pexels-photo-36251665.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Conducción de agua en una instalación agrícola, imagen editorial ilustrativa",
    fallback: "/images/productos/tipos-depositos-referencia.jpg",
    credit: "Dr Photographer",
    creditUrl: "https://www.pexels.com/photo/36251665/",
  },
  "que-fosa-septica-necesito-tamano-personas": {
    src: "https://images.pexels.com/photos/12634302/pexels-photo-12634302.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Vista aérea de instalación de tratamiento de aguas, imagen ilustrativa",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Jakob Schlothane",
    creditUrl: "https://www.pexels.com/photo/12634302/",
  },
  "normativa-fosas-septicas-2026-permisos-documentacion": {
    src: "https://images.pexels.com/photos/12634302/pexels-photo-12634302.jpeg?auto=compress&cs=tinysrgb&w=1600",
    alt: "Vista aérea de infraestructura de tratamiento de aguas, imagen ilustrativa",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Jakob Schlothane",
    creditUrl: "https://www.pexels.com/photo/12634302/",
  },
  "fosas-septicas-homologadas-marcado-ce-documentacion": {
    src: "https://images.pexels.com/photos/4741887/pexels-photo-4741887.jpeg?auto=compress&dpr=1&h=750&w=1260",
    alt: "Vista aérea de una instalación industrial de tratamiento de aguas, imagen de contexto, no de una fosa comercializada",
    fallback: "/images/productos/saneamiento-referencia.jpg",
    credit: "Pok Rie",
    creditUrl: "https://www.pexels.com/photo/wastewater-treatment-plant-with-round-ponds-in-factory-4741887/",
  },
};
