import { test, expect } from '@playwright/test';

// Tambah batas waktu jadi 60 detik biar gak gampang kena timeout pas koneksi lemot
test.setTimeout(60000);

const WEB_URL = 'https://practicesoftwaretesting.com';
const API_URL = 'https://api.practicesoftwaretesting.com';

// TES 1: Halaman produk termuat
test('1. Halaman produk termuat dengan benar', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveTitle(/Toolshop/i);
  const firstProduct = page.locator('[data-test="product-name"]').first();
  await expect(firstProduct).toBeVisible({ timeout: 15000 });
});

// TES 2: Pencarian produk
test('2. Pencarian produk mengembalikan hasil yang sesuai', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });
  await page.locator('[data-test="search-query"]').fill('Hammer');
  await page.locator('[data-test="search-submit"]').click();
  const firstResult = page.locator('[data-test="product-name"]').first();
  await expect(firstResult).toContainText(/hammer/i, { timeout: 15000 });
});

// TES 3: Masuk ke keranjang (Otomatis pilih barang yang ADA stoknya)
test('3. Produk bisa dimasukkan ke keranjang', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  // Tunggu daftar kartu produk muncul dulu
  const availableProduct = page
    .locator('a.card') // Tiap kotak produk di halaman depan adalah <a class="card">
    .filter({ hasNotText: 'Out of stock' }) // Saring: JANGAN pilih yang tulisannya "Out of stock"
    .first(); // Ambil barang pertama yang lolos saringan (pasti ada stok!)

  await expect(availableProduct).toBeVisible({ timeout: 15000 });
  await availableProduct.click();

  // Di halaman detail produk, tombol Add to cart sekarang pasti nyala (enabled)
  const addToCartBtn = page.locator('[data-test="add-to-cart"]');
  await expect(addToCartBtn).toBeEnabled({ timeout: 15000 });
  await addToCartBtn.click();

  // Cek ikon keranjang berubah jadi "1"
  const cartBadge = page.locator('[data-test="cart-quantity"]');
  await expect(cartBadge).toHaveText('1', { timeout: 15000 });
});

// TES 4: API Test
test('4. API GET /products mengembalikan status 200 dan daftar produk', async ({ request }) => {
  const response = await request.get(`${API_URL}/products`);
  expect(response.status()).toBe(200);
  const body = await response.json();
  expect(Array.isArray(body.data)).toBe(true);
  expect(body.data.length).toBeGreaterThan(0);
});

// TES 5 (Negatif): Mencari produk yang tidak ada
test('5. Pencarian kata ngawur menampilkan pesan tidak ada produk', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  await page.locator('[data-test="search-query"]').fill('xyzabc123');
  await page.locator('[data-test="search-submit"]').click();

  // Menggunakan elemen & teks persis dari hasil cek manual
  const resultCount = page.locator('[data-test="search-result-count"]');
  await expect(resultCount).toContainText("0 products found for 'xyzabc123'", { timeout: 15000 });

  const noResults = page.locator('[data-test="no-results"]');
  await expect(noResults).toHaveText('There are no products found.');
});

// TES 6 (Negatif): Mengirim form Contact dalam keadaan kosong
test('6. Kirim form Contact kosong menampilkan pesan error wajib diisi', async ({ page }) => {
  await page.goto(WEB_URL, { waitUntil: 'domcontentloaded' });

  // Klik menu Contact di navigasi, lalu langsung klik tombol Send tanpa mengisi apa pun
  await page.getByRole('link', { name: 'Contact' }).click();
  await page.getByRole('button', { name: 'Send' }).click();

  // Cek elemen alert yang tadi di-inspect
  const firstNameError = page.locator('[data-test="first-name-error"]');
  await expect(firstNameError).toContainText('First name is required', { timeout: 15000 });

  // Cek 4 pesan error lain yang terlihat langsung di layar
  await expect(page.getByText('Last name is required')).toBeVisible();
  await expect(page.getByText('Email is required')).toBeVisible();
  await expect(page.getByText('Subject is required')).toBeVisible();
  await expect(page.getByText('Message is required')).toBeVisible();
});