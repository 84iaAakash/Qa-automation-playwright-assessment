import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'

test('Valid login', async ({ page }) => {

const loginPage = new LoginPage(page)

await loginPage.goto()

await loginPage.login('tomsmith','SuperSecretPassword!')

await expect(page).toHaveURL(/secure/)

})

test('Invalid login', async ({ page }) => {

const loginPage = new LoginPage(page)

await loginPage.goto()

await loginPage.login('wrongUser','wrongPassword')

await expect(page.locator('.flash')).toContainText('invalid')

})

test('Bot detection simulation', async ({ request }) => {

for(let i=0;i<10;i++){

const response = await request.post(
'https://the-internet.herokuapp.com/authenticate',
{
form:{
username:'botUser',
password:'botPassword'
}
})

console.log(response.status())

}

})