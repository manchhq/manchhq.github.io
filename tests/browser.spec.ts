import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [375, 1440]) {
  for (const route of ['', 'manch/', 'katha/', 'kathputli/', 'libraries/']) {
    test(`${route || 'home'} is accessible at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      const response = await page.goto(`/website/${route}`);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBe(true);
      await page.keyboard.press('Tab');
      await expect(
        page.getByRole('link', { name: 'Skip to content' }),
      ).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(results.violations).toEqual([]);
      expect(errors).toEqual([]);
      await page.screenshot({
        path: `test-results/${route.replace('/', '') || 'home'}-${width}.png`,
        fullPage: true,
      });
    });
  }
}

test('navigation, reduced motion, and project entry points work', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/website/');
  await page.getByRole('link', { name: 'Explore the ecosystem' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await page.getByRole('link', { name: 'Explore Katha' }).click();
  await expect(page).toHaveURL(/\/website\/katha\/$/);
  await page
    .getByRole('link', { name: 'Get started', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/#get-started$/);
  await page.getByRole('link', { name: 'Libraries', exact: true }).click();
  await expect(page).toHaveURL(/\/website\/libraries\/$/);
});
