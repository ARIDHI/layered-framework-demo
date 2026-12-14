import LoginPage from '../pages/LoginPage.js';

class AuthenticationService {

    async login(username: string, password: string): Promise<void> {
        await LoginPage.enterUsername(username);
        await LoginPage.enterPassword(password);
        await LoginPage.clickLogin();
    }

}

export default new AuthenticationService();