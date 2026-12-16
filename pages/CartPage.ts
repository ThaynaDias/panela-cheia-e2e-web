import { Page, Locator } from "@playwright/test";
export class CartPage {
  readonly page: Page;
  readonly summarySubtotal: Locator;
  readonly couponInput: Locator;
  readonly couponMessage: Locator;
  readonly minOrderWarning: Locator;
  readonly checkoutButton: Locator;
  readonly removeCouponButton: Locator;
  readonly summaryDiscount: Locator;
  readonly summaryTotal: Locator;
  readonly applyCouponButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.summarySubtotal = page.getByTestId("summary-subtotal");
    this.couponInput = page.getByTestId("coupon-input");
    this.couponMessage = page.getByTestId("coupon-message");
    this.minOrderWarning = page.getByTestId("min-order-warning");
    this.checkoutButton = page.getByTestId("checkout-button");
    this.removeCouponButton = page.getByTestId("remove-coupon");
    this.summaryDiscount = page.getByTestId("summary-discount");
    this.summaryTotal = page.getByTestId("summary-total");
    this.applyCouponButton = page.getByTestId("apply-coupon");
  }

  async goto() {
    await this.page.goto("/carrinho");
  }

  cartItem(id: number) {
    return this.page.getByTestId(`cart-item-${id}`);
  }

  async applyCoupon(code: string) {
    await this.couponInput.fill(code);
    await this.applyCouponButton.click();
  }

  async messageCart(name: string) {
    await this.page.getByTestId("coupon-message").waitFor({ state: "visible" });
    return this.page.getByTestId("coupon-message").filter({ hasText: name });
  }

}
