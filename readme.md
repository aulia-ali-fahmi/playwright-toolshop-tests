# Playwright First Tests — Practice Software Testing Toolshop

Automated UI and API tests using **Playwright** with **TypeScript** for [Practice Software Testing Toolshop](https://practicesoftwaretesting.com).

## What Is Tested (`tests/toolshop.spec.ts`)
1. **Product Page Load (UI):** Verifies the homepage loads and product cards are visible.
2. **Product Search (UI):** Searches for `"Hammer"` and verifies matching results appear.
3. **Add to Cart (UI):** Selects an in-stock product, clicks *Add to cart*, and verifies the cart badge updates to `1`.
4. **Products Endpoint (API):** Sends `GET /products` to `https://api.practicesoftwaretesting.com/products` and verifies HTTP `200` with non-empty product data.

## How to Run
```bash
npm install
npx playwright install chromium
npx playwright test
```

## Test Report
![Playwright Test Report](./report.jpg)
```