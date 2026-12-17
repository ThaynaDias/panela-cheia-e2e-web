import {Page, Locator} from "@playwright/test";

export type Address = {
    cep: string;
    street: string;
    number: string;
    complement: string;
    neighborhood: string;
    city: string;
};    

export class CheckoutPage {
    readonly page : Page;
    readonly addressCep: Locator;
    readonly addressStreet: Locator;
    readonly addressNumber: Locator;
    readonly addressComplement: Locator;
    readonly addressNeighborhood: Locator;
    readonly addressCity: Locator;
    readonly paymentPix: Locator;
    readonly paymentCreditCard: Locator;
    readonly paymentCash: Locator;
    readonly submitOrderButton: Locator;
    readonly orderConfirmationMessage: Locator;
    readonly errorCepMessage: Locator;
    readonly errorStreetMessage: Locator;
    readonly errorNumberMessage: Locator;  
    readonly errorNeighborhoodMessage: Locator;
    readonly errorCityMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.addressCep = page.getByTestId('address-cep');
        this.addressStreet = page.getByTestId('address-street');
        this.addressNumber = page.getByTestId('address-number');
        this.addressComplement = page.getByTestId('address-complement');
        this.addressNeighborhood = page.getByTestId('address-neighborhood');
        this.addressCity = page.getByTestId('address-city');
        this.paymentPix = page.getByTestId('payment-pix');
        this.paymentCreditCard = page.getByTestId('payment-cartao');
        this.paymentCash = page.getByTestId('payment-dinheiro');
        this.submitOrderButton = page.getByTestId('place-order');
        this.orderConfirmationMessage = page.getByTestId('order-confirmed');
        this.errorCepMessage = page.getByTestId('error-cep');
        this.errorStreetMessage = page.getByTestId('error-street');
        this.errorNumberMessage = page.getByTestId('error-number');
        this.errorNeighborhoodMessage = page.getByTestId('error-neighborhood');
        this.errorCityMessage = page.getByTestId('error-city');
        
    }

    async goto() {
        await this.page.goto('/checkout');
    }

    async selectPaymentMethod(method: 'pix' | 'cartao' | 'dinheiro') {
        switch (method) {
            case 'pix':
                await this.paymentPix.check();
                break;
            case 'cartao':
                await this.paymentCreditCard.check();
                break;
            case 'dinheiro':
                await this.paymentCash.check();
                break;
        }
    }

    async submitOrder() {
        await this.submitOrderButton.click();
    }

    async fillAddress(address: Address) {
        await this.addressCep.fill(address.cep);
        await this.addressStreet.fill(address.street);
        await this.addressNumber.fill(address.number);
        await this.addressComplement.fill(address.complement);
        await this.addressNeighborhood.fill(address.neighborhood);
        await this.addressCity.fill(address.city);
    }


}