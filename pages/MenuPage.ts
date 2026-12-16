import {Page, Locator} from "@playwright/test";

export class MenuPage {
    readonly page : Page;
    readonly productList: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchSummary: Locator;
    readonly cartCount: Locator;
    readonly toastMessage: Locator;
    readonly navCartButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productList = page.getByTestId('product-list');
        this.searchInput = page.getByTestId('search-input');
        this.searchButton = page.getByTestId('search-button');
        this.searchSummary = page.getByTestId('search-summary');
        this.cartCount = page.getByTestId('cart-count');
        this.toastMessage = page.getByTestId('toast');
        this.navCartButton = page.getByTestId('nav-cart');
    }

    async goto() {
        await this.page.goto('/');
    }       

    productCard(id: number) {
        return this.page.getByTestId(`product-card-${id}`);
    }

    addToCartButton(id: number) {
        return this.page.getByTestId(`add-to-cart-${id}`);
    }

    async goToCart() {
        await this.navCartButton.click();
    }

    async addProductToCart(id: number) {
        await this.addToCartButton(id).click();
    }   

    toastWithText(text: string) {
    return this.toastMessage.filter({ hasText: text });
  }
}