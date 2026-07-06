import {
  Before,
  After,
  setDefaultTimeout
} from "@cucumber/cucumber";

import { chromium } from "@playwright/test";

setDefaultTimeout(60000);

Before(async function () {

  this.browser = await chromium.launch({
    headless: false
  });

  this.context = await this.browser.newContext();

  this.page = await this.context.newPage();

});

After(async function (scenario) {

  if (scenario.result?.status === "FAILED") {

    await this.page.screenshot({
      path: `screenshots/failure-${Date.now()}.png`,
      fullPage: true
    });

    console.log("Screenshot captured");
  }

  await this.page.close();
  await this.context.close();
  await this.browser.close();
});