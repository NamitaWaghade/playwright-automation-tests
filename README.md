# Playwright Automation Tests

![Playwright Tests](https://github.com/NamitaWaghade/playwright-automation-tests/actions/workflows/playwright.yml/badge.svg)

End to end UI tests written in JavaScript with Playwright, running across Chromium, Firefox and WebKit.

## Application under test
[SauceDemo](https://www.saucedemo.com), a demo e-commerce site built for test automation practice.

## What is tested
**Login (`tests/login.spec.js`)**
* Login page title and login button visibility
* Successful login with a valid user
* Error messages for a wrong password, a locked out user and an empty username

**Shopping cart (`tests/cart.spec.js`)**
* Adding a product updates the cart badge
* Removing a product clears the cart badge
* An added product appears on the cart page

9 tests, each run on Chromium, Firefox and WebKit (27 runs in total).

## Tech stack
Playwright (@playwright/test), JavaScript, Node.js, GitHub Actions, HTML reports

## Continuous integration
Every push and pull request to main triggers a GitHub Actions workflow that installs dependencies and browsers, runs the full suite on all three browsers and uploads the HTML report as a build artifact.

## Run locally
    npm ci
    npx playwright install
    npx playwright test
    npx playwright show-report

## Next steps
* Cover the checkout flow and product sorting
* Introduce the Page Object Model to keep tests maintainable
