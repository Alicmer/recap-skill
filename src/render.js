import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join, resolve } from "node:path";
import { collectText, embedFonts } from "./fonts.js";
import { parseInput } from "./parse.js";
import { renderCardPage, renderLongPage, renderScrollPage } from "./pages.js";
import { getStyle } from "./styles.js";
import { screenshotHtml, withBrowser } from "./browser.js";

export async function renderFile(inputPath, options = {}) {
  const raw = await readFile(inputPath, "utf8");
  const recap = parseInput(raw, { ...options, filename: basename(inputPath) });
  return renderRecap(recap, options);
}

export async function renderRecap(recap, options = {}) {
  const outDir = resolve(options.outDir || "out");
  await mkdir(outDir, { recursive: true });
  const style = getStyle(recap.style);
  const fontCss = await embedFonts(style.fonts, collectText(recap));

  const files = {
    html: join(outDir, "recap.html"),
    longHtml: join(outDir, "long.html"),
    squareHtml: join(outDir, "card-1080.html"),
    wideHtml: join(outDir, "card-1200.html"),
    longPng: join(outDir, "recap-long.png"),
    squarePng: join(outDir, "card-1080.png"),
    widePng: join(outDir, "card-1200.png"),
    json: join(outDir, "recap.json"),
  };

  await writeFile(files.html, renderScrollPage(recap, fontCss));
  await writeFile(files.longHtml, renderLongPage(recap, fontCss));
  await writeFile(files.squareHtml, renderCardPage(recap, fontCss, "square"));
  await writeFile(files.wideHtml, renderCardPage(recap, fontCss, "wide"));
  await writeFile(files.json, JSON.stringify(recap, null, 2));

  if (options.htmlOnly) return { recap, outDir, files };

  await withBrowser(async (browser) => {
    await screenshotHtml(browser, files.longHtml, files.longPng, { width: 1080, fullPage: true, scale: 1 });
    await screenshotHtml(browser, files.squareHtml, files.squarePng, { width: 1080, height: 1080, scale: 1 });
    await screenshotHtml(browser, files.wideHtml, files.widePng, { width: 1200, height: 630, scale: 1 });
  });

  return { recap, outDir, files };
}
