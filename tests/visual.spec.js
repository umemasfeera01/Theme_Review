// const { test } = require('@playwright/test');
// const percySnapshot = require('@percy/playwright');

// // Adjust your Shopify store URL here
// const STORE_URL = 'https://thapas-technical.myshopify.com/';
// const STORE_PASSWORD = 'ss'; // leave empty if public

// // Utility function to unlock password-protected stores
// async function unlockStore(page) {
//   if (!STORE_PASSWORD) return;
//   await page.goto(`${STORE_URL}/password`);
//   await page.fill('input[name="password"]', STORE_PASSWORD);
//   await page.click('button[type="submit"]');
//   await page.waitForTimeout(5000); // wait for 5 seconds instead

// }

// test('Homepage Visual Snapshot', async ({ page }) => {
//   await unlockStore(page);
//   await page.goto(STORE_URL, { waitUntil: 'networkidle' });

//   // Hide dynamic sections like carousels or animations to avoid false diffs
//   await page.addStyleTag({
//     content: `
//       .slideshow, .announcement-bar, .marquee { visibility: hidden; }
//     `
//   });

//   await percySnapshot(page, 'Homepage - Desktop');
// });

// test('Checkout Page Visual Snapshot', async ({ page }) => {
//   await unlockStore(page);

//   // Step 1: Ensure there's a product in the cart
//   await page.goto(`${STORE_URL}/products/your-test-product`);
//   await page.click('button[name="add"]');
//   await page.waitForTimeout(2000);

//   // Step 2: Go to checkout
//   await page.goto(`${STORE_URL}/checkout`);
//   await page.waitForLoadState('networkidle');

//   await percySnapshot(page, 'Checkout Page - Desktop');
// });



import { test, expect } from '@playwright/test';
import percySnapshot from '@percy/playwright';

const STORE_URL = "https://thapas-technical.myshopify.com/";
const STORE_PASSWORD = 'ss';

async function unlockStore(page) {
  if (!STORE_PASSWORD) return;
  await page.goto(`${STORE_URL}/password`);
  await page.fill('input[name="password"]', STORE_PASSWORD);
  await page.click('button[type="submit"]');
  await page.waitForTimeout(5000); // ✅ updatedd 
}

test('Homepage Visual Snapshot', async ({ page }) => {
  await unlockStore(page);
  await page.goto(STORE_URL);
  await page.waitForTimeout(3000);
  await percySnapshot(page, 'Homepage'); // ✅ Percy snapshot
});

test('Checkout Page Visual Snapshot', async ({ page }) => {
  await unlockStore(page);
  await page.goto(`${STORE_URL}/products/black-t-shirt`,{ waituntil:"commit"});
  await page.waitForTimeout(3000);
  await percySnapshot(page, 'Checkout Page'); // ✅ Percy snapshot
});
