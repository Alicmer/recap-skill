import { copyFile, mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { renderFile } from "../src/render.js";
import { screenshotHtml, withBrowser } from "../src/browser.js";
import { EXAMPLES_DIR, GALLERY_DIR, ROOT } from "../src/paths.js";

const SHOTS = [
  { input: "zh-linwan-2026.md", style: "ink", dir: "zh-ink" },
  { input: "en-northline-2026.md", style: "editorial", dir: "en-editorial" },
  { input: "zh-linwan-2026.md", style: "lantern", dir: "zh-lantern" },
  { input: "en-northline-2026.md", style: "neon", dir: "en-neon" },
  { input: "zh-linwan-2026.md", style: "poster", dir: "zh-poster" },
  { input: "en-launch.csv", style: "swiss", dir: "en-swiss" },
];

export async function runGallery() {
  const work = join(ROOT, "out", "gallery-src");
  await mkdir(work, { recursive: true });
  await mkdir(join(GALLERY_DIR, "examples"), { recursive: true });

  for (const shot of SHOTS) {
    await renderFile(join(EXAMPLES_DIR, shot.input), {
      outDir: join(work, shot.dir),
      style: shot.style,
    });
  }

  const copies = [
    ["zh-ink/recap-long.png", "examples/zh-ink-long.png"],
    ["en-editorial/recap-long.png", "examples/en-editorial-long.png"],
    ["zh-lantern/card-1080.png", "examples/zh-lantern-card.png"],
    ["en-neon/card-1080.png", "examples/en-neon-card.png"],
    ["zh-poster/card-1200.png", "examples/zh-poster-wide.png"],
    ["en-swiss/recap-long.png", "examples/en-swiss-long.png"],
    ["en-editorial/card-1080.png", "examples/en-editorial-card.png"],
    ["zh-ink/card-1200.png", "examples/zh-ink-wide.png"],
  ];
  for (const [from, to] of copies) {
    await copyFile(join(work, from), join(GALLERY_DIR, to));
  }

  const htmlPath = join(work, "hero.html");
  await writeFile(htmlPath, heroHtml(work));
  await withBrowser(async (browser) => {
    await screenshotHtml(browser, htmlPath, join(GALLERY_DIR, "hero.png"), {
      width: 1800,
      height: 1120,
      scale: 1,
    });
  });
  console.log(`Gallery written to ${GALLERY_DIR}`);
}

function heroHtml(work) {
  const img = (dir, file) => pathToFileURL(join(work, dir, file)).href;
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <style>
    @font-face { font-family: "Noto Sans SC"; src: url("${pathToFileURL(join(ROOT, "fonts", "NotoSansSC-VF.woff2")).href}") format("woff2"); font-weight: 100 900; }
    @font-face { font-family: "Noto Serif SC"; src: url("${pathToFileURL(join(ROOT, "fonts", "NotoSerifSC-Subset.woff2")).href}") format("woff2"); font-weight: 200 900; }
    html, body { margin: 0; width: 1800px; height: 1120px; overflow: hidden; background: #14110e; color: #f6f1e8; font-family: "Noto Serif SC", "Noto Sans SC", serif; }
    .stage { position: relative; width: 1800px; height: 1120px; }
    .label { position: absolute; left: 64px; top: 48px; letter-spacing: .28em; font-size: 14px; color: #d0893a; font-family: "Noto Sans SC", sans-serif; }
    h1 { position: absolute; left: 64px; top: 86px; margin: 0; font-size: 58px; line-height: 1.02; font-weight: 500; }
    .sub { position: absolute; left: 64px; top: 230px; width: 400px; color: #cbbba6; font-size: 20px; line-height: 1.45; font-family: "Noto Sans SC", sans-serif; }
    .note { position: absolute; left: 64px; bottom: 42px; color: #8d8072; font-size: 14px; font-family: "Noto Sans SC", sans-serif; letter-spacing: .04em; }
    .frame { position: absolute; overflow: hidden; box-shadow: 0 24px 60px rgba(0,0,0,.45); background: #fff; }
    .frame img { width: 100%; height: auto; display: block; }
    .card img, .card2 img, .wide img { height: 100%; object-fit: cover; object-position: left top; }
    .long-c img { height: 100%; object-fit: cover; object-position: left top; }
    .long-a { left: 500px; top: 48px; width: 332px; height: 620px; }
    .long-b { left: 852px; top: 48px; width: 332px; height: 694px; }
    .card { left: 1210px; top: 48px; width: 268px; height: 268px; }
    .card2 { left: 1496px; top: 48px; width: 256px; height: 256px; }
    .wide { left: 1210px; top: 340px; width: 542px; height: 285px; }
    .long-c { left: 1210px; top: 649px; width: 542px; height: 400px; }
  </style>
</head>
<body>
  <div class="stage">
    <div class="label">RECAP · 回顾</div>
    <h1>A year,<br>made shareable.</h1>
    <p class="sub">A scroll page, a long image, and social cards from notes, Markdown, or a CSV. Fictional samples only.</p>
    <div class="frame long-a"><img src="${img("zh-ink", "recap-long.png")}" alt=""></div>
    <div class="frame long-b"><img src="${img("en-editorial", "recap-long.png")}" alt=""></div>
    <div class="frame card"><img src="${img("zh-lantern", "card-1080.png")}" alt=""></div>
    <div class="frame card2"><img src="${img("en-neon", "card-1080.png")}" alt=""></div>
    <div class="frame wide"><img src="${img("zh-poster", "card-1200.png")}" alt=""></div>
    <div class="frame long-c"><img src="${img("en-swiss", "recap-long.png")}" alt=""></div>
    <div class="note">Sample figures are fictional and are not real statistics.</div>
  </div>
</body>
</html>`;
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  runGallery().catch((error) => {
    console.error(error instanceof Error ? error.stack || error.message : error);
    process.exitCode = 1;
  });
}
