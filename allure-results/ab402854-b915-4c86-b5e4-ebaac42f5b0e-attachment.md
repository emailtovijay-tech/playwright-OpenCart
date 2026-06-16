# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\CreateNewBooking.spec.ts >> Verify creating new Booking
- Location: tests\APITesting\CreateNewBooking.spec.ts:3:5

# Error details

```
Error: expect(received).toHaveProperty(path)

Expected path: "firstname"
Received path: []

Received value: {"booking": {"additionalneeds": "Breakfast", "bookingdates": {"checkin": "2018-01-01", "checkout": "2019-01-01"}, "depositpaid": true, "firstname": "Jim", "lastname": "Brown", "totalprice": 111}, "bookingid": 1955}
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
> 26 |   expect(responseBody).toHaveProperty("firstname");
     |                        ^ Error: expect(received).toHaveProperty(path)
  27 |   expect(responseBody).toHaveProperty("lastname");
  28 |   expect(responseBody).toHaveProperty("totalprice");
  29 |   expect(responseBody).toHaveProperty("depositpaid");
  30 |   expect(responseBody).toHaveProperty("bookingdates");
  31 | 
  32 |  for(let item of responseBody)
  33 |  {
  34 | 
  35 |   expect(item.bookingid).toBeGreaterThan(0);
  36 |   expect(typeof item.bookingid).toBe("number");
  37 |   expect(typeof item.firstname).toBe("string");
  38 | 
  39 | 
  40 |  }
  41 | 
  42 | 
  43 | 
  44 | 
  45 | });
  46 | 
  47 | 
  48 | 
```