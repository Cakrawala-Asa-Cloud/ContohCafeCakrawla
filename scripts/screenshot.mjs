/**
 * Screenshot QA helper (dev only).
 * Jalankan: node scripts/screenshot.mjs [url]
 */
import puppeteer from "puppeteer-core";

const url = process.argv[2] ?? "http://localhost:4173/";
const executablePath =
  process.env.CHROME_PATH ?? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });

const errors = [];
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});

await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
await new Promise((resolve) => setTimeout(resolve, 3000));

await page.screenshot({ path: ".preview-hero.png" });

// Scroll perlahan agar semua animasi whileInView terpicu.
const total = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y < total; y += 500) {
  await page.evaluate((top) => window.scrollTo(0, top), y);
  await new Promise((resolve) => setTimeout(resolve, 120));
}
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((resolve) => setTimeout(resolve, 900));

await page.screenshot({ path: ".preview-full.png", fullPage: true });

await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 1 });
await new Promise((resolve) => setTimeout(resolve, 500));
await page.evaluate(() => window.scrollTo(0, 0));
await new Promise((resolve) => setTimeout(resolve, 500));
await page.screenshot({ path: ".preview-mobile.png", fullPage: true });

const title = await page.title();
const heading = await page.$eval("h1", (node) => node.textContent?.trim());
const sections = await page.$$eval("section", (nodes) => nodes.length);
const canvases = await page.$$eval("canvas", (nodes) => nodes.length);
const seo = await page.evaluate(() => ({
  jsonLd: document.querySelectorAll('script[type="application/ld+json"]').length,
  canonical: document.querySelector('link[rel="canonical"]')?.href,
  description: document.querySelector('meta[name="description"]')?.content?.slice(0, 60),
  ogImage: document.querySelector('meta[property="og:image"]')?.content,
  manifest: document.querySelector('link[rel="manifest"]')?.getAttribute("href"),
}));

console.log(
  JSON.stringify({ title, heading, sections, canvases, seo, errors }, null, 2)
);
await browser.close();
