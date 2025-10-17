# SauceDemo Playwright Automation Framework

## Overview
This project is a **Playwright + TypeScript** automation framework for testing the [SauceDemo](https://www.saucedemo.com) website.  
It demonstrates modern automation practices including:
- Logging into the SauceDemo application  
- Adding the ** highest priced ** items to the cart  
- Verifying cart contents and prices  

The framework follows the **Page Object Model (POM)** design for maintainability, uses **fixtures** for authentication setup, and integrates **dotenv** for environment variable management.

---

## Project Structure
PLAYWRIGHT/
├─ src/
│  ├─ fixtures/         → Contains Playwright fixtures (e.g. auth.fixtures.ts for auto-login setup)
│  ├─ pages/            → Page Object Model classes (LoginPage, InventoryPage, CartPage)
│  ├─ utils/            → Helper utilities (price ranking, environment loader)
│  └─ env.ts            → Loads .env credentials
│
├─ tests/               → Test specification files (e.g. Login.spec.ts, add-highest-price-to-cart.spec.ts)
│
├─ playwright.config.ts → Playwright configuration file (browsers, testDir, tracing)
├─ tsconfig.json        → TypeScript compiler configuration
├─ package.json         → Project dependencies and npm scripts
├─ .env                 → Environment variables (not committed to Git)
└─ README.md            → Project documentation

## Setup and Run Instructions

### 1. Prerequisites
Before running the tests, ensure the following are installed:
- Node.js version 18 or later (version 20 recommended)
- npm (comes bundled with Node.js)
- Internet access to install Playwright browsers

### 2. Install Dependencies
From your project root folder (`Playwright`), 
run in the terminal

npm ci

### 3. Install Palywright Browsers- It needs browsers binary(Chrome,Firefox,webkit)
npx playwright install --with-deps

### 4. Run all tests
npx playwright test

### 5.Run a specific test file with headed mode to show browser
npx playwright test tests/add-highest-price-to-cart.spec.ts --headed

### 6.To view the HTML report
npx playwright show-report


