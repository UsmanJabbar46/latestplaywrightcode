import {test,expect} from "@playwright/test"
const {basictext} = require("../../Locator/Locators")
test("Basic Auth",async({page})=>{
    await page.goto("https://admin:admin@the-internet.herokuapp.com/basic_auth")
    const basisAuth = await page.locator(BasicAuth.basictext).textContent();
    expect(basisAuth).toContain("Congratulations")
 
})