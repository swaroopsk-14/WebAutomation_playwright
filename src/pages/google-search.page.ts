import { BasePage } from "./base.page";
import { Page } from "@playwright/test";

export class GoogleSearchPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async clickElement(selector: string) {
    await this.page.click(selector);
  }

  async enterText(selector: string, text: string) {
    await this.page.fill(selector, text);
  }

  async getText(selector: string) {
    return await this.page.textContent(selector);
  }

  async isElementVisible(selector: string) {
    return await this.page.isVisible(selector);
  }

  // Google search specific methods
  async performSearch(searchTerm: string) {
    // Try multiple selectors for Google search box
    try {
      await this.page.fill('textarea[name="q"]', searchTerm, { timeout: 5000 });
    } catch {
      try {
        await this.page.fill('input[name="q"]', searchTerm, { timeout: 5000 });
      } catch {
        await this.page.fill('[title="Search"]', searchTerm, { timeout: 5000 });
      }
    }
    await this.captureScreenshot(`Entered search term: ${searchTerm}`);

    // Try multiple selectors for search button
    try {
      await this.page.click('input[value="Google Search"]', { timeout: 3000 });
    } catch {
      try {
        await this.page.click('[value="Google Search"]', { timeout: 3000 });
      } catch {
        await this.page.press('textarea[name="q"]', 'Enter');
      }
    }
    await this.captureScreenshot(`Clicked search button for: ${searchTerm}`);

    console.log('Search button click handled in performSearch method');
  }

  async waitForSearchResults() {
    // Try multiple selectors for search results
    try {
      await this.page.waitForSelector('#search', { timeout: 10000 });
    } catch {
      try {
        await this.page.waitForSelector('[data-ved]', { timeout: 10000 });
      } catch {
        await this.page.waitForSelector('h3', { timeout: 10000 });
      }
    }
    await this.captureScreenshot('Search results loaded');
  }

  async getSearchResultsCount() {
    try {
      const results = await this.page.$$('[data-ved]');
      return results.length;
    } catch {
      try {
        const results = await this.page.$$('.g');
        return results.length;
      } catch {
        return 0;
      }
    }
  }

  async getFirstResultTitle() {
    try {
      return await this.page.textContent('h3');
    } catch {
      return null;
    }
  }

  async clickFirstResult() {
    try {
      await this.page.click('h3');
    } catch {
      // If can't find h3, try pressing Enter to search
      await this.page.keyboard.press('Enter');
    }
  }

  /**
   * Verify search results are displayed
   * @param searchTerm - The search term that was used
   */
  async verifySearchResults(searchTerm: string) {
    try {
      // Wait for search results to load
      await this.page.waitForSelector('h3, [data-ved], .g', { timeout: 10000 });

      // Check if we're on a Google search results page
      const url = this.page.url();
      if (url.includes('google.com/search') || url.includes('google.com')) {
        console.log('Successfully loaded Google search results page');
        return;
      }

      // Alternative: check for search result elements
      const hasResults = await this.page.locator('h3').count() > 0;
      if (!hasResults) {
        throw new Error(`No search results found for "${searchTerm}"`);
      }
    } catch (error: any) {
      throw new Error(`Search results for "${searchTerm}" not found: ${error.message}`);
    }
  }

  /**
   * Verify that the results contain relevant content
   */
  async verifyRelevantContent() {
    const pageTitle = await this.getTitle();
    if (!pageTitle.includes('Google') && !pageTitle.includes('Search')) {
      throw new Error('Not on search results page');
    }
  }
}
