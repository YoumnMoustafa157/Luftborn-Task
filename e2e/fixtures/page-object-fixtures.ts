import { test as baseTest } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { JsonReader } from '../utils/json-reader';

type pages = {
    homePage: HomePage;
    searchResultsPage: SearchResultsPage;
};

const testPages = baseTest.extend<pages>({
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    searchResultsPage: async ({ page }, use) => {
        await use(new SearchResultsPage(page,new JsonReader()));
    },
});

export const test = testPages;
export const expect = testPages.expect;
