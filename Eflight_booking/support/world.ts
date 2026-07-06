import { setWorldConstructor } from "@cucumber/cucumber";

export class CustomWorld {
  page: any;
  browser: any;
  context: any;
}

setWorldConstructor(CustomWorld);