/** Índice territorial informativo. Fuente: INE (provincias por CCAA, consultado 30/11/2026).
 * Las provincias sin guía NO representan delegación ni suministro confirmado.
 * Ampliar existingGuideByProvince solo tras publicación real de la guía.
 * https://www.ine.es/daco/daco42/codmun/cod_ccaa_provincia.htm
 */
export interface TerritorialCommunity {
  name: string;
  provinces: string[];
}
export const spanishCommunities: TerritorialCommunity[] = [
  {
    "name": "Andalucía",
    "provinces": [
      "Almería",
      "Cádiz",
      "Córdoba",
      "Granada",
      "Huelva",
      "Jaén",
      "Málaga",
      "Sevilla"
    ]
  },
  {
    "name": "Aragón",
    "provinces": [
      "Huesca",
      "Teruel",
      "Zaragoza"
    ]
  },
  {
    "name": "Principado de Asturias",
    "provinces": [
      "Asturias"
    ]
  },
  {
    "name": "Illes Balears",
    "provinces": [
      "Illes Balears"
    ]
  },
  {
    "name": "Canarias",
    "provinces": [
      "Las Palmas",
      "Santa Cruz de Tenerife"
    ]
  },
  {
    "name": "Cantabria",
    "provinces": [
      "Cantabria"
    ]
  },
  {
    "name": "Castilla y León",
    "provinces": [
      "Ávila",
      "Burgos",
      "León",
      "Palencia",
      "Salamanca",
      "Segovia",
      "Soria",
      "Valladolid",
      "Zamora"
    ]
  },
  {
    "name": "Castilla-La Mancha",
    "provinces": [
      "Albacete",
      "Ciudad Real",
      "Cuenca",
      "Guadalajara",
      "Toledo"
    ]
  },
  {
    "name": "Cataluña",
    "provinces": [
      "Barcelona",
      "Girona",
      "Lleida",
      "Tarragona"
    ]
  },
  {
    "name": "Comunitat Valenciana",
    "provinces": [
      "Alicante/Alacant",
      "Castellón/Castelló",
      "Valencia/València"
    ]
  },
  {
    "name": "Extremadura",
    "provinces": [
      "Badajoz",
      "Cáceres"
    ]
  },
  {
    "name": "Galicia",
    "provinces": [
      "A Coruña",
      "Lugo",
      "Ourense",
      "Pontevedra"
    ]
  },
  {
    "name": "Comunidad de Madrid",
    "provinces": [
      "Madrid"
    ]
  },
  {
    "name": "Región de Murcia",
    "provinces": [
      "Murcia"
    ]
  },
  {
    "name": "Comunidad Foral de Navarra",
    "provinces": [
      "Navarra"
    ]
  },
  {
    "name": "País Vasco",
    "provinces": [
      "Araba/Álava",
      "Bizkaia",
      "Gipuzkoa"
    ]
  },
  {
    "name": "La Rioja",
    "provinces": [
      "La Rioja"
    ]
  }
];
export const guideSlugByProvince: Record<string,string> = {
  "Huelva": "huelva",
  "Málaga": "malaga",
  "Sevilla": "sevilla",
  "Huesca": "huesca",
  "Teruel": "teruel",
  "Ávila": "avila",
  "Palencia": "palencia",
  "Salamanca": "salamanca",
  "Segovia": "segovia",
  "Soria": "soria",
  "Cuenca": "cuenca",
  "Valencia/València": "valencia",
  "Badajoz": "badajoz",
  "Murcia": "murcia",
  "Navarra": "navarra",
  "Lugo": "lugo",
  "La Rioja": "la-rioja",
  "Valladolid": "valladolid",
  "León": "leon",
  "Bizkaia": "bizkaia",
  "Cantabria": "cantabria",
  "Madrid": "madrid",
  "Lleida": "lleida"
};
