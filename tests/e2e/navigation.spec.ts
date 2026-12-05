import { test, expect } from '@fixtures/baseFixtures';

test.describe('Playwright Documentation Navigation @smoke', () => {
  test('should load home page and navigate to installation guide', async ({ homePage, page }) => {
    await expect(page).toHaveTitle(/Playwright/);
    await expect(homePage.getStartedLink).toBeVisible();

    await homePage.clickGetStarted();

    await expect(page).toHaveURL(/.*docs\/intro/);
    await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
  });

  test('should open documentation search modal and accept query', async ({ homePage }) => {
    await homePage.searchDocs('fixtures');

    await expect(homePage.searchInput).toHaveValue('fixtures');
  });
});
