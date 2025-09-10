import { BasePage } from "./base.page";
import { Page } from "@playwright/test";

export class TestingWebsitePage extends BasePage {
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

  // Testing website specific methods
  async performLogin(username: string, password: string) {
    await this.clickElement('a[href="/login"]');
    await this.enterText('#username', username);
    await this.enterText('#password', password);
    await this.clickElement('button[type="submit"]');
  }

  async checkAllCheckboxes() {
    await this.clickElement('a[href="/checkboxes"]');
    await this.page.check('input[type="checkbox"]:nth-of-type(1)');
    await this.page.check('input[type="checkbox"]:nth-of-type(2)');
  }

  async uploadFile(filePath: string) {
    await this.clickElement('a[href="/upload"]');
    await this.page.setInputFiles('#file-upload', filePath);
    await this.clickElement('#file-submit');
  }

  async handleJSAlert() {
    await this.clickElement('a[href="/javascript_alerts"]');
    this.page.on('dialog', async dialog => {
      await dialog.accept();
    });
    await this.clickElement('button[onclick="jsAlert()"]');
  }

  async hoverOverImage() {
    await this.clickElement('a[href="/hovers"]');
    await this.page.hover('.figure:nth-of-type(1)');
  }

  async enterTextInIframe(text: string) {
    await this.clickElement('a[href="/frames"]');
    await this.clickElement('a[href="/iframe"]');
    const frame = this.page.frameLocator('#mce_0_ifr');
    await frame.locator('body').click();
    await frame.locator('body').fill(text);
  }

  // Navigation methods
  async navigateToLoginPage() {
    await this.clickElement('a[href="/login"]');
  }

  async navigateToDropdownPage() {
    await this.clickElement('a[href="/dropdown"]');
  }

  async navigateToCheckboxesPage() {
    await this.clickElement('a[href="/checkboxes"]');
  }

  async navigateToDynamicLoadingPage(pageNum: string) {
    try {
      await this.clickElement(`a[href="/dynamic_loading/${pageNum}"]`);
    } catch {
      await this.clickElement(`a[href*="dynamic_loading"][href*="${pageNum}"]`);
    }
  }

  async navigateToFileUploadPage() {
    await this.clickElement('a[href="/upload"]');
  }

  async navigateToJavaScriptAlertsPage() {
    await this.clickElement('a[href="/javascript_alerts"]');
  }

  async navigateToHoversPage() {
    await this.clickElement('a[href="/hovers"]');
  }

  async navigateToKeyPressesPage() {
    await this.clickElement('a[href="/key_presses"]');
  }

  async navigateToWindowsPage() {
    await this.clickElement('a[href="/windows"]');
  }

  async navigateToFramesPage() {
    try {
      await this.clickElement('a[href="/frames"]');
    } catch {
      await this.clickElement('a[href*="frame"]');
    }
  }

  async navigateToIframePage() {
    try {
      await this.clickElement('a[href="/iframe"]');
    } catch {
      await this.clickElement('a[href*="iframe"]');
    }
  }

  // Form interaction methods
  async enterUsername(username: string) {
    await this.enterText('#username', username);
  }

  async enterPassword(password: string) {
    await this.enterText('#password', password);
  }

  async clickLoginButton() {
    await this.clickElement('button[type="submit"]');
  }

  async selectDropdownOption(option: string) {
    await this.page.selectOption('#dropdown', option);
  }

  async checkFirstCheckbox() {
    await this.page.check('input[type="checkbox"]:nth-of-type(1)');
  }

  async checkSecondCheckbox() {
    await this.page.check('input[type="checkbox"]:nth-of-type(2)');
  }

  async clickStartButton() {
    await this.clickElement('button');
  }

  async uploadTestFile() {
    const fs = require('fs');
    fs.writeFileSync('test-file.txt', 'This is a test file for upload testing.');
    await this.page.setInputFiles('#file-upload', 'test-file.txt');
    await this.page.click('#file-submit');
  }

  async clickJSAlertButton() {
    this.page.on('dialog', async (dialog: any) => {
      await dialog.accept();
    });
    await this.page.click('button[onclick="jsAlert()"]');
  }

  async hoverOverFirstImage() {
    await this.page.hover('.figure:nth-of-type(1)');
  }

  async pressKey(key: string) {
    await this.page.click('#target');
    await this.page.keyboard.press(key);
  }

  async openNewWindow() {
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      this.page.click('a[href="/windows/new"]')
    ]);
    return newPage;
  }

  // Verification methods
  async verifyLoginSuccess() {
    const isVisible = await this.page.isVisible('.flash.success');
    if (!isVisible) {
      throw new Error('Login success message not found');
    }
  }

  async verifyDropdownSelection(option: string) {
    const selectedValue = await this.page.inputValue('#dropdown');
    if (selectedValue !== option) {
      throw new Error(`Expected option ${option} to be selected, but ${selectedValue} was selected`);
    }
  }

  async verifyCheckboxesChecked() {
    const checkbox1 = await this.page.isChecked('input[type="checkbox"]:nth-of-type(1)');
    const checkbox2 = await this.page.isChecked('input[type="checkbox"]:nth-of-type(2)');
    if (!checkbox1 || !checkbox2) {
      throw new Error('Both checkboxes should be checked');
    }
  }

  async verifyLoadedContent(expectedText: string) {
    await this.page.waitForSelector('#finish', { timeout: 10000 });
    const loadedText = await this.page.textContent('#finish');
    if (loadedText !== expectedText) {
      throw new Error(`Expected "${expectedText}" but got "${loadedText}"`);
    }
  }

  async verifyFileUploadSuccess() {
    const isVisible = await this.page.isVisible('#uploaded-files');
    if (!isVisible) {
      throw new Error('File upload success not confirmed');
    }
  }

  async verifyAlertHandled() {
    const result = await this.page.textContent('#result');
    if (!result?.includes('You successfully clicked an alert')) {
      throw new Error('Alert was not handled successfully');
    }
  }

  async verifyHoverCaption() {
    const isVisible = await this.page.isVisible('.figure:nth-of-type(1) .figcaption');
    if (!isVisible) {
      throw new Error('Hover caption not displayed');
    }
  }

  async verifyKeyPressResult(expectedResult: string) {
    const result = await this.page.textContent('#result');
    if (result !== expectedResult) {
      throw new Error(`Expected "${expectedResult}" but got "${result}"`);
    }
  }

  async verifyNewWindowText(expectedText: string, newPage?: any) {
    if (newPage) {
      await newPage.waitForLoadState();
      const text = await newPage.textContent('h3');
      if (text !== expectedText) {
        throw new Error(`Expected "${expectedText}" but got "${text}"`);
      }
      await newPage.close();
    } else {
      throw new Error('New page was not opened');
    }
  }

  async verifyIframeContent() {
    const frame = this.page.frameLocator('#mce_0_ifr');
    const content = await frame.locator('body').textContent();
    if (!content?.includes('Testing iframe content!')) {
      throw new Error('Iframe does not contain the expected text');
    }
  }
}
