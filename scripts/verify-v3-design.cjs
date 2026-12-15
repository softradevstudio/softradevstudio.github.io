const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = 'http://127.0.0.1:8765';
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const errors = [];
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(m.text());
    });
    page.on('pageerror', (e) => errors.push(e.message));
    for (const name of [
      'google35176f217aabf9b3.html',
      'google21991f772e9842ef.html',
    ]) {
      const res = await page.request.get(base + '/' + name);
      assert(res.ok());
      assert.deepEqual(await res.body(), fs.readFileSync('public/' + name));
    }
    await page.goto(base);
    const color = () =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement)
          .getPropertyValue('--studio-bg')
          .trim(),
      );
    assert.equal(await color(), '#080910');
    await page.getByRole('button', { name: 'Dark mode' }).click();
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'light',
    );
    await page.reload();
    await page.waitForFunction(
      () => document.documentElement.dataset.theme === 'light',
    );
    assert.equal(await color(), '#fafaf8');
    assert.equal(
      await page
        .locator('.flow img')
        .evaluate((el) => getComputedStyle(el).animationName),
      'none',
    );
    await page.locator('.flow img').evaluate((el) => el.decode());
    const crop = page.getByRole('button', { name: 'Square crop' });
    await crop.focus();
    await page.keyboard.press('Space');
    assert.equal(await crop.getAttribute('aria-pressed'), 'true');
    await page
      .locator('.study')
      .screenshot({ path: 'design-screenshots/crop.png' });
    await page.getByRole('button', { name: 'Web', exact: true }).click();
    assert(
      await page
        .locator('.stack')
        .getByText('GitHub Pages', { exact: true })
        .isVisible(),
    );
    await page
      .locator('.stack')
      .screenshot({ path: 'design-screenshots/web.png' });
    for (const route of ['/', '/apps/pixelprep/']) {
      await page.goto(base + route);
      const faq = page.locator('.answers details').first();
      await faq.locator('summary').focus();
      await page.keyboard.press('Enter');
      assert(await faq.locator('p').isVisible());
      await page.keyboard.press('Enter');
      assert(!(await faq.locator('p').isVisible()));
    }
    const slider = page.getByRole('slider',{name:'Adjust width'});
    await slider.focus();
    await page.keyboard.press('ArrowRight');
    assert.equal(await slider.inputValue(),'210');
    await page.locator('.features summary').nth(1).click();
    assert(await page.locator('.features p').nth(1).isVisible());
    await page
      .locator('#features')
      .screenshot({ path: 'design-screenshots/features.png' });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(base);
    assert.equal(
      await page
        .locator('.flow img')
        .evaluate((el) => getComputedStyle(el).animationName),
      'unfold',
    );
    for (const path of [
      '/apps/',
      '/contact/',
      '/about/',
      '/legal/',
      '/404.html',
    ])
      await page.goto(base + path);
    assert.deepEqual(errors, []);
    console.log(
      'PASS V3 ownership, themes, motion, artwork, FAQs, features, stack and console',
    );
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
