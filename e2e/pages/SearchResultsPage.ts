import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { JsonReader } from '../utils/json-reader';
import { EbayTestData } from '../test-data/ebay-interface';

export class SearchResultsPage extends BasePage {
    readonly page: Page;
    private readonly resultsCountText: Locator;
    readonly ebayTestData: object;

    constructor(page: Page, private readonly jsonReader: JsonReader) {
        super(page);
        this.page = page;
        this.resultsCountText = this.page.locator('.srp-controls__count-heading');
        this.ebayTestData = this.jsonReader.readJSONFile<EbayTestData>(
            'e2e\\test-data\\ebay.test-data.json'
        );
    }

    async waitForResults(): Promise<void> {
        await this.page.waitForFunction(
            () => /\d+\s+results?/i.test(document.body.innerText),
            { timeout: 30000 }
        );
    }

    async getResultCount(): Promise<number> {
        await this.waitForResults();
        return this.page.evaluate(() => {
            const match = document.body.innerText.match(/(\d[\d,]*)\s+results?/i);
            return match ? parseInt(match[1].replace(/,/g, ''), 10) : 0;
        });
    }

    async logResultsSummary(query: string): Promise<string> {
        try {
            await this.waitForVisible(this.resultsCountText, 5000);
            const text = (await this.resultsCountText.innerText()).trim();
            console.log(`\nResults for "${query}": ${text}`);
            return text;
        } catch {
            const count = await this.getResultCount();
            const fallback = `${count} items on page`;
            console.log(`\nResults for "${query}": ${fallback}`);
            return fallback;
        }
    }

    async validateResultsContainKeyword(keywords: string[]): Promise<number> {
        const matchCount = await this.page.evaluate((kws: string[]) => {
            const bodyText = document.body.innerText.toLowerCase();
            return kws.filter(kw => bodyText.includes(kw.toLowerCase())).length;
        }, keywords);
        console.log(`${matchCount}/${keywords.length} keywords found in page: ${keywords.join(', ')}`);
        return matchCount;
    }

    async applyFilter(category: string, value: string): Promise<void> {
        console.log(`\nApplying filter: ${category} → ${value}`);
        const filterLink = this.page.locator(
            `a[aria-label*="${value}"], span.cbx:has-text("${value}"), a:has-text("${value}")`
        ).first();
        try {
            await this.scrollToElement(filterLink);
            await filterLink.click();
            await this.waitForNetworkIdle();
            console.log(`Filter "${value}" applied`);
        } catch {
            console.log(`Filter "${value}" not available for this search — skipping`);
        }
    }
}
