# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: homepage.spec.ts >> Verify Home Page
- Location: tests\homepage.spec.ts:7:5

# Error details

```
Error: locator.textContent: Error: strict mode violation: getByText('Returning Customer') resolved to 2 elements:
    1) <h2>Returning Customer</h2> aka getByRole('heading', { name: 'Returning Customer' })
    2) <strong>I am a returning customer</strong> aka getByText('I am a returning customer')

Call log:
  - waiting for getByText('Returning Customer')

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
      - button " 0 item(s) - $0.00" [ref=e43] [cursor=pointer]:
        - generic [ref=e44]: 
        - text: 0 item(s) - $0.00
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
        - link "Account" [ref=e71] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
      - listitem [ref=e72]:
        - link "Login" [ref=e73] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
    - generic [ref=e74]:
      - generic [ref=e76]:
        - generic [ref=e78]:
          - heading "New Customer" [level=2] [ref=e79]
          - paragraph [ref=e80]:
            - strong [ref=e81]: Register Account
          - paragraph [ref=e82]: By creating an account you will be able to shop faster, be up to date on an order's status, and keep track of the orders you have previously made.
          - link "Continue" [ref=e83] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
        - generic [ref=e85]:
          - heading "Returning Customer" [level=2] [ref=e86]
          - paragraph [ref=e87]:
            - strong [ref=e88]: I am a returning customer
          - generic [ref=e89]:
            - generic [ref=e90]:
              - generic [ref=e91]: E-Mail Address
              - textbox "E-Mail Address" [ref=e92]
            - generic [ref=e93]:
              - generic [ref=e94]: Password
              - textbox "Password" [ref=e95]
              - link "Forgotten Password" [ref=e96] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten
            - button "Login" [ref=e97] [cursor=pointer]
      - complementary [ref=e98]:
        - generic [ref=e99]:
          - link "Login" [ref=e100] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
          - link "Register" [ref=e101] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
          - link "Forgotten Password" [ref=e102] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten
          - link "My Account" [ref=e103] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
          - link "Address Book" [ref=e104] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/address
          - link "Wish List" [ref=e105] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
          - link "Order History" [ref=e106] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
          - link "Downloads" [ref=e107] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/download
          - link "Recurring payments" [ref=e108] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/recurring
          - link "Reward Points" [ref=e109] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/reward
          - link "Returns" [ref=e110] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return
          - link "Transactions" [ref=e111] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/transaction
          - link "Newsletter" [ref=e112] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
  - contentinfo [ref=e113]:
    - generic [ref=e114]:
      - generic [ref=e115]:
        - generic [ref=e116]:
          - heading "Information" [level=5] [ref=e117]
          - list [ref=e118]:
            - listitem [ref=e119]:
              - link "About Us" [ref=e120] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e121]:
              - link "Delivery Information" [ref=e122] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e123]:
              - link "Privacy Policy" [ref=e124] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e125]:
              - link "Terms & Conditions" [ref=e126] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e127]:
          - heading "Customer Service" [level=5] [ref=e128]
          - list [ref=e129]:
            - listitem [ref=e130]:
              - link "Contact Us" [ref=e131] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e132]:
              - link "Returns" [ref=e133] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e134]:
              - link "Site Map" [ref=e135] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e136]:
          - heading "Extras" [level=5] [ref=e137]
          - list [ref=e138]:
            - listitem [ref=e139]:
              - link "Brands" [ref=e140] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e141]:
              - link "Gift Certificates" [ref=e142] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e143]:
              - link "Affiliate" [ref=e144] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e145]:
              - link "Specials" [ref=e146] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e147]:
          - heading "My Account" [level=5] [ref=e148]
          - list [ref=e149]:
            - listitem [ref=e150]:
              - link "My Account" [ref=e151] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e152]:
              - link "Order History" [ref=e153] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e154]:
              - link "Wish List" [ref=e155] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e156]:
              - link "Newsletter" [ref=e157] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e158]
      - paragraph [ref=e159]:
        - text: Powered By
        - link "OpenCart" [ref=e160] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  1   | import { Page, Locator } from '@playwright/test';
  2   | 
  3   | export class Homepagescreen {
  4   | 
  5   |     // Page
  6   |     private readonly page: Page;
  7   | 
  8   |     // Locators
  9   |     private readonly searchBox: Locator;
  10  |     private readonly searchIcon: Locator;
  11  |     private readonly linkMyaccount: Locator;
  12  |     private readonly linkRegister: Locator;
  13  |     private readonly linkLogin: Locator;
  14  |     private readonly searchedText:Locator;
  15  |     private readonly registerAccountLabel:Locator;
  16  |     private readonly returningUserLabel:Locator;
  17  | 
  18  |     //Constructor
  19  | 
  20  |     constructor(page: Page) {
  21  | 
  22  |         this.page = page;
  23  |         this.searchBox = page.getByPlaceholder('Search')
  24  |         this.searchIcon = page.locator(".input-group-btn");
  25  |         this.linkMyaccount = page.getByTitle("My Account");
  26  |         this.linkRegister = page.locator('a:has-text("Register")').first();
  27  |         this.linkLogin = page.getByText("Login").first();
  28  |         this.searchedText = page.getByText ("Search - mac");
  29  |         this.registerAccountLabel = page.locator('h1:has-text("Register Account")');
  30  |         this.returningUserLabel = page.getByText("Returning Customer");
  31  | 
  32  |     }
  33  | 
  34  |     // Action Method of each Locator
  35  | 
  36  |     async isHomepageexist() {
  37  | 
  38  |         let Title = await this.page.title();
  39  | 
  40  |         if (Title) {
  41  |             return true;
  42  |         }
  43  | 
  44  |         return false;
  45  | 
  46  |     }
  47  | 
  48  |     async enterProductName(product:string) {
  49  | 
  50  |         await this.searchBox.clear();
  51  |         await this.searchBox.fill(product);
  52  |     }
  53  | 
  54  |     async clickSearchIcon() {
  55  | 
  56  |         try {
  57  |             await this.searchIcon.click();
  58  |         }
  59  |         catch (error) {
  60  | 
  61  |             console.log(`Exception occurred while clicking 'Search icon': ${error}`);
  62  |             throw error;
  63  | 
  64  |         }
  65  | 
  66  |     }
  67  | 
  68  |     async clickMyaccount() {
  69  | 
  70  |         try {
  71  |             await this.linkMyaccount.click();
  72  |         }
  73  |         catch (error) {
  74  |             console.log(`Exception occurred while clicking 'My Accont': ${error}`);
  75  |             throw error;
  76  | 
  77  |         }
  78  | 
  79  |     }
  80  | 
  81  |     async clickRegister(): Promise<any> {
  82  | 
  83  |         try {
  84  |             await this.linkRegister.click();
  85  |             let RegisterAccountPage= await this.registerAccountLabel.textContent();
  86  |             return RegisterAccountPage;
  87  |         
  88  |         }
  89  |         catch (error) {
  90  |             console.log(`Exception occured while clicking 'Register link': ${error}`);
  91  |             throw error;
  92  |         }
  93  | 
  94  |     }
  95  | 
  96  |     async clickLogin(): Promise<any> {
  97  | 
  98  |         try {
  99  |             await this.linkMyaccount.click();
  100 |             await this.linkLogin.click();
> 101 |             let LoginPage= await this.returningUserLabel.textContent();
      |                                                          ^ Error: locator.textContent: Error: strict mode violation: getByText('Returning Customer') resolved to 2 elements:
  102 |             return LoginPage;
  103 |         }
  104 |         catch (error) {
  105 |             console.log(`Exception occured while clicking 'Login link': ${error}`);
  106 |             throw error;
  107 |         }
  108 | 
  109 |     }
  110 | 
  111 | 
  112 | 
  113 | }
  114 | 
```