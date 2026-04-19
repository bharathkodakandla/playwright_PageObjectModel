exports.LoginPage =class LoginPage{
    constructor(page)
    {
        this.page = page;
        this.user_name = page.getByRole('textbox', { name: 'Username' });
        this.user_pass = page.getByRole('textbox', { name: 'Password' });
        this.user_login = page.getByRole('button', { name: ' Login' });
        this.user_logout = page.getByRole('link', { name: 'Logout' });
        
    }
    async pageOpen(){
        await this.page.goto('https://the-internet.herokuapp.com/login');
    }
    async login(name,pass){
        await this.user_name.fill(name);
        await this.user_pass.fill(pass);
        await this.user_login.click();
    }
    async logout()
    {
        await this.user_logout.click();
    }
}