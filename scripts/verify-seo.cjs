const { chromium } = require('playwright');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 390, height: 900 },
    });
    const base = process.argv[2],
      fixture = process.argv[3] === 'fixture',
      origin = 'https://softradevstudio.github.io';
    const paths = [
      '/',
      '/about/',
      '/apps/',
      '/contact/',
      '/legal/',
      '/apps/pixelprep/',
      '/apps/pixelprep/privacy-policy/',
      '/apps/pixelprep/terms-of-service/',
      '/apps/pdfprep/',
      '/apps/pdfprep/privacy-policy/',
      '/apps/pdfprep/terms-of-service/',
      ...(fixture
        ? [
            '/apps/fixture-test/',
            '/apps/draft-test/',
            '/apps/fixture-test/privacy-policy/',
            '/apps/fixture-test/terms-of-service/',
          ]
        : []),
    ];
    const titles = new Set();
    for (const path of paths) {
      await page.goto(base + path);
      const title = await page.title();
      assert(title && !titles.has(title));
      titles.add(title);
      assert.equal(
        await page.locator('link[rel=canonical]').getAttribute('href'),
        origin + path,
      );
      assert.equal(
        await page.locator('meta[property="og:url"]').getAttribute('content'),
        origin + path,
      );
      assert(
        await page.locator('meta[name=description]').getAttribute('content'),
      );
      assert.equal(
        await page.locator('meta[property="og:image"]').getAttribute('content'),
        origin + '/social-card.png',
      );
      assert.equal(
        await page.locator('meta[name="twitter:card"]').getAttribute('content'),
        'summary_large_image',
      );
      const data = await page
        .locator('script[type="application/ld+json"]')
        .allTextContents();
      for (const raw of data) {
        const d = JSON.parse(raw);
        assert(!d.aggregateRating && !d.offers);
      }
      if (path === '/')
        assert.deepEqual(data.map((x) => JSON.parse(x)['@type']).sort(), [
          'Organization',
          'WebSite',
        ]);
      if (path === '/apps/pixelprep/')
        assert.equal(JSON.parse(data[0])['@type'], 'WebPage');
      if (path === '/apps/fixture-test/')
        assert.equal(JSON.parse(data[0])['@type'], 'SoftwareApplication');
      console.log('PASS SEO', path);
    }
    const sitemap = await (
      await page.request.get(base + '/sitemap.xml')
    ).text();
    assert(
      await page.evaluate((raw) => {
        const xml = new DOMParser().parseFromString(raw, 'application/xml');
        return (
          xml.documentElement.localName === 'urlset' &&
          xml.documentElement.namespaceURI ===
            'http://www.sitemaps.org/schemas/sitemap/0.9' &&
          !xml.querySelector('parsererror')
        );
      }, sitemap),
    );
    const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    assert.deepEqual(locs.sort(), paths.map((p) => origin + p).sort());
    const robots = await (await page.request.get(base + '/robots.txt')).text();
    assert(robots.includes(origin + '/sitemap.xml'));
    const img = await page.request.get(base + '/social-card.png');
    assert.equal(img.status(), 200);
    const bytes = await img.body();
    assert.equal(bytes.readUInt32BE(16), 1200);
    assert.equal(bytes.readUInt32BE(20), 630);
    if (bytes.length >= 500000)
      console.warn('Advisory social image budget exceeded:', bytes.length);
    const appAds = await page.request.get(base + '/app-ads.txt');
    assert.equal(appAds.status(), 200);
    assert.equal(await appAds.text(), 'google.com, pub-4281501385279944, DIRECT, f08c47fec0942fa0\n');
    await page.goto(base + '/404.html');
    assert(
      await page.getByRole('heading', { name: 'Page not found' }).isVisible(),
    );
    assert(
      (
        await page.locator('meta[name=robots]').getAttribute('content')
      ).includes('noindex'),
    );
    if (!fixture) {
      const c = await browser.newContext({
        viewport: { width: 390, height: 900 },
      });
      const p = await c.newPage();
      const external = [];
      p.on('request', (r) => {
        if (!r.url().startsWith(base) && !r.url().startsWith('data:'))
          external.push(r.url());
      });
      await p.goto(base + '/');
      await p.evaluate(() => document.fonts.ready);
      assert.deepEqual(external, []);
      await c.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
