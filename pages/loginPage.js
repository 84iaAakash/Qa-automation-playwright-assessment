export class LoginPage {

constructor(page){
this.page = page
this.username = '#username'
this.password = '#password'
this.loginButton = 'button[type="submit"]'
this.errorMessage = '.flash'
this.logoutButton = '.button.secondary'
}

async goto(){
await this.page.goto('/login')
}

async login(username,password){

await this.page.fill(this.username, username)
await this.page.fill(this.password, password)

await this.page.click(this.loginButton)

}

}