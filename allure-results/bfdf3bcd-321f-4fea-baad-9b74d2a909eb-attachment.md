# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\CreateNewBooking.spec.ts >> Verify creating new Booking
- Location: tests\APITesting\CreateNewBooking.spec.ts:5:5

# Error details

```
Error: expect(received).toBeTruthy()

Received: false
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | 
  3  | import Ajv from "ajv";
  4  | 
  5  | test("Verify creating new Booking", async ({request})=>
  6  | {
  7  |     let Body = { 
  8  |   "firstname": "Jim", 
  9  |   "lastname": "Brown", 
  10 |   "totalprice": 111, 
  11 |   "depositpaid": true, 
  12 |   "bookingdates": 
  13 |   { 
  14 |     "checkin": "2018-01-01", 
  15 |     "checkout": "2019-01-01" 
  16 |   }, 
  17 |   "additionalneeds": "Breakfast" 
  18 | }
  19 | 
  20 | let response = await request.post("/booking/", {data: Body});
  21 | 
  22 | console.log(response);
  23 |  expect(response.status()).toBe(200);
  24 |  expect(response.statusText()).toBe("OK");
  25 | 
  26 |  let responseBody = await response.json();
  27 | 
  28 |   expect(responseBody).toHaveProperty("booking");
  29 |   expect(responseBody.booking).toHaveProperty("firstname");
  30 |   expect(responseBody.booking).toHaveProperty("lastname");
  31 |   expect(responseBody.booking).toHaveProperty("totalprice");
  32 |   expect(responseBody.booking).toHaveProperty("depositpaid");
  33 |   expect(responseBody.booking).toHaveProperty("bookingdates");
  34 | 
  35 |   const schema = {
  36 |           type: 'object',
  37 |           properties: {
  38 |               firstname: { type: 'string' },
  39 |               lastname: { type: 'string' },
  40 |               totalprice: { type: 'number' },
  41 |               depositpaid: { type: 'number' },
  42 |           },
  43 |           required: ['firstname', 'lastname', 'totalprice', 'depositpaid'],
  44 |           additionalProperties: false,
  45 |       };
  46 |   
  47 |       const ajv = new Ajv();   // Initialize Ajv
  48 |       const validate = ajv.compile(schema); //returns a validator function
  49 |       const isValid = validate(responseBody); //checks if the response matches the schema
  50 |   
> 51 |       expect(isValid).toBeTruthy();
     |                       ^ Error: expect(received).toBeTruthy()
  52 |  
  53 | 
  54 | 
  55 | 
  56 | });
  57 | 
  58 | 
  59 | 
```