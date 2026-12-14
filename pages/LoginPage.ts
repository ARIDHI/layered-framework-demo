import { $, expect } from '@wdio/globals';

class LoginPage {

    private get usernameInput() {
        return $('#user-name');
    }

    private get passwordInput() {
        return $('#password');
    }

    private get loginButton() {
        return $('#login-button');
    }

    async enterUsername(username: string): Promise<void> {
        await this.usernameInput.setValue(username);
    }

    async enterPassword(password: string): Promise<void> {
        await this.passwordInput.setValue(password);
    }

    async clickLogin(): Promise<void> {
        await this.loginButton.click();
    }

    async verifyLoginPage(): Promise<void> {
        await expect(this.loginButton).toBeDisplayed();
    }
}

export default new LoginPage();