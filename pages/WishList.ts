import { Page, Locator } from '@playwright/test';

export class WishList {

    private readonly page: Page;
    private readonly searchBox: Locator;
    private readonly searchIcon: Locator;
    private readonly addToWishListButton: Locator;
    private readonly successMessage: Locator;
    private readonly wishListLink: Locator;
    private readonly wishListHeader: Locator;

    constructor(page: Page) {
        this.page = page;
        this.searchBox = page.getByPlaceholder('Search');
        this.searchIcon = page.locator('.input-group-btn');
        this.addToWishListButton = page.locator('button[data-original-title="Add to Wish List"]').first();
        this.successMessage = page.locator('.alert-success');
        this.wishListLink = page.locator('.alert-success a:has-text("wish list")');
        this.wishListHeader = page.getByTitle('Wish List');
    }

    async searchProduct(productName: string) {
        await this.searchBox.fill(productName);
    }

    async clickSearchIcon() {
        await this.searchIcon.click();
    }

    async clickProductFromSearch(productName: string) {
        await this.page.click(`text=${productName}`);
    }

    async addProductToWishList() {
        await this.addToWishListButton.click();
    }

    async getSuccessMessage(): Promise<string | null> {
        // Wait for success message to appear before returning text
        try {
            await this.successMessage.waitFor({ state: 'visible', timeout: 5000 });
            return await this.successMessage.textContent();
        } catch (e) {
            return null;
        }
    }

    async clickWishListLink() {
        await this.wishListLink.click();
    }

    async getWishListPageTitle(): Promise<string> {
        // Try multiple selectors for the page title
        let title = await this.page.locator('#content h2').textContent();
        if (!title) {
            title = await this.page.locator('h1').textContent();
        }
        return title || '';
    }

    async isProductInWishList(productName: string): Promise<boolean> {
        if (!productName) return false;
        // Try scoped lookup inside content area first
        const contentLocator = this.page.locator(`#content a:has-text("${productName}")`).first();
        try {
            if (await contentLocator.count() > 0) {
                return await contentLocator.isVisible();
            }
        } catch (e) {
            // ignore
        }
        // Fallback to global text lookup
        const product = this.page.locator(`text=${productName}`).first();
        try {
            return await product.isVisible();
        } catch (e) {
            return false;
        }
    }

    async addProductToWishListFromRelated(relatedProductIndex: number = 0) {
        const relatedButtons = await this.page.$$('button[data-original-title="Add to Wish List"]');
        if (relatedButtons.length > relatedProductIndex) {
            await relatedButtons[relatedProductIndex].click();
        }
    }

    async navigateToHome(appUrl: string) {
        // Navigate to home page (equivalent to clicking store logo)
        await this.page.goto(appUrl);
        await this.page.waitForLoadState('networkidle');
    }

    async scrollToFeaturedSection() {
        // Scroll down to find the Featured section header
        const featuredHeading = this.page.locator('h3:has-text("Featured")').first();
        await featuredHeading.scrollIntoViewIfNeeded();
    }

    async addProductToWishListFromFeatured(productIndex: number = 0) {
        // Locate the Featured section container following the Featured heading
        const featuredHeading = this.page.locator('h3:has-text("Featured")').first();
        // Use CSS sibling selector (:scope + div) to select the container following the heading
        const featuredContainer = featuredHeading.locator(':scope + div').first();
        const addToWishListButtons = featuredContainer.locator('button[data-original-title="Add to Wish List"]');
        const count = await addToWishListButtons.count();
        if (count > productIndex) {
            await addToWishListButtons.nth(productIndex).click();
        }
    }

    async getFeaturedProductName(productIndex: number = 0): Promise<string> {
        // Get the name of the featured product that we're adding to wish list
        const featuredHeading = this.page.locator('h3:has-text("Featured")').first();
        // Use CSS sibling selector (:scope + div) to select the container following the heading
        const featuredContainer = featuredHeading.locator(':scope + div').first();
        const productNames = featuredContainer.locator('h4 a');
        const count = await productNames.count();
        if (count > productIndex) {
            return (await productNames.nth(productIndex).textContent())?.trim() || '';
        }
        return '';
    }

}
