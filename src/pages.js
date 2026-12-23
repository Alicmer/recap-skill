import { getStyle, styleCss } from "./styles.js";

export function renderScrollPage(recap, fontCss) {
  const style = getStyle(recap.style);
  return documentShell({
    recap,
    style,
    fontCss,
    pageClass: "page-scroll",
    body: scrollBody(recap),
    script: scrollScript(),
  });
}

export function renderLongPage(recap, fontCss) {
  const style = getStyle(recap.style);
  return documentShell({
    recap,
    style,
    fontCss,
    pageClass: "page-long capture",
    body: longBody(recap),
  });
}

export function renderCardPage(recap, fontCss, shape) {
  const style = getStyle(recap.style);
  return documentShell({
    recap,
    style,
    fontCss,
    pageClass: `page-card capture shape-${shape}`,
    body: cardBody(recap, shape),
  });
}

function documentShell({ recap, style, fontCss, pageClass, body, script = "" }) {
  const lang = recap.locale === "zh" ? "zh-CN" : "en";
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(recap.title)} · ${escapeHtml(recap.year)}</title>
  <style>${fontCss}${styleCss(style)}</style>
</head>
<body class="${pageClass} ${recap.locale} style-${style.id}">
${body}
${script}
</body>
</html>`;
}

function scrollBody(recap) {
  const copy = labels(recap);
  return `
  <div class="scroll-progress" id="progress"></div>
  <header class="hero">
    ${heroDecor(recap)}
    <div class="kicker">${escapeHtml(recap.kicker)}</div>
    <div class="year-mark display">${escapeHtml(recap.year)}</div>
    <h1 class="wrap-anywhere">${escapeHtml(recap.title)}</h1>
    ${recap.subtitle ? `<p class="subtitle">${escapeHtml(recap.subtitle)}</p>` : ""}
    ${recap.author ? `<p class="author">${escapeHtml(recap.author)}</p>` : ""}
    ${recap.intro ? `<p class="hero-aside">${escapeHtml(recap.intro)}</p>` : ""}
  </header>
  ${recap.intro ? `<section class="section reveal"><p class="intro-copy">${escapeHtml(recap.intro)}</p></section>` : ""}
  <section class="section reveal">
    <h2>${copy.numbers}</h2>
    <div class="stats-grid${recap.stats.length === 4 ? " stats-4" : ""}">${recap.stats.map((stat, index) => statCard(stat, index)).join("")}</div>
  </section>
  ${recap.highlights.length ? `<section class="section reveal"><h2>${copy.highlights}</h2>${recap.highlights.map(highlightBlock).join("")}</section>` : ""}
  ${recap.timeline.length ? `<section class="section reveal"><h2>${copy.timeline}</h2><div class="timeline">${recap.timeline.map(timeBlock).join("")}</div></section>` : ""}
  ${recap.quote ? `<section class="section reveal"><blockquote class="quote-block">${escapeHtml(recap.quote.text)}${recap.quote.source ? `<footer>— ${escapeHtml(recap.quote.source)}</footer>` : ""}</blockquote></section>` : ""}
  <section class="section reveal"><h2>${copy.closing}</h2><p class="closing-copy">${escapeHtml(recap.closing)}</p></section>
  <footer class="site-footer">
    <span>${escapeHtml(recap.author || recap.title)}</span>
    <span>${footerNote(recap)}</span>
  </footer>`;
}

function longBody(recap) {
  const copy = labels(recap);
  return `
  <article class="long" data-year="${escapeHtml(recap.year)}">
    <div class="long-top">
      <div class="kicker">${escapeHtml(recap.kicker)}</div>
      <div class="year-mark">${escapeHtml(recap.year)}</div>
    </div>
    <h1 class="wrap-anywhere">${escapeHtml(recap.title)}</h1>
    ${recap.subtitle ? `<p class="subtitle">${escapeHtml(recap.subtitle)}</p>` : ""}
    ${recap.intro ? `<p class="intro">${escapeHtml(recap.intro)}</p>` : ""}
    <div class="long-stats${recap.stats.length === 4 ? " stats-4" : ""}">${recap.stats.map((stat, index) => statCard(stat, index)).join("")}</div>
    ${recap.highlights.length ? `<section class="long-block"><h2>${copy.highlights}</h2>${recap.highlights.slice(0, 3).map(highlightBlock).join("")}</section>` : ""}
    ${recap.timeline.length ? `<section class="long-block"><h2>${copy.timeline}</h2><div class="timeline">${recap.timeline.slice(0, 5).map(timeBlock).join("")}</div></section>` : ""}
    <p class="long-close">${escapeHtml(recap.closing)}</p>
    <div class="long-foot"><span>${escapeHtml(recap.author || "")}</span><span>${footerNote(recap)}</span></div>
  </article>`;
}

function cardBody(recap, shape) {
  const stats = shape === "square" ? recap.stats.slice(0, 6) : recap.stats.slice(0, 3);
  const highlight = recap.highlights[0];
  const quote = recap.quote;
  const inner = `
    <div class="card-copy">
      <div class="kicker">${escapeHtml(recap.kicker)}</div>
      <div class="year-mark display">${escapeHtml(recap.year)}</div>
      <h1 class="wrap-anywhere">${escapeHtml(recap.title)}</h1>
      ${recap.subtitle ? `<p class="subtitle">${escapeHtml(recap.subtitle)}</p>` : ""}
      ${shape === "square" && quote ? `<p class="card-quote">${escapeHtml(quote.text)}</p>` : ""}
      ${shape === "square" && !quote && highlight ? `<p class="card-note">${escapeHtml(highlight.title)}${highlight.body ? " — " + escapeHtml(highlight.body) : ""}</p>` : ""}
    </div>
    <div class="card-stats${stats.length > 3 ? " is-dense" : ""}${stats.length === 4 ? " stats-4" : ""}">${stats.map((stat, index) => statCard(stat, index)).join("")}</div>
    <div class="card-foot"><span>${escapeHtml(recap.author || recap.year)}</span><span>${footerNote(recap)}</span></div>`;
  return `<article class="card card-${shape} ${recap.locale}">${inner}</article>`;
}

function statCard(stat, index) {
  const longValue = String(stat.value || "").length > 5 ? " is-long" : "";
  return `<article class="stat">
    <span class="index">${String(index + 1).padStart(2, "0")}</span>
    <div class="stat-value${longValue}" data-count="${stat.numeric ?? ""}" data-prefix="${escapeHtml(stat.prefix || "")}" data-suffix="${escapeHtml(stat.suffix || "")}">${escapeHtml(stat.value)}</div>
    <div class="stat-label">${escapeHtml(stat.label)}</div>
    ${stat.note ? `<div class="stat-note">${escapeHtml(stat.note)}</div>` : ""}
  </article>`;
}

function highlightBlock(item) {
  const kicker = item.kicker ? `<div class="kicker">${escapeHtml(item.kicker)}</div>` : "";
  return `<article class="highlight${item.kicker ? "" : " no-kicker"}">
    ${kicker}
    <div>
      <h3 class="wrap-anywhere">${escapeHtml(item.title)}</h3>
      ${item.body ? `<p>${escapeHtml(item.body)}</p>` : ""}
    </div>
  </article>`;
}

function timeBlock(item) {
  return `<article class="time-item">
    <div class="time-when">${escapeHtml(item.when)}</div>
    <div>
      <h3>${escapeHtml(item.title)}</h3>
      ${item.body ? `<p>${escapeHtml(item.body)}</p>` : ""}
    </div>
  </article>`;
}

function heroDecor(recap) {
  if (recap.style === "ink") return `<div class="seal">${recap.locale === "zh" ? "回顾" : "YEAR"}</div>`;
  if (recap.style === "editorial") return `<div class="mast"><span>Recap</span><span>${escapeHtml(recap.year)}</span></div>`;
  if (recap.style === "grove") return `<div class="blob"></div>`;
  if (recap.style === "poster") return `<div class="band"></div>`;
  if (recap.style === "lantern") return `<div class="lantern-glow"></div>`;
  return "";
}

function labels(recap) {
  if (recap.locale === "zh") {
    return { numbers: "这一年的数字", highlights: "记住的片刻", timeline: "时间线", closing: "收束" };
  }
  return { numbers: "The year in numbers", highlights: "Moments worth keeping", timeline: "Timeline", closing: "Close" };
}

function footerNote(recap) {
  if (recap.fictional) return recap.locale === "zh" ? "虚构样本 · 非真实统计" : "Fictional sample · not real statistics";
  return recap.locale === "zh" ? "本地生成" : "Made locally";
}

function scrollScript() {
  return `<script>
  const progress = document.getElementById("progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || seen.has(entry.target)) continue;
        seen.add(entry.target);
        entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      }
    }, { threshold: 0.35 });
    document.querySelectorAll(".stats-grid").forEach((node) => io.observe(node));
  }
  function animateCount(node) {
    const target = Number(node.dataset.count);
    if (!Number.isFinite(target)) return;
    const prefix = node.dataset.prefix || "";
    const suffix = node.dataset.suffix || "";
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const value = target * eased;
      const shown = Number.isInteger(target) ? Math.round(value).toString() : value.toFixed(1);
      node.textContent = prefix + shown + suffix;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  </script>`;
}

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
