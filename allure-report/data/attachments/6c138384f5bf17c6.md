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
          - link " My Account" [expanded] [active] [ref=e16] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - generic [ref=e17]: 
            - text: My Account
          - list [ref=e19]:
            - listitem [ref=e20]:
              - link "Register" [ref=e21] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
            - listitem [ref=e22]:
              - link "Login" [ref=e23] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
        - listitem [ref=e24]:
          - link " Wish List (0)" [ref=e25] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - generic [ref=e26]: 
            - text: Wish List (0)
        - listitem [ref=e27]:
          - link " Shopping Cart" [ref=e28] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
            - generic [ref=e29]: 
            - text: Shopping Cart
        - listitem [ref=e30]:
          - link " Checkout" [ref=e31] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/checkout
            - generic [ref=e32]: 
            - text: Checkout
  - banner [ref=e33]:
    - generic [ref=e35]:
      - link "naveenopencart" [ref=e38] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
        - img "naveenopencart" [ref=e39]
      - generic [ref=e41]:
        - textbox "Search" [ref=e42]: MacBook
        - button "" [ref=e44] [cursor=pointer]:
          - generic [ref=e45]: 
      - generic [ref=e47]:
        - button " 1 item(s) - $1,202.00" [ref=e48] [cursor=pointer]:
          - generic [ref=e49]:
            - generic [ref=e50]: 
            - text: 1 item(s) - $1,202.00
        - text:   
  - navigation [ref=e52]:
    - generic: 
    - list [ref=e54]:
      - listitem [ref=e55]:
        - link "Desktops" [ref=e56] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=20
      - listitem [ref=e57]:
        - link "Laptops & Notebooks" [ref=e58] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=18
      - listitem [ref=e59]:
        - link "Components" [ref=e60] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=25
      - listitem [ref=e61]:
        - link "Tablets" [ref=e62] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=57
      - listitem [ref=e63]:
        - link "Software" [ref=e64] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=17
      - listitem [ref=e65]:
        - link "Phones & PDAs" [ref=e66] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=24
      - listitem [ref=e67]:
        - link "Cameras" [ref=e68] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=33
      - listitem [ref=e69]:
        - link "MP3 Players" [ref=e70] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/category&path=34
  - generic [ref=e71]:
    - list [ref=e72]:
      - listitem [ref=e73]:
        - link "" [ref=e74] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
          - generic [ref=e75]: 
      - listitem [ref=e76]:
        - link "Search" [ref=e77] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/search&search=MacBook
    - generic [ref=e78]:
      - generic [ref=e79]: 
      - text: "Success: You have added"
      - link "MacBook Air" [ref=e80] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44
      - text: to your
      - link "shopping cart" [ref=e81] [cursor=pointer]:
        - /url: https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart
      - text: "!"
      - button "×" [ref=e82] [cursor=pointer]
    - generic [ref=e84]:
      - heading "Search - MacBook" [level=1] [ref=e85]
      - generic [ref=e86]: Search Criteria
      - generic [ref=e87]:
        - textbox "Search Criteria" [ref=e89]:
          - /placeholder: Keywords
          - text: MacBook
        - combobox [ref=e91]:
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
        - generic [ref=e93] [cursor=pointer]:
          - checkbox "Search in subcategories" [disabled] [ref=e94]
          - text: Search in subcategories
      - paragraph [ref=e95]:
        - generic [ref=e96] [cursor=pointer]:
          - checkbox "Search in product descriptions" [ref=e97]
          - text: Search in product descriptions
      - button "Search" [ref=e98] [cursor=pointer]
      - heading "Products meeting the search criteria" [level=2] [ref=e99]
      - generic [ref=e100]:
        - generic [ref=e102]:
          - button "" [ref=e103] [cursor=pointer]:
            - generic [ref=e104]: 
          - button "" [ref=e105] [cursor=pointer]:
            - generic [ref=e106]: 
        - link "Product Compare (0)" [ref=e109] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/compare
        - generic [ref=e111]:
          - generic [ref=e112]: "Sort By:"
          - combobox "Sort By:" [ref=e113]:
            - option "Default" [selected]
            - option "Name (A - Z)"
            - option "Name (Z - A)"
            - option "Price (Low > High)"
            - option "Price (High > Low)"
            - option "Rating (Highest)"
            - option "Rating (Lowest)"
            - option "Model (A - Z)"
            - option "Model (Z - A)"
        - generic [ref=e115]:
          - generic [ref=e116]: "Show:"
          - combobox "Show:" [ref=e117]:
            - option "20" [selected]
            - option "25"
            - option "50"
            - option "75"
            - option "100"
      - generic [ref=e118]:
        - generic [ref=e120]:
          - link "MacBook" [ref=e122] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43&search=MacBook
            - img "MacBook" [ref=e123]
          - generic [ref=e124]:
            - generic [ref=e125]:
              - heading "MacBook" [level=4] [ref=e126]:
                - link "MacBook" [ref=e127] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=43&search=MacBook
              - paragraph [ref=e128]: Intel Core 2 Duo processor Powered by an Intel Core 2 Duo processor at speeds up to 2.16GHz, the..
              - paragraph [ref=e129]:
                - text: $602.00
                - generic [ref=e130]: "Ex Tax: $500.00"
            - generic [ref=e131]:
              - button " Add to Cart" [ref=e132] [cursor=pointer]:
                - generic [ref=e133]: 
                - text: Add to Cart
              - button "" [ref=e134] [cursor=pointer]:
                - generic [ref=e135]: 
              - button "" [ref=e136] [cursor=pointer]:
                - generic [ref=e137]: 
        - generic [ref=e139]:
          - link "MacBook Air" [ref=e141] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44&search=MacBook
            - img "MacBook Air" [ref=e142]
          - generic [ref=e143]:
            - generic [ref=e144]:
              - heading "MacBook Air" [level=4] [ref=e145]:
                - link "MacBook Air" [ref=e146] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=44&search=MacBook
              - paragraph [ref=e147]: MacBook Air is ultrathin, ultraportable, and ultra unlike anything else. But you don’t lose in..
              - paragraph [ref=e148]:
                - text: $1,202.00
                - generic [ref=e149]: "Ex Tax: $1,000.00"
            - generic [ref=e150]:
              - button " Add to Cart" [ref=e151] [cursor=pointer]:
                - generic [ref=e152]: 
                - text: Add to Cart
              - button "" [ref=e153] [cursor=pointer]:
                - generic [ref=e154]: 
              - button "" [ref=e155] [cursor=pointer]:
                - generic [ref=e156]: 
        - generic [ref=e158]:
          - link "MacBook Pro" [ref=e160] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45&search=MacBook
            - img "MacBook Pro" [ref=e161]
          - generic [ref=e162]:
            - generic [ref=e163]:
              - heading "MacBook Pro" [level=4] [ref=e164]:
                - link "MacBook Pro" [ref=e165] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=45&search=MacBook
              - paragraph [ref=e166]: Latest Intel mobile architecture Powered by the most advanced mobile processors from Intel, ..
              - paragraph [ref=e167]:
                - text: $2,000.00
                - generic [ref=e168]: "Ex Tax: $2,000.00"
            - generic [ref=e169]:
              - button " Add to Cart" [ref=e170] [cursor=pointer]:
                - generic [ref=e171]: 
                - text: Add to Cart
              - button "" [ref=e172] [cursor=pointer]:
                - generic [ref=e173]: 
              - button "" [ref=e174] [cursor=pointer]:
                - generic [ref=e175]: 
      - generic [ref=e178]: Showing 1 to 3 of 3 (1 Pages)
  - contentinfo [ref=e179]:
    - generic [ref=e180]:
      - generic [ref=e181]:
        - generic [ref=e182]:
          - heading "Information" [level=5] [ref=e183]
          - list [ref=e184]:
            - listitem [ref=e185]:
              - link "About Us" [ref=e186] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e187]:
              - link "Delivery Information" [ref=e188] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e189]:
              - link "Privacy Policy" [ref=e190] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e191]:
              - link "Terms & Conditions" [ref=e192] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e193]:
          - heading "Customer Service" [level=5] [ref=e194]
          - list [ref=e195]:
            - listitem [ref=e196]:
              - link "Contact Us" [ref=e197] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e198]:
              - link "Returns" [ref=e199] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e200]:
              - link "Site Map" [ref=e201] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e202]:
          - heading "Extras" [level=5] [ref=e203]
          - list [ref=e204]:
            - listitem [ref=e205]:
              - link "Brands" [ref=e206] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e207]:
              - link "Gift Certificates" [ref=e208] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e209]:
              - link "Affiliate" [ref=e210] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e211]:
              - link "Specials" [ref=e212] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e213]:
          - heading "My Account" [level=5] [ref=e214]
          - list [ref=e215]:
            - listitem [ref=e216]:
              - link "My Account" [ref=e217] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e218]:
              - link "Order History" [ref=e219] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e220]:
              - link "Wish List" [ref=e221] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e222]:
              - link "Newsletter" [ref=e223] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e224]
      - paragraph [ref=e225]:
        - text: Powered By
        - link "OpenCart" [ref=e226] [cursor=pointer]:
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