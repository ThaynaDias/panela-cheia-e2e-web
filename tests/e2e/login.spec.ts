import {test, expect } from "../../fixtures/fixtures";

test.describe('Login', () => {
  test.use({ storageState: { cookies: [], origins: [] } });
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('deve fazer login com usuário válido', async ({ loginPage }) => {
    await loginPage.login('cliente@panelacheia.com', 'Senha@123');

    await expect(loginPage.page).toHaveURL('/');
    await expect(loginPage.userGreetingWithText('Olá, Cliente')).toBeVisible();
  });

  test('não deve fazer login com senha incorreta', async ({ loginPage }) => {
    await loginPage.login('cliente@panelacheia.com', 'SenhaErrada');

    await expect(loginPage.loginError).toHaveText('E-mail ou senha inválidos.');
    await expect(loginPage.userGreeting).toBeHidden();
  });

  test('não deve fazer login com usuário bloqueado', async ({ loginPage }) => {
    await loginPage.login('bloqueado@panelacheia.com', 'Senha@123');

    await expect(loginPage.loginError).toHaveText('Usuário bloqueado. Fale com o suporte.');
    await expect(loginPage.userGreeting).toBeHidden();
  });

  test('deve exibir erros ao enviar campos vazios', async ({ loginPage }) => {
    await loginPage.loginButton.click();

    await expect(loginPage.emailError).toHaveText('Informe o e-mail.');
    await expect(loginPage.passwordError).toHaveText('Informe a senha.');
  });
});