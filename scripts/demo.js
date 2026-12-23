import { mkdir } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { renderFile } from "../src/render.js";
import { EXAMPLES_DIR, ROOT } from "../src/paths.js";

export async function runDemo() {
  const rootOut = join(ROOT, "out", "demo");
  await mkdir(rootOut, { recursive: true });

  const jobs = [
    { input: join(EXAMPLES_DIR, "zh-linwan-2026.md"), outDir: join(rootOut, "zh"), style: "ink" },
    { input: join(EXAMPLES_DIR, "en-northline-2026.md"), outDir: join(rootOut, "en"), style: "editorial" },
  ];

  for (const job of jobs) {
    const result = await renderFile(job.input, { outDir: job.outDir, style: job.style });
    console.log(`${result.recap.locale} ${result.recap.style}`);
    console.log(`  ${result.files.html}`);
    console.log(`  ${result.files.longPng}`);
    console.log(`  ${result.files.squarePng}`);
    console.log(`  ${result.files.widePng}`);
  }
}

const invokedDirectly = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (invokedDirectly) {
  runDemo().catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
