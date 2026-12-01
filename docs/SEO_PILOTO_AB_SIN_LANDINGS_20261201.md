# DEPOFIBRA | Piloto A+B sin nuevas landings — candidatura para gate 16/12/2026
Fecha de preparación: 01/12/2026 · Estado: PREPARADO EN GITHUB / NO APROBADO PARA DESPLEGAR

Esta rama nace directamente de la revisión general #129 (UX y captación) y toma SOLO los cambios técnicos del PR #131 necesarios para reforzar la página **existente** /depositos/agua-de-lluvia/ y las rutas de presupuesto. La web actual publicada y main no se modifican por preparar esta rama.

Alcance incluido: mejoras de navegación y formularios originadas en #129; enlaces de presupuesto de catálogo que funcionan con o sin JavaScript; navegación móvil no obstructiva con JavaScript desactivado; mejora del componente compartido CategoryInterior/CategoryCatalog para CTA opcional y breadcrumb; calculadora de lluvia sobre URL existente (ejemplo 500 m² × 20 mm × 80% = 8.000 L), con porcentaje hipotético editable y sin capturar datos; acceso desde cabecera a calculadora, vínculos a productos y presupuesto. El modal permite preguntas opcionales contextualizadas sin nuevos campos obligatorios ni escritura de datos inventados. La calculadora no elige tamaño óptimo ni garantiza potabilidad.

EXCLUIDO EXPRESAMENTE del piloto:
- /depositos/para-invernaderos/ — NO crear ruta, NO incluir en sitemap, NO enlazar como publicada. Pendiente modelo real, compatibilidad, precios vigentes, porte y descarga, margen por destino.
- /fosas-septicas/para-casas-de-campo/ — NO crear ruta, NO incluir en sitemap, NO enlazar como publicada. Pendiente documentación por equipo, CE/DoP cuando proceda, dimensionamiento, requisitos de vertido y rentabilidad.
- Sin cambios en GTM/GA4 en vivo, CRM, pagos, stock, certificados, proveedor o condiciones de transporte. La recepción FormSubmit existente está confirmada por Dirección REG-0060 (20/11); no se envían formularios reales en QA.

Evidencia del panel de preoferta revisado 01/12: 7/7 líneas PENDIENTES, 0 aptas a revisión, **no** significa cero stock o ventas imposibles. Fuente: https://docs.google.com/spreadsheets/d/1HH0zdgRiF7jOkuFAJzVw0URx99ef9hcgPLm8ld-cfWg/edit#gid=9013
Base de investigación: https://docs.google.com/document/d/1lWdSZhxO6IaFvqGu6exc9aImBUwICdYyBlFaWCpBApI/edit

Puerta de salida: CI de compilación/SEO, enlaces, sitemap y navegador simulando JS ON/OFF verde; revisión táctil en móvil físico PENDIENTE; verificación de oferta real por modelo/porte/descarga/margen PENDIENTE en la parte comercial; revisión REG-0183 el 16/12/2026 a las 10:00 Europa/Madrid y **aprobación expresa del propietario** para publicar este bloque. Autorizar este bloque NO autoriza los del PR #131 ni todo el repositorio.

Objetivo futuro si se autoriza: comparar 28/60/90 días de GSC por página, consultas que lleguen al correo confirmado, presupuestos y cierres con rentabilidad. No asumir volumen Google Trends, indexación, rank o leads por el hecho de pasar las pruebas.

Drive (registro maestro, manual SEO, radar, índice y T-110): escritura bloqueada previamente con HTTP 403. Se conserva este acta en GitHub como tarea de conciliación, NO como sinónimo de Drive actualizado.
