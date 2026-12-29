import { test, expect } from "../../fixtures/fixtures";
import {
  usuairioCliente,
  enderecoValido,
  cepsInvalidos,
  messageErroCepInvalido,
  messageCarrinho,
} from "../../test-data/checkout.data";

test.describe("Checkout", () => {
  test.use({ storageState: { cookies: [], origins: [] } });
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

    await loginPage.login(usuairioCliente.email, usuairioCliente.senha);

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: enderecoValido.cep,
      street: enderecoValido.street,
      number: enderecoValido.number,
      complement: enderecoValido.complement,
      neighborhood: enderecoValido.neighborhood,
      city: enderecoValido.city,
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
    await loginPage.login(usuairioCliente.email, usuairioCliente.senha);
    await expect(loginPage.userGreetingWithText("Olá, Cliente")).toBeVisible(); // depois do login

    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(menuPage.toastWithText(messageCarrinho)).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: enderecoValido.cep,
      street: enderecoValido.street,
      number: enderecoValido.number,
      complement: enderecoValido.complement,
      neighborhood: enderecoValido.neighborhood,
      city: enderecoValido.city,
    });

    await checkoutPage.selectPaymentMethod("cartao");

    await checkoutPage.submitOrder();

    await expect(checkoutPage.orderConfirmationMessage).toContainText(
      "Pedido confirmado!",
    );

    await expect(orderPage.orderPayment).toContainText("Cartão");
  });

  test("deve exibir erro ao informar CEP com menos de 8 dígitos", async ({
    checkoutPage,
    loginPage,
    menuPage,
    page,
    cartPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(usuairioCliente.email, usuairioCliente.senha);
    await expect(loginPage.userGreetingWithText("Olá, Cliente")).toBeVisible(); // depois do login

    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(menuPage.toastWithText(messageCarrinho)).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: cepsInvalidos[0].cep,
      street: enderecoValido.street,
      number: enderecoValido.number,
      complement: enderecoValido.complement,
      neighborhood: enderecoValido.neighborhood,
      city: enderecoValido.city,
    });

    await checkoutPage.submitOrder();

    await expect(checkoutPage.errorCepMessage).toContainText(
      messageErroCepInvalido,
    );

    await expect(page).toHaveURL("/checkout");
  });

  test("deve exibir erro ao informar CEP com mais de 8 dígitos", async ({
    checkoutPage,
    loginPage,
    menuPage,
    page,
    cartPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(usuairioCliente.email, usuairioCliente.senha);
    await expect(loginPage.userGreetingWithText("Olá, Cliente")).toBeVisible(); // depois do login

    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(menuPage.toastWithText(messageCarrinho)).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: cepsInvalidos[1].cep,
      street: enderecoValido.street,
      number: enderecoValido.number,
      complement: enderecoValido.complement,
      neighborhood: enderecoValido.neighborhood,
      city: enderecoValido.city,
    });

    await checkoutPage.submitOrder();

    await expect(checkoutPage.errorCepMessage).toContainText(
      messageErroCepInvalido,
    );

    await expect(page).toHaveURL("/checkout");
  });

  test("deve aceitar CEP válido com hífen", async ({
    checkoutPage,
    loginPage,
    menuPage,
    cartPage,
    orderPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(usuairioCliente.email, usuairioCliente.senha);
    await expect(loginPage.userGreetingWithText("Olá, Cliente")).toBeVisible(); // depois do login

    await menuPage.addProductToCart(1);

    await expect(menuPage.cartCount).toHaveText("1");
    await expect(menuPage.toastWithText(messageCarrinho)).toBeVisible();

    await menuPage.goToCart();

    await cartPage.checkoutButton.click();

    await expect(checkoutPage.page).toHaveURL("/checkout");

    await checkoutPage.fillAddress({
      cep: enderecoValido.cep,
      street: enderecoValido.street,
      number: enderecoValido.number,
      complement: enderecoValido.complement,
      neighborhood: enderecoValido.neighborhood,
      city: enderecoValido.city,
    });
    await checkoutPage.selectPaymentMethod("pix");

    await checkoutPage.submitOrder();

    await expect(checkoutPage.orderConfirmationMessage).toContainText(
      "Pedido confirmado!",
    );

    await expect(orderPage.orderPayment).toContainText("Pix");
  });
});
