/**
 * Pruebas sin enviar formularios ni cargar etiquetas externas.
 * Revisa el contrato técnico del embudo comercial, no el estado real de GTM/GA4
 * ni la aceptación de correos por FormSubmit.
 * Ejecutar DESPUÉS de npm run build.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = file => readFileSync(path.resolve(root, file), 'utf8');
const modalSource = read('src/components/QuoteModal.astro');
const eventosSource = read('src/components/EventosMedicion.astro');
const thanksSource = read('src/pages/solicitud-enviada/index.astro');

// Cobertura de conversión: todas las URLs comerciales prioritarias deben
// mantener la opción real de solicitar presupuesto tras cada despliegue.
const commercialPages = [
  '/', '/depositos/', '/depositos/para-riego/', '/depositos/para-granjas/',
  '/depositos/agua-de-lluvia/', '/depositos/agua-de-pozo/',
  '/depositos/vertical-base-plana/5000-litros/',
  '/depositos/vertical-base-plana/10000-litros/',
  '/depositos/vertical-base-plana/15000-litros/',
  '/depositos/murcia/', '/depositos/valencia/', '/depositos/sevilla/',
  '/depositos/palencia/', '/depositos/soria/',
  '/cubas-cisternas/', '/cubas-cisternas/cuba-remolque/',
  '/cubas-cisternas/cisterna-camion/',
  '/fosas-septicas/', '/fosas-septicas/fosa-estanca/',
  '/fosas-septicas/fosa-biologica/', '/fosas-septicas/oxidacion-total/',
  '/piscinas/', '/contacto/'
];

function compiledHtml(urlPath) {
  const file = path.resolve(root, 'dist', urlPath.slice(1), 'index.html');
  assert.ok(existsSync(file), 'Página comercial no compilada: ' + urlPath);
  return readFileSync(file, 'utf8');
}

test('Todas las páginas comerciales principales incluyen formulario y CTA funcional por clase', () => {
  for (const route of commercialPages) {
    const html = compiledHtml(route);
    assert.match(html, /id=["']quoteModal["']/, route + ' modal');
    assert.match(html, /id=["']quoteForm["']/, route + ' formulario');
    assert.match(html, /class=["'][^"']*\bopen-quote-trigger\b/, route + ' botón');
    assert.match(html, /id=["']quoteOrigin["']/, route + ' origen de consulta');
    assert.match(html, /id=["']quoteReference["']/, route + ' referencia del producto');
    assert.match(html, /href=["']tel:\+34642129233["']/, route + ' alternativa de llamada');
  }
});

test('WhatsApp prioritario conserva el formulario alternativo en la web comercial', () => {
  const config = read('src/data/whatsappContact.ts');
  const header = read('src/components/Header.astro');
  const mobile = read('src/components/MobileNav.astro');
  const footer = read('src/components/Footer.astro');
  const contact = read('src/pages/contacto/index.astro');

  assert.match(config, /whatsappNumber = '34642129233'/);
  assert.match(config, /encodeURIComponent\(whatsappDefaultMessage\)/);
  assert.match(header, /class="header-whatsapp"[^>]*href=\{whatsappHref\}/);
  assert.match(header, /header-whatsapp__label">WhatsApp<\/span>/);
  assert.match(mobile, /class="mobile-nav__item mobile-nav__item--primary"[^>]*[\s\S]*?href=\{whatsappContactHref\}/);
  assert.match(mobile, /mobile-panel__whatsapp/);
  assert.match(mobile, /open-quote-trigger[^"]*" type="button"/);
  assert.match(footer, /df-footer__whatsapp/);
  assert.match(footer, /open-quote-trigger df-footer__form/);
  assert.match(contact, /id="contactWhatsapp"/);
  assert.match(contact, /open-quote-trigger" type="button">Pedir presupuesto por formulario/);
  assert.match(contact, /encodeURIComponent\(message\)/);

  // El canal principal debe estar en el HTML generado sin depender de JS
  // y el formulario existente sigue disponible en todas las URLs probadas.
  for (const route of commercialPages) {
    const html = compiledHtml(route);
    assert.match(html, /href="https:\/\/wa\.me\/34642129233\?text=/, route + ' WhatsApp visible');
    assert.match(html, /id="quoteForm"/, route + ' formulario conservado');
  }
});

test('Los botones WhatsApp comparten icono relleno y letras blancas sobre verde', () => {
  const icon = read('src/components/WhatsAppIcon.astro');
  const header = read('src/components/Header.astro');
  const mobile = read('src/components/MobileNav.astro');
  const footer = read('src/components/Footer.astro');
  const contact = read('src/pages/contacto/index.astro');
  const detail = read('src/components/DepositProductDetail.astro');

  // Corrige .btn svg (fill:none y stroke:currentColor), que anulaba el icono
  // relleno en Contacto. El tamaño debe seguir la prop size de cada uso.
  assert.match(icon, /width:\$\{size\}px;height:\$\{size\}px/);
  assert.match(icon, /fill:currentColor;stroke:none/);
  assert.match(header, /\.header-whatsapp \{[^\n]*background: #25d366; color: #fff;/);
  assert.match(header, /\.header-whatsapp:hover \{[^\n]*color: #fff;/);
  assert.match(mobile, /\.mobile-nav__item--primary \{[\s\S]*?background: #25d366;[\s\S]*?color: #fff;/);
  assert.match(mobile, /\.mobile-panel__whatsapp \{[\s\S]*?background: #25d366;[\s\S]*?color: #fff;/);
  assert.match(footer, /\.df-footer__action \.df-footer__whatsapp\{[^\n]*background:#25d366;color:#fff\}/);
  assert.match(contact, /\.contact-actions \.contact-actions__whatsapp \{[^\n]*background:#25d366;[^\n]*color:#fff/);
  assert.match(detail, /\.product-button--whatsapp\{background:#25d366;color:#fff\}/);
  for (const route of ['/', '/contacto/', '/depositos/vertical-base-plana/10000-litros/']) {
    const html = compiledHtml(route);
    assert.match(html, /fill:currentColor;stroke:none/, route + ' debe tener SVG WhatsApp relleno');
  }
});

test('La solicitud AJAX usa contrato de FormSubmit y no anuncia éxito con solo HTTP 200', () => {
  assert.match(modalSource, /action=["']https:\/\/formsubmit\.co\/ajax\/[^"']+["']/);
  assert.match(modalSource, /headers:\s*\{\s*'Content-Type':\s*'application\/json',\s*'Accept':\s*'application\/json'/);
  assert.match(modalSource, /event\.preventDefault\(\)/);
  assert.match(modalSource, /if\s*\(!form\.checkValidity\(\)\)/);
  assert.match(modalSource, /const accepted = response\.ok && \(data\?\.success === true \|\| data\?\.success === 'true'\)/);
  const accepted = modalSource.indexOf('const accepted = response.ok');
  const reject = modalSource.indexOf('if (!accepted) throw', accepted);
  const session = modalSource.indexOf("sessionStorage.setItem('depofibra-form-success-v1', '1')", accepted);
  const navigate = modalSource.indexOf("window.location.assign('/solicitud-enviada/')", accepted);
  assert.ok(accepted >= 0 && reject > accepted && session > reject && navigate > session,
    'Sin confirmación explícita no debe mostrarse la página de gracias');
  assert.match(modalSource, /quoteOrigin\.value = window\.location\.origin \+ window\.location\.pathname/);
  assert.ok(!modalSource.includes('quoteOrigin.value = window.location.href'),
    'El formulario no debe adjuntar a los correos parámetros de URL potencialmente privados');
  assert.match(modalSource, /id="quoteFallback" class="quote-fallback" hidden/);
  assert.match(modalSource, /href=\{whatsappContactHref\}/);
  assert.match(modalSource, /if \(quoteFallback\) quoteFallback\.hidden = false;/);
  assert.match(modalSource, /if \(quoteFallback\) quoteFallback\.hidden = true;/);
  assert.match(modalSource, /quoteReference\.value = selectedProduct/);
});

test('La página de gracias no contabiliza visitas directas como consultas aceptadas', () => {
  const marker = "sessionStorage.getItem('depofibra-form-success-v1')";
  const used = thanksSource.indexOf(marker);
  const consumed = thanksSource.indexOf("sessionStorage.removeItem('depofibra-form-success-v1')");
  const success = thanksSource.indexOf('if (accepted) {');
  const event = thanksSource.indexOf("'quote_form_provider_accepted'");
  assert.ok(used >= 0 && consumed > used && success > consumed && event > success);
  assert.match(thanksSource, /depofibraEventoConfirmado\?\.\('quote_form_provider_accepted',/);
  assert.ok(!thanksSource.includes('depofibra-cookie-preferences'), 'La página de gracias no debe depender del aviso antiguo');
  assert.match(modalSource, /sessionStorage\.setItem\('depofibra-form-origin-path-v1', window\.location\.pathname\)/);
  assert.match(thanksSource, /if \(markerPresent\) submittedFrom = sessionStorage\.getItem\('depofibra-form-origin-path-v1'\)/);
  assert.match(thanksSource, /sessionStorage\.removeItem\('depofibra-form-origin-path-v1'\)/);
  assert.ok(modalSource.indexOf('if (!accepted) throw') < modalSource.indexOf("sessionStorage.setItem('depofibra-form-origin-path-v1'"),
    'La ruta sólo se guarda tras la aceptación del proveedor');
});

test('Eventos de intención separados de aceptación y solo con el contenedor cargado', () => {
  assert.match(eventosSource, /google_tag_manager\[CONTENEDOR\]/);
  assert.match(eventosSource, /function enviar\(nombre, datos\) \{\s*if \(!activo\(\)\) return;/);
  for (const name of ['contact_phone','contact_whatsapp','quote_form_open','quote_form_submit_attempt']) {
    assert.ok(eventosSource.includes("enviar('" + name + "')"), 'Falta evento: ' + name);
  }
  assert.ok(!eventosSource.includes("enviar('quote_form_provider_accepted')"),
    'El éxito del proveedor no debe atribuirse a un simple click/submit');
  assert.match(eventosSource, /hasOwnProperty\.call\(datos, k\)/);
});

test('No hay nombres, teléfono, correos ni contenido del formulario en payload de medición', () => {
  const allowed = [...eventosSource.matchAll(/dataLayer\.push\(([^)]*)\)/g)].map(m => m[1]);
  assert.deepEqual(allowed, ['evento']);
  assert.match(eventosSource, /var evento = \{ event: nombre \};/);
  assert.match(thanksSource, /source_page_path: safeSource/);
  assert.ok(thanksSource.includes('submittedFrom.length <= 140'), 'Límite al parámetro de ruta');
  assert.ok(thanksSource.includes('[a-z0-9-]'), 'Solo segmentos de ruta estáticos');
  for (const pii of ['quoteDetails', 'quotePhone', 'quoteEmail', 'quoteName']) {
    assert.ok(!thanksSource.includes('source_page_path: ' + pii), 'Sin datos personales en la medición: ' + pii);
  }
  assert.ok(!eventosSource.includes('formData.forEach('));
});


test('Las capacidades prioritarias permiten identificar la geometría orientativa en cada consulta', () => {
  const cases = [
    ['/depositos/vertical-base-plana/5000-litros/', [
      ['1.700', '2.500'], ['2.050', '1.650']
    ]],
    ['/depositos/vertical-base-plana/10000-litros/', [['2.450', '2.500']]],
    ['/depositos/vertical-base-plana/15000-litros/', [['2.450', '3.650']]],
  ];
  for (const [route, geometries] of cases) {
    const html = compiledHtml(route);
    const buttons = [...html.matchAll(/<button\b[^>]*class=["'][^"']*cap-measure-cta[^"']*["'][^>]*>/g)].map(m => m[0]);
    assert.equal(buttons.length, geometries.length, route + ' debe tener consulta por cada geometría documentada');
    for (const [diameter, secondCota] of geometries) {
      const found = buttons.find(button => button.includes('Diámetro de ficha: ' + diameter + ' mm')
        && button.includes('Segunda cota de ficha: ' + secondCota + ' mm'));
      assert.ok(found, route + ': no llega la combinación de cotas ' + diameter + ' / ' + secondCota + ' ; botones=' + JSON.stringify(buttons));
      assert.match(found, /open-quote-trigger/);
      assert.match(found, /NO altura total verificada/);
    }
  }
});


test('Las seis fichas de depósitos abren presupuesto in situ y conservan enlace a Contacto sin JS', () => {
  const familyRoutes = [
    '/depositos/vertical-base-plana/',
    '/depositos/horizontal-con-cunas/',
    '/depositos/horizontal-enterrable/',
    '/depositos/vertical-con-patas/',
    '/depositos/tipo-vaso/',
    '/depositos/cuadrados-rectangulares/',
  ];
  const withDimensionTable = new Set([
    '/depositos/vertical-base-plana/',
    '/depositos/horizontal-con-cunas/',
    '/depositos/horizontal-enterrable/',
  ]);
  for (const route of familyRoutes) {
    const html = compiledHtml(route);
    const selectors = withDimensionTable.has(route)
      ? ['data-contact-cta', 'data-contact-measures']
      : ['data-contact-cta'];
    for (const selector of selectors) {
      const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(m => m[0]).filter(tag => tag.includes(selector));
      assert.equal(anchors.length, 1, route + ': un solo enlace ' + selector);
      const link = anchors[0];
      assert.match(link, /open-quote-trigger/, route);
      assert.match(link, /href=["']\/contacto\//, route + ' alternativa sin JavaScript');
      assert.match(link, /data-product=["'][^"']+["']/, route + ' referencia del artículo');
    }
  }
  assert.match(modalSource, /trigger\.matches\('\[data-contact-cta\], \[data-contact-measures\]'\)/);
  assert.match(modalSource, /event\.preventDefault\(\)/);
  const source = read('src/components/DepositProductDetail.astro');
  assert.match(source, /contact\.dataset\.product = productText/);
  assert.match(source, /dimensionsContact\.dataset\.product = productText/);
  assert.match(source, /contact\.href = contactUrl\.pathname \+ contactUrl\.search/);
  assert.match(source, /dimensionsContact\.href = contactUrl\.pathname \+ contactUrl\.search/);
});


test('El modal confirma las cotas sin mezclarlas con las observaciones del visitante', () => {
  const capacity = read('src/components/CapacityLanding.astro');
  assert.match(modalSource, /id="quoteSelection" class="quote-selection" hidden/);
  assert.match(modalSource, /id="quoteSelectionText"/);
  assert.match(modalSource, /id="quoteContext"/);
  assert.match(modalSource, /name="Contexto automático del producto"/);
  assert.match(modalSource, /quoteContext\.value = selectedNote/);
  assert.match(modalSource, /quoteSelectionText\.textContent = selectedSummary/);
  assert.match(modalSource, /quoteSelection\.hidden = !selectedSummary/);
  assert.match(modalSource, /openQuoteModal\(trigger\.dataset\.product, trigger\.dataset\.note, trigger\.dataset\.summary\)/);
  assert.ok(!modalSource.includes('details.value = [details.value.trim(), selectedNote]'),
    'La anotación de la ficha no debe figurar como observación del comprador');
  assert.match(capacity, /data-summary=/);
  for (const route of [
    '/depositos/vertical-base-plana/5000-litros/',
    '/depositos/vertical-base-plana/10000-litros/',
    '/depositos/vertical-base-plana/15000-litros/'
  ]) {
    const html = compiledHtml(route);
    const buttons = [...html.matchAll(/<button\b[^>]*class=["'][^"']*cap-measure-cta[^"']*["'][^>]*>/g)].map(m => m[0]);
    assert.ok(buttons.length >= 1, route);
    for (const button of buttons) {
      assert.match(button, /data-summary=["'][^"']+["']/, route);
      assert.match(button, /data-note=["'][^"']+["']/, route);
      assert.match(button, /no es altura total verificada/);
    }
  }
});

test('El separador de hidrocarburos no se clasifica como fosa séptica', () => {
  const fosa = read('src/pages/fosas-septicas/index.astro');
  assert.match(fosa, /"title": "Separadores de hidrocarburos"[\s\S]*?"quoteProduct": "Separador de hidrocarburos"/);
  assert.ok(!/"title": "Separadores de hidrocarburos"[\s\S]{0,400}"quoteProduct": "Fosa séptica"/.test(fosa));
  assert.match(modalSource, /if \(text\.includes\('hidrocarbur'\)\) return 'Otra consulta'/);
});

test('CTA SEO de depósitos tienen enlace real a Contacto, producto y modal progresivo', () => {
  const cases = [
    ['/depositos/', 1],
    ['/depositos/precios/', 7],
    ['/depositos/gran-capacidad/', 7],
    ['/depositos/a-medida/', 2],
    ['/depositos/vertical-base-plana/5000-litros/', 1],
    ['/depositos/vertical-base-plana/10000-litros/', 1],
    ['/depositos/vertical-base-plana/15000-litros/', 1],
  ];
  for (const [route, minimum] of cases) {
    const html = compiledHtml(route);
    const anchors = [...html.matchAll(/<a\b[^>]*>/gi)].map(match => match[0])
      .filter(tag => /\bopen-quote-trigger\b/.test(tag) && /\bdata-contact-cta\b/.test(tag));
    assert.ok(anchors.length >= minimum, route + ': enlaces CTA con fallback insuficientes');
    for (const anchor of anchors) {
      assert.match(anchor, /href=["']\/contacto\/\?producto=/, route + ': href sin producto');
      assert.match(anchor, /\bdata-product=["'][^"']+["']/, route + ': falta contexto comercial');
    }
    if (route.includes('/precios/') || route.includes('/gran-capacidad/') || route.includes('/a-medida/')) {
      for (const anchor of anchors) {
        assert.doesNotMatch(anchor, /\bdata-note=/, route + ': no incluir instrucciones operativas en observaciones del cliente');
      }
    }
  }
  assert.match(modalSource, /trigger instanceof HTMLAnchorElement && trigger\.matches\('\[data-contact-cta\], \[data-contact-measures\]'\)/);
  assert.match(modalSource, /event\.preventDefault\(\)/);
});

test('El layout conserva un solo main por ficha y landing comercial', () => {
  const routes = [
    '/depositos/vertical-base-plana/',
    '/depositos/horizontal-con-cunas/',
    '/depositos/horizontal-enterrable/',
    '/depositos/vertical-con-patas/',
    '/depositos/tipo-vaso/',
    '/depositos/cuadrados-rectangulares/',
    '/depositos/precios/',
    '/depositos/gran-capacidad/',
    '/depositos/a-medida/',
  ];
  for (const route of routes) {
    const html = compiledHtml(route);
    const mains = [...html.matchAll(/<main(?:\s|>)/gi)];
    assert.equal(mains.length, 1, route + ': exactamente un landmark main');
    assert.match(html, /<main\b[^>]*id=["']main-content["']/, route + ': enlace Saltar al contenido');
    assert.match(html, /href=["']#main-content["']/, route + ': enlace accesible a contenido');
  }
});


test('Selector de capacidades precede al catálogo de familias, sin duplicados ni etiquetas no contrastadas', () => {
  const component = read('src/components/CategoryCatalog.astro');
  const category = read('src/pages/depositos/index.astro');
  assert.match(component, /<slot name="before-products"\s*\/>/, 'El catálogo ofrece un punto de inserción semántico');
  assert.match(category, /<Fragment slot="before-products">/, 'El bloque no se clona');
  assert.equal((category.match(/id="por-capacidad"/g) || []).length, 1, 'Una única sección de capacidades');
  assert.doesNotMatch(category, /featured:\s*true/, 'No etiquetar Más consultado sin evidencia');

  const html = compiledHtml('/depositos/');
  const h1s = [...html.matchAll(/<h1(?:\s|>)/gi)];
  assert.equal(h1s.length, 1, 'La categoría conserva un H1');
  const intro = html.indexOf('class="pc-intro"');
  const volumes = html.indexOf('id="por-capacidad"');
  const families = html.indexOf('id="catalogo"');
  assert.ok(intro >= 0 && volumes > intro && families > volumes,
    'Orden en el HTML: cabecera -> capacidades -> seis familias');
  assert.equal((html.match(/id="por-capacidad"/g) || []).length, 1, 'Un único ancla por-capacidad');
  assert.equal((html.match(/id="catalogo"/g) || []).length, 1, 'Un único catálogo de familias');
  assert.match(html.slice(volumes, families), /Depósitos verticales por capacidad/);
  const links = html.slice(volumes, families);
  for (const liters of [5000, 10000, 15000, 20000, 30000]) {
    const href = '/depositos/vertical-base-plana/' + liters + '-litros/';
    assert.ok(links.includes('href="' + href + '"'), 'Enlace HTML a ficha ' + liters);
    assert.equal(links.split('href="' + href + '"').length - 1, 1, 'Una sola mención de ' + liters + ' en selector');
  }
  assert.ok(links.includes('href="/depositos/vertical-base-plana/"'), 'Conservar acceso a familia completa');
  assert.ok(!html.includes('Más consultado'), 'Evitar afirmación comercial sin fuente en la ficha de familia');
  assert.ok(html.slice(families).includes('Explora los modelos'), 'No desaparece catálogo');
  assert.match(html, /"@type":"ItemList"/, 'Datos estructurados conservados');
  assert.equal((html.match(/<main(?:\s|>)/gi) || []).length, 1, 'Una región main');
});

test('Formulario: cuatro campos visibles, opcionales en desplegable y WhatsApp directo', () => {
  const form = modalSource.slice(modalSource.indexOf('<form id="quoteForm"'), modalSource.indexOf('</form>'));
  const visible = form.slice(0, form.indexOf('<details class="quote-more">'));
  const more = form.slice(form.indexOf('<details class="quote-more">'));
  for (const id of ['quoteName', 'quoteLocation', 'quotePhone', 'quoteProduct']) {
    assert.ok(visible.includes('id="' + id + '"'), 'Campo principal visible: ' + id);
  }
  for (const id of ['quoteEmail', 'quotePostal', 'quoteDetails']) {
    assert.ok(!visible.includes('id="' + id + '"') && more.includes('id="' + id + '"'), 'Campo opcional dentro del desplegable: ' + id);
  }
  assert.equal((visible.match(/ required/g) || []).length, 4, 'Siguen siendo cuatro campos obligatorios');
  assert.ok(!/id="quote(Email|Postal)"[^>]*required/.test(form), 'Correo y código postal siguen siendo opcionales');
  // Mismos nombres de campo que recibe el buzón: no cambia el contrato del proveedor.
  for (const name of ['name="email"', 'name="Código postal"', 'name="Detalles de la solicitud"']) {
    assert.ok(form.includes(name), 'Se conserva ' + name);
  }
  assert.match(modalSource, /href=\{whatsappContactHref\}[^>]*rel="noopener noreferrer"/);
  assert.match(modalSource, /href="tel:\+34642129233"/);
  assert.match(modalSource, /form\?\.addEventListener\('invalid'[\s\S]*?wrapper\.open = true/);
});

test('Calculadora de litros: aritmética del visitante, sin precios ni consumos inventados', () => {
  const calc = read('src/components/CalculadoraLitros.astro');
  const article = read('src/pages/blog/[slug].astro');
  assert.match(article, /showCalculator = article\.slug === 'calcular-capacidad-deposito-agua-riego'/);
  assert.doesNotMatch(calc, /€|euros?\b|precio de|desde \d/i, 'La calculadora no publica precios');
  assert.doesNotMatch(calc, /olivo|cítric|tomate|huerta|frutal|hectárea/i, 'No inventa consumos por cultivo');
  assert.match(calc, /base \* \(100 \+ m\)/, 'Resultado = litros/día × días × (100 + margen) / 100, sin error de coma flotante');
  assert.match(calc, /no garantiza X litros útiles/);
  assert.match(calc, /openQuoteModalFromCalculator/);
  assert.match(modalSource, /openQuoteModalFromCalculator/);
  assert.ok(!/\b(fetch|XMLHttpRequest|sendBeacon|dataLayer)\b/.test(calc.slice(calc.indexOf('<script>'), calc.indexOf('</script>'))),
    'La calculadora no envía datos ni toca analítica');
});
