import { test, Page, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { AddProductToCart } from '../pages/AddToCartPage';

test("Verify Add Product to cart", async ({ page }) => {

    let cart = new AddProductToCart(page);
    let config = new TestConfig();
    await page.goto(config.appurl);

    await cart.enterProductName(config.productName);
    await cart.clickSearchIcon();
    let searchProductText = await cart.SearchedItemtext();
    expect(searchProductText).toContain("Search - Mac");

    await cart.clickAddToCartButton();
    let productAddedConfirmation = await cart.isProductAdded();
    console.log ("Message : "  +productAddedConfirmation);
    expect(productAddedConfirmation).toContain('Success: You have added MacBook to your shopping cart! ×');

    await cart.clickItemButton();
    await cart.clickViewCartButton();
    await cart.updateProductQuantity(config.productQuantity);
    await cart.clickUpdateIcon();
    let totalPrice = await cart.checkTotalPrice();
    expect(totalPrice).toContain(config.totalPrice);
    await page.waitForTimeout(5000);




});