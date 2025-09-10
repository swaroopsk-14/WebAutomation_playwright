import { When } from "@cucumber/cucumber";
import { EcommercePage } from "../../pages/ecommerce.page";
import { GoogleSearchPage } from "../../pages/google-search.page";
import { TestingWebsitePage } from "../../pages/testing-website.page";
import { BasePage } from "../../pages/base.page";

When("I click on the login button", async function () {
  console.log("When step - login");
});

When("I enter {string} in the search box", async function (searchText: string) {
  const googlePage = new GoogleSearchPage(this.page);
  await googlePage.performSearch(searchText);
});

When("I click the search button", async function () {
  // This step is handled in the performSearch method above
  console.log("Search button click handled in performSearch method");
});

When("I navigate to the login page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToLoginPage();
});

When("I enter username {string}", async function (username: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.enterUsername(username);
});

When("I enter password {string}", async function (password: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.enterPassword(password);
});

When("I click the login button", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.clickLoginButton();
});

When("I navigate to the dropdown page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToDropdownPage();
});

When("I select option {string} from the dropdown", async function (option: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.selectDropdownOption(option);
});

When("I navigate to the checkboxes page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToCheckboxesPage();
});

When("I check the first checkbox", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.checkFirstCheckbox();
});

When("I check the second checkbox", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.checkSecondCheckbox();
});

When("I navigate to dynamic loading page {string}", async function (pageNum: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToDynamicLoadingPage(pageNum);
});

When("I click the start button", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.clickStartButton();
});

When("I navigate to the file upload page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToFileUploadPage();
});

When("I upload a test file", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.uploadTestFile();
});

When("I navigate to the JavaScript alerts page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToJavaScriptAlertsPage();
});

When("I click the JS Alert button", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.clickJSAlertButton();
});

When("I navigate to the hovers page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToHoversPage();
});

When("I hover over the first image", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.hoverOverFirstImage();
});

When("I navigate to the key presses page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToKeyPressesPage();
});

When("I press key {string}", async function (key: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.pressKey(key);
});

When("I navigate to the windows page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToWindowsPage();
});

When("I click to open a new window", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  this.newPage = await testingPage.openNewWindow();
});

When("I navigate to the frames page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToFramesPage();
});

When("I navigate to the iframe page", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateToIframePage();
});

When("I enter text {string} in the iframe", async function (text: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.enterTextInIframe(text);
});

// E-commerce specific steps
When("I enter valid username {string}", async function (username: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.enterUsername(username);
});

When("I enter valid password {string}", async function (password: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.enterPassword(password);
});

When("I click the submit button", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.clickSubmitButton();
});

When("I view product details for {string}", async function (productName: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.viewProductDetails(productName);
});

When("I click {string}", async function (buttonText: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.clickAddToCartButton();
});

When("I click on the menu button", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.clickMenuButton();
});

When("I click on {string}", async function (linkText: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.clickLink(linkText);
});

When("I navigate to registration page", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.navigateToRegistrationPage();
});

When("I enter {string} as name", async function (name: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.enterFirstName(name);
});

When("I enter {string} as email", async function (email: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.enterEmail(email);
});

When("I enter {string} as password", async function (password: string) {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.enterPassword(password);
});

When("I click register button", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.clickRegisterButton();
});
