import {Page, Locator} from "@playwright/test";
export class CartPage {
    readonly page: Page;
    readonly summarySubtotal: Locator;
    readonly couponInput: Locator;
    readonly applyCouponButton: Locator;
    readonly couponMessage: Locator;
    readonly minOrderWarning: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.summarySubtotal = page.getByTestId('summary-subtotal');
        this.couponInput = page.getByTestId('coupon-input');
        this.applyCouponButton = page.getByTestId('apply-coupon');
        this.couponMessage = page.getByTestId('coupon-message');
        this.minOrderWarning = page.getByTestId('min-order-warning');
        this.checkoutButton = page.getByTestId('checkout-button');
    }

    async goto() {
        await this.page.goto('/carrinho');
    }
    
    cartItem(id: number) {
        return this.page.getByTestId(`cart-item-${id}`);
    }
}      