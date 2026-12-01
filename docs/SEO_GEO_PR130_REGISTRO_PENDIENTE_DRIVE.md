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
