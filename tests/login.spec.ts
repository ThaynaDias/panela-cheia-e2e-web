import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('deve fazer login com usuário válido', async ({ page }) => {
    await loginPage.login('cliente@panelacheia.com', 'Senha@123');

    await expect(page).toHaveURL('/');
    await expect(page.getByTestId('user-greeting')).toHaveText('Olá, Cliente');
  });

  test('não deve fazer login com senha incorreta', async ({ page }) => {
    await loginPage.login('cliente@panelacheia.com', 'SenhaErrada');

    await expect(loginPage.loginError).toHaveText('E-mail ou senha inválidos.');
    await expect(page.getByTestId('user-greeting')).toBeHidden();
  });

  test('não deve fazer login com usuário bloqueado', async ({ page }) => {
    await loginPage.login('bloqueado@panelacheia.com', 'Senha@123');

    await expect(loginPage.loginError).toHaveText('Usuário bloqueado. Fale com o suporte.');
    await expect(page.getByTestId('user-greeting')).toBeHidden();
  });

  test('deve exibir erros ao enviar campos vazios', async () => {
    await loginPage.loginButton.click();

    await expect(loginPage.emailError).toHaveText('Informe o e-mail.');
    await expect(loginPage.passwordError).toHaveText('Informe a senha.');
  });
});