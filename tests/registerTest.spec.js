const { test } = require('@playwright/test');
const { RegisterPage } = require('../pages/registerPage');

test('registration page', async ({ page }) => {
  const register = new RegisterPage(page);

  await register.goToRegistration('test_1@example.com');

  await register.fillForm({
    firstName: 'Shagun',
    lastName: 'Singhal',
    address: 'G-2/12,13 Budhvihar Delhi',
    email: 'ss@example.com',
    phone: '9876543210',
    skill: 'Java',
    country: 'India',
    selectCountry: 'India',
    year: '2001',
    month: 'December',
    day: '20',
    password: 'Pass1234',
    confirmPassword: 'Pass1234'
  });
});
