import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const viewports = [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 900 },
];
const pages = [
  { name: "homepage", path: "/" },
  { name: "upload", path: "/upload" },
  { name: "linkedin", path: "/linkedin" },
  { name: "cover-letter", path: "/cover-letter" },
  { name: "results", path: "/results" },
  { name: "sample-result", path: "/sample-result" },
  { name: "pricing", path: "/pricing" },
  { name: "trust", path: "/trust" },
];
const results = [];

for (const targetPage of pages) {
  for (const viewport of viewports) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
    });
    await page.goto(`http://localhost:3000${targetPage.path}`, {
      waitUntil: "networkidle",
    });
    const path = `${targetPage.name}-${viewport.name}.png`;
    await page.screenshot({ path, fullPage: true });
    const metrics = await page.evaluate(() => {
      const body = document.body;
      const html = document.documentElement;
      return {
        scrollWidth: Math.max(body.scrollWidth, html.scrollWidth),
        clientWidth: html.clientWidth,
        h1: document.querySelector("h1")?.textContent,
        heroHeight: document.querySelector("section")?.getBoundingClientRect()
          .height,
      };
    });
    results.push({
      page: targetPage.name,
      viewport: viewport.name,
      screenshot: path,
      ...metrics,
      hasHorizontalOverflow: metrics.scrollWidth > metrics.clientWidth + 1,
    });
    await page.close();
  }
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
