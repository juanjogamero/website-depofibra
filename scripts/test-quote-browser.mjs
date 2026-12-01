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

  {
  // Gate de lanzamiento parcial A+B: URL de lluvia existente, sin páginas nuevas.
  const rainQa = await newQaPage({ analytics: false, mobile: true, consentChosen: true });
  await rainQa.page.goto(base + '/depositos/agua-de-lluvia/', { waitUntil: 'load' });
  assert.equal(await rainQa.page.locator('#calculadora-lluvia[data-rain-estimator]').count(), 1);
  assert.ok((await rainQa.page.locator('[data-rain-output]').textContent() || '').includes('8.000 litros'));
  await rainQa.page.locator('[data-rain-area]').fill('800');
  await rainQa.page.locator('[data-rain-rainfall]').fill('10');
  assert.ok((await rainQa.page.locator('[data-rain-output]').textContent() || '').includes('6.400 litros'));
  await rainQa.page.locator('[data-rain-factor]').fill('0');
  assert.ok((await rainQa.page.locator('[data-rain-output]').textContent() || '').includes('Revisa los valores'));
  await rainQa.page.locator('[data-rain-factor]').fill('80');
  const topJump = rainQa.page.locator('.pc-intro__actions .pc-intro__action');
  assert.equal(await topJump.getAttribute('href'), '#calculadora-lluvia');
  await topJump.click();
  await rainQa.page.waitForFunction(() => location.hash === '#calculadora-lluvia');
  assert.equal(await rainQa.page.locator('.pc-breadcrumb a[href="/depositos/"]').count(), 1);
  const trail = await rainQa.page.locator('script[type="application/ld+json"]').evaluateAll(nodes =>
    nodes.map(n => { try { return JSON.parse(n.textContent || '{}'); } catch { return null; } })
      .find(x => x && x['@type'] === 'BreadcrumbList'));
  assert.equal(trail?.itemListElement?.length, 3);
  assert.equal(trail.itemListElement[1].item, 'https://depofibra.com/depositos/');
  assert.equal(trail.itemListElement[2].item, 'https://depofibra.com/depositos/agua-de-lluvia/');
  await rainQa.page.locator('#calculadora-lluvia a[data-contact-cta]').click();
  assert.equal(await rainQa.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false');
  assert.equal(await rainQa.page.locator('#quoteProduct').inputValue(), 'Depósito');
  assert.equal(await rainQa.page.locator('#quoteMore').evaluate(node => node.open), true);
  assert.ok((await rainQa.page.locator('label[for="quoteDetails"]').textContent() || '').includes('origen de la lluvia'));
  assert.equal(await rainQa.page.locator('#quoteDetails').inputValue(), '');
  assert.equal(await rainQa.page.locator('#quoteDetails').getAttribute('required'), null);
  assert.equal(rainQa.submitted.length, 0, 'QA nunca envía solicitudes reales');
  await rainQa.context.close();
  console.log('PASS: calculadora integrada, breadcrumb, CTA y cualificación opcional de lluvia.');

  // Controles compartidos: con JS se abre el modal, sin JS se mantiene Contacto.
  const cardsOn = await newQaPage({ analytics: false, mobile: true, consentChosen: true });
  await cardsOn.page.goto(base + '/piscinas/', { waitUntil: 'load' });
  const firstCard = cardsOn.page.locator('a.pc-product__quote').first();
  assert.equal(await firstCard.count(), 1);
  const cardProduct = await firstCard.getAttribute('data-product');
  await firstCard.click();
  assert.equal(await cardsOn.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false');
  assert.equal(await cardsOn.page.locator('#quoteReference').inputValue(), cardProduct);
  assert.equal(await cardsOn.page.locator('#quoteDetails').inputValue(), '');
  assert.equal(cardsOn.submitted.length, 0);
  await cardsOn.context.close();
  const noJsContext = await browser.newContext({
    viewport: { width: 390, height: 844 }, javaScriptEnabled: false,
  });
  await noJsContext.route('**/*', req => {
    const url = new URL(req.request().url());
    return url.origin === base ? req.continue() : req.abort();
  });
  const noJsPage = await noJsContext.newPage();
  await noJsPage.goto(base + '/depositos/agua-de-lluvia/', { waitUntil: 'domcontentloaded' });
  assert.equal(await noJsPage.locator('#calculadora-lluvia [data-rain-area]').isVisible(), false,
    'No mostrar controles de lluvia que no funcionen sin JavaScript');
  assert.ok((await noJsPage.locator('#calculadora-lluvia noscript').textContent() || '')
    .includes('ejemplo fijo de cálculo'), 'Explicitar la limitación sin JS');
  await noJsPage.goto(base + '/piscinas/', { waitUntil: 'domcontentloaded' });
  assert.equal(await noJsPage.locator('#mobileNav').isVisible(), false);
  const fallback = noJsPage.locator('a.pc-product__quote').first();
  const fallbackProduct = await fallback.getAttribute('data-product');
  await fallback.click();
  await noJsPage.waitForURL('**/contacto/?producto=*', { timeout: 8000 });
  assert.equal(new URL(noJsPage.url()).searchParams.get('producto'), fallbackProduct);
  await noJsContext.close();
  console.log('PASS: CTA de catálogo con y sin JavaScript y barra móvil no obstructiva.');

  }

} finally {
  await browser.close();
}
