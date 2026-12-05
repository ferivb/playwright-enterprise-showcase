import { test as base, expect } from '@playwright/test';
import { PlaywrightHomePage } from '@pages/PlaywrightHomePage';

type EnterpriseFixtures = {
  homePage: PlaywrightHomePage;
};

export const test = base.extend<EnterpriseFixtures>({
  homePage: async ({ page }, use) => {
    const homePage = new PlaywrightHomePage(page);
    await homePage.navigate();
    await use(homePage);
  },
});

export { expect };
