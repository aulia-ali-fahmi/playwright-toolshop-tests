# Playwright First Tests — Practice Software Testing Toolshop

Automated UI and API tests using **Playwright** with **TypeScript** for [Practice Software Testing Toolshop](https://practicesoftwaretesting.com).

## What Is Tested (`tests/toolshop.spec.ts`)
1. **Product Listing Load (UI):** Verifies the homepage loads and product cards are visible.
2. **Product Search (UI):** Searches for `"Hammer"` and verifies matching results appear.
3. **Add to Cart (UI):** Selects an in-stock product, clicks *Add to cart*, and verifies the cart badge updates to `1`.
4. **Products Endpoint (API):** Sends `GET /products` to `https://api.practicesoftwaretesting.com/products` and verifies HTTP `200` with non-empty product data.
5. **Empty Search Result — Negative (UI):** Searches for `"xyzabc123"` and verifies the `0 products found for 'xyzabc123'` counter and `There are no products found.` message appear.
6. **Empty Contact Form — Negative (UI):** Submits the Contact form with all required fields blank and verifies all 5 required field validation errors appear.

## How to Run
```bash
npm install
npx playwright install chromium
npx playwright test
```

## Test Report
![Playwright Test Report](./report.jpg)


## Bug Reports

- [Bug Report 01 — Whitespace-only input bypasses required field validation on Contact form](./bug-01.md) (Severity: Medium)

- [Bug Report 02 — Contact form Attachment states files must be 0kb](./bug-02.md) (Severity: Medium)
