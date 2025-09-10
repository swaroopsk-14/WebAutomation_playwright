import { Page } from "@playwright/test";
import * as fs from 'fs';

export class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigateTo(url: string) {
    await this.page.goto(url);
    await this.captureScreenshot(`Navigate to ${url}`);
  }

  async getTitle() {
    return await this.page.title();
  }

  async waitForLoad() {
    await this.page.waitForLoadState();
  }

  /**
   * Capture screenshot and save to file
   * @param description - Description of the action being captured
   */
  async captureScreenshot(description: string) {
    try {
      const screenshot = await this.page.screenshot({ 
        fullPage: true,
        type: 'png'
      });
      
      // Create screenshots directory if it doesn't exist
      if (!fs.existsSync('screenshots')) {
        fs.mkdirSync('screenshots', { recursive: true });
      }
      
      // Save screenshot to file
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = description.replace(/[^a-zA-Z0-9]/g, '-').toLowerCase();
      const screenshotPath = `screenshots/${filename}-${timestamp}.png`;
      
      fs.writeFileSync(screenshotPath, screenshot);
      console.log(`📸 Screenshot captured: ${screenshotPath}`);
      
      // Note: Screenshot attachment to Allure will be handled by AfterStep hook
    } catch (error) {
      console.log(`⚠️ Failed to capture screenshot for ${description}:`, error);
    }
  }

  /**
   * Click element with screenshot capture
   * @param selector - Element selector
   * @param description - Description for screenshot
   */
  async clickWithScreenshot(selector: string, description: string) {
    await this.page.click(selector);
    await this.captureScreenshot(`Click: ${description}`);
  }

  /**
   * Fill input with screenshot capture
   * @param selector - Element selector
   * @param text - Text to fill
   * @param description - Description for screenshot
   */
  async fillWithScreenshot(selector: string, text: string, description: string) {
    await this.page.fill(selector, text);
    await this.captureScreenshot(`Fill: ${description}`);
  }
}
