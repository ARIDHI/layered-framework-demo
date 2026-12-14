import { browser } from '@wdio/globals';

class Browser {
    async open(url: string): Promise<void> {
        await browser.url(url);
    }

    async refresh(): Promise<void> {
        await browser.refresh();
    }

    async getCurrentUrl(): Promise<string> {
        return await browser.getUrl();
    }
}

export default new Browser();