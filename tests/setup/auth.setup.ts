import { test as setup, expect } from "../../fixtures/fixtures";
setup.describe('Setup', () => {
  setup('autenticar usuário', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login('cliente@panelacheia.com', 'Senha@123');
    await expect(page).toHaveURL('/');
    await expect(loginPage.userGreetingWithText('Olá, Cliente')).toBeVisible();
    await page.context().storageState({ path: 'playwright/.auth/usuario.json' });
    });
  });
