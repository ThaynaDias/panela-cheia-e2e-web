import { test, expect } from '@playwright/test';

test.describe('Carrinho', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('deve adicionar um prato ao carrinho', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click();

    await expect(page.getByTestId('cart-count')).toHaveText('1');
    await expect(page.getByTestId('toast')).toContainText('Baião de dois adicionado ao carrinho');

    await page.getByTestId('nav-cart').click();

    await expect(page.getByTestId('cart-item-1')).toContainText('Baião de dois');
    await expect(page.getByTestId('summary-subtotal')).toHaveText('R$ 32,90');
  });

  test('deve exibir erro ao aplicar cupom inválido', async ({ page }) => {
    await page.getByTestId('add-to-cart-1').click();

    await expect(page.getByTestId('cart-count')).toHaveText('1');
    await expect(page.getByTestId('toast')).toContainText('Baião de dois adicionado ao carrinho');

    await page.getByTestId('nav-cart').click();

    await page.getByTestId('coupon-input').fill('XPTO123');
    await page.getByTestId('apply-coupon').click();
    await expect(page.getByTestId('coupon-message')).toContainText('Cupom inválido');
  });

test('deve bloquear o checkout quando o pedido está abaixo do mínimo', async ({ page }) => {
  await page.getByTestId('add-to-cart-14').click();
  await page.getByTestId('nav-cart').click();

  await expect(page.getByTestId('summary-subtotal')).toHaveText('R$ 4,00');
  await expect(page.getByTestId('min-order-warning')).toContainText('Faltam R$ 16,00');
  await expect(page.getByTestId('checkout-button')).toBeDisabled();
  });
});