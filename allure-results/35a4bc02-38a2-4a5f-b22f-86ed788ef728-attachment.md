# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: WishListTest.spec.ts >> TC_WL_002 - Validate adding a product to Wish List from Related Products section
- Location: tests\WishListTest.spec.ts:6:5

# Error details

```
Test timeout of 20000ms exceeded.
```

```
Error: page.waitForSelector: Test timeout of 20000ms exceeded.
Call log:
  - waiting for locator('h1:has-text("My Wish List")') to be visible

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
          - link " Wish List (1)" [ref=e20] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - generic [ref=e21]: 
            - text: Wish List (1)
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
        - button " 4 item(s) - $2,408.00" [ref=e43] [cursor=pointer]:
          - generic [ref=e44]: 
          - text: 4 item(s) - $2,408.00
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
        - link "Account" [ref=e71] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
      - listitem [ref=e72]:
        - link "My Wish List" [ref=e73] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
    - generic [ref=e74]:
      - generic [ref=e75]:
        - heading "My Wish List" [level=2] [ref=e76]
        - table [ref=e78]:
          - rowgroup [ref=e79]:
            - row "Image Product Name Model Stock Unit Price Action" [ref=e80]:
              - cell "Image" [ref=e81]
              - cell "Product Name" [ref=e82]
              - cell "Model" [ref=e83]
              - cell "Stock" [ref=e84]
              - cell "Unit Price" [ref=e85]
              - cell "Action" [ref=e86]
          - rowgroup [ref=e87]:
            - row "iMac iMac Product 14 Out Of Stock $122.00  " [ref=e88]:
              - cell "iMac" [ref=e89]:
                - link "iMac" [ref=e90] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=41
                  - img "iMac" [ref=e91]
              - cell "iMac" [ref=e92]:
                - link "iMac" [ref=e93] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/product&product_id=41
              - cell "Product 14" [ref=e94]
              - cell "Out Of Stock" [ref=e95]
              - cell "$122.00" [ref=e96]:
                - generic [ref=e97]: $122.00
              - cell " " [ref=e98]:
                - button "" [ref=e99] [cursor=pointer]:
                  - generic [ref=e100]: 
                - link "" [ref=e101] [cursor=pointer]:
                  - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist&remove=41
                  - generic [ref=e102]: 
        - link "Continue" [ref=e105] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
      - complementary [ref=e106]:
        - generic [ref=e107]:
          - link "My Account" [ref=e108] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
          - link "Edit Account" [ref=e109] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/edit
          - link "Password" [ref=e110] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/password
          - link "Address Book" [ref=e111] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/address
          - link "Wish List" [ref=e112] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
          - link "Order History" [ref=e113] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
          - link "Downloads" [ref=e114] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/download
          - link "Recurring payments" [ref=e115] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/recurring
          - link "Reward Points" [ref=e116] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/reward
          - link "Returns" [ref=e117] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return
          - link "Transactions" [ref=e118] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/transaction
          - link "Newsletter" [ref=e119] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
          - link "Logout" [ref=e120] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/logout
  - contentinfo [ref=e121]:
    - generic [ref=e122]:
      - generic [ref=e123]:
        - generic [ref=e124]:
          - heading "Information" [level=5] [ref=e125]
          - list [ref=e126]:
            - listitem [ref=e127]:
              - link "About Us" [ref=e128] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e129]:
              - link "Delivery Information" [ref=e130] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e131]:
              - link "Privacy Policy" [ref=e132] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e133]:
              - link "Terms & Conditions" [ref=e134] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e135]:
          - heading "Customer Service" [level=5] [ref=e136]
          - list [ref=e137]:
            - listitem [ref=e138]:
              - link "Contact Us" [ref=e139] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e140]:
              - link "Returns" [ref=e141] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e142]:
              - link "Site Map" [ref=e143] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e144]:
          - heading "Extras" [level=5] [ref=e145]
          - list [ref=e146]:
            - listitem [ref=e147]:
              - link "Brands" [ref=e148] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e149]:
              - link "Gift Certificates" [ref=e150] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e151]:
              - link "Affiliate" [ref=e152] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e153]:
              - link "Specials" [ref=e154] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e155]:
          - heading "My Account" [level=5] [ref=e156]
          - list [ref=e157]:
            - listitem [ref=e158]:
              - link "My Account" [ref=e159] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e160]:
              - link "Order History" [ref=e161] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e162]:
              - link "Wish List" [ref=e163] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e164]:
              - link "Newsletter" [ref=e165] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e166]
      - paragraph [ref=e167]:
        - text: Powered By
        - link "OpenCart" [ref=e168] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { TestConfig } from '../test.config';
  3  | import { Login } from '../pages/Loginpage';
  4  | import { WishList } from '../pages/WishList';
  5  | 
  6  | test('TC_WL_002 - Validate adding a product to Wish List from Related Products section', async ({ page }) => {
  7  |     const config = new TestConfig();
  8  |     const login = new Login(page);
  9  |     const wishList = new WishList(page);
  10 |     const productName = 'iMac';
  11 | 
  12 |     // Step 1: Open the Application URL and login
  13 |     await page.goto(config.appurl);
  14 |     await login.login(config.email, config.password);
  15 | 
  16 |     // Step 2: Enter product name into the Search text box
  17 |     await wishList.searchProduct(productName);
  18 | 
  19 |     // Step 3: Click on the button having search icon
  20 |     await wishList.clickSearchIcon();
  21 |     await page.waitForSelector(`a:has-text("${productName}")`);
  22 | 
  23 |     // Step 4: Click on the Product displayed in the Search results
  24 |     await wishList.clickProductFromSearch(productName);
  25 |     await page.waitForSelector('#content');
  26 | 
  27 |     // Step 5: Click on 'Add to Wish List' option on a product from Related Products section
  28 |     await wishList.addProductToWishListFromRelated(0);
  29 | 
  30 |     // Validate ER-1: Success message should be displayed
  31 |     const successMessage = await wishList.getSuccessMessage();
  32 |     expect(successMessage).toContain('Success: You have added');
  33 |     expect(successMessage).toContain('to your wish list!');
  34 | 
  35 |     // Step 5b: Click on the 'wish list!' link in the displayed success message
  36 |     await wishList.clickWishListLink();
> 37 |     await page.waitForSelector('h1:has-text("My Wish List")');
     |                ^ Error: page.waitForSelector: Test timeout of 20000ms exceeded.
  38 | 
  39 |     // Validate ER-2: Product should be successfully displayed in the 'My Wish List' page
  40 |     const wishListTitle = await wishList.getWishListPageTitle();
  41 |     expect(wishListTitle).toContain('My Wish List');
  42 | 
  43 |     const isProductInWishList = await wishList.isProductInWishList(productName);
  44 |     expect(isProductInWishList).toBeTruthy();
  45 | 
  46 | });
  47 | 
```