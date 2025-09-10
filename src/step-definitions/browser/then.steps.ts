import { Then } from "@cucumber/cucumber";
import { EcommercePage } from "../../pages/ecommerce.page";
import { GoogleSearchPage } from "../../pages/google-search.page";
import { TestingWebsitePage } from "../../pages/testing-website.page";
import { BasePage } from "../../pages/base.page";

Then("I should be logged in successfully", async function () {
  console.log("Then step - login success");
});

Then("I should see search results for {string}", async function (searchTerm: string) {
  const googlePage = new GoogleSearchPage(this.page);
  await googlePage.verifySearchResults(searchTerm);
});

Then("the results should contain relevant content", async function () {
  const googlePage = new GoogleSearchPage(this.page);
  await googlePage.verifyRelevantContent();
});

Then("I should see a login success message", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyLoginSuccess();
});

Then("option {string} should be selected", async function (option: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyDropdownSelection(option);
});

Then("both checkboxes should be checked", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyCheckboxesChecked();
});

Then("I should see the loaded content {string}", async function (expectedText: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyLoadedContent(expectedText);
});

Then("the file should be uploaded successfully", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyFileUploadSuccess();
});

Then("I should handle the alert successfully", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyAlertHandled();
});

Then("the hover caption should be displayed", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyHoverCaption();
});

Then("I should see the result {string}", async function (expectedResult: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyKeyPressResult(expectedResult);
});

Then("a new window should open with text {string}", async function (expectedText: string) {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyNewWindowText(expectedText, this.newPage);
});

Then("the iframe should contain the entered text", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.verifyIframeContent();
});

// E-commerce specific steps
Then("I should see my account dashboard", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyAccountDashboard();
});

Then("the results should contain relevant products", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyProductSearchResults();
});

Then("the product should be added to my cart", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyProductAddedToCart();
});

Then("the cart count should increase by 1", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyCartCountIncrease();
});

Then("I should see the navigation menu", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyNavigationMenu();
});

Then("I should see product categories", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyProductCategories();
});

Then("I should see registration success message", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.verifyRegistrationSuccess();
});
