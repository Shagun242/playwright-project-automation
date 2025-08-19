exports.RegisterPage = class RegisterPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.locator('#email');
    this.enterButton = page.locator('#enterimg');
    this.firstName = page.locator('input[placeholder="First Name"]');
    this.lastName = page.locator('input[placeholder="Last Name"]');
    this.address = page.locator('textarea');
    this.emailAddress = page.locator('input[type="email"]');
    this.phone = page.locator('input[type="tel"]');
    this.genderMale = page.locator('input[value="Male"]');
    this.hobbyCricket = page.locator('input[value="Cricket"]');
    this.uploadInput = page.locator('input[type="file"]');
    this.languageBox = page.locator('#msdd');
    this.languageOption = page.locator("//a[text()='English']");
    this.skillsDropdown = page.locator('#Skills');
    this.countryDropdown = page.locator('#countries');
    this.selectCountryDropdown = page.locator('.select2-selection');
    this.selectCountryInput = page.locator('.select2-search__field');
    this.year = page.locator('#yearbox');
    this.month = page.locator('select[placeholder="Month"]');
    this.day = page.locator('#daybox');
    this.password = page.locator('#firstpassword');
    this.confirmPassword = page.locator('#secondpassword');
    this.submitButton = page.locator('#submitbtn');
  }

  async goToRegistration(email) {
    await this.page.goto('https://demo.automationtesting.in/');
    await this.emailInput.fill(email);
    await this.enterButton.click();
  }

  async fillForm(data) {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.address.fill(data.address);
    await this.emailAddress.fill(data.email);
    await this.phone.fill(data.phone);
    await this.page.locator('input[value="FeMale"]').check();         
    await this.hobbyCricket.check();                                  
    await this.page.locator('input[value="Movies"]').check();  
    await this.uploadInput.setInputFiles('uploads/profile.jpg');
       

    await this.languageBox.click();

// Wait for <a> options to appear inside the dropdown
const englishOption = this.page.locator('a.ui-corner-all', { hasText: 'English' });
await englishOption.waitFor({ state: 'visible' });
await englishOption.click();


    await this.page.click('body'); 
    await this.skillsDropdown.selectOption(data.skill);
    const options = await this.countryDropdown.locator('option').allTextContents();

    if (options.length <= 1) {
        console.log('Country dropdown has no real options. Please fill it manually.');
    } else {
         await this.countryDropdown.selectOption({ label: data.country });
}

    await this.selectCountryDropdown.click();
    await this.selectCountryInput.fill(data.selectCountry);
    await this.selectCountryInput.press('Enter');
    await this.year.selectOption(data.year);
    await this.month.selectOption(data.month);
    await this.day.selectOption(data.day);
    await this.password.fill(data.password);
    await this.confirmPassword.fill(data.confirmPassword);
    await this.submitButton.click();
  }
};
