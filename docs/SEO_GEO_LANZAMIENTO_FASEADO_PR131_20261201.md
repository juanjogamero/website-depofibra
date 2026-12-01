# DEPOFIBRA | Preparación comercial de la versión SEO/GEO #131
**Fecha:** 01/12/2026 · **Estado:** PLAN PROPUESTO / CÓDIGO PREPARADO / PRODUCCIÓN NO AUTORIZADA. **No publicar este informe ni los datos internos en web.**

Fuente original reabierta: 02_CATALOGO_Y_CRITERIOS_TECNICOS.pdf (30/10), 03_VENTAS_PRESUPUESTOS_Y_LOGISTICA.pdf (30/10), REG-0183, registro maestro y panel nativo [GATE_PREOFERTA_PRFV](https://docs.google.com/spreadsheets/d/1HH0zdgRiF7jOkuFAJzVw0URx99ef9hcgPLm8ld-cfWg/edit#gid=9013), [GATE_WEB_1612](https://docs.google.com/spreadsheets/d/1HH0zdgRiF7jOkuFAJzVw0URx99ef9hcgPLm8ld-cfWg/edit#gid=9012), T-110. **Datos comprobados en Drive el 01/12/2026.**

## 1. Hallazgo que condiciona el plan

El gate privado `GATE_PREOFERTA_PRFV` del 30/11/2026 muestra **7 de 7 líneas pendientes; 0 aptas a revisión** bajo su definición de 9 controles técnico/comerciales. Incluye V5-A, V5-B, V10, V15 y FOSA-FB. Este control **no implica que haya stock cero, ventas cero o imposibilidad de venta**: falta cotejar pruebas vigentes. No usar costes del 06 como precios ni prometer disponibilidad. El comprador puede iniciar una **consulta**, pero no hay evidencia suficiente para emitir un presupuesto definitivo sobre las siete configuraciones solo por el hecho de crear una landing.

La recepción del formulario a `depofibra21@gmail.com` fue confirmada **expresamente por Dirección** (REG-0060, 20/11; reafirmación REG-CONVERSION-RECEPCION-CONFIRMADA-01DIC). No repetir pruebas de envío real ni usar la ausencia de mensajes en otro buzón como prueba de fallo.

## 2. Secuencia recomendada por fases (pendiente aprobación)

| Fase | Entrega concreta | Estado al 01/12 | Condición para autorizar |
|---|---|---|---|
| A · Conversión y estructura | Selector de capacidades, CTAs, migas, FAQ y compatibilidad JS ON/OFF | **PREPARADO EN PR #131, sin publicar** | Finalizar QA actual, revisar en teléfono real y aprobación por Dirección para modificar web |
| B · Mejorar lluvia existente | Calculadora orientativa, acceso visible, enlace a familias PRFV | **PREPARADO, sin publicar** | Mantener premisas y advertencias; validar modelo capaz de suministrarse y ruta rentable; Dirección aprueba |
| C · Página invernaderos | Landing propia de reserva para riego bajo plástico, no de fertilizantes | **PREPARADO, sin publicar** | Al menos modelo documentado/cotizable, medida/uso y origen de carga, porte/descarga/recargo, margen probado por destino y contenido distinto de /para-riego/ |
| D · Fosas rurales | Landing de vivienda sin alcantarillado | **PREPARADO, NO-GO TÉCNICO PROVISIONAL** | Ficha y documentación reglamentaria por SKU (CE/DoP cuando proceda); dimensionamiento/uso, sistema estanco o tratamiento, limitaciones de efluente/terreno/permiso y viabilidad de suministro |
| E · Expansiones no demostradas | Agua regenerada, PCI, químicos/fertirrigación, potable | **NO INICIAR PÁGINAS COMERCIALES** | Prueba del fabricante/modelo de aptitud más transporte y rentabilidad |

**Importante:** #131 integra técnicamente las cuatro piezas, pero la aprobación de la fase A o B **no aprueba** C y D. Si Dirección aprueba un despliegue parcial, hay que construir una rama/PR específica con únicamente el alcance aprobado y repetir CI, sin fusionar #131 completo por comodidad.

## 3. Guía de cualificación comercial mínima

**Invernaderos o riego:** capacidad aproximada o consumo entre aportaciones, tipo/uso del agua, localidad y código postal, accesos y medios de descarga. Confirmar destino, geometría, origen de carga, cotas/peso por modelo antes de ofertar. No presuponer instalación hidráulica, bombas ni fertirrigación.

**Fosas para vivienda rural:** uso habitual/ocasional, número de usuarios, si necesita equipo estanco o un sistema de tratamiento validado por técnico, localidad/CP y acceso. Antes de vender, identificar claramente proyecto/organismo competente y documentos actuales por referencia. No afirmar "homologada" universal ni permisos incluidos.

**Lluvia:** superficie y uso previsto solo si el cliente los quiere aportar; la calculadora no captura ni transmite automáticamente sus números. Para oferta, confirmar capacidad y líquido/uso, CP y condiciones de recepción. 1 mm×1 m² = 1 L teórico antes de pérdidas; coeficiente de 80 % solo ejemplo editable, no rendimiento garantizado.

**El formulario NO exige estos nuevos detalles.** En el PR #131 de esta fase, abre una sección opcional con orientación contextual, sin rellenar por el visitante, y conserva sus comentarios libres. Nombre, localidad, teléfono y clase de producto ya eran obligatorios; el CP y correo siguen siendo opcionales al iniciar el contacto.

## 4. Control de oferta sin revelar costes

Para cualquier referencia del gate: 1) modelo vigente; 2) ficha y compatibilidad; 3) dimensiones/peso; 4) compra actual del proveedor; 5) origen real de carga; 6) porte con recargos; 7) descarga y accesos; 8) IVA/pago/garantía según caso; 9) contribución económica y condiciones verificadas. No doble contar coste por km y tabla por destino. El transporte es externo y el estándar **no incluye descarga**; no afirmar "transporte gratuito" o descarga incluida por defecto. No convertir margen bruto comercial en beneficio neto.

**Criterio NO-GO**: si cualquiera de los requisitos esenciales falta, mantener estado PENDIENTE PROVEEDOR/LOGÍSTICA/VIABILIDAD, responder a la consulta del cliente sin inventar precio o plazo, y no crear una oportunidad ficticia en CRM.

## 5. Comprobación en un teléfono físico — PENDIENTE (no sustituida por Chromium)

1. Android (Chrome) e iPhone (Safari), si se dispone de ambos: abrir portada → categoría Depósitos → invernaderos → presupuesto; usar menú de regreso y botón atrás.
2. Probar 320/390/768 aproximados en navegador/rotación, teclado virtual, barra inferior, overlays, enfoque, desplazamiento y contraste. El texto y el CTA deben ser legibles sin desbordamientos.
3. En fosa rural, comprobar que el formulario muestra contexto de la vivienda sin atribuir permisos ni descargar documentos inexistentes.
4. En lluvia, probar cálculo editable y salto de cabecera, y que la calculadora NO rellena automáticamente el mensaje del comprador.
5. Con JavaScript bloqueado, comprobar enlaces de Contacto; **no enviar datos reales** en las pruebas de desarrollo.
6. Registrar dispositivo, navegador, fecha, URL, incidencia y resolución en control de QA antes de solicitar autorización de publicación.

## 6. Medición posterior (solo si se aprueba la fase correspondiente)

28/60/90 días después de publicación: impresiones y clics sin marca por URL en GSC; consultas comerciales por página de origen **sin datos personales en GA4**, presupuestos válidos, cierres y contribución real previa conciliación de gastos. Un clic de WhatsApp no equivale a una conversación; una aceptación FormSubmit no acredita recepción ni venta; la configuración histórica de 1 USD por evento GA4 **no es facturación**. El receptor de formularios está confirmado por Dirección y no requiere nueva prueba de entrega salvo incidencia actual.

## 7. Control de versiones y decisión

- PR única integrada: https://github.com/juanjogamero/website-depofibra/pull/131 · **DRAFT/NO MERGED/NO PUBLICADA**. PR #129/#130 permanecen DRAFT; evitar merge doble.
- Congelación de producción `REG-0183`: revisión **16/12/2026 10:00 Europa/Madrid**; además se requiere autorización expresa del propietario para adoptar cada bloque y desplegar.
- Evidencia técnica: `docs/SEO_GEO_PREPUBLICACION_MATRIZ_PR131.md`; acta de continuidad `docs/SEO_GEO_PR130_REGISTRO_PENDIENTE_DRIVE.md`.
- Drive sigue denegando modificaciones a Docs (últimos intentos 403 PERMISSION_DENIED). Este archivo es la **copia pendiente de conciliación**, no una actualización del registro maestro ni de T-110.
- **No se ha contactado a proveedores, creado presupuestos reales, publicado anuncios ni efectuado gastos en esta fase.**


## 8. Resultado de cualificación contextual y QA final (01/12/2026)

**Cambio preparado, no publicado:** `src/components/QuoteModal.astro` permite que al elegir en la nueva página un depósito para invernadero, una fosa rural o un depósito para lluvia, se abra voluntariamente la zona **opcional** de detalles, con etiqueta y ejemplo adaptados al uso. No se genera texto en nombre del comprador, no se añaden campos obligatorios y el texto que una persona hubiera escrito no se borra al cerrar o reabrir el formulario. La calculadora no traslada medidas al formulario. Los datos recibidos siguen siendo los que voluntariamente envíe el cliente por el sistema ya confirmado por Dirección.

**QA realizada sobre commit de código `e0ed68f0b60e6acf5e5db0835c4ec8d92afc718d`:** GitHub Actions `Verificar SEO sin publicar` run **46656290097 COMPLETED SUCCESS**; `QA navegador de solicitudes de presupuesto (sin envíos)` run **46656290137 COMPLETED SUCCESS**. Prueba de tipos Depósito/Fosa, campos opcionales, ausencia de auto-relleno y no envío comercial externo. Dos capturas adicionales de modal con etiqueta contextual en Chromium móvil 390 px, en el artefacto `depofibra-qa-nichos-responsive` id **15491584823**, retención temporal 7 días; revisadas, texto y botón de envío visibles, sin desbordamientos observados. No constituye prueba en teléfono físico.

**Inconsistencia documental conocida:** el conector pudo leer las pestañas `GATE_PREOFERTA_PRFV` y `TAREAS`, pero el intento del 01/12/2026 de actualizar `TAREAS!H111` (T-110) devolvió **403 PERMISSION_DENIED**. Por tanto **no se ha actualizado Drive**: registro maestro, manual SEO, radar externo, índice y panel conservan su última versión accesible. Sin cambios en presupuestos, CRM, GTM/GA4, web pública o proveedores. El plan de faseo es PROPUESTO, y la revisión 16/12 con autorización expresa sigue siendo condición necesaria.
