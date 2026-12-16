import {Page, Locator} from "@playwright/test";
export class CartPage {
    readonly page: Page;
    readonly cartCount: Locator;
    readonly toastMessage: Locator;
    readonly navCartButton: Locator;
    readonly summarySubtotal: Locator;
    readonly couponInput: Locator;
    readonly applyCouponButton: Locator;
    readonly couponMessage: Locator;
    readonly minOrderWarning: Locator;
    readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartCount = page.getByTestId('cart-count');
        this.toastMessage = page.getByTestId('toast');
        this.navCartButton = page.getByTestId('nav-cart');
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
    
    cartItem(id: number) {
        return this.page.getByTestId(`cart-item-${id}`);
    }

    addToCartButton(id: number) {
        return this.page.getByTestId(`add-to-cart-${id}`);
    }
}      