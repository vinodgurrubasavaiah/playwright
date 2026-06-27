import {test,expect,Locator} from '@playwright/test';

test('xpath demo',async ({page})=>
{

  // await page.goto("https://www.edgewordstraining.co.uk/demo-site/")
  // const absolute:Locator= page.locator("xpath=/html[1]/body[1]/div[6]/header[1]/div[2]/div[1]/a[1]/img[1]")
  // await expect(absolute).toBeVisible()

 await page.goto("https://demowebshop.tricentis.com/")
  const relative:Locator= page.locator("//h2/a[contains(@href,'computer')]")
  relative.count().then((count)=>{
    console.log("count of computer link is "+count)
  })  
  await expect(relative).toBeVisible()


})

