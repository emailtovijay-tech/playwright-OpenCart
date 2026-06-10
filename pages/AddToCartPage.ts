import { Page, Locator } from '@playwright/test';

export class AddProductToCart {

    // Variables
    //private readonly page: Page;
    private readonly searchBox: Locator;
    private readonly searchIcon: Locator;
    private readonly searchedText: Locator;
    //  private readonly allsearchedProduct: Locator;
    // private readonly productName:Locator;
    private readonly btnAddtocart: Locator
    private readonly addtocartMsg: Locator;
    private readonly btnCart: Locator;
    private readonly btnViewCart: Locator;
    private readonly txtBoxQualitity: Locator;
    private readonly iconUpdate: Locator;
    private readonly productTotalPrice: Locator;


    // Locators
    constructor(page: Page) {

        this.searchBox = page.getByPlaceholder('Search')
        this.searchIcon = page.locator(".input-group-btn");
        this.searchedText = page.getByText("Search - Mac");
        // this.allsearchedProduct = page.locator("product-thumb");
        // this.productName = page.locator('a:has-text("MacBook")').first();
        this.btnAddtocart = page.locator(':text("ADD TO CART")').nth(0);
        this.addtocartMsg = page.getByText('Success: You have added MacBook to your shopping cart! ×');
        this.btnCart = page.locator("#cart");
        this.btnViewCart = page.getByText('View Cart');
        this.txtBoxQualitity = page.locator('input[name*="quantity"]');
        this.iconUpdate = page.locator("button[data-original-title = 'Update']");
        this.productTotalPrice = page.locator('td').filter({ hasText: '$1,204.00' }).last();

    }
    // Constructor

    // Action method of each locator

    async enterProductName(product: string) {

        await this.searchBox.fill(product);
    }

    async clickSearchIcon(): Promise<string | null> {

        try {
            await this.searchIcon.click();
            let Searchpage = await this.searchedText.textContent();
            return Searchpage;
        }
        catch (error) {

            console.log(`Exception occurred while clicking 'Search icon': ${error}`);
            throw error;

        }

    }

    async SearchedItemtext() : Promise <string |null>
    {
        return (await this.searchedText.textContent())
    }

    async clickAddToCartButton() {

        await this.btnAddtocart.click();

    }

    async isProductAdded(): Promise<string | null> 
    {
        return (await this.addtocartMsg.textContent());
    }

    async clickItemButton() {
        await this.btnCart.click();
    }

    async clickViewCartButton() {
        await this.btnViewCart.click();
    }

    async updateProductQuantity(quantiy: string) {
        await this.txtBoxQualitity.fill(quantiy);
    }

    async clickUpdateIcon() {
        await this.iconUpdate.click();
    }

    async checkTotalPrice(): Promise<string | null> {
        return (await this.productTotalPrice.textContent())
    }




}