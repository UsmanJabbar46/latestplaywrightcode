import { test, devices } from '@playwright/test';
import { WebInteractions } from '../../stepdef/stepDefinitaions';
import { mobile } from '../../Locator/Locators';
import Datafile from "../../Data/Datafile.json"

 
test.use({
    ...devices['Galaxy A55'],
      // viewport: { width: 430, height: 932 },

})
 
test("For iPhone 12 Mobile testing", async ({ page }) => {

    test.setTimeout(60000); 
    const drivers = new WebInteractions(page);
    await drivers.navigateToUrl("https://charcoal.com.pk/");
    await drivers.isVisible(mobile.clickitem)
    await drivers.clickOn(mobile.clickitem);
    await drivers.searchbar(mobile.searchtype, Datafile.SearchValue);
    // await page.waitForTimeout(3000);
    await drivers.isVisible(mobile.filter)
    // await drivers.clickOn(mobile.mobile);


});
 
test("for android devices" ,async({page})=>{
    const drivers = new WebInteractions(page);
    await  drivers.navigateToUrl("https://charcoal.com.pk/");
    await page.waitForTimeout(3000)

})
 
