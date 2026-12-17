import { test as base } from '@playwright/test';
import { MenuPage } from '../pages/MenuPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { OrderPage } from '../pages/OrderPage';

type MinhasFixtures = {
  menuPage: MenuPage;
  cartPage: CartPage;
  loginPage: LoginPage;
  checkoutPage: CheckoutPage;
  orderPage: OrderPage;
};

export const test = base.extend<MinhasFixtures>({
  menuPage: async ({ page }, use) => {
    await use(new MenuPage(page));
  },
  cartPage: async ({ page }, use) => {
    await use(new CartPage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  orderPage: async ({ page }, use) => {
    await use(new OrderPage(page));
  }
});

export { expect } from '@playwright/test';