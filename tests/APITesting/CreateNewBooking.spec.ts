import { test, expect } from "@playwright/test";

import Ajv from "ajv";

test("Verify creating new Booking", async ({request})=>
{
    let Body = { 
  "firstname": "Jim", 
  "lastname": "Brown", 
  "totalprice": 111, 
  "depositpaid": true, 
  "bookingdates": 
  { 
    "checkin": "2018-01-01", 
    "checkout": "2019-01-01" 
  }, 
  "additionalneeds": "Breakfast" 
}

let response = await request.post("/booking/", {data: Body});

console.log(response);
 expect(response.status()).toBe(200);
 expect(response.statusText()).toBe("OK");

 let responseBody = await response.json();


 console.log(responseBody);

  expect(responseBody).toHaveProperty("booking");
  expect(responseBody.booking).toHaveProperty("firstname");
  expect(responseBody.booking).toHaveProperty("lastname");
  expect(responseBody.booking).toHaveProperty("totalprice");
  expect(responseBody.booking).toHaveProperty("depositpaid");
  expect(responseBody.booking).toHaveProperty("bookingdates");

  const schema = {
          type: 'object',
          properties: {
              firstname: { type: 'string' },
              lastname: { type: 'string' },
              totalprice: { type: 'number' },
              depositpaid: { type: 'number' },
              
          },
          required: ['firstname', 'lastname', 'totalprice', 'depositpaid'],
          additionalProperties: false,
      };
  
      const ajv = new Ajv();   // Initialize Ajv
      const validate = ajv.compile(schema); //returns a validator function
      const isValid = validate(responseBody); //checks if the response matches the schema
  
      expect(isValid).toBeTruthy();
 



});


