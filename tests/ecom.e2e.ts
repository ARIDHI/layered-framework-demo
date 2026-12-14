import { $, expect } from '@wdio/globals';

import Browser from '../infrastructure/Browser.ts';
import AuthenticationService from '../services/AuthenticationService.js';
import { users } from '../test-data/users.js';

describe('Layered Architecture - E-commerce', () => {

    it('should login successfully', async () => {

        await Browser.open('https://www.saucedemo.com');

        await AuthenticationService.login(
            users.standard.username,
            users.standard.password
        );

        await expect($('.title')).toHaveText('Products');
    });

});