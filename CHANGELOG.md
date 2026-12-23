## v0.10.2 — 2026-11-16 — Preparada para integración y publicación controlada

**Tipo:** Analítica con consentimiento básico; base para eventos comerciales.

- Integración del contenedor existente `GTM-KQQZDF6P` mediante carga dinámica exclusivamente tras aceptación expresa de analítica. Rechazar no descarga scripts de Google.
- Se mantiene el aviso compacto de la versión v0.10.1 con información breve sobre Google Analytics.
- Nueva versión de consentimiento (`v2`): se vuelve a preguntar a todos los visitantes porque anteriormente no se recopilaban estadísticas.
- Eventos de intención, sin datos personales: `contact_phone`, `contact_whatsapp`, `quote_form_open`, `quote_form_submit_attempt`. Los envíos no se consideran conversiones confirmadas.
- Revocación con recarga para impedir que continúen cargadas etiquetas de seguimiento en la visita.
- Sin cambios en páginas legales, imágenes, SEO, formularios, dominios ni estructura.

**Pendientes antes de activar en producción:** informar de Google Analytics en la política de cookies y privacidad actual (sin necesidad de publicar datos personales del titular), revisar la configuración de GTM, publicar su versión y verificar pruebas con aceptación y rechazo. No se activa analítica por el mero hecho de subir el ZIP si GTM no está publicado con la etiqueta GA4.

## v0.10.1 — 2026-11-16 — Preparada para revisión y publicación

**Tipo:** Corrección de experiencia de usuario en el aviso de cookies.

- Rediseñado exclusivamente `src/components/CookieConsent.astro`: aviso compacto y responsive, con **Aceptar**, **Rechazar** y **Personalizar** accesibles sin ocupar gran parte de la pantalla.
- Opciones avanzadas plegadas por defecto; panel detallado solo bajo petición del visitante.
- Conservados el identificador de consentimiento, las preferencias locales y el evento `depofibra:consent`, sin volver a solicitar permiso innecesariamente a usuarios que ya eligieron.
- Conservado el enlace permanente «Configurar cookies» en el pie de página. Al abrirlo, se muestran directamente las preferencias.
- Sin GA4, GTM, Clarity ni envío de eventos a servidor: **esta versión no crea un sistema de estadísticas ni registra consentimientos de forma centralizada**.
- Documentada la arquitectura futura de `cookies.depofibra.com` con autenticación, seguridad y privacidad, **sin desplegar todavía el panel**.
- Sin cambios en fotos, fichas, formularios, textos comerciales, favicon, documentos legales ni configuración del dominio.

**Validación:** sintaxis y estructura comprobadas; pendiente de compilación y prueba visual en producción tras `Push origin`.

## v0.10.0 — 2026-11-13 — Preparada para publicación, pendiente de integración

**Tipo:** Funcionalidad y preparación de migración.

- Incorporado un sistema ligero de preferencias de cookies con decisiones al mismo nivel, personalización y reapertura desde el pie de página. No se activan herramientas de seguimiento ni se envían estadísticas al servidor en esta versión.
- Añadida la configuración opcional `DEPOFIBRA_SITE_URL` al workflow de GitHub Actions. Por defecto, continúa la demo `https://demo.depofibra.com`; **NO** cambia automáticamente al dominio principal.
- Preparadas 22 rutas de compatibilidad HTML/JS para direcciones de la antigua web y mapa de otras 3 rutas que ya existían.
- Incorporado plan de cambio de dominio y pendientes de validación. GitHub Pages **no** genera redirecciones 301 HTTP configurables por ruta; se documenta esta limitación.
- Sin cambios en páginas legales, fotografía, diseño aprobado, textos comerciales, formularios, logotipos ni favicon.

**Estado:** archivos preparados y comprobados estáticamente. Pendiente de compilación con GitHub Actions, pruebas del banner y validación del despliegue en la demo.

# Historial de cambios — DEPOFIBRA

Registro de cambios del proyecto web `website-depofibra`.

> **Alcance:** este archivo documenta el estado de trabajo y las versiones registradas. No sustituye las comprobaciones de despliegue ni certifica que un cambio esté publicado en `demo.depofibra.com`.

## Sin publicar

Aquí se documentarán las modificaciones que todavía no hayan sido verificadas y publicadas.

### Fosa con filtro biológico y depósitos con patas (PR en borrador, 23/12/2026)

- Guía visible en ambas fichas (`ProductGuide.astro` y `productGuides.ts`), sin URL nuevas ni cambio de títulos.
- Patas: estructura metálica, peso por apoyo, altura necesaria y comparación con base plana y con cunas.
- Filtro biológico: funcionamiento, comparación de sistemas, qué pedir al comparar, ampliación de una fosa existente y uso.
- Metadescripciones de las dos fichas. Sin rendimientos, homologaciones, capacidades de catálogo ni precios.

### Migración, enlazado y fichas de piscinas (publicado con el PR #165, 23/12/2026)

- `sitemap-urls-antiguas.xml` temporal, anunciado en `public/robots.txt`, con las 4 URL antiguas que Google aún muestra sin haber leído su redirección. Retirar cada URL de `src/data/legacyRecrawl.ts` cuando conste como «Página con redirección».
- Páginas de Portugal enlazadas desde el pie y desde `/depositos/` (solo estaban en el sitemap).
- Cinco fichas de piscinas con texto propio, superficie, cálculo de litros, comparativa y acceso. Sin precios y sin afirmar la profundidad del modelo.
- Categoría de piscinas: enlace a la guía de compra (sustituye al PR #144).
- Páginas provinciales: presupuesto accesible sin JavaScript (incorpora el PR #138).
- Página 404: WhatsApp conserva el mensaje genérico.
- `check:links` falla si una página del sitemap no se alcanza navegando desde la portada.

### IndexNow tras cada publicación (PR en borrador, 22/12/2026)

- `scripts/indexnow.mjs`: antes de desplegar compara el texto visible de cada URL del sitemap con la versión publicada; después de desplegar envía a IndexNow solo las URL nuevas, cambiadas o retiradas.
- `deploy.yml`: detección en el trabajo de compilación y envío en un trabajo posterior, ambos solo con `DEPOFIBRA_SITE_URL=https://depofibra.com` y sin bloquear la publicación si fallan.
- Usa la clave ya publicada en `public/f24a39379d8145da9a858950e3503acf.txt`. Sin cambios en páginas, textos ni diseño.
- Validación: `node --test scripts/test-indexnow.mjs` (4 pruebas, sin red). Pendiente: primera ejecución real en producción y alta en Bing Webmaster Tools.

## v0.9.4 — 2026-11-13 — Preparada, pendiente de publicación y verificación

**Tipo:** Corrección visual / favicon.

- Se corrige el recorte del borde azul orgánico de v0.9.3: el fondo difuminado vuelve a caber entero en el lienzo y conserva un margen transparente.
- Se aumenta la presencia del isotipo blanco de forma independiente al fondo, sin alterar su trazado.
- Se generan nuevos favicons `favicon-depofibra-humo-v6-*` en 16, 32, 48, 64, 180, 192 y 512 píxeles, además de `favicon.ico` y archivos de respaldo en `public/`.
- Se actualizan únicamente las referencias de favicon en `Layout.astro` para evitar caché de versiones anteriores.
- Se conservan sin cambios los contenidos comerciales, el diseño de las páginas, el logotipo de cabecera, formularios y metadatos SEO.

**Validación:** se ha verificado visualmente el fondo orgánico completo y que los bordes de los iconos no contienen píxeles opacos. La comprobación en navegador tras despliegue está pendiente.

## v0.9.3 — 2026-11-13 — Preparada, pendiente de publicación y validación

**Tipo:** Corrección visual / favicon.

- Se reajusta el encuadre del favicon para que el isotipo se vea más grande y legible en pestañas del navegador.
- Se generan nuevos recursos `favicon-depofibra-humo-v5-*` y se actualizan también las rutas v4/v3 por compatibilidad.
- Se actualiza `src/layouts/Layout.astro` a las rutas `v5` para forzar la renovación de caché del navegador.
- Se regeneran `favicon.ico`, `favicon.svg`, `apple-touch-icon.png`, `icon-192.png` e `icon-512.png`.
- No se modifican contenidos, formularios, diseño de páginas ni SEO.

**Validación:** comprobada la mejora visual del 16x16, 32x32 y 48x48 en las vistas previas generadas. Pendiente de verificar en la demo después del `Push origin`.

## v0.9.2 — 2026-11-13 — Preparada, pendiente de publicación y validación

**Tipo:** Corrección visual / identidad de marca.

- Se adopta el isotipo blanco sobre fondo azul degradado con forma orgánica difuminada, aprobado para el favicon.
- Se generan favicons para 16, 32, 48, 64, 180, 192 y 512 píxeles, más `favicon.ico` y respaldo `favicon.svg`.
- Se actualiza `src/layouts/Layout.astro` a rutas `favicon-depofibra-humo-v4-*` para evitar versiones guardadas en caché.
- Se actualizan también las rutas antiguas `favicon-depofibra-circulo-v3-*` por compatibilidad.
- No se alteran los estilos de la web, el logo de cabecera ni el contenido SEO.

**Validación:** comprobadas imágenes, tamaños y referencias en los archivos entregados. Pendiente de verificar en la demo tras el `Push origin`.

## Documentación del proyecto — 2026-11-13

- Se incorpora este historial de cambios (`CHANGELOG.md`).
- Se documenta el procedimiento de control de versiones en `docs/CONTROL_VERSIONES.md`.
- **Sin cambios funcionales, visuales ni SEO en esta actualización.**

## v0.9.1 — referencia existente en el historial de GitHub

**Identificación observada:** `DEPOFIBRA v0.9.1 | Corrección de identidad visual y SEO técnico`.

Según la denominación del commit, esta actualización trata sobre la identidad visual y el SEO técnico. El alcance exacto de los archivos y su correcta publicación deben verificarse en el repositorio y en la demo antes de darla por cerrada.

## Versiones anteriores

El repositorio contiene commits previos, algunos con mensajes no descriptivos. Se mantienen sin reinterpretar ni reescribir su contenido para evitar atribuir cambios no comprobados.

---

**Política:** a partir de ahora, cada cambio de la web deberá quedar acompañado de un mensaje de commit descriptivo, su estado de validación y, cuando proceda, una versión identificable. Véase `docs/CONTROL_VERSIONES.md`.
