import { test, expect } from '@playwright/test';
import { TestConfig } from '../test.config';
import { Login } from '../pages/Loginpage';
import { WishList } from '../pages/WishList';

test('TC_WL_002 - Validate adding a product to Wish List from Related Products section', async ({ page }) => {
    const config = new TestConfig();
    const login = new Login(page);
    const wishList = new WishList(page);
    const productName = 'iMac';

    // Step 1: Open the Application URL and login
    await page.goto(config.appurl);
    await login.login(config.email, config.password);

    // Step 2: Enter product name into the Search text box
    await wishList.searchProduct(productName);

    // Step 3: Click on the button having search icon
    await wishList.clickSearchIcon();
    await page.waitForSelector(`a:has-text("${productName}")`);

    // Step 4: Click on the Product displayed in the Search results
    await wishList.clickProductFromSearch(productName);
    await page.waitForSelector('#content');

    // Step 5: Click on 'Add to Wish List' option on a product from Related Products section
    await wishList.addProductToWishListFromRelated(0);

    // Validate ER-1: Success message should be displayed
    const successMessage = await wishList.getSuccessMessage();
    expect(successMessage).toContain('Success: You have added');
    expect(successMessage).toContain('to your wish list!');

    // Step 5b: Click on the 'wish list!' link in the displayed success message
    await Promise.all([
        page.waitForNavigation(),
        wishList.clickWishListLink()
    ]);

    // Validate ER-2: Product should be successfully displayed in the 'My Wish List' page
    const wishListTitle = await wishList.getWishListPageTitle();
    expect(wishListTitle).toContain('My Wish List');

    const isProductInWishList = await wishList.isProductInWishList(productName);
    expect(isProductInWishList).toBeTruthy();

});

test('TC_WL_003 - Validate adding a product to Wish List from Featured section on Home page', async ({ page }) => {
    const config = new TestConfig();
    const login = new Login(page);
    const wishList = new WishList(page);

    // Step 1: Open the Application URL and login
    await page.goto(config.appurl);
    await login.login(config.email, config.password);

    // Step 2: Click on the Store logo to navigate to Home page
        await wishList.navigateToHome(config.appurl);
    await page.waitForLoadState('networkidle');

    // Validate ER-1: User should be on Home page
        const pageTitle = await page.title();

    // Step 3: Scroll down to the Featured section
    await wishList.scrollToFeaturedSection();
    await page.waitForTimeout(500);

    // Step 4: Get the name of the featured product before adding to wish list
    const featuredProductName = await wishList.getFeaturedProductName(0);
    console.log('Featured product name:', featuredProductName);

    // Step 5: Click on 'Add to Wish List' option on a product from Featured section
    await wishList.addProductToWishListFromFeatured(0);

    // Validate ER-2: Success message should be displayed
    const successMessage = await wishList.getSuccessMessage();
    console.log('Success message:', successMessage);
    expect(successMessage).toContain('Success: You have added');
    expect(successMessage).toContain('to your wish list!');

    // Step 6: Click on the 'wish list!' link in the displayed success message
    await Promise.all([
        page.waitForNavigation(),
        wishList.clickWishListLink()
    ]);

    // Validate ER-3: Product should be successfully displayed in the 'My Wish List' page
    const wishListTitle = await wishList.getWishListPageTitle();
    expect(wishListTitle).toContain('My Wish List');

    const isProductInWishList = await wishList.isProductInWishList(featuredProductName);
    expect(isProductInWishList).toBeTruthy();

});
