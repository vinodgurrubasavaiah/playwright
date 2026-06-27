import {test, expect, Locator} from '@playwright/test';
test("Verify pw locators", async ({page}) => {

await page.goto("https://demowebshop.tricentis.com/")
// const logo:Locator =page.getByAltText("MagepTricentis Demo Web Shoplaza")
// await expect(logo).toBeVisible()
await expect(page.getByText("Welcome to our store")).toBeVisible()
 await page.getByRole("link",{name:"Register"}).click()
 await expect(page.getByRole("heading",{name:"Register"})).toBeVisible()
// await page.getByLabel("gender").fill("male")

 await page.getByLabel("First name:").fill("vinod")
 await page.getByLabel("Last name:").fill("g")
 await page.getByLabel("Email:").fill("vinod@gmail.com")
//  await page.getByPlaceholder("Search store").fill("Search store")
})