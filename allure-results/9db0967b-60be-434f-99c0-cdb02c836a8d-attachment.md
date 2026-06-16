# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\GetAllBooking.spec.ts >> Fetch data for particular booking id using query parameter
- Location: tests\APITesting\GetAllBooking.spec.ts:60:5

# Error details

```
Error: expect(received).toHaveProperty(path)

Expected path: "firstname"
Received path: []

Received value: [{"bookingid": 1824}, {"bookingid": 2647}, {"bookingid": 3326}, {"bookingid": 4050}]
```

# Test source

```ts
  1  | import { expect, request, test } from "@playwright/test";
  2  | 
  3  | test("Fetching all Booking ID using Get request", async ({request})=>
  4  | {
  5  | 
  6  |    let res1 = await request.get("/booking");
  7  |     expect(res1.ok).toBeTruthy();
  8  |     expect(res1.status()).toBe(200);
  9  |     console.log(res1);
  10 | 
  11 | 
  12 |     let res1body = await res1.json();
  13 |     console.log(res1body)
  14 | 
  15 |      expect(res1body.length).toBeGreaterThan(0);
  16 | 
  17 | 
  18 | });
  19 | 
  20 | 
  21 | // Fetching data of any perticular booking using Path Parameter
  22 | 
  23 | 
  24 | let bookingid = 103;
  25 | 
  26 | test("Fetch data for particular booking id Using Path parameter", async ({ request }) => {
  27 | 
  28 |     const res2 = await request.get(`/booking/${bookingid}`);
  29 | 
  30 |     expect(res2.status()).toBe(200);
  31 |     expect(res2.ok()).toBeTruthy();
  32 | 
  33 |     const res2body = await res2.json();
  34 | 
  35 |     console.log(res2body);
  36 | 
  37 |     // Validate properties exist
  38 |     expect(res2body).toHaveProperty("firstname");
  39 |     expect(res2body).toHaveProperty("lastname");
  40 |     expect(res2body).toHaveProperty("totalprice");
  41 |     expect(res2body).toHaveProperty("depositpaid");
  42 |     expect(res2body).toHaveProperty("bookingdates");
  43 | 
  44 |     // Validate data types
  45 |     expect(typeof res2body.firstname).toBe("string");
  46 |     expect(typeof res2body.lastname).toBe("string");
  47 |     expect(typeof res2body.totalprice).toBe("number");
  48 |     expect(typeof res2body.depositpaid).toBe("boolean");
  49 | 
  50 |     // Nested object validation
  51 |     expect(res2body.bookingdates).toHaveProperty("checkin");
  52 |     expect(res2body.bookingdates).toHaveProperty("checkout");
  53 | 
  54 | });
  55 | 
  56 | 
  57 |  const firstname = "Jim";
  58 |   const lastname = "Brown";
  59 | 
  60 | test("Fetch data for particular booking id using query parameter", async ({ request }) => {
  61 | 
  62 |     const res3 = await request.get("/booking", {params:
  63 |         {
  64 | 
  65 |         firstname,
  66 |         lastname
  67 |         
  68 |     }
  69 | 
  70 |     });
  71 | 
  72 |     expect(res3.status()).toBe(200);
  73 |     expect(res3.ok()).toBeTruthy();
  74 | 
  75 |     const res3body = await res3.json();
  76 | 
  77 |     console.log(res3body);
  78 | 
  79 |     // Validate properties exist
> 80 |     expect(res3body).toHaveProperty("firstname");
     |                      ^ Error: expect(received).toHaveProperty(path)
  81 |     expect(res3body).toHaveProperty("lastname");
  82 |     expect(res3body).toHaveProperty("totalprice");
  83 |     expect(res3body).toHaveProperty("depositpaid");
  84 |     expect(res3body).toHaveProperty("bookingdates");
  85 | 
  86 |     // Validate data types
  87 |     expect(typeof res3body.firstname).toBe("string");
  88 |     expect(typeof res3body.lastname).toBe("string");
  89 |     expect(typeof res3body.totalprice).toBe("number");
  90 |     expect(typeof res3body.depositpaid).toBe("boolean");
  91 | 
  92 |     // Nested object validation
  93 |     expect(res3body.bookingdates).toHaveProperty("checkin");
  94 |     expect(res3body.bookingdates).toHaveProperty("checkout");
  95 | 
  96 | });
```