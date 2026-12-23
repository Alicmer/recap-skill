import { existsSync } from "node:fs";
import { chromium } from "playwright-core";

const CANDIDATES = [
  process.env.RECAP_CHROME,
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
].filter(Boolean);

export function findChrome() {
  for (const candidate of CANDIDATES) {
    if (candidate && existsSync(candidate)) return candidate;
  }
  throw new Error(
    "Chrome or Chromium was not found. Install Google Chrome, or set RECAP_CHROME to the browser executable.",
  );
}

export async function withBrowser(fn) {
  const browser = await chromium.launch({
    executablePath: findChrome(),
    headless: true,
    args: ["--font-render-hinting=none", "--disable-lcd-text", "--hide-scrollbars"],
  });
  try {
    return await fn(browser);
  } finally {
    await browser.close();
  }
}

export async function screenshotHtml(browser, htmlPath, outputPath, options) {
  const page = await browser.newPage({
    viewport: { width: options.width, height: options.height || 900 },
    deviceScaleFactor: options.scale || 1,
  });
  try {
    await page.goto(pathToFileUrl(htmlPath), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.emulateMedia({ reducedMotion: "reduce" });
    if (options.fullPage) {
      await page.screenshot({ path: outputPath, fullPage: true, type: "png" });
    } else {
      await page.screenshot({
        path: outputPath,
        type: "png",
        clip: { x: 0, y: 0, width: options.width, height: options.height },
      });
    }
  } finally {
    await page.close();
  }
}

function pathToFileUrl(filePath) {
  const resolved = filePath.replace(/\\/g, "/");
  return resolved.startsWith("/") ? `file://${resolved}` : `file:///${resolved}`;
}
