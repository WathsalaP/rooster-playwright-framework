import { test, expect } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { testData } from '../utils/testData';

test.describe('Login Tests', () => {

  test('Verify user can login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login(
      testData.validUser.email,
      testData.validUser.password
    );

    expect(page.url()).toContain('/dashboard');
  });
});