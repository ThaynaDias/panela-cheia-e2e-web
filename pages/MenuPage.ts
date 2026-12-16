import {Page, Locator} from "@playwright/test";

export class MenuPage {
    readonly page : Page;
    readonly productList: Locator;
    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly searchSummary: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productList = page.getByTestId('product-list');
        this.searchInput = page.getByTestId('search-input');
        this.searchButton = page.getByTestId('search-button');
        this.searchSummary = page.getByTestId('search-summary');
    }

    async goto() {
        await this.page.goto('/');
    }       

    productCard(id: number) {
        return this.page.getByTestId(`product-card-${id}`);
    }
}