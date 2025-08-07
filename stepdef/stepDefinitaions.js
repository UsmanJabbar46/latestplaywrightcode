import { expect } from '@playwright/test';
import { LoginFlow } from '../Locator/Locators';
import Datafile from "../Data/Datafile.json"

class WebInteractions {

    constructor(page) {
        this.page = page;
    }
    async navigateToUrl(pageUrl) {
        await this.page.goto(pageUrl);
    }
    async clickOn(locator) {
        await this.page.click(locator);
    }
   async completeflow() {
        await this.clickOn(LoginFlow.addToCartButton);
        await this.clickOn(LoginFlow.cartButton);
        await this.clickOn(LoginFlow.enrollNowButton);

        await this.enterText(LoginFlow.Addfield, Datafile.address);
        await this.enterText(LoginFlow.phoneField, Datafile.phone);
        await this.clickOn(LoginFlow.popupButton);
        await this.clickOn(LoginFlow.verifyContainerText);
    }
    async hover(locator) {
        await this.page.hover(locator);
    }
    async enterText(locator, value) {
        await this.page.fill(locator, value);
    }
    async textValidation(locator, assertionValue) {
        const element = this.page.locator(locator); 
        await expect(element.nth(0)).toHaveText(assertionValue);
    }
    async scroll(locator) {
        await this.page.locator(locator).scrollIntoViewIfNeeded();
    }
    async viewport(viewportSize) {
        await this.page.setViewportSize(viewportSize);
    }
    async waitForSelector(locator) {
        await this.page.waitForSelector(locator);
    }
    async waitfortime(locator) {
        await this.page.waitForTimeout(locator);
    }
    async screenshot(locator, filename = 'header.png') {
        const element = this.page.locator(locator);
        await element.screenshot({ path: `Screenshot/${filename}` });
    } 
    async searchbar(locator, value) {
      await this.page.fill(locator, value);
      await this.page.keyboard.press('Enter'); 

    }
    async fileupload(locator){
        await this.page.locator(locator).setInputFiles("/Users/macbookpro/Downloads/Adil_Shahid.pdf")
    }
    async isVisible(locator) {
     const element = this.page.locator(locator);
     return await element.isVisible();
    }
    
    async dropdown(locator, value) {
     await this.page.selectOption(locator, { value });
    }

    async draganddrop(sourceLocator, targetLocator) {
      const source = this.page.locator(sourceLocator);
      const target = this.page.locator(targetLocator);
      await source.dragTo(target);
    }

//     async downloadfile(locator,locatorclick){
//         await this.fileupload(locator); 
//         await this.clickOn(locatorclick);
// }

//    async imagecomaparison(locator){
//       const element = this.page.locator(locator)
//       await expect(element).toHaveScreenshot("fascebook_username.png");
//     }

//     async fullpagescreenshot(filename = 'fullpage.png'){
//             await this.page.screenshot({
//             path: `Screenshot/${filename}`,
//             fullPage: true
//         });

// }
    async Verifypageurl(Baseurl){
        await expect(this.page).toHaveURL(Baseurl)
    }

    async pagetitle(char){
        await expect(this.page).toHaveTitle(char)

    }

}
export { WebInteractions }; 

