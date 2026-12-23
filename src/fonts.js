import { readFile } from "node:fs/promises";
import { join } from "node:path";
import subsetFont from "subset-font";
import { FONTS_DIR } from "./paths.js";

export const FONT_FILES = {
  sans: { file: "NotoSansSC-VF.woff2", family: "Noto Sans SC", weight: "100 900", style: "normal" },
  serif: { file: "NotoSerifSC-Subset.woff2", family: "Noto Serif SC", weight: "200 900", style: "normal" },
  fraunces: { file: "Fraunces-VF.woff2", family: "Fraunces", weight: "100 900", style: "normal" },
  outfit: { file: "Outfit-VF.woff2", family: "Outfit", weight: "100 900", style: "normal" },
  grotesk: { file: "SpaceGrotesk-VF.woff2", family: "Space Grotesk", weight: "300 700", style: "normal" },
  bebas: { file: "BebasNeue-Regular.woff2", family: "Bebas Neue", weight: "400", style: "normal" },
  instrument: { file: "InstrumentSerif-Regular.woff2", family: "Instrument Serif", weight: "400", style: "normal" },
  instrumentItalic: { file: "InstrumentSerif-Italic.woff2", family: "Instrument Serif", weight: "400", style: "italic" },
};

const cache = new Map();

export async function embedFonts(fontKeys, text) {
  const unique = [...new Set(["sans", ...fontKeys])];
  const faces = [];
  for (const key of unique) {
    const spec = FONT_FILES[key];
    if (!spec) continue;
    const data = await subsetOrFull(spec.file, text);
    faces.push(`@font-face{font-family:"${spec.family}";src:url("data:font/woff2;base64,${data}") format("woff2");font-weight:${spec.weight};font-style:${spec.style};font-display:block;}`);
  }
  return faces.join("");
}

async function subsetOrFull(file, text) {
  const cacheKey = `${file}::${text}`;
  if (cache.has(cacheKey)) return cache.get(cacheKey);
  const source = await readFile(join(FONTS_DIR, file));
  let output = source;
  try {
    const subset = await subsetFont(source, text || "Recap", { targetFormat: "woff2" });
    if (subset?.length) output = Buffer.from(subset);
  } catch {
    output = source;
  }
  const encoded = output.toString("base64");
  cache.set(cacheKey, encoded);
  return encoded;
}

export function collectText(recap) {
  const parts = [
    recap.title,
    recap.subtitle,
    recap.year,
    recap.author,
    recap.kicker,
    recap.intro,
    recap.closing,
    recap.quote?.text,
    recap.quote?.source,
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
    "年度回顾虚构样本 Year in review Fictional sample ·—–-.,:;!?%+/·•“”‘’（）()[] ",
    "一二三四五六七八九十",
    ...(recap.tags || []),
  ];
  for (const stat of recap.stats || []) parts.push(stat.value, stat.label, stat.note);
  for (const item of recap.highlights || []) parts.push(item.kicker, item.title, item.body);
  for (const item of recap.timeline || []) parts.push(item.when, item.title, item.body);
  return parts.filter(Boolean).join("");
}
