import {test, expect} from '@playwright/test';
test("verify page title",async ({page})=>{
	await page.goto("https://testautomationpractice.blogspot.com/")
	await expect(page).toHaveTitle("Automation Testing Practice")
  await expect(page.getByRole('heading', { name: 'For Selenium, Cypress & Playwright' })).toBeVisible()

})