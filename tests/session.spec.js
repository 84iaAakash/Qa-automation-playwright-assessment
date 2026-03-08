import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'

test('Session invalid after logout', async ({ page }) => {

const loginPage = new LoginPage(page)

await loginPage.goto()

await loginPage.login('tomsmith','SuperSecretPassword!')

await page.click('.button.secondary')

await page.goto('/secure')

await expect(page).toHaveURL(/login/)

})

test('Validate cookie security flags', async ({ context }) => {

const cookies = await context.cookies()

for(const cookie of cookies){

expect(cookie.secure).toBeTruthy()

}

})