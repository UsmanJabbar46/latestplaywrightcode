import { test } from "@playwright/test";
import { WebInteractions } from "../../stepdef/stepDefinitaions";
import Datafile from "../../Data/Datafile.json";
import { LoginFlow, website,uploaddownloadfile} from "../../Locator/Locators";

test("test the website", async ({ page }) => {
  const driver = new WebInteractions(page);

  await driver.navigateToUrl("https://www.facebook.com/");
  await driver.enterText(LoginFlow.text, Datafile.username);
  await driver.screenshot(LoginFlow.text, 'facebook_username.png');

});

test("Test the Random website with custom viewport", async ({ page }) => {
  const driver = new WebInteractions(page);
  await driver.navigateToUrl("https://egpropainting.com/");
  await driver.viewport(Datafile.viewport); 
  await driver.hover(website.hoverbtn);
  await driver.textValidation(website.verify_text, Datafile.textheader);
  await driver.scroll(website.scroll_text);
  await driver.screenshot(website.scroll_text, 'egpro_scroll.png');


});

test("Popup functionality",async({page})=>{
    test.setTimeout(60000)
    const driver = new WebInteractions(page);
    await driver.navigateToUrl("https://egpropainting.com/");
    await  driver.scroll(website.webpagetext)
    await driver.waitfortime(30000)

})

test("download the file",async({page})=>{

    test.setTimeout(40000)
    const driver = new WebInteractions(page);
    await driver.navigateToUrl("https://demoqa.com/upload-download");
    await driver.downloadfile(uploaddownloadfile.fileuploadbtn,uploaddownloadfile.filedown)
    await driver.waitfortime(Datafile.waitForTimeout)
})

// test("image comparsion",async({page})=>{
//     test.setTimeout(40000)
//     const driver = new WebInteractions(page);
//     await driver.navigateToUrl("https://egpropainting.com/");
//     await driver.imagecomaparison(website.scroll_text)

// })

// test("fullpage fullscreenshot",async({page})=>{
//     test.setTimeout(40000)
//     const driver = new WebInteractions(page);
//     await driver.navigateToUrl("https://egpropainting.com/");
//     await  driver.scroll(website.scroll_screenshot)
//     await driver.fullpagescreenshot()

// })








