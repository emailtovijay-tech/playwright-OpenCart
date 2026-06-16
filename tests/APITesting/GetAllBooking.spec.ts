import { expect, request, test } from "@playwright/test";
import Ajv from 'ajv';

test("Fetching all Booking ID using Get request", async ({request})=>
{

   let res1 = await request.get("/booking");
    expect(res1.ok).toBeTruthy();
    expect(res1.status()).toBe(200);
    console.log(res1);


    let res1body = await res1.json();
    console.log(res1body)

     expect(res1body.length).toBeGreaterThan(0);

     
    for (const item of res1body) {
        expect(item).toHaveProperty("bookingid");
        expect(typeof item.bookingid).toBe("number");
    }


});


// Fetching data of any perticular booking using Path Parameter


let bookingid = 103;

test("Fetch data for particular booking id Using Path parameter", async ({ request }) => {

    const res2 = await request.get(`/booking/${bookingid}`);

    expect(res2.status()).toBe(200);
    expect(res2.ok()).toBeTruthy();

    const res2body = await res2.json();

    console.log(res2body);

    // Validate properties exist
    expect(res2body).toHaveProperty("firstname");
    expect(res2body).toHaveProperty("lastname");
    expect(res2body).toHaveProperty("totalprice");
    expect(res2body).toHaveProperty("depositpaid");
    expect(res2body).toHaveProperty("bookingdates");

    // Validate data types
    expect(typeof res2body.firstname).toBe("string");
    expect(typeof res2body.lastname).toBe("string");
    expect(typeof res2body.totalprice).toBe("number");
    expect(typeof res2body.depositpaid).toBe("boolean");

    // Nested object validation
    expect(res2body.bookingdates).toHaveProperty("checkin");
    expect(res2body.bookingdates).toHaveProperty("checkout");

});


 const firstname = "Jim";
 const lastname = "Brown";

test("Fetch data for particular booking id using query parameter", async ({ request }) => 
    
    {

    const res3 = await request.get("/booking", {params:  {firstname,lastname}});

    expect(res3.status()).toBe(200);
    expect(res3.ok()).toBeTruthy();

    const res3body = await res3.json();

    console.log(res3body);

    expect(res3body.length).toBeGreaterThan(0);

    for (const item of res3body) {
        expect(item).toHaveProperty("bookingid");
        expect(typeof item.bookingid).toBe("number");
    }

});


test('Validate JSON response with schema2', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const responsebody = await response.json();

    // Define the JSON schema
    const schema = {
        type: 'object',
        properties: {
            userId: { type: 'integer' },
            id: { type: 'integer' },
            title: { type: 'string' },
            body: { type: 'string' },
        },
        required: ['userId', 'id', 'title', 'body'],
        additionalProperties: false,
    };

    const ajv = new Ajv();   // Initialize Ajv
    const validate = ajv.compile(schema); //returns a validator function
    const isValid = validate(responsebody); //checks if the response matches the schema

    expect(isValid).toBeTruthy();

});