import { Page, Locator } from '@playwright/test';

export class LoginPage {
    readonly page: Page
    readonly emailInput: Locator
    readonly passwordInput: Locator
    readonly loginButton: Locator
    readonly loginError: Locator
    readonly emailError: Locator
    readonly passwordError: Locator
    readonly userGreeting: Locator;
    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByTestId('email-input');
        this.passwordInput = page.getByTestId('password-input');
        this.loginButton = page.getByTestId('login-button');
        this.loginError = page.getByTestId('login-error');
        this.emailError = page.getByTestId('email-error');
        this.passwordError = page.getByTestId('password-error');
        this.userGreeting = page.getByTestId('user-greeting');
    }

    async goto() {
        await this.page.goto('/login');
    }

    async login(email: string, password: string) {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

   userGreetingWithText(text: string) {
        return this.userGreeting.filter({ hasText: text });
    }
}