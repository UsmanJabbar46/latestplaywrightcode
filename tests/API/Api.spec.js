import { test, expect } from '@playwright/test';
import testData from "../../Data/Iterativeapproch"

test('API GET REQUEST', async ({ request }) => {
  const starttime = Date.now();
  const response = await request.get('https://be.vstellar-qa.ourlocalserver.com/api/blog-page-video-sections?populate[categories][populate][cards][populate]=*');
  
  expect(response.status()).toBe(200);
 
  const body = await response.json();

  expect(body.data[0]).toHaveProperty('categories')

  expect(body.data[0].categories.category).toBe('api-testing')

  expect(response.headers()["content-type"]).toContain("application/json")

  const endtime = Date.now();

  const duration = endtime - starttime

  expect(duration).toBeLessThan(2000)

});

test("API post request", async ({ request }) => {

  const payload = {
    firstName: "daniyal",
    lastName: "rauf",
    email: "aanialfaeedkhi@gmail.com",
    password: "uwrti1223$"
  };

  const response = await request.post("https://be.vstellar-qa.ourlocalserver.com/api/end-users", {
    headers: {
      'Content-Type': 'application/json'
    },
    data: {
      data: payload  
    }
  });

  const responseBody = await response.json();

  expect(response.status()).toBe(201); 
});


// const testData = [
//   {
//     firstName: "murtaza",
//     lastName: "faris",
//     email: "mutazaali@gmail.com",
//     password: "xweray196$"
//   },

//     {
//     firstName: "daniyal",
//     lastName: "rauf",
//     email: "daniyalfreedsaddd@gmail.com",
//     password: "uwrti1273$"
//   },
//   {
//     firstName: "taqi",
//     lastName: "wahab",
//     email: "taqii@gmail.com",
//     password: "Qwerty129$"
//   },
//   {
//     firstName: "ali",
//     lastName: "asfar",
//     email: "asfarr2@gmail.com",
//     password: "Qwert1123$"
//   }
// ];

// for(const data of testData) {
//   test(`POST request for ${data.firstName} ${data.lastName}`, async ({ request }) => {
//     const startTime = Date.now();

//     const response = await request.post("https://be.vstellar-qa.ourlocalserver.com/api/end-users", {
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       data:{data}
//     });
//     const body = await response.json();
//     const endTime = Date.now();
//     const duration = endTime - startTime;
//     expect(response.status()).toBe(201);
//      expect(duration).toBeLessThan(5000);
//   })
// }

for (const data of testData) {
  
  test(`POST request for ${data.firstName} ${data.lastName}`, async ({ request }) => {
    const startTime = Date.now();

    const payload = {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      password: data.password
    };

    const response = await request.post("https://jsonplaceholder.typicode.com/posts", {
      headers: {
        'Content-Type': 'application/json'
      },
      data: { data: payload }
    });

    const body = await response.json();
    const endTime = Date.now();
    const duration = endTime - startTime;

    expect(response.status()).toBe(201);
    expect(duration).toBeLessThan(5000);
  });
}
