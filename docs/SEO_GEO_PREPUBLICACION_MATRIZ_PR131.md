# DEPOFIBRA | Matriz técnica y puerta de publicación SEO/GEO (PR #131)

Fecha: 01/12/2026. **Estado: REVISADO INTERNAMENTE / PROPUESTO. No es conformidad de fabricante ni aprobación para publicar.**

Fuentes internas directamente contrastadas: `02_CATALOGO_Y_CRITERIOS_TECNICOS.pdf` y `03_VENTAS_PRESUPUESTOS_Y_LOGISTICA.pdf`, ambos de 30/10/2026; registro maestro REG-0183; rama `qa/integracion-pr129-pr130-seo-geo-01dic2026`. Fuentes públicas de contexto: [BOE RD 665/2023](https://www.boe.es/buscar/act.php?id=BOE-A-2023-18806) y [MITECO, autorización y control de vertidos](https://www.miteco.gob.es/es/agua/temas/saneamiento-depuracion/marco-competencial/competencias_autorizacion.html). Las fuentes públicas informan sobre el marco general, **no certifican los equipos de Depofibra ni autorizan vertidos en una parcela concreta**.

## 1. Comprobaciones por oportunidad

| Candidata web | Sustento documental INTERNO (confirmado como información de catálogo histórico) | No demostrado | Puerta de salida recomendada |
|---|---|---|---|
| `/depositos/para-invernaderos/` | Vertical base plana 5.000–60.000 L documentados; horizontal con cunas y horizontal enterrable 4.000–60.000 L documentados por familia. Catálogo 100–60.000 L es global, no implica todas las capacidades para cada formato. | No hay referencia vigente de proveedor, aptitud del agua con tratamientos/fertilizantes, disponibilidad, dimensiones finales, porte y descarga al CP, margen de contribución o evidencia de rentabilidad. | **CANDIDATA PRIORITARIA** a salida editorial por resolver un caso de uso comercial distinguible, pero solo con respaldo de al menos una familia/modelo realmente cotizable y transporte viable. No vender equipos de fertirrigación o tratamientos no confirmados. |
| `/fosas-septicas/para-casas-de-campo/` | El catálogo enumera estancas, filtros biológicos y oxidación total; las gamas históricas de filtros/oxidación incluyen 4/6/10/15/20/30/50 habitantes, no garantías actuales. | **NO** hay ficha actual por SKU, declaración de prestaciones, marcado CE aplicable, instrucciones, referencia de norma por modelo, destino del efluente permitido, comprobación del proyecto o permisos. Ni excavación, montaje o mantenimiento confirmados. | **MANTENER CANDIDATA EN REVISIÓN TÉCNICA** hasta disponer de documentación real por modelo y confirmar capacidad de atender consultas. Texto actual es cauteloso, pero una landing de saneamiento sin modelos cotizables puede atraer leads no rentables y confusión legal. |
| `/depositos/agua-de-lluvia/` | Aritmética de 1 L por m² y mm antes de pérdidas; estimador con m², mm y supuesto editable. No ofrece sistema completo de captación ni almacenamiento potable. | No se conocen pluviometría local del usuario, coeficiente real de aprovechamiento, consumo o volumen óptimo. | **CANDIDATA A MEJORA** de URL existente, sin lanzar URL duplicada; explicar siempre que la fórmula es orientativa y conectar con presupuestos verificables. |
| `/depositos/gran-capacidad/` | Verticales de base plana hasta 60.000 L históricos documentados. Transportes externos y descarga fuera de estándar. | **No se ha demostrado** cotas de 40/50/60 mil, peso, maniobra, porte ni precio vigente. | Mantener lenguaje de evaluación de opciones; no prometer envío u oferta sin modelo confirmado. |

## 2. Riesgos de conformidad

**Fosas:** la situación cambia entre estanca con retirada y sistema con efluente. El marco general exige control/autorización para vertidos, con casuística y excepciones por normativa de cuenca y tipo de instalación. El RD 665/2023 menciona documentación y marcado CE conforme a UNE-EN 12566 en supuestos regulados; nunca se atribuye automáticamente a una familia ni se afirma que todo equipo es instalable sin permiso. Antes de ofertar, solicitar referencia vigente/fabricante + ficha + marcado/DoP cuando corresponda + instrucciones + proyecto y organismo competente.

**Invernaderos:** los depósitos comerciales de PRFV pueden servir para reserva de agua compatible, pero agua potable, fertilizantes, pesticidas, químicos, hidrocarburos y enterramiento requieren validación específica documental. No inferir compatibilidad por material genérico. El equipo no aumenta dotaciones autorizadas de agua.

**Logística/margen:** transporte de terceros, el estándar **NO incluye descarga**; para una oferta se verifica fabricante/ref, volumen, líquido, dimensiones/peso, CP, accesos, medios de descarga, coste vigente, porte, extras, IVA, cobro y margen. El archivo `06_TARIFAS_PRIVADAS_DEPOFIBRA.xlsx` solo contiene **costes privados históricos**, no PVP ni tarifas vigentes. No publicar costes ni márgenes. En ausencia de esas comprobaciones el estado es **PENDIENTE**, no económico aprobado.

## 3. Pruebas que sí pueden ejecutarse ahora (sin publicación)

- CI Astro, rastreo de enlaces/canonicals/sitemap, integridad de portada y categorías.
- Chromium simulado con JS ON/OFF, anchos móviles/tablet/escritorio, entrada por teclado, CTA de catálogo a modal y alternativa sin JS a Contacto, sin transmitir notas operativas.
- Estimador de lluvia: fórmula y límites de datos, no se envía la medición del cliente ni se escoge automáticamente depósito.
- Capturas QA de páginas candidatas desde navegador, almacenadas como artefacto privado de GH Actions de corta retención. **No son validación en dispositivo físico.**

## 4. Puertas que NO pueden darse por superadas

1. **Móvil físico:** comprobar toque, fuentes, foco, menú, teclado virtual, formulario y contraste en teléfono real. Las pruebas Chromium no sustituyen esa comprobación.
2. **Técnico y comercial:** existencia y documentación de modelos concretos, ruta y descarga, margen por pedido; no usar precios históricos como actuales.
3. **Dirección:** REG-0183 congela la publicación hasta revisión el **16/12/2026 10:00 Europa/Madrid** y autorización expresa de publicación. `main` y web publicada no se cambian por pasar CI.
4. **Rendimiento posterior:** si se aprueba publicación, medir a 28/60/90 días búsquedas SIN marca por URL, contactos recibidos, presupuestos y cierres con rentabilidad; no inferir leads ni incremento GEO por CI.

## 5. Estado documental y siguiente paso

PR única candidata: https://github.com/juanjogamero/website-depofibra/pull/131, en borrador, sin merge, con integración de PR #129 y #130. Las originales siguen DRAFT.

**Drive:** en turnos precedentes y al comienzo de esta continuación, el conector de Google Drive devuelve `403 PERMISSION_DENIED` en la escritura. Sincronizar la presente matriz y el estado de CI al registro maestro, manual SEO, radar externo, índice y panel T-110 cuando vuelva el permiso; verificar lectura. Este fichero permite continuidad, no suple un registro maestro actualizado.

**Decisión editorial RECOMENDADA, aún NO aprobada:** priorizar mejoras de capacidad, lluvia e invernaderos con prueba comercial; retener la página de fosa rural como candidata técnica hasta comprobar documentos y posible servicio por modelo. Sin publicidad pagada, compras ni contacto preventivo con proveedor sin petición de Dirección.


## 6. Cabeceras comerciales y SEO de navegación (01/12/2026)

**Resultado técnico en DRAFT #131, no publicado**. Se añaden `introAction` y `breadcrumbParent` opcionales a CategoryInterior/CategoryCatalog, sin alterar la cabecera de las demás categorías. Se aplican solo a /depositos/para-invernaderos/, /fosas-septicas/para-casas-de-campo/ y /depositos/agua-de-lluvia/. Las dos primeras ofrecen CTA visible en el primer tramo de lectura (modal activo; fallback sin JS a Contacto, con producto precargado). El de invernadero se clasifica expresamente como «Depósito», no «Otra consulta»; el de fosa como «Fosa séptica». El acceso de lluvia desciende a la calculadora existente `#calculadora-lluvia`, con margen de scroll para cabecera fija. En las tres se muestra la miga padre para volver a la categoría comercial.

Los datos estructurados `BreadcrumbList` reproducen exclusivamente los niveles visibles Inicio → categoría → página y sus URLs canónicas; no inventan producto, precio, disponibilidad ni certificaciones. Fuente externa normativa SEO: https://developers.google.com/search/docs/appearance/structured-data/breadcrumb?hl=es (criterios Google Search Central, consultados 01/12/2026). Los datos estructurados no garantizan resultados enriquecidos.

**Pruebas verificadas en commit de código `c115880f3d219ca07d897a1335275020300c4cb2`:**
- GitHub Actions `Verificar SEO sin publicar` run **46653817855 COMPLETED SUCCESS**.
- GitHub Actions `QA navegador de solicitudes de presupuesto (sin envíos)` run **46653817852 COMPLETED SUCCESS**. Prueba producto y categoría del formulario en JS ON, navegación a Contacto con JS OFF, enlace a la calculadora, miga padre, tres elementos estructurados y sin envíos comerciales. Capturas QA generadas para 390 y 1366 px, sin modificaciones públicas.
- Artefacto de cinco capturas `depofibra-qa-nichos-responsive`, ID **15492186132**, retención 7 días; revisadas capturas y CTA visible en invernaderos/fosas móvil y escritorio. Capturas Chromium emulado; teléfono físico sigue pendiente.

**Estado comercial sin cambios:** NO se ha validado oferta actual, precio, porte, descarga o margen por referencia; fosas necesitan ficha y documentación de conformidad por SKU y condiciones aplicables a vertido. No se crean campañas ni operaciones CRM. PR#131 DRAFT, main y depofibra.com sin modificación; gate REG-0183 sigue vigente hasta revisión 16/12/2026 10:00 Europa/Madrid y aprobación expresa. El intento de actualizar registro maestro Drive en esta fase devuelve otra vez `403 PERMISSION_DENIED`; sincronización pendiente y no se declara realizada.
