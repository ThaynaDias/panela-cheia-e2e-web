import { test as base } from '@playwright/test';
import { MenuPage } from '../pages/MenuPage';
import { CartPage } from '../pages/CartPage';
import { LoginPage } from '../pages/LoginPage';

type MinhasFixtures = {
  menuPage: MenuPage;
  cartPage: CartPage;
  loginPage: LoginPage;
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
  }
});

export { expect } from '@playwright/test';