# Playwright Automation Tests

![Playwright Tests](https://github.com/NamitaWaghade/playwright-automation-tests/actions/workflows/playwright.yml/badge.svg)

End to end UI tests written in JavaScript with Playwright, running across Chromium, Firefox and WebKit.

## Application under test
[SauceDemo](https://www.saucedemo.com), a demo e-commerce site built for test automation practice.

## What is tested
Login page validation in `tests/login.spec.js`, including:
* Login page title check
* Visibility of the login button and other key UI elements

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
* Add tests for successful login, locked out users and error messages
* Cover the inventory, cart and checkout flows
* Introduce the Page Object Model to keep tests maintainable
