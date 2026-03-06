import { Page, Locator, expect } from '@playwright/test';
import config from '../configs/base.config'

export abstract class BasePage {
    protected readonly page: Page;
    readonly ebayBaseURL: string = config.ebayBaseURL;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string): Promise<void> {
        await this.page.goto(url, { waitUntil: 'load' });
    }

    async waitForNetworkIdle(): Promise<void> {
        await this.page.waitForLoadState('load');
    }

    async getTitle(): Promise<string> {
        return this.page.title();
    }

    getCurrentUrl(): string {
        return this.page.url();
    }

    async clickElement(locator: Locator): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.click();
    }

    async typeText(locator: Locator, text: string): Promise<void> {
        await locator.waitFor({ state: 'visible' });
        await locator.fill(text);
    }

    async waitForVisible(locator: Locator, timeout = 10000): Promise<void> {
        await locator.waitFor({ state: 'visible', timeout });
    }

    async assertVisible(locator: Locator): Promise<void> {
        await expect(locator).toBeVisible();
    }

    async assertTitleContains(text: string): Promise<void> {
        await expect(this.page).toHaveTitle(new RegExp(text, 'i'));
    }

    async scrollToElement(locator: Locator): Promise<void> {
        await locator.scrollIntoViewIfNeeded();
    }
}
