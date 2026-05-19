import { Page } from '@playwright/test';

import { loginLocators } from '../locators/loginLocators';

export class LoginPage {

  constructor(private page: Page) {}

  async navigateToLoginPage() {

    await this.page.goto(
      'https://qa.rooster-next-level.click/',
      {
        waitUntil: 'domcontentloaded',
        timeout: 60000,
      }
    );
  }

  async enterEmail(email: string) {

    await this.page
      .locator(loginLocators.emailInput)
      .fill(email);
  }

  async enterPassword(password: string) {

    await this.page
      .locator(loginLocators.passwordInput)
      .fill(password);
  }

  async clickSignIn() {

    await this.page
      .locator(loginLocators.signInButton)
      .click();
  }

  async login(email: string, password: string) {

  await this.enterEmail(email);

  await this.enterPassword(password);

  await Promise.all([

    this.page.waitForURL(
      '**/dashboard',
      {
        timeout: 15000,
      }
    ),

    this.clickSignIn(),
  ]);
}
}