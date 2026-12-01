# DEPOFIBRA · Registro de ejecución SEO/GEO (1 de diciembre de 2026)

**Estado:** PREPARADO EN GITHUB / NO PUBLICADO. **Registro Drive pendiente de sincronización:** API devuelve HTTP 403 `PERMISSION_DENIED` al escribir cuatro documentos existentes; ninguno debe darse por actualizado. Investigación previa en Drive: https://docs.google.com/document/d/1lWdSZhxO6IaFvqGu6exc9aImBUwICdYyBlFaWCpBApI/edit

## Decisión y fecha
- El propietario ordenó «dale caña, tira adelante con todo» para ejecutar las oportunidades SEO/GEO del radar investigado.
- Esto autoriza la **preparación de cambios**, no acredita modelos, certificados, precios, margen, ni clientes. Se mantiene la revisión de producción **REG-0183, 16/12/2026 10:00 Europa/Madrid**, salvo autorización expresa y documentada de levantarla.
- No se hicieron compras ni contactos a proveedores, ni campañas; 0 € de gasto nuevo registrado.

## Implementación PR #130 (rama propia sobre main)
https://github.com/juanjogamero/website-depofibra/pull/130

1. Nueva página candidata `/depositos/para-invernaderos/` con selección de PRFV para reserva de riego bajo plástico, geometría, capacidades, origen y uso, datos de accesos y descarga. Nada de venta de bombas, tratamiento o compatibilidad automática con fertilizantes.
2. Nueva página candidata `/fosas-septicas/para-casas-de-campo/` para viviendas aisladas: diferencia estanca / filtro biológico / oxidación total; requisitos de documentación, habitantes, vertido y organismo competente.
3. En `/depositos/agua-de-lluvia/` se integra estimador de captación local, con campos m² / mm / factor supuesto y resultado; ilustración `500 × 20 × 0,8 = 8.000 L`, **no** recomendación de tamaño de depósito ni consumo potable.
4. Enlaces desde `/depositos/para-riego/`, `/fosas-septicas/` y `/depositos/gran-capacidad/`, respuesta sobre comunidades de regantes y dos URLs en `sitemap.xml.ts`.
5. Pruebas sobre H1/canonicals/enlaces y navegación con Chromium móvil emulado, sin servicios externos ni envío real. Se detectó una incidencia de formato `Intl.NumberFormat('es-ES')` para 8.000 que produjo «8000»; corregida a `useGrouping: 'always'` en commit `d6d6d44566b3df2711f6e11699500ae0d9a06233`. **VERIFICADO:** GitHub CI «Verificar SEO sin publicar» run **46646259601 COMPLETED SUCCESS**, y «QA navegador de solicitudes (sin envíos)» run **46646259606 COMPLETED SUCCESS**, incluyendo pruebas en Chromium móvil emulado. No equivale a teléfono físico ni prueba de venta.

## Restricciones y riesgos
- Los modelos PRFV son de fabricantes externos; compatibilidad, documentos, porte, precio, descarga y margen no están confirmados.
- No hay métricas verificadas de Google Trends; la consulta OpenSEO de volúmenes/KD no se ejecutó por insuficiencia de créditos (sin recarga). Las señales externas de MAPA y Junta prueban actividad agrícola, no ventas de depósitos.
- No integrar conjuntamente PR #129 (mejoras generales SEO/UX) y #130 sin reconciliar diferencias y reejecutar pruebas.
- La mera preparación de páginas o «CI SUCCESS» no prueba indexación, tráfico, consultas, ventas o aprobación de publicación.

## Pendiente
1. Confirmar CI SEO y QA móvil del commit vigente en PR #130 y registrar IDs/resultados.
2. Revisión visual/táctil en móvil físico, cotas/productos/documentación de fosas, verificación logística y margen.
3. Sincronizar cambios con registro maestro, manual SEO, radar externo, índice y panel T-110 cuando se restablezca el permiso de edición de Drive. Verificar por lectura después.
4. Resolución de decisión de producción tras gate documentado. Sin merge ni despliegue actual.

## 01/12/2026 — REG-SEO-INTEGRACION-PR131 (complemento a acta PR#130)

**Decisión operativa:** por petición «Continua con lo siguiente», se ha preparado **la versión candidata única** https://github.com/juanjogamero/website-depofibra/pull/131, rama `qa/integracion-pr129-pr130-seo-geo-01dic2026`, **DRAFT**, base `main`, integrando los borradores #129 y #130, que siguen sin fusionar. Consta de 21 archivos modificados respecto a `main`. El commit de prueba funcional es `61140489edf04e4e728d96ce0a41c15fc6756072`. Se reconciliaron los dos scripts de QA (preservando pruebas existentes y del piloto) y la categoría `/fosas-septicas/`, conservando las cautelas de producto. También se añadió enlace `/depositos/para-invernaderos/` desde la categoría general `/depositos/` y aserción de test para el enlace. **No se ha publicado ni desplegado** ni aprobado ninguna afirmación técnica no documentada.

**Verificación REAL de CI integrada:** GitHub Actions `Verificar SEO sin publicar` run **46648895832**, estado **COMPLETED SUCCESS**; `QA navegador de solicitudes de presupuesto (sin envíos)` run **46648896029**, estado **COMPLETED SUCCESS**, para commit `61140489edf04e4e728d96ce0a41c15fc6756072`. Son pruebas de compilación, enlaces y Chromium simulado; no equivalen a revisión móvil física ni envío de formularios reales.

**Gestión de versiones:** antes de publicar, usar esta candidata unificada en lugar de fusionar #129 y #130 por separado. Mantener `REG-0183` de congelación/revisión de producción hasta **16/12/2026 10:00 Europa/Madrid y autorización expresa**; requieren comprobación de modelos/fichas de fosas, porte y descarga, margen, contraste en móvil físico y control final del despliegue. Fuentes: documentación original del proyecto y radar externo V1.0; no inventar volumen Google Trends, posicionamiento ni leads. Se mantiene gasto nuevo **0 € registrado**.

**Incidencia Drive:** hoy se ha repetido `batchUpdate` en el registro maestro `1CGAU-CtCRhvC2NXXHScyuSE2rQ_OS6ppzQv21Cag0QY` y continúa fallando **403 PERMISSION_DENIED**, por lo que este complemento debe sincronizarse con registro maestro, manual SEO, radar externo, índice y panel T-110 cuando se restablezca el permiso, con lectura de verificación. El log de OpenSEO ya recoge la ejecución PR#131; eso no sustituye al registro maestro.


## 01/12/2026 — REG-SEO-QA-PREPUBLICACION-PR131-FINAL

**Fuente y alcance:** orden de Dirección «vamos continua con lo siguiente» después de la integración PR#131; revisión de código real, `02_CATALOGO_Y_CRITERIOS_TECNICOS.pdf` y `03_VENTAS_PRESUPUESTOS_Y_LOGISTICA.pdf` aportados por el propietario; comprobación general normativa en MITECO/BOE. No hay prueba actual de precios, stock, certificados de modelo, margen o entrega.

**Hallazgos y correcciones en rama DRAFT PR#131 (sin modificar main):**
1. `CategoryCatalog.astro` mostraba botones CTA sin `href`, inertes sin JavaScript. Ahora son enlaces `/contacto/?producto=...` con `data-contact-cta` y `data-product`: JS ON abre modal con referencia; JS OFF navega a Contacto, conservando el producto. Se retiró `data-note` de esos CTA, pues podía transmitir instrucciones técnicas automáticas a la consulta; los datos reales del comprador siguen sin precargarse.
2. En móvil sin JS, la barra fija `MobileNav` contiene controles desplegables inertes que podían tapar un CTA, reproducido en `/piscinas/` por Chromium. Se añadió estilo `noscript` en Layout para ocultarla solamente sin JS y separación de scroll en móvil para navegación fija con JS. Los enlaces visibles de producto y Contacto siguen siendo navegables.
3. `scripts/test-quote-browser.mjs` prueba 4 catálogos (invernaderos, fosas rurales, piscinas, cubas) con JS ON/OFF, ruta y parámetro de producto, sin notas internas, sin envíos; además 320/390/768/1366 px, sin overflow y con H1 y tres opciones propias en nuevas landings. `.github/workflows/qa-quote-browser.yml` archiva cinco capturas temporales, sin datos de clientes y con tráfico a terceros bloqueado.
4. Capturas iniciales de invernaderos se tomaron antes de terminar de decodificar imágenes WebP. El archivo fuente fue revisado y era válido; la prueba se amplió para esperar `img.decode()` y exigir `naturalWidth>0` y `naturalHeight>0` para las dos fotos principales. Nueva captura móvil 390 y escritorio 1366 con fotografías visibles: **no se confirmó fallo permanente del archivo ni se sustituyeron imágenes**.

**Verificación final del commit de código `cf67f2082bda12bf547cbf5ad8e989edf71ce04b`:** GitHub Actions `Verificar SEO sin publicar` run **46651580314 COMPLETED SUCCESS**; `QA navegador de solicitudes de presupuesto (sin envíos)` run **46651580134 COMPLETED SUCCESS**. Artefacto privado QA id **15489299441**, nombre `depofibra-qa-nichos-responsive`, 5 capturas con retención 7 días: móvil y escritorio de invernaderos/fosas y calculadora lluvia móvil. Estas imágenes son Chromium emulado, NO móvil físico. Un intento anterior de prueba falló por aserción regex y otro señaló superposición de barra móvil; ambos incidencias se resolvieron antes de la CI final. No inferir que fallos anteriores equivalen a cambio en web pública.

**Matriz técnica release:** `docs/SEO_GEO_PREPUBLICACION_MATRIZ_PR131.md` creada con comprobación de catálogo y requisitos pendientes. Se recomienda invernaderos/lluvia como piloto si se demuestra comercialización rentable y dejar la fosa rural como candidata técnica hasta disponer de documentos por modelo. Es **RECOMENDACIÓN**, no adopción de decisión de publicación.

**Estados finales:** PR#131 OPEN/DRAFT, no merged y sin deploy. PR#129/#130 DRAFT también, no integrar por separado. REG-0183 sigue vigente hasta revisión 16/12/2026 10:00 Europa/Madrid y permiso expreso posterior. Sin compras, campañas, cambios de GTM/GA4, contacto de proveedor, leads reales ni ventas; gasto monetario 0€ registrado. Pendientes: QA en teléfono físico, evidencia vigente de modelo/porte/descarga/margen, decisión de publicación. Drive registro maestro y manual SEO siguen pendientes de sincronización por error reproducido `403 PERMISSION_DENIED`; esta acta y PR#131 conservan trazabilidad, no confundir con Drive actualizado.


## 01/12/2026 | REG-SEO-UX-LEADS-PR131 | CIERRE DE ACCESIBILIDAD COMERCIAL Y MIGAS

Orden propietario: «vamos continua con lo siguiente». Basándose en capturas previas y revisión de `02_CATALOGO_Y_CRITERIOS_TECNICOS.pdf`/`03_VENTAS_PRESUPUESTOS_Y_LOGISTICA.pdf`, se hizo visible el CTA principal de dos landings en cabecera, con referencia y categoría correcta en formulario y fallback a Contacto sin JS; la calculadora de lluvia tiene acceso directo desde cabecera. Rutas visibles Inicio/categoría/página con datos JSON-LD BreadcrumbList coincidentes, según Google Search Central. Solo código de PR#131 (sin merge). Estado: PREPARADO Y QA APROBADA, **NO PUBLICADO**. CI código `c115880f3d219ca07d897a1335275020300c4cb2`: SEO run **46653817855 SUCCESS**, navegador run **46653817852 SUCCESS**. Capturas QA artefacto ID **15492186132** (sin datos de cliente). Detalle: `docs/SEO_GEO_PREPUBLICACION_MATRIZ_PR131.md` sección 6. REG-0183 16/12/2026 10:00 y permiso explícito siguen vigentes; margen, documentación de fosas, medio de descarga y revisión móvil real pendientes. Sin campañas ni gasto nuevo. **Drive sigue 403 PERMISSION_DENIED**; registro maestro, manual SEO, radar, índice y tareas T-110 pendientes de conciliación/lectura cuando haya permiso.


## 01/12/2026 | REG-SEO-GATE-FORM-CONTEXTO-PR131 | CIERRE TÉCNICO / NO PUBLICADO

Instrucción de Dirección: «vamos continua con lo siguiente». Consultados de nuevo PDF 02 Catálogo (30/10), PDF 03 Ventas/Logística (30/10), registro maestro/SEO y las pestañas nativas `GATE_PREOFERTA_PRFV`/`GATE_WEB_1612`/`TAREAS`. El gate indica 7/7 líneas PENDIENTES, 0 aptas a revisión, **NO** significa venta imposible ni stock cero. Formulario comercial del PR#131 DRAFT actualizado con guía específica de información OPCIONAL para invernaderos, fosas rurales y lluvia; no pregunta más obligatoria, no impone capacidad, no copia mediciones lluvia, no borra texto del visitante. Recepción de FormSubmit ya confirmada por Dirección REG-0060 (20/11); no se realizó envío real.
Pruebas: GitHub code commit `e0ed68f0b60e6acf5e5db0835c4ec8d92afc718d`, `Verificar SEO sin publicar` run **46656290097 SUCCESS**, `QA navegador de solicitudes de presupuesto (sin envíos)` run **46656290137 SUCCESS**. Capturas adicionales móvil del modal `form-invernadero-detalle-390.png` y `form-fosa-rural-detalle-390.png`, en artefacto **15491584823** (7 días), revisadas. Ver plan comercial con fases A-E en `docs/SEO_GEO_LANZAMIENTO_FASEADO_PR131_20261201.md`.

NO publicaciones, no merge, no compras, sin contacto a proveedores, sin datos reales de personas, sin gastos. T-110 sigue EN CURSO y REG-0183 sigue vigente hasta revisión 16/12 10:00 Europa/Madrid y aprobación expresa por alcance; en particular, página de fosa rural NO-GO provisional por documentación de modelos y permisos; invernaderos/lluvia pendientes de modelo cotizable y logística rentable. Móvil físico PENDIENTE.

**Incidencia Drive:** al intentar actualizar nativamente `TAREAS!H111` en la pestaña T-110, la API devolvió `403 PERMISSION_DENIED`; no se escribió nada. Docs también rechazaban escrituras en comprobaciones previas. Mantener esta acta en GitHub como pendiente de conciliación, no declararla sincronizada con Drive.
