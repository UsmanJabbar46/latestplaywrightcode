import { test, } from '@playwright/test';
import { LoginFlow,fileuploads,dropdown,checkbox,Draganddrop} from '../../Locator/Locators';
import { WebInteractions } from "../../stepdef/stepDefinitaions"
import Datafile from "../../Data/Datafile.json"

test.only("Happy path flow", async ({ page}) => {
    // test.setTimeout(40000);
    const drivers = new WebInteractions(page);
    await drivers.navigateToUrl("https://freelance-learn-automation.vercel.app/login")
    await drivers.enterText(LoginFlow.usernameField, Datafile.username);
    await drivers.enterText(LoginFlow.passwordField,Datafile.password);
    await drivers.clickOn(LoginFlow.loginButton);
    await drivers.Verifypageurl("https://freelance-learn-automation.vercel.app/")
    await drivers.completeflow();
    await drivers.pagetitle('Learn Automation Courses')
})

test("File upload",async({page})=>{

    const drivers = new WebInteractions(page);
    await drivers.navigateToUrl("https://the-internet.herokuapp.com/upload")
    await drivers.fileupload(fileuploads.fileupload)
    await drivers.clickOn(fileuploads.upload)
    await drivers.textValidation(fileuploads.filetext,Datafile.verifyfiletext);
    await drivers.screenshot(fileuploads.filetext,'verifytext.png');
})

test("dropdown functionaality",async({page})=>{
     test.setTimeout(60000); 
     const drivers = new WebInteractions(page);
     await drivers.navigateToUrl("https://the-internet.herokuapp.com/dropdown")
     await drivers.clickOn(dropdown.selection)
     await drivers.dropdown(dropdown.selection,Datafile.dropValue)
     await drivers.waitfortime(Datafile.waitForTimeout)
})

test("Checkbox functionality",async({page})=>{
     test.setTimeout(60000); 
     const drivers = new WebInteractions(page);
     await drivers.navigateToUrl("https://the-internet.herokuapp.com/checkboxes")
     await drivers.clickOn(checkbox.checkbox1)
     await drivers.waitfortime(Datafile.waitForTimeout)


})

test("drag and drop functionality",async({page})=>{
    test.setTimeout(40000);
    const drivers = new WebInteractions(page);
    await drivers.navigateToUrl("https://the-internet.herokuapp.com/drag_and_drop")
    await drivers.draganddrop(Draganddrop.dragelement,Draganddrop.dragelement1)

})


