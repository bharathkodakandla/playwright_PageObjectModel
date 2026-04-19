import { test, expect } from '@playwright/test';
import { LoginPage } from '../../page/loginPage';

test('test', async ({ page }) => {

  const Login = new LoginPage(page);
  await Login.pageOpen();
  await Login.login('tomsmith','SuperSecretPassword!');

  // await page.goto('https://the-internet.herokuapp.com/login');
  // await page.getByRole('textbox', { name: 'Username' }).click();
  // await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  // await page.getByRole('textbox', { name: 'Password' }).click();
  // await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  // await page.getByRole('button', { name: ' Login' }).click();
  // await page.waitForURL('https://the-internet.herokuapp.com/secure');
});

test.only('logout',async({page})=>{
  const Login = new LoginPage(page);
  await Login.pageOpen();
  await Login.login('tomsmith','SuperSecretPassword!');
  await Login.logout();
});