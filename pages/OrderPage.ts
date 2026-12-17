import {Page, Locator} from "@playwright/test";

export class OrderPage {
    readonly page : Page;
    readonly orderPayment: Locator;

    constructor(page: Page) {
        this.page = page;
        this.orderPayment = page.getByTestId('order-payment');
    }

    async goto() {
        await this.page.goto('/1006');
    }
}