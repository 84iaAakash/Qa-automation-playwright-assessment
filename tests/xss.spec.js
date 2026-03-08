import { test, expect } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'

test('XSS injection attempt', async ({ page }) => {

const loginPage = new LoginPage(page)

await loginPage.goto()

await loginPage.login('<script>alert(1)</script>','test')

await expect(page.locator('.flash')).toBeVisible()

})

test('Special character sanitization', async ({ page }) => {

const loginPage = new LoginPage(page)

await loginPage.goto()

await loginPage.login("' OR '1'='1",'password')

await expect(page.locator('.flash')).toBeVisible()

})