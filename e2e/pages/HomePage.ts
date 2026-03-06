import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
    readonly page: Page;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;
    private readonly logo: Locator;

    constructor(page: Page) {
        super(page);
        this.page = page;
        this.searchInput = this.page.locator('#gh-ac');
        this.searchButton = this.page.locator('#gh-search-btn');
        this.logo = this.page.locator('#gh-logo');
    }

    async open(): Promise<void> {
        await this.navigate(this.ebayBaseURL);
    }

    async validateHomePage(): Promise<void> {
        await this.assertTitleContains('eBay');
        await this.assertVisible(this.searchInput);
        await this.assertVisible(this.logo);
    }

    async searchFor(query: string): Promise<void> {
        await this.typeText(this.searchInput, query);
        await this.clickElement(this.searchButton);
        await this.page.waitForURL('**/sch/**', { timeout: 30000 });
    }

    getLogo(): Locator {
        return this.logo;
    }
}
