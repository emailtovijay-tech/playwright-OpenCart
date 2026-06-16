# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\CreateNewBooking.spec.ts >> Verify creating new Booking
- Location: tests\APITesting\CreateNewBooking.spec.ts:3:5

# Error details

```
TypeError: responseBody is not iterable
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | test("Verify creating new Booking", async ({request})=>
  4  | {
  5  |     let Body = { 
  6  |   "firstname": "Jim", 
  7  |   "lastname": "Brown", 
  8  |   "totalprice": 111, 
  9  |   "depositpaid": true, 
  10 |   "bookingdates": 
  11 |   { 
  12 |     "checkin": "2018-01-01", 
  13 |     "checkout": "2019-01-01" 
  14 |   }, 
  15 |   "additionalneeds": "Breakfast" 
  16 | }
  17 | 
  18 | let response = await request.post("/booking/", {data: Body});
  19 | 
  20 | console.log(response);
  21 |  expect(response.status()).toBe(200);
  22 |  expect(response.statusText()).toBe("OK");
  23 | 
  24 |  let responseBody = await response.json();
  25 | 
  26 |   expect(responseBody.booking).toHaveProperty("firstname");
  27 |   expect(responseBody.booking).toHaveProperty("lastname");
  28 |   expect(responseBody.booking).toHaveProperty("totalprice");
  29 |   expect(responseBody.booking).toHaveProperty("depositpaid");
  30 |   expect(responseBody.booking).toHaveProperty("bookingdates");
  31 | 
> 32 |  for (const item of responseBody) {
     |                     ^ TypeError: responseBody is not iterable
  33 |         expect(item).toHaveProperty("bookingid");
  34 |         expect(typeof item.bookingid).toBe("number");
  35 |     }
  36 | 
  37 | 
  38 | 
  39 | 
  40 | });
  41 | 
  42 | 
  43 | 
```