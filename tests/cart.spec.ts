import { test, expect } from "@playwright/test";
import { CartPage } from "../pages/CartPage";
import { MenuPage } from "../pages/MenuPage";

test.describe("Carrinho", () => {
  let cartPage: CartPage;
  let menuPage: MenuPage;

  test.beforeEach(async ({ page }) => {
    cartPage = new CartPage(page);
    menuPage = new MenuPage(page);
    await menuPage.goto();
  });

  test("deve adicionar um prato ao carrinho", async () => {
    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(menuPage.toastWithText("Baião de dois adicionado ao carrinho")).toBeVisible();

    await menuPage.goToCart();

    await expect(cartPage.cartItem(1)).toContainText("Baião de dois");
    await expect(cartPage.summarySubtotal).toHaveText("R$ 32,90");
  });

  test("deve exibir erro ao aplicar cupom inválido", async () => {
    await menuPage.addProductToCart(1);
    await expect(menuPage.cartCount).toHaveText("1");
    await menuPage.goToCart();

    await cartPage.applyCoupon("XPTO123");
    await expect(cartPage.couponMessage).toContainText("Cupom inválido");
  });

  test("deve bloquear o checkout quando o pedido está abaixo do mínimo", async () => {
    await menuPage.addProductToCart(14);
    await menuPage.goToCart();

    await expect(cartPage.summarySubtotal).toHaveText("R$ 4,00");
    await expect(cartPage.minOrderWarning).toContainText("Faltam R$ 16,00");
    await expect(cartPage.checkoutButton).toBeDisabled();
  });

  test("deve exibir mensagem ao aplicar cupom válido", async () => {
    await menuPage.addProductToCart(1);
    await expect(menuPage.cartCount).toHaveText("1");
    await menuPage.goToCart();

    await cartPage.applyCoupon("PANELA10");
    await expect(cartPage.couponMessage).toContainText("Cupom PANELA10 aplicado: 10% de desconto nos itens.");
    await expect(cartPage.summaryDiscount).toContainText("R$ 3,29");
    await expect(cartPage.summaryTotal).toContainText("R$ 37,51");
  });

  test("deve remover o cupom", async () => {
    await menuPage.addProductToCart(1);
    await expect(menuPage.cartCount).toHaveText("1");
    await menuPage.goToCart();

    await cartPage.applyCoupon("PANELA10");
    await expect(cartPage.couponMessage).toContainText("Cupom PANELA10 aplicado");
    await cartPage.removeCouponButton.click();

    await expect(cartPage.couponInput).toBeVisible();
    await expect(cartPage.summaryTotal).toContainText("R$ 40,80");
  });
});