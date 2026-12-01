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

async function newQaPage({ analytics = false, mobile = false } = {}) {
  const context = await browser.newContext({ viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 } });
  if (analytics) {
    await context.addInitScript(({ key, version }) => {
      try {
        localStorage.setItem(key, JSON.stringify({ version, necessary: true, analytics: true, savedAt: '2026-11-25T00:00:00.000Z' }));
      } catch {}
    }, { key: cookieKey, version: cookieVersion });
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
  assert.match(await qa.page.locator('#quoteDetails').inputValue(), /10\.000 litros/);
  assert.equal(await qa.page.locator('#quoteOrigin').inputValue(), base + '/depositos/vertical-base-plana/10000-litros/',
    'La procedencia debe omitir búsquedas y fragmentos potencialmente sensibles');

  await qa.page.locator('#quoteName').fill('QA Ficticia');
  await qa.page.locator('#quoteLocation').fill('Casariche');
  await qa.page.locator('#quotePhone').fill('000000000');
  await qa.page.locator('#quoteSubmit').click();
  await qa.page.waitForFunction(() => !document.getElementById('quoteFeedback')?.hidden, { timeout: 12000 });
  assert.match(await qa.page.locator('#quoteFeedback').textContent(), /No hemos podido confirmar el envío/);
  assert.equal(await qa.page.locator('#quoteFallback').isVisible(), true, 'Debe ofrecer WhatsApp ante fallo proveedor');
  assert.match(await qa.page.locator('#quoteFallback a').getAttribute('href'), /^https:\/\/wa\.me\/34642129233\?text=/);
  assert.equal(await qa.page.locator('#quoteName').inputValue(), 'QA Ficticia', 'El error debe conservar la consulta');
  assert.equal(qa.submitted.length, 1, 'Primer envío simulado');
  assert.equal(qa.submitted[0]['Página de origen'], base + '/depositos/vertical-base-plana/10000-litros/');
  assert.match(qa.submitted[0]['Referencia consultada'], /10\.000 litros/);
  assert.ok(!JSON.stringify(qa.submitted[0]).includes('secreto_ficticio_no_reenviar'), 'Nunca enviar query potencialmente sensible');

  // Segundo intento: el proveedor lo acepta pero NO se valida entrega de email.
  qa.setProviderResult(true);
  await qa.page.locator('#quoteSubmit').click();
  await qa.page.waitForURL('**/solicitud-enviada/', { timeout: 12000 });
  assert.match(await qa.page.locator('#confirmationTitle').textContent(), /Gracias por tu consulta/);
  assert.equal(qa.submitted.length, 2);
  await qa.page.waitForFunction(() => Array.isArray(window.dataLayer) && window.dataLayer.some(x => x.event === 'quote_form_provider_accepted'), { timeout: 12000 });
  assert.equal(await qa.page.evaluate(() => sessionStorage.getItem('depofibra-form-success-v1')), null,
    'No se puede reutilizar el marcador de éxito');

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
    assert.equal(await next.page.locator('main.purchase-page h1').count(), 1, 'Una cabecera comercial única en ' + route);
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
    assert.match(await next.page.locator('#quoteDetails').inputValue(), new RegExp(capacity.replace('.', '\\.') + ' L'),
      'El formulario conserva el contexto de ' + capacity + ' L');
    assert.equal(next.submitted.length, 0, 'La apertura del formulario nunca envía una solicitud');
    await next.context.close();
    console.log('PASS: ' + route + ' CTA principal y ' + capacity + ' L con origen limpio (' + (mobile ? 'móvil' : 'escritorio') + ').');
  }
  // SEO P1: las consultas de cotas son accesibles con JS y con enlace real sin JS.
  // Los valores históricos solo son contexto de solicitud; nunca ficha confirmada.
  for (const liters of [5000, 10000, 15000]) {
    const route = '/depositos/vertical-base-plana/' + liters + '-litros/';
    const current = await newQaPage({ mobile: true });
    await current.page.goto(base + route, { waitUntil: 'domcontentloaded' });
    const dimensions = current.page.locator('a.cap-measure-cta.open-quote-trigger').first();
    assert.equal(await dimensions.count(), 1, 'Enlace de consulta de cota en ' + route);
    const href = await dimensions.getAttribute('href');
    assert.ok(href?.startsWith('/contacto/?producto='), 'Destino alternativo real para ' + route);
    assert.equal(await dimensions.getAttribute('data-contact-measures'), '',
      'Marcar explícitamente los enlaces de consulta de cotas');
    assert.equal(await current.page.locator('.cap-price-guide a[href="/depositos/precios/"]').count(), 1,
      'La comparación de precios debe enlazar a la página comercial ya existente');
    await dimensions.click();
    assert.equal(await current.page.locator('#quoteModal').getAttribute('aria-hidden'), 'false',
      'Al activar el enlace se abre el formulario sin navegación');
    const capacityLabel = new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(liters);
    assert.ok((await current.page.locator('#quoteReference').inputValue()).includes(capacityLabel + ' litros'),
      'La referencia debe conservar los separadores españoles de millares');

    assert.match(await current.page.locator('#quoteDetails').inputValue(), /orientativa/i,
      'No presentar las dimensiones históricas como confirmadas');
    assert.equal(current.submitted.length, 0, 'No hay correos enviados por las pruebas');
    await current.context.close();

    const off = await browser.newContext({ viewport: { width: 1280, height: 900 }, javaScriptEnabled: false });
    await off.route('**/*', req => {
      const url = new URL(req.request().url());
      return url.origin === base ? req.continue() : req.abort();
    });
    const tab = await off.newPage();
    await tab.goto(base + route, { waitUntil: 'domcontentloaded' });
    await tab.locator('a.cap-measure-cta').first().click();
    await tab.waitForURL('**/contacto/?producto=*', { timeout: 8000 });
    assert.ok(new URL(tab.url()).searchParams.get('capacidad')?.includes(String(liters) + ' litros'),
      'Con JavaScript inactivo, contacto debe conservar la capacidad solicitada');
    await off.close();
    console.log('PASS: SEO P1 y consulta accesible de cotas ' + liters + ' L, sin envíos.');
  }

} finally {
  await browser.close();
}
