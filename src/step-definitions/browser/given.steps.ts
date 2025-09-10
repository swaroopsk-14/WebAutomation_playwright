import { Given } from "@cucumber/cucumber";
import { EcommercePage } from "../../pages/ecommerce.page";
import { GoogleSearchPage } from "../../pages/google-search.page";
import { TestingWebsitePage } from "../../pages/testing-website.page";
import { urls } from "../../config/urls.config";

Given("I am on the e-commerce website", async function () {
  const ecommercePage = new EcommercePage(this.page);
  await ecommercePage.navigateTo(urls.ecommerceUrl);
});

Given("I am on Google homepage", async function () {
  const googlePage = new GoogleSearchPage(this.page);
  await googlePage.navigateTo(urls.googleUrl);
});

Given("I am on the testing website homepage", async function () {
  const testingPage = new TestingWebsitePage(this.page);
  await testingPage.navigateTo("https://the-internet.herokuapp.com/");
});
