import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { parseInput } from "../src/parse.js";
import { EXAMPLES_DIR } from "../src/paths.js";

test("parses the Chinese markdown example", async () => {
  const raw = await readFile(join(EXAMPLES_DIR, "zh-linwan-2026.md"), "utf8");
  const recap = parseInput(raw, { filename: "zh-linwan-2026.md" });
  assert.equal(recap.locale, "zh");
  assert.equal(recap.style, "ink");
  assert.equal(recap.stats.length, 6);
  assert.equal(recap.highlights.length, 3);
  assert.equal(recap.fictional, true);
  assert.match(recap.stats[0].value, /214/);
});

test("parses the English markdown example", async () => {
  const raw = await readFile(join(EXAMPLES_DIR, "en-northline-2026.md"), "utf8");
  const recap = parseInput(raw, { filename: "en-northline-2026.md" });
  assert.equal(recap.locale, "en");
  assert.equal(recap.stats[1].value, "4.2");
  assert.equal(recap.quote.source.includes("Northline"), true);
});

test("parses short notes and CSV", async () => {
  const notes = await readFile(join(EXAMPLES_DIR, "zh-notes.txt"), "utf8");
  const noteRecap = parseInput(notes, { filename: "zh-notes.txt", locale: "zh" });
  assert.equal(noteRecap.title, "阿年的周末工作室");
  assert.equal(noteRecap.stats.length, 4);
  assert.equal(noteRecap.stats[0].label, "完成委托");
  assert.equal(noteRecap.fictional, true);
  assert.equal(noteRecap.highlights.length >= 3, true);

  const csv = await readFile(join(EXAMPLES_DIR, "en-launch.csv"), "utf8");
  const csvRecap = parseInput(csv, { filename: "en-launch.csv" });
  assert.equal(csvRecap.style, "swiss");
  assert.equal(csvRecap.stats[0].label, "Waitlist notes");
  assert.equal(csvRecap.fictional, true);
});
