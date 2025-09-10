import { Before, BeforeAll, After, AfterAll, setDefaultTimeout, AfterStep } from "@cucumber/cucumber";
import { chromium, firefox, webkit, Browser, Page } from "@playwright/test";
import * as fs from 'fs';

setDefaultTimeout(60000);

let browser: Browser;

BeforeAll(async function () {
  console.log('🚀 Starting browser...');
  const browserName = process.env.BROWSER || 'chrome';
  const headless = process.env.HEADLESS !== 'false';

  switch (browserName) {
    case 'chrome':
      browser = await chromium.launch({ headless });
      break;
    case 'firefox':
      browser = await firefox.launch({ headless });
      break;
    case 'safari':
      browser = await webkit.launch({ headless });
      break;
    default:
      browser = await chromium.launch({ headless });
  }
  console.log(`✅ Browser ${browserName} started successfully`);
});

AfterAll(async function () {
  console.log('🔒 Closing browser...');
  if (browser) {
    await browser.close();
    console.log('✅ Browser closed');
  }
});

Before(async function () {
  console.log('📄 Creating new page...');
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1920, height: 1080 });
  this.page = page;
  console.log('✅ New page created');
});

AfterStep(async function (scenario) {
  // Take screenshot after each step and attach to Allure
  if (this.page) {
    try {
      const screenshot = await this.page.screenshot({ 
        fullPage: true,
        type: 'png'
      });
      
      // Save screenshot to file
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const screenshotPath = `screenshots/step-${timestamp}.png`;
      
      // Ensure screenshots directory exists
      if (!fs.existsSync('screenshots')) {
        fs.mkdirSync('screenshots', { recursive: true });
      }
      
      // Save screenshot to file
      fs.writeFileSync(screenshotPath, screenshot);
      
      // Attach screenshot to Allure report using the step context
      if (this.attach) {
        await this.attach(screenshot, 'image/png');
      }
      
      console.log(`📸 Screenshot captured and attached: ${screenshotPath}`);
    } catch (error) {
      console.log('⚠️ Failed to capture screenshot:', error);
    }
  }
});

After(async function () {
  console.log('📄 Closing page...');
  if (this.page) {
    await this.page.close();
    console.log('✅ Page closed');
  }
});
