import { test, expect } from '@playwright/test';

test('Realizar login', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "cliente@panelacheia.com", password: "Senha@123"}
  });
  const body = await response.json();
  expect(response.status()).toBe(200);
  expect(body).toHaveProperty('token');
});

test('Realizar login com credenciais inválidas', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "invalido@panelacheia.com", password: "Senha@123"}
  });
  const body = await response.json();
  expect(response.status()).toBe(401);
  expect(body.message).toBe('E-mail ou senha inválidos.');
});

test('Realizar login com usuário bloqueado', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "bloqueado@panelacheia.com", password: "Senha@123"}
  });
  const body = await response.json();
  expect(response.status()).toBe(403);
  expect(body.message).toBe('Usuário bloqueado. Fale com o suporte.');
});

test('Realizar login com campos vazios', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "", password: ""}
  });
  const body = await response.json();
  expect(response.status()).toBe(400);
  expect(body.message).toBe('Informe e-mail e senha.');
}); 

test('Realizar login com senha incorreta', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "cliente@panelacheia.com", password: "Senha@1234"}
  });
  const body = await response.json();
  expect(response.status()).toBe(401);
  expect(body.message).toBe('E-mail ou senha inválidos.');
}); 

test('Realizar login com senha bloqueada', async ({ request }) => {
  const response = await request.post('/auth/login', {
    data: {email: "bloqueado@panelacheia.com", password: "Senha@1233"}
  });
  const body = await response.json();
  expect(response.status()).toBe(401);
  expect(body.message).toBe('E-mail ou senha inválidos.');
});
