# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AddToCartTest.spec.ts >> Verify Add Product to cart
- Location: tests\AddToCartTest.spec.ts:5:5

# Error details

```
Test timeout of 15000ms exceeded.
```

```
Error: locator.fill: Test timeout of 15000ms exceeded.
Call log:
  - waiting for locator('input[name=\'quantity[124653]\']')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - button "$ Currency " [ref=e7] [cursor=pointer]:
        - strong [ref=e8]: $
        - text: Currency
        - generic [ref=e9]: 
      - list [ref=e11]:
        - listitem [ref=e12]:
          - link "" [ref=e13] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - generic [ref=e14]: 
          - text: "123456789"
        - listitem [ref=e15]:
          - link " My Account" [ref=e16] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - generic [ref=e17]: 
            - text: My Account
        - listitem [ref=e19]:
          - link " Wish List (0)" [ref=e20] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - generic [ref=e21]: 
            - text: Wish List (0)
        - listitem [ref=e22]:
          - link " Shopping Cart" [ref=e23] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
            - generic [ref=e24]: 
            - text: Shopping Cart
        - listitem [ref=e25]:
          - link " Checkout" [ref=e26] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
            - generic [ref=e27]: 
            - text: Checkout
  - banner [ref=e28]:
    - generic [ref=e30]:
      - link "naveenopencart" [ref=e33] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - img "naveenopencart" [ref=e34]
      - generic [ref=e36]:
        - textbox "Search" [ref=e37]
        - button "" [ref=e39] [cursor=pointer]:
          - generic [ref=e40]: 
      - generic [ref=e42]:
        - button " 1 item(s) - $602.00" [ref=e43] [cursor=pointer]:
          - generic [ref=e44]: 
          - text: 1 item(s) - $602.00
        - text:   
  - navigation [ref=e46]:
    - generic: 
    - list [ref=e48]:
      - listitem [ref=e49]:
        - link "Desktops" [ref=e50] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20
      - listitem [ref=e51]:
        - link "Laptops & Notebooks" [ref=e52] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=18
      - listitem [ref=e53]:
        - link "Components" [ref=e54] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=25
      - listitem [ref=e55]:
        - link "Tablets" [ref=e56] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=57
      - listitem [ref=e57]:
        - link "Software" [ref=e58] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=17
      - listitem [ref=e59]:
        - link "Phones & PDAs" [ref=e60] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=24
      - listitem [ref=e61]:
        - link "Cameras" [ref=e62] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=33
      - listitem [ref=e63]:
        - link "MP3 Players" [ref=e64] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=34
  - generic [ref=e65]:
    - list [ref=e66]:
      - listitem [ref=e67]:
        - link "" [ref=e68] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
          - generic [ref=e69]: 
      - listitem [ref=e70]:
        - link "Shopping Cart" [ref=e71] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
    - generic [ref=e72]:
      - generic [ref=e73]: 
      - text: Products marked with *** are not available in the desired quantity or not in stock!
      - button "×" [ref=e74] [cursor=pointer]
    - generic [ref=e76]:
      - heading "Shopping Cart (0.00kg)" [level=1] [ref=e77]
      - table [ref=e80]:
        - rowgroup [ref=e81]:
          - row "Image Product Name Model Quantity Unit Price Total" [ref=e82]:
            - cell "Image" [ref=e83]
            - cell "Product Name" [ref=e84]
            - cell "Model" [ref=e85]
            - cell "Quantity" [ref=e86]
            - cell "Unit Price" [ref=e87]
            - cell "Total" [ref=e88]
        - rowgroup [ref=e89]:
          - 'row "MacBook MacBook *** Reward Points: 600 Product 16 1   $602.00 $602.00" [ref=e90]':
            - cell "MacBook" [ref=e91]:
              - link "MacBook" [ref=e92] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43
                - img "MacBook" [ref=e93]
            - 'cell "MacBook *** Reward Points: 600" [ref=e94]':
              - link "MacBook" [ref=e95] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43
              - text: "***"
              - text: "Reward Points: 600"
            - cell "Product 16" [ref=e96]
            - cell "1  " [ref=e97]:
              - generic [ref=e98]:
                - textbox [ref=e99]: "1"
                - generic [ref=e100]:
                  - button "" [ref=e101] [cursor=pointer]:
                    - generic [ref=e102]: 
                  - button "" [ref=e103] [cursor=pointer]:
                    - generic [ref=e104]: 
            - cell "$602.00" [ref=e105]
            - cell "$602.00" [ref=e106]
      - heading "What would you like to do next?" [level=2] [ref=e107]
      - paragraph [ref=e108]: Choose if you have a discount code or reward points you want to use or would like to estimate your delivery cost.
      - generic [ref=e109]:
        - heading "Use Coupon Code " [level=4] [ref=e112]:
          - link "Use Coupon Code " [ref=e113] [cursor=pointer]:
            - /url: "#collapse-coupon"
            - text: Use Coupon Code
            - generic [ref=e114]: 
        - heading "Use Gift Certificate " [level=4] [ref=e117]:
          - link "Use Gift Certificate " [ref=e118] [cursor=pointer]:
            - /url: "#collapse-voucher"
            - text: Use Gift Certificate
            - generic [ref=e119]: 
      - table [ref=e122]:
        - rowgroup [ref=e123]:
          - 'row "Sub-Total: $500.00" [ref=e124]':
            - cell "Sub-Total:" [ref=e125]:
              - strong [ref=e126]: "Sub-Total:"
            - cell "$500.00" [ref=e127]
          - 'row "Eco Tax (-2.00): $2.00" [ref=e128]':
            - cell "Eco Tax (-2.00):" [ref=e129]:
              - strong [ref=e130]: "Eco Tax (-2.00):"
            - cell "$2.00" [ref=e131]
          - 'row "VAT (20%): $100.00" [ref=e132]':
            - cell "VAT (20%):" [ref=e133]:
              - strong [ref=e134]: "VAT (20%):"
            - cell "$100.00" [ref=e135]
          - 'row "Total: $602.00" [ref=e136]':
            - cell "Total:" [ref=e137]:
              - strong [ref=e138]: "Total:"
            - cell "$602.00" [ref=e139]
      - generic [ref=e140]:
        - link "Continue Shopping" [ref=e142] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - link "Checkout" [ref=e144] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
  - contentinfo [ref=e145]:
    - generic [ref=e146]:
      - generic [ref=e147]:
        - generic [ref=e148]:
          - heading "Information" [level=5] [ref=e149]
          - list [ref=e150]:
            - listitem [ref=e151]:
              - link "About Us" [ref=e152] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e153]:
              - link "Delivery Information" [ref=e154] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e155]:
              - link "Privacy Policy" [ref=e156] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e157]:
              - link "Terms & Conditions" [ref=e158] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e159]:
          - heading "Customer Service" [level=5] [ref=e160]
          - list [ref=e161]:
            - listitem [ref=e162]:
              - link "Contact Us" [ref=e163] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e164]:
              - link "Returns" [ref=e165] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e166]:
              - link "Site Map" [ref=e167] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e168]:
          - heading "Extras" [level=5] [ref=e169]
          - list [ref=e170]:
            - listitem [ref=e171]:
              - link "Brands" [ref=e172] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e173]:
              - link "Gift Certificates" [ref=e174] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e175]:
              - link "Affiliate" [ref=e176] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e177]:
              - link "Specials" [ref=e178] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e179]:
          - heading "My Account" [level=5] [ref=e180]
          - list [ref=e181]:
            - listitem [ref=e182]:
              - link "My Account" [ref=e183] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e184]:
              - link "Order History" [ref=e185] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e186]:
              - link "Wish List" [ref=e187] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e188]:
              - link "Newsletter" [ref=e189] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e190]
      - paragraph [ref=e191]:
        - text: Powered By
        - link "OpenCart" [ref=e192] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | 
  3   | export class AddProductToCart {
  4   | 
  5   |     // Variables
  6   |     private readonly page: Page;
  7   |     private readonly searchBox: Locator;
  8   |     private readonly searchIcon: Locator;
  9   |     private readonly searchedText: Locator;
  10  |     //  private readonly allsearchedProduct: Locator;
  11  |     // private readonly productName:Locator;
  12  |     private readonly btnAddtocart: Locator
  13  |     private readonly addtocartMsg: Locator;
  14  |     private readonly btnCart: Locator;
  15  |     private readonly btnViewCart: Locator;
  16  |     private readonly txtBoxQualitity: Locator;
  17  |     private readonly iconUpdate: Locator;
  18  |     private readonly productTotalPrice: Locator;
  19  | 
  20  | 
  21  |     // Locators
  22  |     constructor(page: Page) {
  23  | 
  24  |         this.searchBox = page.getByPlaceholder('Search')
  25  |         this.searchIcon = page.locator(".input-group-btn");
  26  |         this.searchedText = page.getByText("Search - Mac");
  27  |         // this.allsearchedProduct = page.locator("product-thumb");
  28  |         // this.productName = page.locator('a:has-text("MacBook")').first();
  29  |         this.btnAddtocart = page.locator(':text("ADD TO CART")').nth(0);
  30  |         this.addtocartMsg = page.getByText('Success: You have added MacBook to your shopping cart! ×');
  31  |         this.btnCart = page.locator("#cart");
  32  |         this.btnViewCart = page.getByText('View Cart');
  33  |         this.txtBoxQualitity = page.locator("input[name='quantity[124653]']");
  34  |         this.iconUpdate = page.locator("button[data-original-title = 'Update']");
  35  |         this.productTotalPrice = page.locator('td').filter({ hasText: '$1,204.00' }).last();
  36  | 
  37  |     }
  38  |     // Constructor
  39  | 
  40  |     // Action method of each locator
  41  | 
  42  |     async enterProductName(product: string) {
  43  | 
  44  |         await this.searchBox.fill(product);
  45  |     }
  46  | 
  47  |     async clickSearchIcon(): Promise<string | null> {
  48  | 
  49  |         try {
  50  |             await this.searchIcon.click();
  51  |             let Searchpage = await this.searchedText.textContent();
  52  |             return Searchpage;
  53  |         }
  54  |         catch (error) {
  55  | 
  56  |             console.log(`Exception occurred while clicking 'Search icon': ${error}`);
  57  |             throw error;
  58  | 
  59  |         }
  60  | 
  61  |     }
  62  | 
  63  |     async SearchedItemtext() : Promise <string |null>
  64  |     {
  65  |         return (await this.searchedText.textContent())
  66  |     }
  67  | 
  68  |     async clickAddToCartButton() {
  69  | 
  70  |         await this.btnAddtocart.click();
  71  | 
  72  |     }
  73  | 
  74  |     async isProductAdded(): Promise<string | null> 
  75  |     {
  76  |         return (await this.addtocartMsg.textContent());
  77  |     }
  78  | 
  79  |     async clickItemButton() {
  80  |         await this.btnCart.click();
  81  |     }
  82  | 
  83  |     async clickViewCartButton() {
  84  |         await this.btnViewCart.click();
  85  |     }
  86  | 
  87  |     async updateProductQuantity(quantiy: string) {
> 88  |         await this.txtBoxQualitity.fill(quantiy);
      |                                    ^ Error: locator.fill: Test timeout of 15000ms exceeded.
  89  |     }
  90  | 
  91  |     async clickUpdateIcon() {
  92  |         await this.iconUpdate.click();
  93  |     }
  94  | 
  95  |     async checkTotalPrice(): Promise<string | null> {
  96  |         return (await this.productTotalPrice.textContent())
  97  |     }
  98  | 
  99  | 
  100 | 
  101 | 
  102 | }
```