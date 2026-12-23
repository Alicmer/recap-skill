import { mkdtemp, readFile, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { renderFile } from "../src/render.js";
import { EXAMPLES_DIR } from "../src/paths.js";

const CASES = [
  { file: "zh-linwan-2026.md", style: "ink" },
  { file: "en-northline-2026.md", style: "editorial" },
  { file: "zh-notes.txt", style: "grove" },
  { file: "en-launch.csv", style: "swiss" },
];

export async function runCheck() {
  const root = await mkdtemp(join(tmpdir(), "recap-check-"));
  for (const item of CASES) {
    const outDir = join(root, item.file);
    const result = await renderFile(join(EXAMPLES_DIR, item.file), { outDir, style: item.style });
    await assertOutput(result.files.html, "html");
    await assertOutput(result.files.longPng, "png", { minWidth: 1080 });
    await assertOutput(result.files.squarePng, "png", { width: 1080, height: 1080 });
    await assertOutput(result.files.widePng, "png", { width: 1200, height: 630 });
    const html = await readFile(result.files.html, "utf8");
    if (!html.includes(result.recap.title)) {
      throw new Error(`${item.file} HTML is missing the title`);
    }
    if (!html.includes("@font-face")) {
      throw new Error(`${item.file} HTML is missing embedded fonts`);
    }
    console.log(`ok  ${item.file}  ${result.recap.locale}  ${result.recap.style}`);
  }
  console.log("All example inputs rendered.");
}

async function assertOutput(path, kind, size) {
  const info = await stat(path);
  if (!info.size) throw new Error(`${path} is empty`);
  if (kind === "png") {
    const buf = await readFile(path);
    if (buf[0] !== 0x89 || buf[1] !== 0x50 || buf[2] !== 0x4e || buf[3] !== 0x47) {
      throw new Error(`${path} is not a PNG`);
    }
    const width = buf.readUInt32BE(16);
    const height = buf.readUInt32BE(20);
    if (size?.width && width !== size.width) throw new Error(`${path} width ${width}, expected ${size.width}`);
    if (size?.height && height !== size.height) throw new Error(`${path} height ${height}, expected ${size.height}`);
    if (size?.minWidth && width < size.minWidth) throw new Error(`${path} width ${width}, expected at least ${size.minWidth}`);
  }
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  runCheck().catch((error) => {
    console.error(error instanceof Error ? error.stack || error.message : error);
    process.exitCode = 1;
  });
}
