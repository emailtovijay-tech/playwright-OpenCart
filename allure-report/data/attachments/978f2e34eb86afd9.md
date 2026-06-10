# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: RegistrationTest.spec.ts >> Verify Registration page
- Location: tests\RegistrationTest.spec.ts:7:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByText('Congratulations! Your new account has been successfully created!')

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
        - link "Logout" [ref=e73] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/logout
    - generic [ref=e74]:
      - generic [ref=e75]:
        - heading "Account Logout" [level=1] [ref=e76]
        - paragraph [ref=e77]: You have been logged off your account. It is now safe to leave the computer.
        - paragraph [ref=e78]: Your shopping cart has been saved, the items inside it will be restored whenever you log back into your account.
        - link "Continue" [ref=e80] [cursor=pointer]:
          - /url: https://naveenautomationlabs.com/opencart/index.php?route=common/home
      - complementary [ref=e81]:
        - generic [ref=e82]:
          - link "Login" [ref=e83] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/login
          - link "Register" [ref=e84] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/register
          - link "Forgotten Password" [ref=e85] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/forgotten
          - link "My Account" [ref=e86] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
          - link "Address Book" [ref=e87] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/address
          - link "Wish List" [ref=e88] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
          - link "Order History" [ref=e89] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
          - link "Downloads" [ref=e90] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/download
          - link "Recurring payments" [ref=e91] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/recurring
          - link "Reward Points" [ref=e92] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/reward
          - link "Returns" [ref=e93] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return
          - link "Transactions" [ref=e94] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/transaction
          - link "Newsletter" [ref=e95] [cursor=pointer]:
            - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
  - contentinfo [ref=e96]:
    - generic [ref=e97]:
      - generic [ref=e98]:
        - generic [ref=e99]:
          - heading "Information" [level=5] [ref=e100]
          - list [ref=e101]:
            - listitem [ref=e102]:
              - link "About Us" [ref=e103] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=4
            - listitem [ref=e104]:
              - link "Delivery Information" [ref=e105] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=6
            - listitem [ref=e106]:
              - link "Privacy Policy" [ref=e107] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=3
            - listitem [ref=e108]:
              - link "Terms & Conditions" [ref=e109] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/information&information_id=5
        - generic [ref=e110]:
          - heading "Customer Service" [level=5] [ref=e111]
          - list [ref=e112]:
            - listitem [ref=e113]:
              - link "Contact Us" [ref=e114] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/contact
            - listitem [ref=e115]:
              - link "Returns" [ref=e116] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/return/add
            - listitem [ref=e117]:
              - link "Site Map" [ref=e118] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=information/sitemap
        - generic [ref=e119]:
          - heading "Extras" [level=5] [ref=e120]
          - list [ref=e121]:
            - listitem [ref=e122]:
              - link "Brands" [ref=e123] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/manufacturer
            - listitem [ref=e124]:
              - link "Gift Certificates" [ref=e125] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/voucher
            - listitem [ref=e126]:
              - link "Affiliate" [ref=e127] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=affiliate/login
            - listitem [ref=e128]:
              - link "Specials" [ref=e129] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=product/special
        - generic [ref=e130]:
          - heading "My Account" [level=5] [ref=e131]
          - list [ref=e132]:
            - listitem [ref=e133]:
              - link "My Account" [ref=e134] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/account
            - listitem [ref=e135]:
              - link "Order History" [ref=e136] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/order
            - listitem [ref=e137]:
              - link "Wish List" [ref=e138] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/wishlist
            - listitem [ref=e139]:
              - link "Newsletter" [ref=e140] [cursor=pointer]:
                - /url: https://naveenautomationlabs.com/opencart/index.php?route=account/newsletter
      - separator [ref=e141]
      - paragraph [ref=e142]:
        - text: Powered By
        - link "OpenCart" [ref=e143] [cursor=pointer]:
          - /url: http://www.opencart.com
        - text: naveenopencart © 2026
```

# Test source

```ts
  13  |     private readonly txtBoxLname: Locator;
  14  |     private readonly txtBoxEmail: Locator;
  15  |     private readonly txtBoxTelephone: Locator;
  16  |     private readonly txtBoxPassword: Locator;
  17  |     private readonly txtBoxCnfPassword: Locator;
  18  |     private readonly chkBoxPrivacyPolicy: Locator;
  19  |     private readonly btnContinue: Locator;
  20  |     private readonly msgAaccountRegister:Locator;
  21  |     private readonly linkLogout:Locator;
  22  |     private readonly msglogout:Locator;
  23  | 
  24  |     // Constructor
  25  | 
  26  |     constructor(page: Page) {
  27  | 
  28  |         this.page = page;
  29  |         this.linkMyaccount = page.getByTitle("My Account");
  30  |         this.linkRegister = page.locator('a:has-text("Register")').first();
  31  |         this.txtBoxFname = page.locator("#input-firstname");
  32  |         this.txtBoxLname = page.locator("#input-lastname");
  33  |         this.txtBoxEmail = page.locator('input[name="email"]');
  34  |         this.txtBoxTelephone = page.getByPlaceholder("Telephone");
  35  |         this.txtBoxPassword = page.locator("#input-password");
  36  |         this.txtBoxCnfPassword = page.locator('input[name = "confirm"]');
  37  |         this.chkBoxPrivacyPolicy = page.locator('input[name = "agree"]');
  38  |         this.btnContinue = page.locator('input[value = "Continue"]');
  39  |         this.msgAaccountRegister = page.getByText("Congratulations! Your new account has been successfully created!");
  40  |         this.linkLogout= page.getByText('Logout').first();
  41  |         this.msglogout = page.getByRole('heading', { name: 'Account Logout' });
  42  | 
  43  |     }
  44  | 
  45  |     //Action method of each locator
  46  | 
  47  |     async clickMyAccount()
  48  |     {
  49  |        await this.linkMyaccount.click();
  50  |     }
  51  | 
  52  |     async clickRegister()
  53  |     {
  54  |         await this.linkRegister.click();
  55  |     }
  56  | 
  57  |     async enterFirstName(fname: string) {
  58  |         await this.txtBoxFname.fill(fname);
  59  |     }
  60  | 
  61  |     async enterLastName(lname: string) {
  62  |         await this.txtBoxLname.fill(lname);
  63  |     }
  64  | 
  65  |     async enterEmail(email: string) {
  66  |         await this.txtBoxEmail.fill(email);
  67  |     }
  68  | 
  69  |     async enterPassword(password: string) {
  70  |         await this.txtBoxPassword.fill(password);
  71  |     }
  72  | 
  73  |     async enterConfirmPassword(cnfpassword: string) {
  74  |         await this.txtBoxCnfPassword.fill(cnfpassword);
  75  |     }
  76  |     
  77  |     async enterTelephone(telephone: string) {
  78  |         await this.txtBoxTelephone.fill(telephone);
  79  |     }
  80  | 
  81  |     async checkPrivacyPlicy() {
  82  |         await this.chkBoxPrivacyPolicy.check();
  83  |     }
  84  | 
  85  |     async clickContunueButton() {
  86  |         await this.btnContinue.click();
  87  |     }
  88  | 
  89  |     async clickLogoutlink() {
  90  |         await this.linkLogout.click();
  91  |     }
  92  | 
  93  |     async registerAccount(fname: string, lname: string, email: string, telephone:string, password: string, cnfpassword: string) 
  94  |     {
  95  |         await this.linkMyaccount.click();
  96  |         await this.linkRegister.click();
  97  |         await this.txtBoxFname.fill(fname);
  98  |         await this.txtBoxLname.fill(lname);
  99  |         await this.txtBoxEmail.fill(email);
  100 |         await this.txtBoxTelephone.fill(telephone);
  101 |         await this.txtBoxPassword.fill(password);
  102 |         await this.txtBoxCnfPassword.fill(cnfpassword);
  103 |         await this.chkBoxPrivacyPolicy.check();
  104 |         await this.btnContinue.click();
  105 |         await this.clickMyAccount();
  106 |         await this.accountconfirmMsg();
  107 |         await this.clickLogoutlink();
  108 |         await this.logoutMsg();
  109 |     }
  110 | 
  111 |     async accountconfirmMsg(): Promise<string | null>
  112 |     {
> 113 |      return (await this.msgAaccountRegister.textContent());
      |                                             ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  114 |     }
  115 | 
  116 |     async logoutMsg(): Promise<string | null>
  117 |     {
  118 |         return(await this.msglogout.textContent())
  119 |     }
  120 | 
  121 | 
  122 | }
  123 | 
```