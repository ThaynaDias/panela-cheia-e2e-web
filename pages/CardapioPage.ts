import {Page, Locator} from "@playwright/test";

export class CardapioPage {
    readonly page: Page;
    readonly addToCartButton: Locator;
    readonly cartCount: Locator;
    readonly toastMessage: Locator;
    readonly navCartButton: Locator;
    readonly cartItem: Locator;
    readonly summarySubtotal: Locator;
    readonly couponInput: Locator;
    readonly applyCouponButton: Locator;
    readonly couponMessage: Locator;
    readonly minOrderWarning: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addToCartButton = page.getByTestId('add-to-cart-1');
        this.cartCount = page.getByTestId('cart-count');
        this.toastMessage = page.getByTestId('toast');
        this.navCartButton = page.getByTestId('nav-cart');
        this.cartItem = page.getByTestId('cart-item-1');
        this.summarySubtotal = page.getByTestId('summary-subtotal');
        this.couponInput = page.getByTestId('coupon-input');
        this.applyCouponButton = page.getByTestId('apply-coupon');
        this.couponMessage = page.getByTestId('coupon-message');
        this.minOrderWarning = page.getByTestId('min-order-warning');
        this.checkoutButton = page.getByTestId('checkout-button');
    }

    async goto() {
        await this.page.goto('/');
    }
}