import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MantraPDF.in E2E & Accessibility', () => {
  test('homepage renders and passes axe-core in Prabhat and Sandhya themes', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();

    const resultsLight = await new AxeBuilder({ page: page as never }).analyze();
    expect(resultsLight.violations).toEqual([]);

    await page.click('#theme-toggle');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'sandhya');
    const resultsDark = await new AxeBuilder({ page: page as never }).analyze();
    expect(resultsDark.violations).toEqual([]);
  });

  test('Ganpati Atharvashirsha 4-lang switcher & Avartan Phalashruti loop work', async ({ page }) => {
    await page.goto('/ganpati-atharvashirsha');

    // All 4 languages present in DOM
    await expect(page.locator('.verse-lang[data-lang="hi"]').first()).toBeAttached();
    await expect(page.locator('.verse-lang[data-lang="mr"]').first()).toBeAttached();
    await expect(page.locator('.verse-lang[data-lang="hinglish"]').first()).toBeAttached();
    await expect(page.locator('.verse-lang[data-lang="en"]').first()).toBeAttached();

    // Switch to Hinglish
    await page.click('[data-set-lang="hinglish"]');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hinglish');

    // Select 11x Avartan mode -> Phalashruti dims on round 1
    await page.click('[data-avartan-target="11"]');
    const phalaCard = page.locator('[data-skip-intermediate="true"]').first();
    await expect(phalaCard).toHaveAttribute('data-phalashruti-state', 'dimmed');

    // Advance to round 11 -> Phalashruti unlocks
    const completeBtn = page.locator('#avartan-complete-btn');
    for (let i = 1; i < 11; i++) {
      await completeBtn.click();
    }
    await expect(phalaCard).toHaveAttribute('data-phalashruti-state', 'active-final');
  });

  test('Typst WASM renders live Devanagari SVG preview and compiles vector PDF', async ({ page }) => {
    await page.goto('/ganpati-atharvashirsha-pdf');
    const svg = page.locator('#pdf-svg-preview svg').first();
    await expect(svg).toBeVisible({ timeout: 30_000 });

    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.click('#pdf-download-btn'),
    ]);
    expect(download.suggestedFilename()).toContain('ganpati-atharvashirsha');

    const results = await new AxeBuilder({ page: page as never }).analyze();
    expect(results.violations).toEqual([]);
  });

  test('Mobile 320px viewport has zero horizontal overflow', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/ganpati-atharvashirsha');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth
    );
    expect(overflow).toBe(false);
  });
});
