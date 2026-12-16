import { test, expect } from '@playwright/test';
import { CartPage } from '../pages/CartPage';
import { MenuPage } from '../pages/MenuPage';

test.describe('Carrinho', () => {
  let cartPage: CartPage;
  let menuPage: MenuPage;
  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    await cartPage.goto();

    menuPage = new MenuPage(page);      
    await menuPage.goto();
  });

  test('deve adicionar um prato ao carrinho', async ({ page }) => {
    await menuPage.addToCartButton(1).click();

    await expect(menuPage.cartCount).toHaveText('1');
    await expect(menuPage.toastMessage).toContainText('Baião de dois adicionado ao carrinho');

    await menuPage.navCartButton.click();

    await expect(cartPage.cartItem(1)).toContainText('Baião de dois');
    await expect(cartPage.summarySubtotal).toHaveText('R$ 32,90');
  });

  test('deve exibir erro ao aplicar cupom inválido', async ({ page }) => {
    await menuPage.addToCartButton(1).click();

    await expect(menuPage.cartCount).toHaveText('1');
    await expect(menuPage.toastMessage).toContainText('Baião de dois adicionado ao carrinho');

    await menuPage.navCartButton.click();

    await cartPage.couponInput.fill('XPTO123');
    await cartPage.applyCouponButton.click();
    await expect(cartPage.couponMessage).toContainText('Cupom inválido');
  });

test('deve bloquear o checkout quando o pedido está abaixo do mínimo', async ({ page }) => {
  await menuPage.addToCartButton(14).click();
  await menuPage.navCartButton.click();

  await expect(cartPage.summarySubtotal).toHaveText('R$ 4,00');
  await expect(cartPage.minOrderWarning).toContainText('Faltam R$ 16,00');
  await expect(cartPage.checkoutButton).toBeDisabled();
  });
});