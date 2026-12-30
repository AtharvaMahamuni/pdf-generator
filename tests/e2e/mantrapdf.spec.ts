import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MantraPDF.in Multilingual, Sacred UI & Mobile E2E', () => {
  test('homepage renders across Prabhat & Sandhya with 3 indexable hreflang alternates (no hi-Latn)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="hi-Latn"]')).toHaveCount(0);

    const totalRows = await page.locator('.pothi-list .pothi-row').count();
    expect(totalRows).toBeGreaterThan(0);
    const deityFilter = page.locator('#topic-filters button[data-filter-type="deity"]').first();
    await deityFilter.click();
    await expect(deityFilter).toHaveAttribute('aria-pressed', 'true');
    const visibleFiltered = await page.locator('.pothi-list .pothi-row:visible').count();
    expect(visibleFiltered).toBeGreaterThan(0);
    expect(visibleFiltered).toBeLessThanOrEqual(totalRows);
    await page.locator('#topic-filters button[data-filter-type="all"]').click();
    await expect(page.locator('.pothi-list .pothi-row:visible')).toHaveCount(totalRows);

    const resultsLight = await new AxeBuilder({ page: page as never }).analyze();
    expect(resultsLight.violations).toEqual([]);

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sandhya');
    const resultsDark = await new AxeBuilder({ page: page as never }).analyze();
    expect(resultsDark.violations).toEqual([]);
  });

  test('localized /hi/ and /mr/ Sri Suktam PDF routes render cleanly and root utilities are noindex', async ({
    page,
  }) => {
    await page.goto('/hi/sri-suktam-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hi');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/hi\/sri-suktam-pdf\/$/);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);

    await page.goto('/mr/sri-suktam-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'mr');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'mr');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /\/mr\/sri-suktam-pdf\/$/);
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toBeAttached();

    for (const noindexRoute of ['/about/', '/privacy/', '/guides/', '/booklet-builder/']) {
      await page.goto(noindexRoute);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
      await expect(page.locator('.site-locale-pills')).toHaveCount(0);
    }
  });

  test('Ganpati Atharvashirsha Avartan Phalashruti loop and live Typst SVG/PDF work', async ({ page }) => {
    await page.goto('/ganpati-atharvashirsha-pdf/');

    await page.click('[data-avartan-target="11"]');
    const phalaCard = page.locator('[data-skip-intermediate="true"]').first();
    await expect(phalaCard).toHaveAttribute('data-phalashruti-state', 'dimmed');

    const completeBtn = page.locator('#avartan-complete-btn');
    for (let i = 1; i < 11; i++) {
      await completeBtn.click();
    }
    await expect(phalaCard).toHaveAttribute('data-phalashruti-state', 'active-final');

    const svg = page.locator('#pdf-svg-preview svg').first();
    await expect(svg).toBeVisible({ timeout: 30_000 });
    await expect(page.locator('#pdf-page-indicator')).toContainText('Page 1 of');
    if (await page.locator('#pdf-page-next').isEnabled()) {
      await page.click('#pdf-page-next');
      await expect(page.locator('#pdf-page-indicator')).toContainText('Page 2 of');
    }
    await page.click('#pdf-zoom-inc');
    await expect(page.locator('#pdf-zoom-label')).toHaveText('120%');
    await page.click('#pdf-font-inc');
    await expect(page.locator('#pdf-font-label')).toHaveText('12.5pt');
    await page.click('#pdf-view-mode-btn');
    await expect(page.locator('#pdf-view-mode-btn')).toHaveAttribute('aria-pressed', 'true');
    const axeViewer = await new AxeBuilder({ page: page as never }).analyze();
    expect(axeViewer.violations).toEqual([]);

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('#pdf-download-btn'),
    ]);
    expect(download.suggestedFilename()).toContain('ganpati-atharvashirsha-pdf');
    const pdfPath = await download.path();
    expect(pdfPath).toBeTruthy();
    const pdfText = fs.readFileSync(pdfPath!).toString('latin1');
    expect(pdfText).toContain('/URI');
    expect(pdfText).toContain('ganpati-atharvashirsha-pdf');
  });

  test('Mobile 320px and 375px viewports have zero horizontal overflow', async ({ page }) => {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/sri-suktam-pdf/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
    }
  });
});
