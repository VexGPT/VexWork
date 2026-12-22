// Executed browser witness, not a source-text assertion. See projects/vexboard/SCREEN-LENS-EXPERIENCE.md.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import { supportedLocalizationSubjects } from './build-localization-inventory.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = JSON.parse(await readFile(path.join(root, 'projects/vexboard/lens/catalog.json'), 'utf8'));
const admitted = new Set(supportedLocalizationSubjects());
const mime = { '.html': 'text/html', '.json': 'application/json', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2' };
let server, browser, origin;
before(async () => {
  server = createServer(async (request, response) => {
    try {
      const file = path.resolve(root, '.' + decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
      if (!file.startsWith(root) || file === root) { response.writeHead(404).end(); return; }
      const bytes = await readFile(file);
      response.writeHead(200, { 'Content-Type': mime[path.extname(file)] ?? 'application/octet-stream' }).end(bytes);
    } catch { response.writeHead(404).end(); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  origin = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_EXECUTABLE ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}) });
});
after(async () => {
  await browser?.close();
  if (server) await new Promise((resolve) => server.close(resolve));
});

const graph = (page, face = 'BEHAVIOR') => page.locator(`[data-graph-face="${face}"]`);
const camera = (page, face = 'BEHAVIOR') => graph(page, face).locator('.graph-canvas').evaluate((node) => node.style.transform);
const settle = (page) => page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
const node = (page, ref, face = 'BEHAVIOR') => graph(page, face).locator(`.lnode[data-node-ref="${ref}"]`);
const selected = (page, ref, face = 'BEHAVIOR') => graph(page, face).locator(`.lnode.sel[data-node-ref="${ref}"]`).waitFor();
const android = (build) => `/vexboard/lens.html?subject=vexlife-android&build=${build}&screen=screen.debug-menu&element=element.debug-menu.body.dark-mode`;
async function open(page, url) {
  await page.goto(origin + url, { waitUntil: 'domcontentloaded' });
  await page.locator('.project-btn').waitFor();
  await page.locator('main[data-pair-layout]').waitFor();
  await settle(page);
}
async function withPage(fn, width = 1360, height = 860) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' });
  // The standing-build experience is local and source-bound; external fonts or
  // unrelated network availability cannot make this proof nondeterministic.
  await page.route('**/*', (route) => route.request().url().startsWith(origin + '/') || route.request().url().startsWith('data:') ? route.continue() : route.abort());
  page.setDefaultTimeout(10000);
  const errors = [];
  page.on('pageerror', (error) => errors.push(String(error)));
  try { await fn(page); assert.deepEqual(errors, [], 'uncaught browser errors'); }
  finally { await page.close(); }
}

// Use the real pointer and viewport rather than editing camera state or DOM classes.
async function panTo(page, ref, face = 'BEHAVIOR') {
  const viewport = graph(page, face);
  await viewport.scrollIntoViewIfNeeded();
  const target = node(page, ref, face);
  const initial = await camera(page, face);
  const { dx, dy, x, y } = await viewport.evaluate((view, ref) => {
    const rect = view.getBoundingClientRect();
    const card = [...view.querySelectorAll('.lnode')].find((node) => node.dataset.nodeRef === ref).getBoundingClientRect();
    for (let y = Math.max(rect.top, 0) + 65; y < Math.min(rect.bottom, innerHeight) - 65; y += 20) {
      for (const x of [rect.left + 60, rect.right - 60, rect.left + 85, rect.right - 85]) {
        const hit = document.elementFromPoint(x, y);
        if (hit && view.contains(hit) && !hit.closest('.lnode,.graph-tools,button')) {
          return { x, y, dx: rect.left + rect.width / 2 - (card.left + card.width / 2),
            dy: (Math.max(rect.top, 0) + Math.min(rect.bottom, innerHeight)) / 2 - (card.top + card.height / 2) };
        }
      }
    }
    throw new Error('no exposed canvas for a pointer pan');
  }, ref);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + dx, y + dy, { steps: Math.max(16, Math.ceil(Math.hypot(dx, dy) / 8)) });
  await page.mouse.up();
  await settle(page);
  assert.notEqual(await camera(page, face), initial, 'camera moved by actual pointer drag');
  return target;
}

for (const build of catalog.subjects.find((row) => row.slug === 'vexlife-android').lens.builds) {
  for (const [layout, width] of [['split', 1360], ['stacked', 760]]) {
    test(`screen-lens.camera.inspect: Android ${build.buildRef}/${layout} pan → select → preserve → fit`, async () => withPage(async (page) => {
      await open(page, android(build.buildRef));
      assert.equal(await page.locator('main').getAttribute('data-pair-layout'), layout);
      const behavior = graph(page);
      await behavior.locator('.lnode').first().waitFor();
      const bottom = await behavior.locator('.lnode').evaluateAll((nodes) => nodes.reduce((a, b) => a.offsetTop >= b.offsetTop ? a : b).dataset.nodeRef);
      await behavior.locator('button[title="Zoom in"]').click();
      const target = await panTo(page, bottom);
      // A stacked graph may be below the fold. Reach it before measuring the
      // selection transition; Playwright must not scroll on our behalf during the click.
      await target.scrollIntoViewIfNeeded();
      await settle(page);
      const before = await camera(page);
      const depth = await camera(page, 'DEPTH');
      const beforeScroll = await page.evaluate(() => scrollY);
      const click = await target.evaluate((card) => {
        const r = card.getBoundingClientRect();
        const x = r.left + r.width / 2, y = r.top + r.height / 2;
        if (!card.contains(document.elementFromPoint(x, y))) throw new Error('panned node is not at the pointer');
        return { x, y };
      });
      await page.mouse.click(click.x, click.y);
      await selected(page, bottom);
      await settle(page);
      assert.equal(await camera(page), before, 'same graph selection retains pan and scale');
      assert.equal(await camera(page, 'DEPTH'), depth, 'Behavior selection does not refit Depth');
      const afterScroll = await page.evaluate(() => scrollY);
      assert.ok(Math.abs(afterScroll - beforeScroll) <= 1, `selection retains outer page position: ${beforeScroll} → ${afterScroll}`);
      await behavior.getByRole('button', { name: 'Fit', exact: true }).click();
      await settle(page);
      assert.notEqual(await camera(page), before, 'explicit Fit is a separate lawful transition');
    }, width, 900));
  }
}

test('screen-lens.camera.inspect: Depth independently retains camera and selection', async () => withPage(async (page) => {
  await open(page, android('main'));
  await page.getByRole('tab', { name: 'Depth', exact: true }).click();
  await settle(page);
  const depth = graph(page, 'DEPTH');
  const bottom = await depth.locator('.lnode').evaluateAll((nodes) => nodes.reduce((a, b) => a.offsetTop >= b.offsetTop ? a : b).dataset.nodeRef);
  await depth.locator('button[title="Zoom in"]').click();
  const target = await panTo(page, bottom, 'DEPTH');
  await target.scrollIntoViewIfNeeded();
  const before = await camera(page, 'DEPTH');
  const behavior = await camera(page);
  await target.click();
  await selected(page, bottom, 'DEPTH');
  await settle(page);
  assert.equal(await camera(page, 'DEPTH'), before);
  assert.equal(await camera(page), behavior);
}));

test('screen-lens.camera.inspect: Prod static Product view stays mounted during node inspection', async () => withPage(async (page) => {
  await open(page, '/vexboard/lens.html?subject=vexlife-prod&screen=screen.vexlife-workspace&element=element.vexlife-workspace.companion.vision');
  const frame = page.locator('.current-product-view .product-view-frame');
  await frame.waitFor();
  const mounted = await frame.elementHandle();
  const behavior = graph(page);
  const bottom = await behavior.locator('.lnode').evaluateAll((nodes) => nodes.reduce((a, b) => a.offsetTop >= b.offsetTop ? a : b).dataset.nodeRef);
  await behavior.locator('button[title="Zoom in"]').click();
  const target = await panTo(page, bottom);
  const before = await camera(page);
  await target.click();
  await selected(page, bottom);
  await settle(page);
  assert.equal(await camera(page), before);
  assert.ok(await mounted.evaluate((node) => node.isConnected), 'selection does not replace the mounted Product iframe');
}));

test('screen-lens.camera.layout-change: actual split → stacked transition refits, not ordinary rendering', async () => withPage(async (page) => {
  await open(page, android('main'));
  await graph(page).locator('button[title="Zoom in"]').click();
  const old = await camera(page);
  await page.setViewportSize({ width: 760, height: 900 });
  await page.waitForFunction(() => document.querySelector('main').dataset.pairLayout === 'stacked');
  await settle(page);
  assert.notEqual(await camera(page), old);
}));

test('screen-lens.camera.relationship-change: new pathway and build do not inherit unrelated pan', async () => withPage(async (page) => {
  await open(page, android('main'));
  await graph(page).locator('button[title="Zoom in"]').click();
  const old = await camera(page);
  // Show expression leaves the selected control's exact pathway.
  await page.getByRole('button', { name: 'Show expression', exact: true }).click();
  await page.locator('.current-phone [data-ref="element.debug-menu.body.dark-mode"]').first().click();
  await settle(page);
  assert.notEqual(await camera(page), old);
  await graph(page).locator('button[title="Zoom in"]').click();
  const main = await camera(page);
  await page.getByRole('group', { name: 'Build', exact: true }).getByRole('button', { name: /^Stable/ }).click();
  await page.waitForFunction(() => !new URL(location.href).searchParams.has('build'));
  await settle(page);
  assert.notEqual(await camera(page), main);
}));

async function inspector(page) {
  await page.getByRole('button', { name: 'Localization', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Localization' });
  await dialog.waitFor();
  return dialog;
}
async function verifyReady(page, subject, build) {
  const dialog = await inspector(page);
  const expected = JSON.parse(await readFile(path.join(root, 'projects/localization-architecture/inventory', `${subject.slug}.${build.buildRef}.localization.json`), 'utf8'));
  const summary = await dialog.locator('.localization-summary').textContent({ timeout: 10000 });
  assert.ok(summary.includes(`${expected.summary.sourceStringCount} · ${expected.summary.occurrenceCount}`), summary);
  assert.ok(await dialog.locator('#localization-preview-locale').count(), 'ready locale selector');
  await dialog.getByRole('button', { name: 'Close', exact: true }).click();
}
for (const subject of catalog.subjects.filter((row) => row.lens.builds.length)) {
  for (const build of subject.lens.builds) {
    test(`screen-lens.localization.bind: ${subject.slug}/${build.buildRef}`, async () => withPage(async (page) => {
      await open(page, `/vexboard/lens.html?subject=${subject.slug}&build=${build.buildRef}`);
      if (admitted.has(subject.slug)) await verifyReady(page, subject, build);
      else {
        const dialog = await inspector(page);
        assert.match(await dialog.textContent(), /isn't connected|not connected/i);
        assert.equal(await dialog.locator('.localization-summary').count(), 0);
      }
    }));
  }
}
test('screen-lens.localization.switch: Android → Prod Stable → Main → locale → exact location', async () => withPage(async (page) => {
  await open(page, android('main'));
  await verifyReady(page, catalog.subjects.find((row) => row.slug === 'vexlife-android'), { buildRef: 'main' });
  await page.locator('.project-btn').click();
  await page.getByRole('navigation', { name: 'Projects' }).getByRole('link', { name: /VexLife Prod/ }).click();
  await page.waitForURL(/subject=vexlife-prod/);
  await page.locator('main[data-pair-layout]').waitFor();
  const prod = catalog.subjects.find((row) => row.slug === 'vexlife-prod');
  await verifyReady(page, prod, { buildRef: 'stable' });
  await page.getByRole('group', { name: 'Build', exact: true }).getByRole('button', { name: /^Main/ }).click();
  await page.waitForURL(/build=main/);
  const dialog = await inspector(page);
  await dialog.locator('#localization-search').fill('workspace.button.voice-input-start');
  await dialog.locator('[data-source-string-ref="vexlife-prod:workspace.button.voice-input-start"]').click();
  await dialog.locator('#localization-preview-locale').selectOption('es');
  await settle(page);
  assert.match(await dialog.locator('.localization-detail').textContent(), /Iniciar dictado local/);
  assert.ok(await dialog.locator('.localization-occurrence').count(), 'exact Product element location survives locale selection');
}));
