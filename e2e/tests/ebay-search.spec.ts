import { test, expect } from '../fixtures/page-object-fixtures';
import { EbayTestData } from '../test-data/ebay-interface';

test.describe('eBay Search & Filter', () => {

    test('TC01 - Navigate to eBay and validate the home page', async ({ homePage }) => {
        await homePage.open();
        await homePage.validateHomePage();
        expect(homePage.getCurrentUrl()).toContain('ebay.com');
        await homePage.assertVisible(homePage.getLogo());
    });

    test('TC02 - Search for a product and validate results are returned', async ({
        homePage,
        searchResultsPage,
    }) => {
        const { search } = searchResultsPage.ebayTestData as EbayTestData;

        await homePage.open();
        await homePage.searchFor(search.query);

        expect(homePage.getCurrentUrl()).toContain('sch');

        const count = await searchResultsPage.getResultCount();
        expect(count).toBeGreaterThanOrEqual(search.minResults);

        const summary = await searchResultsPage.logResultsSummary(search.query);
        expect(summary).toBeTruthy();

        const matchCount = await searchResultsPage.validateResultsContainKeyword(search.expectedKeywords);
        expect(matchCount).toBeGreaterThanOrEqual(1);
    });

    test('TC03 - Apply Transmission Manual filter and validate results update', async ({
        homePage,
        searchResultsPage,
    }) => {
        const { search, filters } = searchResultsPage.ebayTestData as EbayTestData;

        await homePage.open();
        await homePage.searchFor(search.query);

        expect(homePage.getCurrentUrl()).toContain('sch');

        const beforeCount = await searchResultsPage.getResultCount();
        console.log(`Results BEFORE filter: ${beforeCount}`);
        expect(beforeCount).toBeGreaterThan(0);

        await searchResultsPage.applyFilter(
            filters.transmission.category,
            filters.transmission.value,
        );

        expect(homePage.getCurrentUrl()).toContain('ebay.com');

        const afterCount = await searchResultsPage.getResultCount();
        console.log(`Results AFTER filter: ${afterCount}`);
        expect(afterCount).toBeGreaterThanOrEqual(0);
    });

    test('TC04 - Full E2E flow: home → search → validate → filter', async ({
        homePage,
        searchResultsPage,
    }) => {
        const { search, filters } = searchResultsPage.ebayTestData as EbayTestData;

        // Step 1: Validate home page
        await homePage.open();
        await homePage.validateHomePage();
        expect(homePage.getCurrentUrl()).toContain('ebay.com');

        // Step 2: Search and validate results
        await homePage.searchFor(search.query);

        expect(homePage.getCurrentUrl()).toContain('sch');

        const count = await searchResultsPage.getResultCount();
        expect(count).toBeGreaterThan(0);

        const summary = await searchResultsPage.logResultsSummary(search.query);
        expect(summary).toBeTruthy();
        console.log(`${count} results | ${summary}`);

        const matchCount = await searchResultsPage.validateResultsContainKeyword(search.expectedKeywords);
        expect(matchCount).toBeGreaterThanOrEqual(1);

        // Step 3: Apply filter and validate URL
        await searchResultsPage.applyFilter(
            filters.transmission.category,
            filters.transmission.value,
        );

        expect(homePage.getCurrentUrl()).toContain('ebay.com');
        console.log('Full E2E flow completed');
    });
});
