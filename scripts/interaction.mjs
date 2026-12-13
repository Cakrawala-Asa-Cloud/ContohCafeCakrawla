import puppeteer from "puppeteer-core";

const browser = await puppeteer.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
  args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 950 });
const errors = [];
page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(`console: ${message.text()}`);
});
await page.evaluateOnNewDocument(() => {
  window.__openedLinks = [];
  window.open = (url) => {
    window.__openedLinks.push(url);
    return null;
  };
});

await page.goto("http://localhost:4173/", { waitUntil: "networkidle2" });
await new Promise((r) => setTimeout(r, 2800));

/* Mobile menu */
await page.setViewport({ width: 390, height: 844 });
await new Promise((r) => setTimeout(r, 600));
await page.click("#menuToggle");
await new Promise((r) => setTimeout(r, 900));
const mobileMenu = await page.evaluate(() => {
  const menu = document.querySelector("#mobileMenu");
  return {
    open: menu?.classList.contains("is-open"),
    aria: menu?.getAttribute("aria-hidden"),
    bodyLocked: document.body.classList.contains("menu-open"),
    active: document.activeElement?.textContent?.trim(),
  };
});
await page.screenshot({ path: ".preview-menu.png" });
await page.click('#mobileMenu a[href="#menu"]');
await new Promise((r) => setTimeout(r, 1200));
const menuClosed = await page.evaluate(
  () => !document.querySelector("#mobileMenu")?.classList.contains("is-open")
);

/* Tabs + preview */
await page.setViewport({ width: 1440, height: 950 });
await new Promise((r) => setTimeout(r, 500));
const before = await page.$eval(".menu-image-wrap img", (img) => img.src);
await page.click("#tab-manual");
await new Promise((r) => setTimeout(r, 900));
const tabState = await page.evaluate(() => ({
  activeTab: document.querySelector(".menu-tab.is-active")?.textContent?.trim(),
  panel: document.querySelector(".menu-panel")?.id,
  image: document.querySelector(".menu-image-wrap img")?.src,
  selected: document.querySelector(".menu-tab.is-active")?.getAttribute("aria-selected"),
}));
const rowBox = await page.evaluate(() => {
  const row = document.querySelector(".menu-panel .menu-row");
  const rect = row?.getBoundingClientRect();
  return rect ? { x: rect.x + rect.width / 2, y: rect.y + rect.height / 2 } : null;
});
if (rowBox) await page.mouse.move(rowBox.x, rowBox.y);
await new Promise((r) => setTimeout(r, 700));
const previewName = await page.evaluate(
  () => document.querySelector(".menu-image-name")?.textContent?.trim()
);

/* Gallery lightbox */
await page.evaluate(() => {
  document.querySelector("#ruang")?.scrollIntoView();
});
await new Promise((r) => setTimeout(r, 900));
await page.click(".gallery-item");
await new Promise((r) => setTimeout(r, 700));
const lightboxOpen = await page.$eval(".lightbox", (node) => Boolean(node)).catch(() => false);
await page.screenshot({ path: ".preview-lightbox.png" });
await page.keyboard.press("Escape");
await new Promise((r) => setTimeout(r, 600));
const lightboxClosed = await page.evaluate(() => !document.querySelector(".lightbox"));

/* Form -> WhatsApp + toast */
await page.evaluate(() => document.querySelector("#kunjungi")?.scrollIntoView());
await new Promise((r) => setTimeout(r, 800));
await page.type("#name", "Uji Coba");

const setValue = async (selector, value) =>
  page.evaluate(
    (sel, val) => {
      const el = document.querySelector(sel);
      const proto =
        el instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
      Object.getOwnPropertyDescriptor(proto, "value").set.call(el, val);
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    },
    selector,
    value
  );

const minDate = await page.$eval("#date", (el) => el.min);
await setValue("#date", minDate);
await setValue("#time", "19:00");
await setValue("#guests", "3–4 orang");
await new Promise((r) => setTimeout(r, 300));
await page.click("#reservationForm button[type='submit']");
await new Promise((r) => setTimeout(r, 800));
const formState = await page.evaluate(() => ({
  toast: document.querySelector(".toast")?.textContent?.trim(),
  opened: window.__openedLinks,
  nameValue: document.querySelector("#name")?.value,
}));

console.log(
  JSON.stringify(
    {
      mobileMenu,
      menuClosed,
      before,
      tabState,
      previewName,
      lightboxOpen,
      lightboxClosed,
      formState,
      errors,
    },
    null,
    2
  )
);

await browser.close();
