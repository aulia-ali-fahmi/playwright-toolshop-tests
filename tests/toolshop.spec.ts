import { test, expect } from '@playwright/test';

// Tambah batas waktu jadi 60 detik biar gak gampang kena timeout pas koneksi lemot
test.setTimeout(60000);

const WEB_URL = 'https://practicesoftwaretesting.com';
const API_URL = 'https://api.practicesoftwaretesting.com';

// TES 1: Halaman produk termuat
test('1. Product listing page loads correctly', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Toolshop/i);
  const firstProduct = page.locator('[data-test="product-name"]').first();
  await expect(firstProduct).toBeVisible({ timeout: 15000 });
});

// TES 2: Pencarian produk
test('2. Product search returns matching results', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-test="search-query"]').fill('Hammer');
  await page.locator('[data-test="search-submit"]').click();
  const firstResult = page.locator('[data-test="product-name"]').first();
  await expect(firstResult).toContainText(/hammer/i, { timeout: 15000 });
});

// TES 3: Masuk ke keranjang (otomatis pilih barang yang ada stoknya)
test('3. Available product can be added to cart', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  const availableProduct = page
    .locator('a.card')
    .filter({ hasNotText: 'Out of stock' })
    .first();

  await expect(availableProduct).toBeVisible({ timeout: 15000 });
  await availableProduct.click();

  const addToCartBtn = page.locator('[data-test="add-to-cart"]');
  await expect(addToCartBtn).toBeEnabled({ timeout: 15000 });
  await addToCartBtn.click();

  const cartBadge = page.locator('[data-test="cart-quantity"]');
  await expect(cartBadge).toHaveText('1', { timeout: 15000 });
});

// TES 4: API Test (cek gudang data belakang langsung)
test('4. API GET /products returns 200 and non-empty product list', async ({ request }) => {
  const response = await request.get(`${API_URL}/products`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

// TES 5 (Negatif): Mencari produk yang tidak ada
test('5. Searching non-existent product shows empty state message', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  await page.locator('[data-test="search-query"]').fill('xyzabc123');
  await page.locator('[data-test="search-submit"]').click();

  const resultCount = page.locator('[data-test="search-result-count"]');
  await expect(resultCount).toContainText("0 products found for 'xyzabc123'", { timeout: 15000 });

  const noResults = page.locator('[data-test="no-results"]');
  await expect(noResults).toHaveText('There are no products found.');
});

// TES 6 (Negatif): Mengirim form Contact dalam keadaan kosong
test('6. Submitting empty contact form displays required validation errors', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  await page.getByRole('link', { name: 'Contact' }).click();
  await page.getByRole('button', { name: 'Send' }).click();

  const firstNameError = page.locator('[data-test="first-name-error"]');
  await expect(firstNameError).toContainText('First name is required', { timeout: 15000 });

  await expect(page.getByText('Last name is required')).toBeVisible();
  await expect(page.getByText('Email is required')).toBeVisible();
  await expect(page.getByText('Subject is required')).toBeVisible();
  await expect(page.getByText('Message is required')).toBeVisible();
});