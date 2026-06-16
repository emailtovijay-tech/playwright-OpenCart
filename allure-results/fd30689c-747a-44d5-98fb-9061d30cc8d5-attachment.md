# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITesting\GetAllBooking.spec.ts >> Fetching all Booking ID using Get request
- Location: tests\APITesting\GetAllBooking.spec.ts:3:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: [Function status]
```

# Test source

```ts
  1  | import { expect, request, test } from "@playwright/test";
  2  | 
  3  | test("Fetching all Booking ID using Get request", async ({request})=>
  4  | {
  5  | 
  6  |     let response = await request.get("https://restful-booker.herokuapp.com/booking/");
  7  |     expect(response.ok).toBeTruthy();
> 8  |     expect(response.status).toBe(200);
     |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  9  | 
  10 | });
```