const {test} = require('@playwright/test');

test('Browser Context Playwright', async({browser})=> //test(name of the scenario, ({fixtures}))   => equals function()  
{  //async used to exist await function
    
const context = await browser.newContext();
const page = await context.newPage();
await page.goto("https://mail.google.com/mail/u/0/?hl=en#inbox");
});
test('Page Playwright test', async ({page})=>
{          
await page.goto("https://www.google.com/");
});

