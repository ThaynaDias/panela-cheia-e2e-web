import { test, expect } from '@playwright/test';

test('deve exibir o cardapio ao abrir o site', async ({page}) => {
    await page.goto('/');

    await expect(page.getByTestId('product-list')).toBeVisible();
    await expect(page.getByTestId('product-card-1')).toContainText('Baião de dois')
})

test('deve exibir buscar produto no cardapio', async ({page}) => {
    await page.goto('/');

    // ações: sem expect
    await page.getByTestId('search-input').fill('Tapioca');
    await page.getByTestId('search-button').click();

    // verificações
    await expect(page.getByTestId('search-summary')).toContainText('Tapioca');
    await expect(page.getByTestId('product-card-6')).toContainText('Tapioca de carne de sol');
    await expect(page.getByTestId('product-card-1')).toBeHidden();
})