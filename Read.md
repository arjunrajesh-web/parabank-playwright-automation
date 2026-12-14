# ParaBank Test Automation (Playwright + TypeScript)

End-to-end UI and API test automation for the
[ParaBank demo banking application](https://parabank.parasoft.com/parabank/index.htm).

## Tech stack
- Playwright Test
- TypeScript
- Page Object Model + custom fixtures
- GitHub Actions (CI)

## Project structure
```
├── tests/ui        # UI specs, one file per module
├── tests/api       # API specs
├── pages/          # Page objects
├── fixtures/       # Custom fixtures (page objects, fresh registered user, API client)
├── api/            # API client wrapper
├── test-data/      # Negative / data-driven test data
├── utils/          # Data generator, helpers, constants
├── types/          # Shared TypeScript types
└── .github/workflows/playwright.yml
```

## Setup
```bash
npm ci
npx playwright install
cp .env.example .env
```

## Run tests
| Command | What it runs |
|---|---|
| `npm run test:smoke` | Critical-path smoke tests (`@smoke`) |
| `npm test` | Entire suite |
| `npm run test:ui` | UI tests only |
| `npm run test:api` | API tests only |
| `npm run test:headed` | Run with a visible browser |
| `npm run report` | Open the last HTML report |

## Coverage
Registration, login/logout, accounts overview, open account,
transfer funds (with balance verification), bill pay, and REST API checks
for accounts, transfers and bill payments.

## Design notes
- Each test registers its own unique user, so tests do not depend on shared data.
- The public ParaBank site is shared and can be slow, so workers are kept low and retries are enabled.
- Smoke tests run on every push. The full suite runs nightly.

## CI
GitHub Actions runs smoke tests on push and pull requests,
and the full suite nightly or on manual trigger.
The HTML report is uploaded as a build artifact.