export async function detectCaptcha(page){

const captcha = page.locator('#captcha')

if(await captcha.count() > 0){

console.log('Captcha detected - waiting for manual solve')

await page.waitForTimeout(10000)

}

}