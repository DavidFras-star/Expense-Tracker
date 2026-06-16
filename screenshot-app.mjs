import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext({ viewport: { width: 1400, height: 900 } });
const page = await ctx.newPage();

// Dashboard
await page.goto('http://localhost:3000');
await page.waitForSelector('text=Dashboard', { timeout: 15000 });
await page.waitForTimeout(1500); // let charts render
await page.screenshot({ path: '/tmp/screenshot-dashboard.png', fullPage: false });
console.log('dashboard done');

// Expenses tab
await page.click('button:has-text("Expenses")');
await page.waitForSelector('text=Showing', { timeout: 5000 });
await page.waitForTimeout(500);
await page.screenshot({ path: '/tmp/screenshot-expenses.png', fullPage: false });
console.log('expenses done');

// Open Add Expense modal
await page.click('button:has-text("Add Expense")');
await page.waitForSelector('text=Add Expense', { timeout: 5000 });
await page.waitForTimeout(300);
await page.screenshot({ path: '/tmp/screenshot-form.png', fullPage: false });
console.log('form done');

await browser.close();
