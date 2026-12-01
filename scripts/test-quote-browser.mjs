/**
 * QA REAL del embudo de solicitud en Chromium. NO se envían datos a terceros.
 * Todas las peticiones externas quedan bloqueadas, salvo la respuesta simulada
 * de FormSubmit; GTM/GA4 nunca se contactan y no se emplean personas reales.
 *
 * Uso: con Astro preview ejecutándose en 127.0.0.1:4321,
 * npm install --no-save playwright@1.57.0 && npx playwright install chromium
 * node scripts/test-quote-browser.mjs
 */
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = 'http://127.0.0.1:4321';
const cookieKey = 'depofibra-cookie-preferences';
const cookieVersion = 'depofibra-cookies-v2-ga4-consent';
const browser = await chromium.launch({ headless: true, args: ['--no-sandbox'] });

async function newQaPage({ analytics = false, mobile = false, consentChosen = false } = {}) {
  const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 } });
  if (analytics || consentChosen) {
    await context.addInitScript(({ key, version, allowed }) => {
      try {
        localStorage.setItem(key, JSON.stringify({ version, necessary: true, analytics: !!allowed, savedAt: '2026-11-25T00:00:00.000Z' }));
      } catch {}
    }, { key: cookieKey, version: cookieVersion, allowed: analytics });
  }
  let providerResult = false;
  const submitted = [];
  await context.route('**/*', async route => {
    const req = route.request();
    const url = new URL(req.url());
    if (url.origin === base) return route.continue();
    // Bloqueo por defecto de TODOS los destinos externos. Nunca contacto real.
    if (url.hostname !== 'formsubmit.co' || !url.pathname.startsWith('/ajax/')) return route.abort();
    const headers = {
      'access-control-allow-origin': '*',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type, accept',
      'content-type': 'application/json'
    };
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers, body: '' });
    if (req.method() !== 'POST') return route.abort();
    submitted.push(req.postDataJSON());
    return route.fulfill({ status: 200, headers, body: JSON.stringify({ success: providerResult }) });
  });
  const page = await context.newPage();
  return { context, page, submitted, setProviderResult(value) { providerResult = value; } };
}

try {
  // Caso: CTA 10.000 L -> formulario con contexto -> rechazo simulado
  // -> alternativa WhatsApp -> aceptación simulada -> confirmación/medición.
  const qa = await newQaPage({ analytics: true, mobile: true });
  await qa.page.goto(base + '/depositos/vertical-base-plana/10000-litros/?utm_email=secreto_ficticio_no_reenviar#origen', { waitUntil: 'domcontentloaded' });
  await qa.page.locator('.cap-btn--primary.open-quote-trigger').first().click();
  assert.equal(await qa.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false', 'El CTA de 10k debe abrir formulario');
  assert.equal(await qa.page.locator('#quoteProduct').inputValue(), 'Depósito', 'Debe seleccionar categoría de depósito');
  assert.match(await qa.page.locator('#quoteReference').inputValue(), /10\.000 litros/);
  assert.match(await qa.page.locator('#quoteContext').inputValue(), /10\.000 litros/);
  assert.equal(await qa.page.locator('#quoteDetails').inputValue(), '',
    'El contexto automático no puede figurar como texto introducido por el comprador');
  assert.equal(await qa.page.locator('#quoteSelection').isVisible(), false,
    'El CTA genérico no debe atribuir una geometría concreta');
  assert.equal(await qa.page.locator('#quoteOrigin').inputValue(), base + '/depositos/vertical-base-plana/10000-litros/',
    'La procedencia debe omitir búsquedas y fragmentos potencialmente sensibles');

  await qa.page.locator('#quoteName').fill('QA Ficticia');
  await qa.page.locator('#quoteLocation').fill('Casariche');
  await qa.page.locator('#quotePhone').fill('000000000');
  await qa.page.locator('.quote-more summary').click();
  await qa.page.locator('#quoteDetails').fill('QA: agua de riego, sin compatibilidad supuesta');
  await qa.page.locator('#quoteSubmit').click();
  await qa.page.waitForFunction(() => !document.getElementById('quoteFeedback')?.hidden, { timeout: 12000 });
  assert.match(await qa.page.locator('#quoteFeedback').textContent(), /No hemos podido confirmar el envío/);
  assert.equal(await qa.page.locator('#quoteFallback').isVisible(), true, 'Debe ofrecer WhatsApp ante fallo proveedor');
  assert.match(await qa.page.locator('#quoteFallback a').getAttribute('href'), /^https:\/\/wa\.me\/34642129233\?text=/);
  assert.equal(await qa.page.locator('#quoteName').inputValue(), 'QA Ficticia', 'El error debe conservar la consulta');
  assert.equal(qa.submitted.length, 1, 'Primer envío simulado');
  assert.equal(qa.submitted[0]['Página de origen'], base + '/depositos/vertical-base-plana/10000-litros/');
  assert.match(qa.submitted[0]['Referencia consultada'], /10\.000 litros/);
  assert.match(qa.submitted[0]['Contexto automático del producto'], /10\.000 litros/);
  assert.equal(qa.submitted[0]['Detalles de la solicitud'], 'QA: agua de riego, sin compatibilidad supuesta',
    'El cliente conserva sus propias observaciones, distintas del contexto automático');
  assert.ok(!JSON.stringify(qa.submitted[0]).includes('secreto_ficticio_no_reenviar'), 'Nunca enviar query potencialmente sensible');

  // Segundo intento: el proveedor lo acepta pero NO se valida entrega de email.
  qa.setProviderResult(true);
  await qa.page.locator('#quoteSubmit').click();
  await qa.page.waitForURL('**/solicitud-enviada/', { timeout: 12000 });
  assert.match(await qa.page.locator('#confirmationTitle').textContent(), /Gracias por tu consulta/);
  assert.equal(qa.submitted.length, 2);
  await qa.page.waitForFunction(() => Array.isArray(window.dataLayer) && window.dataLayer.some(x => x.event === 'quote_form_provider_accepted'), { timeout: 12000 });
  const acceptedEvents = await qa.page.evaluate(() => (window.dataLayer || []).filter(x => x.event === 'quote_form_provider_accepted'));
  assert.equal(acceptedEvents.length, 1, 'Un solo evento por éxito simulado');
  assert.deepEqual(acceptedEvents[0], {
    event: 'quote_form_provider_accepted',
    source_page_path: '/depositos/vertical-base-plana/10000-litros/'
  }, 'Origen exacto de 10k, sin query/hash ni datos del formulario');
  assert.equal(await qa.page.evaluate(() => sessionStorage.getItem('depofibra-form-success-v1')), null,
    'No se puede reutilizar el marcador de éxito');
  assert.equal(await qa.page.evaluate(() => sessionStorage.getItem('depofibra-form-origin-path-v1')), null,
    'La ruta de origen se consume y elimina tras la confirmación');

  await qa.page.reload({ waitUntil: 'load' });
  assert.equal((await qa.page.locator('#confirmationTitle').textContent())?.trim(), 'Solicitar presupuesto',
    'Una visita/reload directa no debe mostrar falso éxito');
  assert.equal(await qa.page.evaluate(() => (window.dataLayer || []).filter(x => x.event === 'quote_form_provider_accepted').length), 0,
    'El éxito no debe contabilizarse dos veces');
  await qa.context.close();
  console.log('PASS: CTA 10k, origen sin query, fallo y fallback, éxito real simulado, evento único con consentimiento.');

  // Otra sesión sin consentimiento: la página de gracias directa no crea evento.
  const direct = await newQaPage({ analytics: false });
  await direct.page.goto(base + '/solicitud-enviada/', { waitUntil: 'load' });
  assert.equal((await direct.page.locator('#confirmationTitle').textContent())?.trim(), 'Solicitar presupuesto');
  assert.equal(await direct.page.evaluate(() => (window.dataLayer || []).some(x => x.event === 'quote_form_provider_accepted')), false);
  assert.equal(direct.submitted.length, 0);
  await direct.context.close();
  console.log('PASS: visita directa sin consentimiento no genera solicitud ni carga evento de éxito.');
  // PR#107: las nuevas landings comerciales deben precargar el mismo modal
  // en móvil y escritorio. Sin peticiones reales a FormSubmit/GA4.
  for (const { route, capacity, mobile } of [
    { route: '/depositos/precios/', capacity: '5.000', mobile: true },
    { route: '/depositos/gran-capacidad/', capacity: '20.000', mobile: false },
  ]) {
    const next = await newQaPage({ analytics: false, mobile });
    await next.page.goto(base + route + '?utm_source=qa_secreta_no_compartir', { waitUntil: 'load' });
    assert.equal(await next.page.locator('.purchase-page h1').count(), 1, 'Una cabecera comercial única en ' + route);
    const first = next.page.locator('.purchase-hero .open-quote-trigger');
    await first.click();
    assert.equal(await next.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false', 'CTA principal funcional en ' + route);
    assert.equal(await next.page.locator('#quoteProduct').inputValue(), 'Depósito', 'Categoría seleccionada en ' + route);
    assert.match(await next.page.locator('#quoteReference').inputValue(), /depósito|Depósito/i);
    assert.equal(await next.page.locator('#quoteOrigin').inputValue(), base + route,
      'No transmitir parámetros de marketing al formulario en ' + route);
    await next.page.locator('#quoteCloseBtn').click();
    assert.equal(await next.page.locator('#quoteModal').getAttribute('aria-hidden'), 'true', 'El visitante puede cerrar el formulario');
    await next.page.locator('.purchase-option-quote').first().click();
    assert.equal(await next.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false');
    assert.match(await next.page.locator('#quoteReference').inputValue(), new RegExp(capacity.replace('.', '\\.') + ' litros'),
      'La opción comercial debe precargar ' + capacity + ' L');
    assert.equal(await next.page.locator('#quoteContext').inputValue(), '',
      'No se deben adjuntar instrucciones internas de comprobación en landings comerciales');
    assert.equal(await next.page.locator('#quoteDetails').inputValue(), '',
      'El textarea no debe autocompletarse con instrucciones de la ficha');
    assert.equal(next.submitted.length, 0, 'La apertura del formulario nunca envía una solicitud');
    await next.context.close();
    console.log('PASS: ' + route + ' CTA principal y ' + capacity + ' L con origen limpio (' + (mobile ? 'móvil' : 'escritorio') + ').');
  }


  // Un acceso directo con consentimiento nunca simula una aceptación.
  const directConsented = await newQaPage({ analytics: true });
  await directConsented.page.goto(base + '/solicitud-enviada/', { waitUntil: 'load' });
  assert.equal((await directConsented.page.locator('#confirmationTitle').textContent())?.trim(), 'Solicitar presupuesto');
  assert.equal(await directConsented.page.evaluate(() =>
    (window.dataLayer || []).filter(x => x.event === 'quote_form_provider_accepted').length), 0);
  await directConsented.context.close();

  // Éxito ficticio del proveedor SIN consentimiento: confirmación, cero analítica.
  const noConsent = await newQaPage({ consentChosen: true });
  await noConsent.page.goto(base + '/depositos/vertical-base-plana/10000-litros/', { waitUntil: 'domcontentloaded' });
  await noConsent.page.locator('.cap-btn--primary.open-quote-trigger').first().click();
  await noConsent.page.locator('#quoteName').fill('QA Sin Consentimiento');
  await noConsent.page.locator('#quoteLocation').fill('Casariche');
  await noConsent.page.locator('#quotePhone').fill('000000000');
  noConsent.setProviderResult(true);
  await noConsent.page.locator('#quoteSubmit').click();
  await noConsent.page.waitForURL('**/solicitud-enviada/', { timeout: 12000 });
  assert.match(await noConsent.page.locator('#confirmationTitle').textContent(), /Gracias por tu consulta/);
  assert.equal(await noConsent.page.evaluate(() =>
    (window.dataLayer || []).filter(x => x.event === 'quote_form_provider_accepted').length), 0,
    'Un presupuesto simulado sin consentimiento no manda datos a Analytics');
  assert.equal(noConsent.submitted.length, 1, 'Solo una solicitud ficticia interceptada');
  await noConsent.context.close();
  console.log('PASS: visita directa consentida y aceptación no consentida sin eventos analíticos.');

  // Geometrías P1: contexto de la ficha visible, sin arrastrar variantes.
  const geometries = await newQaPage({ mobile: true });
  await geometries.page.setViewportSize({ width: 360, height: 780 });
  await geometries.page.goto(base + '/depositos/vertical-base-plana/5000-litros/', { waitUntil: 'load' });
  const cotaButtons = geometries.page.locator('.cap-measure-cta.open-quote-trigger');
  assert.equal(await cotaButtons.count(), 2, 'Los 5.000 L conservan dos geometrías de referencia');
  await cotaButtons.nth(0).click();
  // El diálogo tiene una transición CSS de visibilidad: esperar a que sea visible,
  // no evaluar la pantalla en el mismo fotograma del click.
  await geometries.page.locator('#quoteSelection').waitFor({ state: 'visible', timeout: 5000 });
  assert.equal(await geometries.page.locator('#quoteSelection').isVisible(), true);
  assert.match(await geometries.page.locator('#quoteSelectionText').textContent(), /1\.700 mm.*2\.500 mm/);
  assert.match(await geometries.page.locator('#quoteContext').inputValue(), /Diámetro de ficha: 1\.700 mm/);
  assert.equal(await geometries.page.locator('#quoteDetails').inputValue(), '');
  await geometries.page.locator('.quote-more summary').click();
  await geometries.page.locator('#quoteDetails').fill('QA: acceso a finca con portón estrecho');
  await geometries.page.locator('#quoteCloseBtn').click();

  await cotaButtons.nth(1).click();
  assert.match(await geometries.page.locator('#quoteSelectionText').textContent(), /2\.050 mm.*1\.650 mm/);
  assert.match(await geometries.page.locator('#quoteContext').inputValue(), /Diámetro de ficha: 2\.050 mm/);
  assert.ok(!(await geometries.page.locator('#quoteContext').inputValue()).includes('1.700 mm'),
    'No se hereda la primera geometría al seleccionar la segunda');
  assert.equal(await geometries.page.locator('#quoteDetails').inputValue(), 'QA: acceso a finca con portón estrecho');
  await geometries.page.locator('#quoteCloseBtn').click();

  await geometries.page.locator('.cap-btn--primary.open-quote-trigger').first().click();
  assert.equal(await geometries.page.locator('#quoteSelection').isVisible(), false,
    'El CTA genérico no debe reutilizar una geometría previamente elegida');
  assert.match(await geometries.page.locator('#quoteContext').inputValue(), /Capacidad solicitada: 5\.000 litros/);
  assert.equal(await geometries.page.locator('#quoteDetails').inputValue(), 'QA: acceso a finca con portón estrecho');
  assert.equal(geometries.submitted.length, 0);
  await geometries.context.close();
  console.log('PASS: 5k con dos cotas a 360px, cambio de configuración y observación intacta.');


  // QA de accesibilidad básica y de cabida real en pantallas estrechas:
  // modal operativo a teclado, salida por Escape y recuperación del foco.
  for (const width of [360, 390]) {
    const keyboardQa = await newQaPage({ mobile: true });
    await keyboardQa.page.setViewportSize({ width, height: width === 360 ? 740 : 844 });
    await keyboardQa.page.goto(base + '/depositos/vertical-base-plana/5000-litros/', { waitUntil: 'load' });
    const keyboardCta = keyboardQa.page.locator('.cap-measure-cta.open-quote-trigger').first();
    await keyboardCta.focus();
    await keyboardQa.page.keyboard.press('Enter');
    await keyboardQa.page.locator('#quoteSelection').waitFor({ state: 'visible', timeout: 5000 });
    await keyboardQa.page.waitForFunction(() => document.activeElement?.id === 'quoteName', null, { timeout: 5000 });

    const geometry = await keyboardQa.page.evaluate(() => {
      const modal = document.querySelector('#quoteModal');
      const card = document.querySelector('.quote-card');
      const summary = document.querySelector('#quoteSelection');
      const rect = card?.getBoundingClientRect();
      const sr = summary?.getBoundingClientRect();
      return {
        viewport: innerWidth,
        rootScroll: document.documentElement.scrollWidth,
        cardLeft: rect?.left,
        cardRight: rect?.right,
        summaryWidth: sr?.width,
        cardScrollHeight: card?.scrollHeight,
        cardClientHeight: card?.clientHeight,
        activeFocus: document.activeElement?.id,
        modalOpen: modal?.getAttribute('aria-hidden') === 'false'
      };
    });
    assert.equal(geometry.modalOpen, true, 'El formulario debe estar abierto usando Enter');
    assert.ok(geometry.rootScroll <= geometry.viewport + 2,
      width + ' px: la página no debe tener desbordamiento horizontal global');
    assert.ok(geometry.cardLeft >= -1 && geometry.cardRight <= width + 1,
      width + ' px: el modal debe caber horizontalmente');
    assert.ok(geometry.summaryWidth > 120, width + ' px: cotas legibles dentro del modal');
    assert.ok(geometry.cardScrollHeight >= geometry.cardClientHeight,
      width + ' px: la tarjeta debe poder desplazar contenido en pantallas bajas');

    await keyboardQa.page.keyboard.press('Shift+Tab');
    assert.equal(await keyboardQa.page.evaluate(() =>
      document.querySelector('#quoteModal')?.contains(document.activeElement)), true,
      'El foco debe permanecer dentro del diálogo con Shift+Tab');
    await keyboardQa.page.keyboard.press('Escape');
    assert.equal(await keyboardQa.page.locator('#quoteModal').getAttribute('aria-hidden'), 'true');
    assert.equal(await keyboardCta.evaluate(el => document.activeElement === el), true,
      'Escape devuelve el foco al botón original');
    assert.equal(keyboardQa.submitted.length, 0, 'El uso de teclado nunca envía la solicitud');
    await keyboardQa.context.close();
    console.log('PASS: teclado Enter/Escape/Shift+Tab, foco restaurado y sin desbordamiento (' + width + ' px).');
  }

  // También validar en el navegador las configuraciones de 10k y 15k.
  for (const [capacity, first, second] of [
    ['10000', '2.450', '2.500'],
    ['15000', '2.450', '3.650'],
  ]) {
    const capQa = await newQaPage({ mobile: true });
    await capQa.page.goto(base + '/depositos/vertical-base-plana/' + capacity + '-litros/', { waitUntil: 'load' });
    await capQa.page.locator('.cap-measure-cta.open-quote-trigger').first().click();
    await capQa.page.locator('#quoteSelection').waitFor({ state: 'visible', timeout: 5000 });
    const summary = await capQa.page.locator('#quoteSelectionText').textContent();
    assert.ok(summary.includes(first) && summary.includes(second),
      'Resumen de cotas por referencia correcto para ' + capacity);
    assert.match(await capQa.page.locator('#quoteContext').inputValue(), /NO altura total verificada/);
    assert.equal(await capQa.page.locator('#quoteDetails').inputValue(), '');
    assert.equal(capQa.submitted.length, 0);
    await capQa.context.close();
    console.log('PASS: cotas orientativas visibles de ' + capacity + ' litros, sin envío.');
  }

  const separator = await newQaPage({ mobile: true });
  await separator.page.goto(base + '/fosas-septicas/', { waitUntil: 'load' });
  await separator.page.locator('.open-quote-trigger[data-note*="separador de hidrocarburos"]').first().click();
  assert.equal(await separator.page.locator('#quoteProduct').inputValue(), 'Otra consulta');
  assert.match(await separator.page.locator('#quoteContext').inputValue(), /separador de hidrocarburos/);
  assert.equal(await separator.page.locator('#quoteDetails').inputValue(), '');
  assert.equal(separator.submitted.length, 0);
  await separator.context.close();
  console.log('PASS: separador correctamente clasificado, sin envío.');
  // QA con JavaScript desactivado: la ruta de contacto sigue disponible.
  // Sin envíos de formularios ni llamadas a servicios externos.
  const noJsContext = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  await noJsContext.route('**/*', route => {
    const url = new URL(route.request().url());
    return url.origin === base ? route.continue() : route.abort();
  });
  const noJsPage = await noJsContext.newPage();
  for (const route of [
    '/depositos/',
    '/depositos/precios/',
    '/depositos/gran-capacidad/',
    '/depositos/a-medida/',
    '/depositos/vertical-base-plana/10000-litros/',
  ]) {
    await noJsPage.goto(base + route, { waitUntil: 'domcontentloaded' });
    const first = noJsPage.locator('a.open-quote-trigger[data-contact-cta]').first();
    assert.ok(await first.count(), 'El CTA no es enlace HTML con JavaScript apagado: ' + route);
    // Comprobar navegación HTML mediante teclado con JavaScript desactivado.
    // La interacción táctil con la barra fija se verifica aparte, sin forzar clics.
    await first.focus();
    await first.press('Enter');
    await noJsPage.waitForURL('**/contacto/?producto=*', { timeout: 8000 });
    const destination = new URL(noJsPage.url());
    assert.equal(destination.pathname, '/contacto/', 'Destino de contacto sin JS: ' + route);
    assert.ok(destination.searchParams.get('producto'), 'Se conserva el producto sin JS: ' + route);
  }
  await noJsContext.close();
  console.log('PASS: cinco CTA SEO se activan con teclado sin JavaScript y conservan producto.');

  // QA TACTIL REAL EN CHROMIUM: simula toque de dedo sin forzar clic ni
  // ejecutar analítica o envíos. No sustituye una revisión en dispositivo físico.
  const touchRoutes = [
    '/depositos/',
    '/depositos/precios/',
    '/depositos/gran-capacidad/',
    '/depositos/a-medida/',
    '/depositos/vertical-base-plana/10000-litros/',
  ];
  for (const width of [360, 390]) {
    const height = width === 360 ? 780 : 844;
    for (const jsEnabled of [false, true]) {
      const touchContext = await browser.newContext({
        isMobile: true,
        hasTouch: true,
        deviceScaleFactor: 1,
        javaScriptEnabled: jsEnabled,
        reducedMotion: 'reduce',
        viewport: { width, height }
      });
      // Sin peticiones externas, ni siquiera a FormSubmit simulado.
      await touchContext.route('**/*', route => {
        const url = new URL(route.request().url());
        return url.origin === base ? route.continue() : route.abort();
      });
      const touchPage = await touchContext.newPage();
      for (const route of touchRoutes) {
        await touchPage.goto(base + route, { waitUntil: 'domcontentloaded' });
        const cta = touchPage.locator('a.open-quote-trigger[data-contact-cta]').first();
        assert.equal(await cta.count(), 1, 'CTA táctil con enlace HTML: ' + route);
        // Scroll instantáneo para que la barra móvil fija no tape el CTA;
        // NO se usa force:true y la comprobación hit-test es previa al toque.
        const area = await cta.evaluate(el => {
          el.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
          const r = el.getBoundingClientRect();
          return { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height };
        });
        assert.ok(area.w >= 40 && area.h >= 32, width + ' px: tamaño táctil insuficiente en ' + route);
        assert.ok(area.y >= 0 && area.y < height, width + ' px: CTA fuera de pantalla en ' + route);
        const hit = await touchPage.evaluate(({x,y}) => {
          const element = document.elementFromPoint(x,y);
          const a = element?.closest('a');
          return { linkHref: a?.getAttribute('href') || null, nodeName: element?.tagName || null };
        }, area);
        assert.equal(hit.linkHref, await cta.getAttribute('href'),
          width + ' px: un elemento intercepta el toque en ' + route + ' (' + JSON.stringify(hit) + ')');
        await touchPage.touchscreen.tap(area.x, area.y);
        if (jsEnabled) {
          await touchPage.waitForFunction(() => document.getElementById('quoteModal')?.getAttribute('aria-hidden') === 'false',
            null, { timeout: 5000 });
          assert.equal(new URL(touchPage.url()).pathname, route, 'El toque debe abrir el modal, no navegar: ' + route);
          assert.match(await touchPage.locator('#quoteReference').inputValue(), /[Dd]epósito/,
            route + ': la referencia del producto se conserva');
          await touchPage.locator('#quoteCloseBtn').click();
        } else {
          await touchPage.waitForURL(url => url.pathname === '/contacto/' && !!url.searchParams.get('producto'),
            { timeout: 8000 });
          assert.ok(new URL(touchPage.url()).searchParams.get('producto'), route + ': conserva producto sin JS');
        }
      }
      await touchContext.close();
      console.log('PASS: cinco rutas, toque real emulado ' + width + 'px, JavaScript ' + (jsEnabled ? 'ON' : 'OFF') + ', cero envíos.');
    }
  }

  // QA VISUAL-GEOMETRICA T112 de la categoría, sin enviar peticiones externas.
  // El orden se verifica en DOM y por coordenadas de layout, no por CSS order.
  for (const width of [320, 360, 390, 768, 1366]) {
    const categoryQa = await newQaPage({ mobile: width < 769, consentChosen: true });
    await categoryQa.page.setViewportSize({ width, height: width <= 390 ? 800 : 900 });
    await categoryQa.page.goto(base + '/depositos/', { waitUntil: 'load' });
    const check = await categoryQa.page.evaluate(() => {
      const intro = document.querySelector('.pc-intro');
      const capacities = document.getElementById('por-capacidad');
      const families = document.getElementById('catalogo');
      const links = Array.from(capacities?.querySelectorAll('nav a') || []);
      return {
        allPresent: !!intro && !!capacities && !!families,
        domOrder: !!intro && !!capacities && !!families
          && !!(intro.compareDocumentPosition(capacities) & Node.DOCUMENT_POSITION_FOLLOWING)
          && !!(capacities.compareDocumentPosition(families) & Node.DOCUMENT_POSITION_FOLLOWING),
        layoutOrder: !!intro && !!capacities && !!families
          && intro.getBoundingClientRect().bottom <= capacities.getBoundingClientRect().top + 2
          && capacities.getBoundingClientRect().bottom <= families.getBoundingClientRect().top + 2,
        h1Count: document.querySelectorAll('h1').length,
        sectionCount: document.querySelectorAll('#por-capacidad').length,
        familyCards: families?.querySelectorAll('article.pc-product').length || 0,
        featuredBadges: families?.querySelectorAll('.pc-product__featured').length || 0,
        structuredFamilyCount: Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
          .map(script => {
            try { return JSON.parse(script.textContent || '{}'); } catch { return null; }
          })
          .find(item => item?.['@type'] === 'CollectionPage'
            && item?.mainEntity?.['@type'] === 'ItemList')
          ?.mainEntity?.itemListElement?.length || 0,
        linkCount: links.length,
        firstHref: links[0]?.getAttribute('href'),
        firstMinHeight: links[0] ? getComputedStyle(links[0]).minHeight : null,
        viewport: innerWidth,
        scrollWidth: document.documentElement.scrollWidth
      };
    });
    assert.ok(check.allPresent && check.domOrder && check.layoutOrder,
      width + ' px: capacidades deben seguir a intro y preceder visualmente al catálogo: ' + JSON.stringify(check));
    assert.equal(check.h1Count, 1, width + ' px: H1 único');
    assert.equal(check.sectionCount, 1, width + ' px: selector único');
    assert.equal(check.familyCards, 6, width + ' px: seis familias intactas');
    assert.equal(check.structuredFamilyCount, 6, width + ' px: ItemList conserva seis familias');
    assert.equal(check.featuredBadges, 0, width + ' px: no mostrar Más consultado sin evidencia');
    assert.equal(check.linkCount, 6, width + ' px: cinco fichas + familia completa');
    assert.equal(check.firstHref, '/depositos/vertical-base-plana/5000-litros/');
    assert.equal(check.firstMinHeight, '44px', width + ' px: superficie táctil de 44px');
    assert.ok(check.scrollWidth <= check.viewport + 2,
      width + ' px: no debe aparecer desbordamiento horizontal ' + JSON.stringify(check));
    // QA COPY CATEGORÍA T112-P1: conservar destinos comerciales y cautelas,
    // sin duplicación del texto ni cambios de H1/metadatos.
    const copy = await categoryQa.page.evaluate(() => {
      const first = document.querySelector('#por-capacidad .dep-volumes__copy p');
      const help = document.querySelector('.dep-help__content p');
      return {
        capacityText: first?.textContent || '',
        helpText: help?.textContent || '',
        capacityDestinations: [...(first?.querySelectorAll('a') || [])].map(a => a.getAttribute('href')),
        helpDestinations: [...(help?.querySelectorAll('a') || [])].map(a => a.getAttribute('href')),
        pageTitle: document.title,
      };
    });
    assert.deepEqual(copy.capacityDestinations, ['/depositos/precios/', '/depositos/gran-capacidad/', '/depositos/a-medida/'],
      width + ' px: conservar los tres destinos de la introducción de capacidades');
    assert.deepEqual(copy.helpDestinations, ['#por-capacidad', '/depositos/vertical-base-plana/', '/depositos/para-riego/'],
      width + ' px: conservar tres enlaces de decisión de la ayuda');
    assert.equal(copy.helpText.split('no todas las capacidades existen en todos los formatos').length - 1, 1,
      width + ' px: no repetir la misma advertencia');
    assert.match(copy.helpText, /no son enterrables por defecto/);
    assert.match(copy.helpText, /aptitud para agua potable requiere documentación específica/);
    assert.match(copy.helpText, /de 100 a 60\.000 litros, según familia y referencia/);
    assert.match(copy.capacityText, /se confirman por modelo/);
    assert.match(copy.pageTitle, /Depósitos de poliéster de 100 a 60\.000 L/);
    await categoryQa.page.locator('#por-capacidad nav a').first().click();
    await categoryQa.page.waitForURL('**/depositos/vertical-base-plana/5000-litros/', { timeout: 8000 });
    assert.equal(categoryQa.submitted.length, 0, 'Un enlace a capacidad nunca envía presupuesto');
    await categoryQa.context.close();
    console.log('PASS: /depositos/ capacidades antes de catálogo y link real 5.000 L a ' + width + ' px.');
  }
  // Piloto SEO #130: calculadora de lluvia útil, sin envío ni datos personales.
  const rainQa = await newQaPage({ analytics: false, mobile: true });
  await rainQa.page.goto(base + '/depositos/agua-de-lluvia/', { waitUntil: 'load' });
  assert.equal(await rainQa.page.locator('[data-rain-estimator]').count(), 1);
  assert.match(await rainQa.page.locator('[data-rain-output]').textContent(), /8\.000 litros/);
  await rainQa.page.locator('[data-rain-area]').fill('800');
  await rainQa.page.locator('[data-rain-rainfall]').fill('10');
  assert.match(await rainQa.page.locator('[data-rain-output]').textContent(), /6\.400 litros/,
    '800 m² × 10 mm × 80% = 6.400 L');
  await rainQa.page.locator('[data-rain-factor]').fill('0');
  assert.match(await rainQa.page.locator('[data-rain-output]').textContent(), /Revisa los valores/);
  assert.equal(rainQa.submitted.length, 0, 'Calcular lluvia no envía formulario');
  await rainQa.context.close();
  console.log('PASS: cálculo de pluviales visible, editable, valida entrada y no envía datos.');

  // Las dos páginas nuevas mantienen un solo H1, sin desbordamientos ni peticiones externas.
  for (const route of ['/depositos/para-invernaderos/', '/fosas-septicas/para-casas-de-campo/']) {
    const niche = await newQaPage({ analytics: false, mobile: true });
    await niche.page.goto(base + route, { waitUntil: 'load' });
    assert.equal(await niche.page.locator('h1').count(), 1, 'H1 único en ' + route);
    assert.equal(await niche.page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), true,
      'Sin desbordamiento horizontal en ' + route);
    assert.ok(await niche.page.locator('a[href="/contacto/"]').count() >= 1, 'Ruta de contacto accesible en ' + route);
    assert.equal(niche.submitted.length, 0, 'Sin solicitudes reales o simuladas en navegación ' + route);
    await niche.context.close();
    console.log('PASS: landing comercial móvil ' + route + ' sin envío.');
  }
  // QA fallback de tarjetas sin JS: todos los catálogos comparten CategoryCatalog.
  // Los botones anteriores no tenían href y quedaban inoperativos sin scripts.
  for (const route of ['/depositos/para-invernaderos/', '/fosas-septicas/para-casas-de-campo/', '/piscinas/', '/cubas-cisternas/']) {
    const noJsContext = await browser.newContext({
      viewport: { width: 360, height: 780 },
      javaScriptEnabled: false,
    });
    await noJsContext.route('**/*', async request => {
      const url = new URL(request.request().url());
      return url.origin === base ? request.continue() : request.abort();
    });
    const noJsPage = await noJsContext.newPage();
    await noJsPage.goto(base + route, { waitUntil: 'domcontentloaded' });
    assert.equal(await noJsPage.locator('#mobileNav').isVisible(), false,
      'Sin JS no debe tapar las tarjetas la barra móvil con paneles inertes');
    const first = noJsPage.locator('a.pc-product__quote').first();
    assert.equal(await first.count(), 1, 'CTA de tarjeta debe ser un enlace sin JS en ' + route);
    const target = await first.getAttribute('href');
    assert.ok((target || '').startsWith('/contacto/?producto='), 'Fallback de contacto por producto en ' + route);
    assert.equal(await first.getAttribute('data-contact-cta'), '', 'Marca de fallback explícita');
    const expectedProduct = new URL(target, base).searchParams.get('producto');
    await first.click();
    await noJsPage.waitForURL('**/contacto/?producto=*', { timeout: 8000 });
    assert.equal(new URL(noJsPage.url()).searchParams.get('producto'), expectedProduct,
      'Sin JS se debe mantener el producto en Contacto');
    await noJsContext.close();
    console.log('PASS: CTA sin JavaScript navega a Contacto, conservando el producto desde ' + route);
  }

  // QA de tarjetas con JS: el enlace abre modal en origen y mantiene el contexto limpio.
  for (const route of ['/depositos/para-invernaderos/', '/fosas-septicas/para-casas-de-campo/', '/piscinas/', '/cubas-cisternas/']) {
    const qaCard = await newQaPage({ consentChosen: true, mobile: true });
    await qaCard.page.goto(base + route, { waitUntil: 'load' });
    const first = qaCard.page.locator('a.pc-product__quote').first();
    const product = await first.getAttribute('data-product');
    assert.ok(product, 'El producto debe estar presente en el CTA');
    assert.equal(await first.getAttribute('data-note'), null,
      'Un CTA de categoría no debe enviar una nota técnica interna del fabricante');
    await first.click();
    assert.equal(await qaCard.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false',
      'El modal debe abrirse sin navegación');
    assert.equal(await qaCard.page.locator('#quoteReference').inputValue(), product,
      'El formulario debe conservar la referencia de la tarjeta');
    assert.equal(await qaCard.page.locator('#quoteContext').inputValue(), '',
      'No se debe trasladar un checklist interno al contacto');
    assert.equal(await qaCard.page.locator('#quoteDetails').inputValue(), '',
      'No atribuir al comprador notas automáticas');
    assert.equal(new URL(qaCard.page.url()).pathname, route,
      'Con JavaScript el comprador debe permanecer en la página de catálogo');
    await qaCard.page.keyboard.press('Escape');
    assert.equal(await qaCard.page.locator('#quoteModal').getAttribute('aria-hidden'), 'true');
    assert.equal(qaCard.submitted.length, 0, 'No se realizan envíos comerciales en QA');
    await qaCard.context.close();
    console.log('PASS: CTA con JS abre modal y mantiene contexto comercial limpio en ' + route);
  }

  // Puerta comercial superior: presupuesto directo en landings y acceso real a calculadora.
  await mkdir('qa-artifacts', { recursive: true });
  const heroCases = [
    { route: '/depositos/para-invernaderos/', parent: '/depositos/', product: 'Depósito de agua para invernadero', category: 'Depósito' },
    { route: '/fosas-septicas/para-casas-de-campo/', parent: '/fosas-septicas/', product: 'Fosa para vivienda rural', category: 'Fosa séptica' },
  ];
  for (const testCase of heroCases) {
    const qaHero = await newQaPage({ mobile: true, consentChosen: true });
    await qaHero.page.goto(base + testCase.route, { waitUntil: 'load' });
    assert.equal(await qaHero.page.locator('.pc-breadcrumb a[href="' + testCase.parent + '"]').count(), 1,
      'Debe poder volver a la categoría principal');
    const trail = await qaHero.page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
      scripts.map(el => { try { return JSON.parse(el.textContent || '{}'); } catch { return null; } })
        .find(data => data?.['@type'] === 'BreadcrumbList'));
    assert.equal(trail?.itemListElement?.length, 3, 'BreadcrumbList de tres niveles');
    assert.equal(trail.itemListElement[0].item, 'https://depofibra.com/');
    assert.equal(trail.itemListElement[1].item, 'https://depofibra.com' + testCase.parent);
    assert.equal(trail.itemListElement[2].item, 'https://depofibra.com' + testCase.route);
    assert.equal(trail.itemListElement[2].position, 3);
    const hero = qaHero.page.locator('.pc-intro__actions .pc-intro__action');
    assert.equal(await hero.count(), 1, 'CTA comercial visible en cabecera de ' + testCase.route);
    assert.equal(await hero.getAttribute('data-product'), testCase.product);
    assert.equal(await hero.getAttribute('data-note'), null, 'No introducir notas no solicitadas');
    await hero.click();
    assert.equal(await qaHero.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false',
      'CTA de cabecera debe abrir el formulario');
    assert.equal(await qaHero.page.locator('#quoteReference').inputValue(), testCase.product);
    assert.equal(await qaHero.page.locator('#quoteProduct').inputValue(), testCase.category,
      'El CTA no debe clasificarse como Otra consulta');
    assert.equal(await qaHero.page.locator('#quoteDetails').inputValue(), '', 'Observaciones del visitante vacías');
    assert.equal(await qaHero.page.locator('#quoteMore').evaluate(el => el.open), true,
      'Mostrar preguntas opcionales sin bloquear la solicitud');
    const prompt = await qaHero.page.locator('label[for="quoteDetails"]').textContent();
    assert.match(prompt, testCase.category === 'Depósito' ? /consumo entre turnos/ : /Ocupación de la vivienda/,
      'Orientar a una consulta técnicamente útil según necesidad');
    const quoteInput = qaHero.page.locator('#quoteDetails');
    assert.equal(await quoteInput.getAttribute('required'), null, 'El detalle no debe convertirse en obligatorio');
    assert.equal(await qaHero.page.locator('#quotePostal').getAttribute('required'), null,
      'No elevar barreras añadiendo obligaciones de CP');
    // La orientación aparece como placeholder, nunca como declaración escrita por el cliente.
    assert.equal(await quoteInput.inputValue(), '');
    const modalGeometry = await qaHero.page.locator('.quote-card').evaluate(el => ({
      scrollHeight: el.scrollHeight,
      clientHeight: el.clientHeight,
      overflowY: getComputedStyle(el).overflowY,
      width: el.getBoundingClientRect().width
    }));
    assert.ok(modalGeometry.width <= 390 && modalGeometry.overflowY === 'auto',
      'El modal guiado debe poder desplazarse dentro de la pantalla móvil ' + JSON.stringify(modalGeometry));
    const safeSlug = testCase.category === 'Depósito' ? 'invernadero' : 'fosa-rural';
    await qaHero.page.locator('label[for="quoteDetails"]').scrollIntoViewIfNeeded();
    await qaHero.page.screenshot({
      path: 'qa-artifacts/form-' + safeSlug + '-detalle-390.png',
      animations: 'disabled'
    });
    await quoteInput.fill('QA ficticia: detalle escrito voluntariamente por cliente de prueba');
    await qaHero.page.keyboard.press('Escape');
    await qaHero.page.locator('.pc-intro__actions .pc-intro__action').click();
    assert.equal(await quoteInput.inputValue(), 'QA ficticia: detalle escrito voluntariamente por cliente de prueba',
      'Cambiar/cerrar el modal no debe borrar información del visitante');
    await quoteInput.fill('');
    assert.equal(qaHero.submitted.length, 0, 'No envía presupuesto sin completar formulario');
    await qaHero.context.close();

    const noJs = await browser.newContext({ viewport: { width: 390, height: 844 }, javaScriptEnabled: false });
    await noJs.route('**/*', req => {
      const url = new URL(req.request().url());
      return url.origin === base ? req.continue() : req.abort();
    });
    const page = await noJs.newPage();
    await page.goto(base + testCase.route, { waitUntil: 'domcontentloaded' });
    const fallback = page.locator('.pc-intro__actions .pc-intro__action');
    await fallback.click();
    await page.waitForURL('**/contacto/?producto=*', { timeout: 8000 });
    assert.equal(new URL(page.url()).searchParams.get('producto'), testCase.product,
      'Sin JS el CTA superior conserva el producto');
    await noJs.close();
    console.log('PASS: CTA cabecera + vuelta a categoría con y sin JS ' + testCase.route);
  }
  const jump = await newQaPage({ mobile: true, consentChosen: true });
  await jump.page.goto(base + '/depositos/agua-de-lluvia/', { waitUntil: 'load' });
  assert.equal(await jump.page.locator('.pc-breadcrumb a[href="/depositos/"]').count(), 1);
  const rainTrail = await jump.page.locator('script[type="application/ld+json"]').evaluateAll(scripts =>
    scripts.map(el => { try { return JSON.parse(el.textContent || '{}'); } catch { return null; } })
      .find(data => data?.['@type'] === 'BreadcrumbList'));
  assert.equal(rainTrail?.itemListElement?.length, 3);
  assert.equal(rainTrail.itemListElement[1].item, 'https://depofibra.com/depositos/');
  assert.equal(rainTrail.itemListElement[2].item, 'https://depofibra.com/depositos/agua-de-lluvia/');
  const jumpLink = jump.page.locator('.pc-intro__actions .pc-intro__action');
  assert.equal(await jumpLink.getAttribute('href'), '#calculadora-lluvia');
  await jumpLink.click();
  await jump.page.waitForFunction(() => {
    const item = document.getElementById('calculadora-lluvia');
    if (!item) return false;
    const rect = item.getBoundingClientRect();
    return location.hash === '#calculadora-lluvia' && rect.top < innerHeight && rect.bottom > 0;
  });
  assert.equal(await jump.page.locator('#calculadora-lluvia [data-rain-output]').count(), 1);
  assert.equal(jump.submitted.length, 0, 'El salto al estimador no envía datos');
  const rainOffer = jump.page.locator('#calculadora-lluvia a[data-contact-cta]');
  assert.equal(await rainOffer.count(), 1);
  await rainOffer.click();
  assert.equal(await jump.page.locator('#quoteMore').evaluate(el => el.open), true,
    'La consulta de pluviales pide opcionalmente los datos útiles');
  assert.match(await jump.page.locator('label[for="quoteDetails"]').textContent(), /origen de la lluvia/);
  assert.equal(await jump.page.locator('#quoteDetails').inputValue(), '',
    'Los valores de la calculadora no se copian al formulario sin intervención del visitante');
  assert.equal(jump.submitted.length, 0);
  await jump.context.close();
  console.log('PASS: acceso visible al estimador de lluvia y regreso a categoría principal.');

  // Evidencia visual privada de la versión integrada: capturas de navegador
  // sin datos reales y con todas las peticiones a terceros bloqueadas.
  await mkdir('qa-artifacts', { recursive: true });
  for (const width of [320, 390, 768, 1366]) {
    const evidence = await newQaPage({ consentChosen: true });
    await evidence.page.setViewportSize({ width, height: width < 769 ? 844 : 900 });
    for (const route of ['/depositos/para-invernaderos/', '/fosas-septicas/para-casas-de-campo/']) {
      await evidence.page.goto(base + route, { waitUntil: 'load' });
      const photos = await evidence.page.locator('.pc-product__photo img').evaluateAll(async images => {
        await Promise.all(images.slice(0, 2).map(image => image.decode().catch(() => null)));
        return images.slice(0, 2).map(image => ({
          src: image.getAttribute('src'),
          complete: image.complete,
          width: image.naturalWidth,
          height: image.naturalHeight,
        }));
      });
      assert.equal(photos.length, 2, width + ' px: dos imágenes principales presentes ' + route);
      assert.ok(photos.every(photo => photo.complete && photo.width > 0 && photo.height > 0),
        width + ' px: las imágenes de familias deben decodificarse y verse, no solo existir: ' + JSON.stringify(photos));
      const overflow = await evidence.page.evaluate(() => ({
        viewport: window.innerWidth,
        total: document.documentElement.scrollWidth,
        heading: document.querySelectorAll('h1').length,
        missingCards: document.querySelectorAll('article.pc-product').length !== 3,
      }));
      assert.equal(overflow.heading, 1, width + ' px: H1 único ' + route);
      assert.equal(overflow.missingCards, false, width + ' px: tres familias de catálogo ' + route);
      assert.ok(overflow.total <= overflow.viewport + 2,
        width + ' px: sin desplazamiento horizontal ' + route + ' ' + JSON.stringify(overflow));
      if (width === 390 || width === 1366) {
        const name = route.includes('invernaderos') ? 'invernaderos' : 'fosas-rurales';
        await evidence.page.screenshot({ path: `qa-artifacts/${name}-${width}.png`, fullPage: false, animations: 'disabled' });
      }
    }
    await evidence.context.close();
    console.log('PASS: fichas SEO / invernaderos y fosas, responsive ' + width + ' px.');
  }
  const rainEvidence = await newQaPage({ consentChosen: true, mobile: true });
  await rainEvidence.page.goto(base + '/depositos/agua-de-lluvia/', { waitUntil: 'load' });
  await rainEvidence.page.locator('[data-rain-estimator]').scrollIntoViewIfNeeded();
  await rainEvidence.page.screenshot({ path: 'qa-artifacts/calculadora-lluvia-390.png', fullPage: false, animations: 'disabled' });
  await rainEvidence.context.close();
  console.log('PASS: captura de calculadora de lluvia sin datos de clientes ni llamadas externas.');

} finally {
  await browser.close();
}
