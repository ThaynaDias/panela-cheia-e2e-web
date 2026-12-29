import {test, expect } from "../../fixtures/fixtures";

test.describe("Menu", () => {

  test.beforeEach(async ({ menuPage }) => {
    await menuPage.goto();
  });

  test("deve exibir o cardapio ao abrir o site", async ({ menuPage }) => {
    await expect(menuPage.productList).toBeVisible();
    await expect(menuPage.productCard(1)).toContainText( "Baião de dois");
  });

  test("deve exibir buscar produto no cardapio", async ({ menuPage }) => {
    // ações: sem expect
    await menuPage.searchInput.fill("Tapioca");
    await menuPage.searchButton.click();

    // verificações
    await expect(menuPage.searchSummary).toContainText("Tapioca");
    await expect(menuPage.productCard(6)).toContainText(
      "Tapioca de carne de sol",
    );
    await expect(menuPage.productCard(1)).toBeHidden();
  });
  

});
