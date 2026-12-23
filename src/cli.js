import { resolve } from "node:path";
import { renderFile } from "./render.js";
import { listStyles } from "./styles.js";
import { runDemo } from "../scripts/demo.js";
import { runCheck } from "../scripts/check.js";

export async function main(argv) {
  const { command, args, flags } = parseArgv(argv);
  if (!command || command === "help" || flags.help) {
    printHelp();
    return;
  }
  if (command === "styles") {
    for (const style of listStyles()) {
      console.log(`${style.id.padEnd(12)} ${style.name} / ${style.nameZh}  ${style.blurb}`);
    }
    return;
  }
  if (command === "demo") {
    await runDemo();
    return;
  }
  if (command === "check") {
    await runCheck();
    return;
  }
  if (command === "render") {
    const input = args[0];
    if (!input) throw new Error("Usage: recap render <file> [--style ink] [--out out]");
    const result = await renderFile(resolve(input), {
      style: flags.style,
      locale: flags.locale,
      year: flags.year,
      title: flags.title,
      outDir: flags.out || "out",
      htmlOnly: Boolean(flags["html-only"]),
    });
    console.log(`Rendered ${result.recap.title} in ${result.recap.style}`);
    console.log(`HTML  ${result.files.html}`);
    if (!flags["html-only"]) {
      console.log(`Long  ${result.files.longPng}`);
      console.log(`Card  ${result.files.squarePng}`);
      console.log(`Card  ${result.files.widePng}`);
    }
    return;
  }
  throw new Error(`Unknown command: ${command}`);
}

function parseArgv(argv) {
  const flags = {};
  const args = [];
  let command = "";
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token.startsWith("--")) {
      const key = token.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith("--")) flags[key] = true;
      else {
        flags[key] = next;
        i += 1;
      }
    } else if (!command) command = token;
    else args.push(token);
  }
  return { command, args, flags };
}

function printHelp() {
  console.log(`recap — local year-in-review renderer

Usage:
  recap render <file> [--style ink] [--out out] [--locale zh|en]
  recap demo
  recap styles
  recap check

Styles: ${listStyles().map((style) => style.id).join(", ")}
`);
}
