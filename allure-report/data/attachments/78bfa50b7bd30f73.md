# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: AddToCartTest.spec.ts >> Verify Add Product to cart
- Location: tests\AddToCartTest.spec.ts:5:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Success: You have added MacBook to your shopping cart! ×')

```

# Page snapshot

```yaml
- generic [ref=e1]:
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
        - textbox "Search" [ref=e37]: MacBook
        - button "" [ref=e39] [cursor=pointer]:
          - generic [ref=e40]: 
      - generic [ref=e42]:
        - button " 1 item(s) - $1,202.00" [ref=e43] [cursor=pointer]:
          - generic [ref=e44]:
            - generic [ref=e45]: 
            - text: 1 item(s) - $1,202.00
        - text:   
  - navigation [ref=e47]:
    - generic: 
    - list [ref=e49]:
      - listitem [ref=e50]:
        - link "Desktops" [ref=e51] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20
      - listitem [ref=e52]:
        - link "Laptops & Notebooks" [ref=e53] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=18
      - listitem [ref=e54]:
        - link "Components" [ref=e55] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=25
      - listitem [ref=e56]:
        - link "Tablets" [ref=e57] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=57
      - listitem [ref=e58]:
        - link "Software" [ref=e59] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=17
      - listitem [ref=e60]:
        - link "Phones & PDAs" [ref=e61] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=24
      - listitem [ref=e62]:
        - link "Cameras" [ref=e63] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=33
      - listitem [ref=e64]:
        - link "MP3 Players" [ref=e65] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=34
  - generic [ref=e66]:
    - list [ref=e67]:
      - listitem [ref=e68]:
        - link "" [ref=e69] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
          - generic [ref=e70]: 
      - listitem [ref=e71]:
        - link "Search" [ref=e72] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=MacBook
    - generic [ref=e73]:
      - generic [ref=e74]: 
      - text: "Success: You have added"
      - link "MacBook Air" [ref=e75] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44
      - text: to your
      - link "shopping cart" [ref=e76] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
      - text: "!"
      - button "×" [ref=e77] [cursor=pointer]
    - generic [ref=e79]:
      - heading "Search - MacBook" [level=1] [ref=e80]
      - generic [ref=e81]: Search Criteria
      - generic [ref=e82]:
        - textbox "Search Criteria" [ref=e84]:
          - /placeholder: Keywords
          - text: MacBook
        - combobox [ref=e86]:
          - option "All Categories" [selected]
          - option "Desktops"
          - option "PC"
          - option "Mac"
          - option "Laptops & Notebooks"
          - option "Macs"
          - option "Windows"
          - option "Components"
          - option "Mice and Trackballs"
          - option "Monitors"
          - option "test 1"
          - option "test 2"
          - option "Printers"
          - option "Scanners"
          - option "Web Cameras"
          - option "Tablets"
          - option "Software"
          - option "Phones & PDAs"
          - option "Cameras"
          - option "MP3 Players"
          - option "test 11"
          - option "test 12"
          - option "test 15"
          - option "test 16"
          - option "test 17"
          - option "test 18"
          - option "test 19"
          - option "test 20"
          - option "test 25"
          - option "test 21"
          - option "test 22"
          - option "test 23"
          - option "test 24"
          - option "test 4"
          - option "test 5"
          - option "test 6"
          - option "test 7"
          - option "test 8"
          - option "test 9"
        - generic [ref=e88] [cursor=pointer]:
          - checkbox "Search in subcategories" [disabled] [ref=e89]
          - text: Search in subcategories
      - paragraph [ref=e90]:
        - generic [ref=e91] [cursor=pointer]:
          - checkbox "Search in product descriptions" [ref=e92]
          - text: Search in product descriptions
      - button "Search" [ref=e93] [cursor=pointer]
      - heading "Products meeting the search criteria" [level=2] [ref=e94]
      - generic [ref=e95]:
        - generic [ref=e97]:
          - button "" [ref=e98] [cursor=pointer]:
            - generic [ref=e99]: 
          - button "" [ref=e100] [cursor=pointer]:
            - generic [ref=e101]: 
        - link "Product Compare (0)" [ref=e104] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/compare
        - generic [ref=e106]:
          - generic [ref=e107]: "Sort By:"
          - combobox "Sort By:" [ref=e108]:
            - option "Default" [selected]
            - option "Name (A - Z)"
            - option "Name (Z - A)"
            - option "Price (Low > High)"
            - option "Price (High > Low)"
            - option "Rating (Highest)"
            - option "Rating (Lowest)"
            - option "Model (A - Z)"
            - option "Model (Z - A)"
        - generic [ref=e110]:
          - generic [ref=e111]: "Show:"
          - combobox "Show:" [ref=e112]:
            - option "20" [selected]
            - option "25"
            - option "50"
            - option "75"
            - option "100"
      - generic [ref=e113]:
        - generic [ref=e115]:
          - link "MacBook" [ref=e117] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43&search=MacBook
            - img "MacBook" [ref=e118]
          - generic [ref=e119]:
            - generic [ref=e120]:
              - heading "MacBook" [level=4] [ref=e121]:
                - link "MacBook" [ref=e122] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43&search=MacBook
              - paragraph [ref=e123]: Intel Core 2 Duo processor Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the..
              - paragraph [ref=e124]:
                - text: $602.00
                - generic [ref=e125]: "Ex Tax: $500.00"
            - generic [ref=e126]:
              - button " Add to Cart" [ref=e127] [cursor=pointer]:
                - generic [ref=e128]: 
                - text: Add to Cart
              - button "" [ref=e129] [cursor=pointer]:
                - generic [ref=e130]: 
              - button "" [ref=e131] [cursor=pointer]:
                - generic [ref=e132]: 
        - generic [ref=e134]:
          - link "MacBook Air" [ref=e136] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44&search=MacBook
            - img "MacBook Air" [ref=e137]
          - generic [ref=e138]:
            - generic [ref=e139]:
              - heading "MacBook Air" [level=4] [ref=e140]:
                - link "MacBook Air" [ref=e141] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44&search=MacBook
              - paragraph [ref=e142]: MacBook Air is ultrathin, ultraportable, and ultra unlike anything else. But you don’t lose in..
              - paragraph [ref=e143]:
                - text: $1,202.00
                - generic [ref=e144]: "Ex Tax: $1,000.00"
            - generic [ref=e145]:
              - button " Add to Cart" [active] [ref=e146] [cursor=pointer]:
                - generic [ref=e147]: 
                - text: Add to Cart
              - button "" [ref=e148] [cursor=pointer]:
                - generic [ref=e149]: 
              - button "" [ref=e150] [cursor=pointer]:
                - generic [ref=e151]: 
        - generic [ref=e153]:
          - link "MacBook Pro" [ref=e155] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45&search=MacBook
            - img "MacBook Pro" [ref=e156]
          - generic [ref=e157]:
            - generic [ref=e158]:
              - heading "MacBook Pro" [level=4] [ref=e159]:
                - link "MacBook Pro" [ref=e160] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45&search=MacBook
              - paragraph [ref=e161]: Latest Intel mobile architecture Powered by the most advanced mobile processors from Intel, ..
              - paragraph [ref=e162]:
                - text: $2,000.00
                - generic [ref=e163]: "Ex Tax: $2,000.00"
            - generic [ref=e164]:
              - button " Add to Cart" [ref=e165] [cursor=pointer]:
                - generic [ref=e166]: 
                - text: Add to Cart
              - button "" [ref=e167] [cursor=pointer]:
                - generic [ref=e168]: 
              - button "" [ref=e169] [cursor=pointer]:
                - generic [ref=e170]: 
      - generic [ref=e173]: Showing 1 to 3 of 3 (1 Pages)
  - contentinfo [ref=e174]:
    - generic [ref=e175]:
      - generic [ref=e176]:
        - generic [ref=e177]:
          - heading "Information" [level=5] [ref=e178]
          - list [ref=e179]:
            - listitem [ref=e180]:
              - link "About Us" [ref=e181] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e182]:
              - link "Delivery Information" [ref=e183] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e184]:
              - link "Privacy Policy" [ref=e185] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e186]:
              - link "Terms & Conditions" [ref=e187] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e188]:
          - heading "Customer Service" [level=5] [ref=e189]
          - list [ref=e190]:
            - listitem [ref=e191]:
              - link "Contact Us" [ref=e192] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e193]:
              - link "Returns" [ref=e194] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e195]:
              - link "Site Map" [ref=e196] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e197]:
          - heading "Extras" [level=5] [ref=e198]
          - list [ref=e199]:
            - listitem [ref=e200]:
              - link "Brands" [ref=e201] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e202]:
              - link "Gift Certificates" [ref=e203] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e204]:
              - link "Affiliate" [ref=e205] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e206]:
              - link "Specials" [ref=e207] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e208]:
          - heading "My Account" [level=5] [ref=e209]
          - list [ref=e210]:
            - listitem [ref=e211]:
              - link "My Account" [ref=e212] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e213]:
              - link "Order History" [ref=e214] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e215]:
              - link "Wish List" [ref=e216] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e217]:
              - link "Newsletter" [ref=e218] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e219]
      - paragraph [ref=e220]:
        - text: Powered By
        - link "OpenCart" [ref=e221] [cursor=pointer]:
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
  29  |         this.btnAddtocart = page.locator(':text("ADD TO CART")').nth(1);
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
  74  |     async isProductAdded(): Promise<string | null> {
> 75  |         return (await this.addtocartMsg.textContent());
      |                                         ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  76  |     }
  77  | 
  78  |     async clickItemButton() {
  79  |         await this.btnCart.click();
  80  |     }
  81  | 
  82  |     async clickViewCartButton() {
  83  |         await this.btnViewCart.click();
  84  |     }
  85  | 
  86  |     async updateProductQuantity(quantiy: string) {
  87  |         await this.txtBoxQualitity.fill(quantiy);
  88  |     }
  89  | 
  90  |     async clickUpdateIcon() {
  91  |         await this.iconUpdate.click();
  92  |     }
  93  | 
  94  |     async checkTotalPrice(): Promise<string | null> {
  95  |         return (await this.productTotalPrice.textContent())
  96  |     }
  97  | 
  98  | 
  99  | 
  100 | 
  101 | }
```