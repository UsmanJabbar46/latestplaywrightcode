class LoginFlow {
    static usernameField = '#email1';
    static passwordField = '#password1';
    static loginButton = "//button[text() = 'Sign in']";
    static addToCartButton = "(//button[text() = 'Add to Cart'])[1]";
    static cartButton = "//button[text() = 'Cart']";
    static enrollNowButton = "//button[text() = 'Enroll Now']";
    static Addfield = "//textarea[@name = 'address']"
    static phoneField = "//input[@name = 'phone']"
    static popupButton = "//button[@class = 'action-btn']"
    static verifyContainerText = "//div[@class = 'modal-title h4']"
    static validationPopup = "//div[text() = 'Address is empty']"
    static validationvalue = "//h2[@class='errorMessage']"
    static text = "//input[@type = 'text']"

}
class BasicAuth {
    static basictext = "//div[@id = 'content']"
    
}
class website {
    static hoverbtn = "//a[text() = 'Contact']"
    static verify_text = "//div[@class = 'top-bar-text']"
    static scroll_text = "//h2[text()='Visit Our Projects']"
    static webpagetext =  "//h3[text()= 'Wallpaper Removing']"
    static scroll_screenshot =    "//h2[text() = 'We Provide Services']"
}

class mobile{
    static searchitem = "//input[@placeholder = 'FIND YOUR FAVOURITES']"
    static clickitem = "//a[@class= 'tap-area sm:hidden']"
    static searchtype =  "//input[@placeholder = 'Search for...']"
    static filter =   "//span[@class = 'circle-chevron group-hover:colors group-expanded:rotate']"
}

class fileuploads {
    static fileupload = "//input[@id= 'file-upload']"
    static upload = "//input[@class = 'button']"
    static filetext = "//h3[text()= 'File Uploaded!']"

}
class dropdown {
   static selection = "//select[@id='dropdown']"
}

class checkbox {
    static checkbox1 = "(//input[@type='checkbox'])[1]"
}

class Draganddrop {
    static dragelement = "//div[@id = 'column-a']"
    static dragelement1 = "//div[@id = 'column-b']"
}

class uploaddownloadfile {
    static fileuploadbtn = "//input[@class= 'form-control-file']"
    static filedown = "//a[@id= 'downloadButton']"
}

module.exports = {
LoginFlow,
BasicAuth,
website ,
mobile,
fileuploads,
dropdown,
checkbox,
Draganddrop,uploaddownloadfile
}