import { test, expect } from '@playwright/test';

const URL = 'https://www.saucedemo.com/';

test.describe('Login page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL);
  });

  test('check login page title', async ({ page }) => {
    await expect(page).toHaveTitle('Swag Labs');
  });

  test('check login button is visible', async ({ page }) => {
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test('valid user can log in', async ({ page }) => {
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('wrong password shows an error', async ({ page }) => {
    await page.fill('[data-test="username"]', 'standard_user');
    await page.fill('[data-test="password"]', 'wrong_password');
    await page.click('[data-test="login-button"]');
    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

  test('locked out user cannot log in', async ({ page }) => {
    await page.fill('[data-test="username"]', 'locked_out_user');
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page.locator('[data-test="error"]'))
      .toContainText('this user has been locked out');
  });

  test('empty username shows an error', async ({ page }) => {
    await page.fill('[data-test="password"]', 'secret_sauce');
    await page.click('[data-test="login-button"]');
    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username is required');
  });

});