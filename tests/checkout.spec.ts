import { test, expect } from "../fixtures/fixtures";

test.describe("Checkout", () => {
  test.beforeEach(async ({ menuPage }) => {
    await menuPage.goto();
  });

  test("deve redirecionar para o login e finalizar o pedido", async ({
    checkoutPage,
    loginPage,
    menuPage,
    page,
    cartPage,
    orderPage,
  }) => {
    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(
      menuPage.toastWithText("Baião de dois adicionado ao carrinho"),
    ).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(page).toHaveURL(/\/login\?redirect=/);

    await loginPage.login("cliente@panelacheia.com", "Senha@123");

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: "01001000",
      street: "Rua Augusta",
      number: "100",
      complement: "Apto 101",
      neighborhood: "São Paulo",
      city: "São Paulo",
    });

    await checkoutPage.selectPaymentMethod("cartao");

    await checkoutPage.submitOrder();

    await expect(checkoutPage.orderConfirmationMessage).toContainText(
      "Pedido confirmado!",
    );

    await expect(orderPage.orderPayment).toContainText("Cartão");
  });

  test("deve finalizar o pedido já logada", async ({
    checkoutPage,
    loginPage,
    menuPage,
    page,
    cartPage,
    orderPage,
  }) => {
    await loginPage.goto();
    await loginPage.login("cliente@panelacheia.com", "Senha@123");
    await expect(loginPage.userGreetingWithText("Olá, Cliente")).toBeVisible(); // depois do login

    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(
      menuPage.toastWithText("Baião de dois adicionado ao carrinho"),
    ).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: "01001000",
      street: "Rua Augusta",
      number: "100",
      complement: "Apto 101",
      neighborhood: "São Paulo",
      city: "São Paulo",
    });

    await checkoutPage.selectPaymentMethod("cartao");

    await checkoutPage.submitOrder();

    await expect(checkoutPage.orderConfirmationMessage).toContainText(
      "Pedido confirmado!",
    );

    await expect(orderPage.orderPayment).toContainText("Cartão");
  });
});
