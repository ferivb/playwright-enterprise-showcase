import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class PlaywrightHomePage extends BasePage {
  readonly getStartedLink: Locator;
  readonly docsNavLink: Locator;
  readonly searchButton: Locator;
  readonly searchInput: Locator;

  constructor(page: Page) {
    super(page);
    this.getStartedLink = page.getByRole('link', { name: 'Get started' });
    this.docsNavLink = page.getByRole('link', { name: 'Docs', exact: true });
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.searchInput = page.getByRole('searchbox', { name: 'Search' });
  }

  override async navigate(): Promise<void> {
    await super.navigate('/');
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedLink.click();
  }

  async searchDocs(query: string): Promise<void> {
    await expect(async () => {
      await this.searchButton.click();
      await expect(this.searchInput).toBeVisible({ timeout: 2000 });
    }).toPass();

    await this.searchInput.fill(query);
  }
}
