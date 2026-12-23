const STYLE_IDS = new Set([
  "ink",
  "neon",
  "editorial",
  "swiss",
  "film",
  "grove",
  "brutal",
  "aurora",
  "poster",
  "lantern",
]);

const SECTION_ALIASES = {
  numbers: "stats",
  number: "stats",
  stats: "stats",
  stat: "stats",
  数字: "stats",
  数据: "stats",
  highlights: "highlights",
  highlight: "highlights",
  moments: "highlights",
  高光: "highlights",
  亮点: "highlights",
  片段: "highlights",
  timeline: "timeline",
  时间线: "timeline",
  年表: "timeline",
  月份: "timeline",
  quote: "quote",
  quotes: "quote",
  摘录: "quote",
  一句: "quote",
  引用: "quote",
  closing: "closing",
  close: "closing",
  end: "closing",
  收束: "closing",
  结语: "closing",
  结尾: "closing",
};

export function detectLocale(text) {
  const zh = (text.match(/[\u3400-\u9fff]/g) || []).length;
  const latin = (text.match(/[A-Za-z]/g) || []).length;
  return zh > latin * 0.35 ? "zh" : "en";
}

export function parseInput(raw, options = {}) {
  const text = String(raw ?? "").replace(/^\uFEFF/, "").trim();
  if (!text) {
    throw new Error("Input is empty. Provide notes, Markdown, or a CSV of numbers.");
  }

  const filename = options.filename || "";
  const looksCsv =
    /\.csv$/i.test(filename) ||
    (!text.includes("\n#") && isCsv(text) && !text.startsWith("---"));

  const recap = looksCsv ? parseCsv(text) : parseDocument(text);
  return normalizeRecap(recap, options);
}

function isCsv(text) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() && !line.trim().startsWith("#"));
  if (lines.length < 2) return false;
  const commas = lines[0].split(",").length;
  return commas >= 2 && lines.slice(1).every((line) => line.split(",").length >= 2);
}

function parseCsv(text) {
  const meta = {};
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith("#")) {
      const match = trimmed.slice(1).trim().match(/^([A-Za-z_\u3400-\u9fff]+)\s*[:：]\s*(.+)$/);
      if (match) meta[normalizeKey(match[1])] = match[2].trim();
      continue;
    }
    rows.push(splitCsvLine(trimmed));
  }
  if (rows.length < 2) {
    throw new Error("CSV needs a header row and at least one data row.");
  }

  const header = rows[0].map((cell) => normalizeKey(cell));
  const labelIdx = findColumn(header, ["label", "name", "项目", "名称", "指标"]);
  const valueIdx = findColumn(header, ["value", "number", "数值", "数字", "数量"]);
  const noteIdx = findColumn(header, ["note", "notes", "说明", "备注", "注释"]);
  if (labelIdx < 0 || valueIdx < 0) {
    throw new Error("CSV header must include label and value columns.");
  }

  const stats = rows.slice(1).map((row) => ({
    label: row[labelIdx] || "",
    value: row[valueIdx] || "",
    note: noteIdx >= 0 ? row[noteIdx] || "" : "",
  })).filter((stat) => stat.label || stat.value);

  return {
    ...meta,
    stats,
    highlights: stats.slice(0, 3).map((stat) => ({
      kicker: stat.value,
      title: stat.label,
      body: stat.note || "",
    })),
    intro: meta.intro || meta.subtitle || "",
    closing: meta.closing || "",
  };
}

function splitCsvLine(line) {
  const cells = [];
  let current = "";
  let quoted = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (quoted && line[i + 1] === '"') {
        current += '"';
        i += 1;
      } else {
        quoted = !quoted;
      }
    } else if (ch === "," && !quoted) {
      cells.push(current.trim());
      current = "";
    } else {
      current += ch;
    }
  }
  cells.push(current.trim());
  return cells;
}

function findColumn(header, names) {
  return header.findIndex((cell) => names.includes(cell));
}

function parseDocument(text) {
  const { meta, body } = splitFrontmatter(text);
  const recap = { ...meta, stats: [], highlights: [], timeline: [], tags: splitTags(meta.tags) };
  const lines = body.split(/\r?\n/);
  let section = "intro";
  let buffer = [];
  let currentHighlight = null;

  const flushIntro = () => {
    const chunk = buffer.join("\n").trim();
    buffer = [];
    if (!chunk) return;
    if (section === "intro") {
      recap.intro = [recap.intro, chunk].filter(Boolean).join("\n\n");
    } else if (section === "closing") {
      recap.closing = [recap.closing, chunk].filter(Boolean).join("\n\n");
    } else if (section === "quote") {
      recap.quote = parseQuote(chunk);
    } else if (section === "highlights" && currentHighlight) {
      currentHighlight.body = [currentHighlight.body, chunk].filter(Boolean).join("\n\n");
    }
  };

  for (const line of lines) {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    if (heading) {
      flushIntro();
      const level = heading[1].length;
      const title = heading[2].trim();
      const alias = SECTION_ALIASES[normalizeKey(title)];
      if (level <= 2 && alias) {
        if (currentHighlight) {
          recap.highlights.push(currentHighlight);
          currentHighlight = null;
        }
        section = alias;
        continue;
      }
      if (level === 1 && !recap.title) {
        recap.title = title;
        section = "intro";
        continue;
      }
      if (section === "highlights" || level === 3) {
        if (currentHighlight) recap.highlights.push(currentHighlight);
        section = "highlights";
        const parts = splitOnce(title, "·") || splitOnce(title, "|") || splitOnce(title, "—");
        currentHighlight = parts
          ? { kicker: parts[0], title: parts[1], body: "" }
          : { kicker: "", title, body: "" };
        continue;
      }
    }

    if (section === "stats") {
      const stat = parseStatLine(line);
      if (stat) recap.stats.push(stat);
      continue;
    }
    if (section === "timeline") {
      const item = parseTimelineLine(line);
      if (item) recap.timeline.push(item);
      continue;
    }
    if (section === "highlights" && !currentHighlight) {
      const item = parseHighlightLine(line);
      if (item) {
        recap.highlights.push(item);
        continue;
      }
    }
    buffer.push(line);
  }

  flushIntro();
  if (currentHighlight) recap.highlights.push(currentHighlight);

  const structured = /^##\s+/m.test(body);
  if (!structured) applyLooseNotes(body, recap);
  if (!recap.stats.length) recap.stats = extractLooseStats(body);
  if (!recap.highlights.length) recap.highlights = extractLooseHighlights(body, recap);
  if (!recap.title) recap.title = firstMeaningfulLine(body) || "Recap";
  return recap;
}

function applyLooseNotes(body, recap) {
  const lines = body.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  if (!lines.length) return;
  if (!recap.title && lines[0].length <= 28 && !parseStatLine(lines[0])) {
    recap.title = lines[0];
    lines.shift();
  }
  const stats = [];
  const prose = [];
  for (const line of lines) {
    const yearLine = line.match(/^((?:19|20)\d{2})\s*(年度回顾|年终回顾|回顾|year in review|recap)?$/i);
    if (yearLine) {
      recap.year = recap.year || yearLine[1];
      if (yearLine[2] && !recap.kicker) recap.kicker = yearLine[2];
      continue;
    }
    const stat = parseStatLine(line);
    if (stat && looksNumeric(stat.value) && !isYearStat(stat)) stats.push(stat);
    else prose.push(line.replace(/^\s*[-*+]\s+/, ""));
  }
  if (stats.length) recap.stats = stats;
  if (prose.length) {
    recap.intro = prose[0];
    const rest = prose.slice(1);
    const last = rest[rest.length - 1] || "";
    if (/虚构|fictional|并非真实|not real statistics/i.test(last)) {
      recap.closing = recap.closing || last;
      rest.pop();
    }
    recap.highlights = rest.slice(0, 4).map((line) => ({
      kicker: "",
      title: line.length <= 32 ? line : `${line.slice(0, 30)}…`,
      body: line.length > 32 ? line : "",
    }));
  }
  if (/虚构|fictional|并非真实|not real statistics/i.test(body)) recap.fictional = true;
}

function isYearStat(stat) {
  return /^(?:19|20)\d{2}$/.test(String(stat.value).trim()) && /回顾|recap|year/i.test(stat.label || "");
}

function splitFrontmatter(text) {
  if (!text.startsWith("---")) return { meta: {}, body: text };
  const end = text.indexOf("\n---", 3);
  if (end < 0) return { meta: {}, body: text };
  const raw = text.slice(3, end).trim();
  const body = text.slice(end + 4).replace(/^\s*\n/, "");
  const meta = {};
  for (const line of raw.split(/\r?\n/)) {
    const match = line.match(/^([A-Za-z0-9_\u3400-\u9fff-]+)\s*:\s*(.*)$/);
    if (!match) continue;
    meta[normalizeKey(match[1])] = stripQuotes(match[2].trim());
  }
  return { meta, body };
}

function parseStatLine(line) {
  const trimmed = line.replace(/^\s*[-*+]\s+/, "").trim();
  if (!trimmed || trimmed.startsWith("| ---") || /^[-| :]+$/.test(trimmed)) return null;
  if (trimmed.startsWith("|")) {
    const cells = trimmed.split("|").map((cell) => cell.trim()).filter(Boolean);
    if (cells.length >= 2 && !/^(label|value|项目|数值)$/i.test(cells[0])) {
      if (/^\d/.test(cells[0])) return { value: cells[0], label: cells[1], note: cells[2] || "" };
      return { label: cells[0], value: cells[1], note: cells[2] || "" };
    }
    return null;
  }
  const piped = trimmed.split("|").map((part) => part.trim());
  if (piped.length >= 2) {
    if (looksNumeric(piped[0])) return { value: piped[0], label: piped[1], note: piped[2] || "" };
    return { label: piped[0], value: piped[1], note: piped[2] || "" };
  }
  const labeled = trimmed.match(/^(.+?)\s*[:：]\s*(.+)$/);
  if (labeled) return { label: labeled[1].trim(), value: labeled[2].trim(), note: "" };
  const leading = trimmed.match(/^([+\-]?[\d,.]+%?)\s+(.+)$/);
  if (leading) return { value: leading[1], label: leading[2], note: "" };
  return null;
}

function parseTimelineLine(line) {
  const trimmed = line.replace(/^\s*[-*+]\s+/, "").trim();
  if (!trimmed) return null;
  const parts = trimmed.split("|").map((part) => part.trim());
  if (parts.length >= 2) return { when: parts[0], title: parts[1], body: parts[2] || "" };
  const dashed = splitOnce(trimmed, "—") || splitOnce(trimmed, " - ");
  if (dashed) return { when: dashed[0], title: dashed[1], body: "" };
  return { when: "", title: trimmed, body: "" };
}

function parseHighlightLine(line) {
  const trimmed = line.replace(/^\s*[-*+]\s+/, "").trim();
  if (!trimmed) return null;
  const parts = trimmed.split("|").map((part) => part.trim());
  if (parts.length >= 2) return { kicker: "", title: parts[0], body: parts[1] };
  return { kicker: "", title: trimmed, body: "" };
}

function parseQuote(chunk) {
  const lines = chunk.split(/\r?\n/).map((line) => line.replace(/^\s*>\s?/, "").trim()).filter(Boolean);
  if (!lines.length) return null;
  const last = lines[lines.length - 1];
  if (/^[—–-]\s*/.test(last) && lines.length > 1) {
    return { text: lines.slice(0, -1).join(" "), source: last.replace(/^[—–-]\s*/, "") };
  }
  return { text: lines.join(" "), source: "" };
}

function extractLooseStats(body) {
  const stats = [];
  for (const line of body.split(/\r?\n/)) {
    const stat = parseStatLine(line);
    if (stat && looksNumeric(stat.value) && !isYearStat(stat)) stats.push(stat);
  }
  return stats.slice(0, 6);
}

function extractLooseHighlights(body, recap) {
  const paragraphs = body
    .split(/\n\s*\n/)
    .map((part) => part.replace(/^#+\s+/gm, "").trim())
    .filter((part) => part && part !== recap.title && part !== recap.intro);
  return paragraphs.slice(0, 4).map((part) => {
    const [first, ...rest] = part.split(/\n/);
    const title = first.length <= 42 ? first : first.slice(0, 40).trim();
    return { kicker: "", title, body: rest.join(" ").trim() || (first.length > 42 ? first : "") };
  });
}

function normalizeRecap(input, options) {
  const locale = options.locale || input.locale || detectLocale(JSON.stringify(input));
  const year = String(options.year || input.year || new Date().getFullYear());
  const style = pickStyle(options.style || input.style, locale, input.kind);
  const stats = (input.stats || []).map(normalizeStat).filter((stat) => stat.value || stat.label).slice(0, 6);
  const highlights = (input.highlights || [])
    .map((item) => ({
      kicker: clean(item.kicker),
      title: clean(item.title),
      body: clean(item.body),
    }))
    .filter((item) => item.title || item.body)
    .slice(0, 5);
  const timeline = (input.timeline || [])
    .map((item) => ({
      when: clean(item.when),
      title: clean(item.title),
      body: clean(item.body),
    }))
    .filter((item) => item.title || item.when)
    .slice(0, 8);

  const recap = {
    title: clean(options.title || input.title) || (locale === "zh" ? `${year} 回顾` : `${year} Recap`),
    subtitle: clean(input.subtitle),
    year,
    locale: locale === "zh" ? "zh" : "en",
    style,
    author: clean(input.author),
    kicker: clean(input.kicker) || (locale === "zh" ? "年度回顾" : "Year in review"),
    kind: clean(input.kind) || "personal",
    intro: clean(input.intro),
    stats,
    highlights,
    timeline,
    quote: input.quote && input.quote.text ? { text: clean(input.quote.text), source: clean(input.quote.source) } : null,
    closing: clean(input.closing),
    tags: Array.isArray(input.tags) ? input.tags.map(clean).filter(Boolean) : splitTags(input.tags),
    fictional: isTruthy(input.fictional) || isTruthy(options.fictional),
  };

  if (!recap.intro && recap.highlights[0]?.body) recap.intro = recap.highlights[0].body;
  if (!recap.closing) {
    recap.closing = recap.locale === "zh" ? "把这一年收好，下一页再写。" : "Keep the year. Write the next page.";
  }
  if (!recap.stats.length && recap.highlights.length) {
    recap.stats = recap.highlights.slice(0, 3).map((item, index) => ({
      value: String(index + 1).padStart(2, "0"),
      label: item.title,
      note: item.kicker,
      numeric: null,
    }));
  }
  return recap;
}

function normalizeStat(stat) {
  const value = clean(stat.value);
  const numericMatch = value.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
  return {
    value,
    label: clean(stat.label),
    note: clean(stat.note),
    numeric: numericMatch ? Number(numericMatch[0]) : null,
    suffix: numericMatch ? value.slice(value.indexOf(numericMatch[0]) + numericMatch[0].length) : "",
    prefix: numericMatch ? value.slice(0, value.indexOf(numericMatch[0])) : "",
  };
}

function pickStyle(requested, locale, kind) {
  if (requested && STYLE_IDS.has(String(requested).toLowerCase())) return String(requested).toLowerCase();
  if (kind === "launch" || kind === "product") return "swiss";
  if (kind === "team") return "editorial";
  return locale === "zh" ? "ink" : "editorial";
}

function splitTags(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value).split(/[,，]/).map((tag) => tag.trim()).filter(Boolean);
}

function firstMeaningfulLine(body) {
  return body.split(/\r?\n/).map((line) => line.replace(/^#+\s*/, "").trim()).find(Boolean) || "";
}

function looksNumeric(value) {
  return /[0-9]/.test(String(value));
}

function normalizeKey(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, "");
}

function stripQuotes(value) {
  return value.replace(/^["']|["']$/g, "");
}

function splitOnce(text, sep) {
  const index = text.indexOf(sep);
  if (index < 0) return null;
  const left = text.slice(0, index).trim();
  const right = text.slice(index + sep.length).trim();
  if (!left || !right) return null;
  return [left, right];
}

function clean(value) {
  return String(value ?? "").replace(/\s+/g, " ").trim();
}

function isTruthy(value) {
  return value === true || value === "true" || value === "yes" || value === "1";
}

export { STYLE_IDS };
