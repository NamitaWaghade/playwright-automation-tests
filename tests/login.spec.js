import { test, expect } from '@playwright/test';
test ('check login page title', async({page})=>{ await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle('Swag Labs');
});
test('check login button is visible', async({page})=> {await page.goto('https://www.saucedemo.com/');
   await expect(page.getByRole('button',{name:'Login'})). toBeVisible();
});