# QA Automation Framework

> **Stack:** TypeScript · SuperTest · Jest · Playwright · Page Object Model

---

## Project Structure

```
Luftborn_API_WEB_TASK/
e2e/
│   ├── pages/
│   │   ├── BasePage.ts               # Abstract base with reusable browser actions
│   │   ├── HomePage.ts               # eBay homepage POM
│   │   └── SearchResultsPage.ts      # eBay search results + filter POM
│   ├── tests/
│   │   └── ebay-search.spec.ts       # Full E2E test suite
├   |── fixtures/
│   │   └── page-object-fixtures.ts   # Handles all imports
│   ├── utils/
│   │   └── json-reader.ts            # Reads test data from JSON — no hardcoding
│   └── data/
│       └── test-data.json            # All test data lives here
│
├── postman/
│   ├── ReqRes-Collection.postman_collection.json
│   └── ReqRes-Environment.postman_environment.json
│
├── jest.config.ts
├── playwright.config.ts
├── tsconfig.json
└── package.json
```

---

## Quick Start

### 1. Install dependencies
```bash
npm install
npx playwright install chromium
```

### 2. Run E2E tests (Playwright)
```bash
npm run test:e2e
```

### 3. Run E2E headed (see browser)
```bash
npm run test:e2e:headed
```

### 4. View E2E HTML report
```bash
npm run test:e2e:report
```

## E2E Tests (Playwright + POM)

### Test Cases
| Test | Description |
|---|---|
| TC01 | Navigate to eBay and validate the main page |
| TC02 | Search for product and validate results + log count |
| TC03 | Apply Transmission → Manual filter from LHS panel |
| TC04 | Full E2E flow combining all steps |

### Design Patterns
- **Page Object Model** — `BasePage`, `HomePage`, `SearchResultsPage`
- **External data source** — All test data in `e2e/data/test-data.json`
- **DataLoader singleton** — Typed JSON loader, zero hardcoded strings in tests
- **Layered selectors** — Multiple fallback selector strategies for resilience

### Updating Test Data
Edit `e2e/data/test-data.json` to change search query, filters, or expected values — no test file changes needed:

```json
{
  "search": {
    "query": "mazda mx-5",
    "expectedResultsContain": ["mazda", "mx-5", "miata"],
    "minExpectedResults": 1
  },
  "filters": {
    "transmission": {
      "category": "Transmission",
      "value": "Manual"
    }
  }
}
```

---

## Postman Collection

Import both files from the `postman/` directory:

1. `ReqRes-Collection.postman_collection.json` — Collection with all requests + tests
2. `ReqRes-Environment.postman_environment.json` — Environment variables

**Variables:**
| Variable | Default Value | Description |
|---|---|---|
| `baseUrl` | `https://reqres.in` | Base API URL |
| `userName` | `Youmna Tester` | Used in POST request body |
| `userJob` | `QA Engineer` | Used in POST request body |
| `firstUserId` | _(set at runtime)_ | Captured from GET response |
| `createdUserId` | _(set at runtime)_ | Captured from POST response |

---

## Reports

| Type | Location |
|---|---|
| Playwright HTML | `reports/e2e/index.html` |
| Playwright JSON | `reports/e2e/results.json` |

---

## Configuration

- **`playwright.config.ts`** — Browser, timeout, reporter, retry settings
- **`tsconfig.json`** — Strict TypeScript, ES2020, path aliases
