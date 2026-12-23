export const STYLES = {
  ink: {
    id: "ink",
    name: "Ink",
    nameZh: "墨色",
    blurb: "Rice paper, cinnabar seal, Song headlines.",
    fonts: ["serif", "instrument", "instrumentItalic"],
    display: '"Noto Serif SC", "Instrument Serif", serif',
    body: '"Noto Serif SC", "Noto Sans SC", serif',
    latin: '"Instrument Serif", "Noto Serif SC", serif',
  },
  neon: {
    id: "neon",
    name: "Neon",
    nameZh: "夜航",
    blurb: "Night field, cyan edge, condensed year.",
    fonts: ["sans", "bebas", "outfit"],
    display: '"Bebas Neue", "Noto Sans SC", sans-serif',
    body: '"Outfit", "Noto Sans SC", sans-serif',
    latin: '"Bebas Neue", "Outfit", sans-serif',
  },
  editorial: {
    id: "editorial",
    name: "Editorial",
    nameZh: "刊头",
    blurb: "Magazine masthead, Fraunces, one red rule.",
    fonts: ["serif", "fraunces", "outfit", "instrumentItalic"],
    display: '"Fraunces", "Noto Serif SC", serif',
    body: '"Outfit", "Noto Sans SC", sans-serif',
    latin: '"Fraunces", "Noto Serif SC", serif',
  },
  swiss: {
    id: "swiss",
    name: "Swiss",
    nameZh: "网格",
    blurb: "Strict grid, signal red, numbered facts.",
    fonts: ["sans", "grotesk"],
    display: '"Space Grotesk", "Noto Sans SC", sans-serif',
    body: '"Space Grotesk", "Noto Sans SC", sans-serif',
    latin: '"Space Grotesk", "Noto Sans SC", sans-serif',
  },
  film: {
    id: "film",
    name: "Film",
    nameZh: "胶片",
    blurb: "Warm grain, amber captions, sprocket edge.",
    fonts: ["serif", "instrument", "instrumentItalic", "outfit"],
    display: '"Instrument Serif", "Noto Serif SC", serif',
    body: '"Outfit", "Noto Sans SC", sans-serif',
    latin: '"Instrument Serif", "Noto Serif SC", serif',
  },
  grove: {
    id: "grove",
    name: "Grove",
    nameZh: "林间",
    blurb: "Sage paper, moss type, quiet panels.",
    fonts: ["serif", "fraunces", "outfit"],
    display: '"Fraunces", "Noto Serif SC", serif',
    body: '"Outfit", "Noto Sans SC", sans-serif',
    latin: '"Fraunces", "Noto Serif SC", serif',
  },
  brutal: {
    id: "brutal",
    name: "Brutal",
    nameZh: "粗野",
    blurb: "Safety yellow, hard rules, offset blocks.",
    fonts: ["sans", "bebas", "grotesk"],
    display: '"Bebas Neue", "Noto Sans SC", sans-serif',
    body: '"Space Grotesk", "Noto Sans SC", sans-serif',
    latin: '"Bebas Neue", "Space Grotesk", sans-serif',
  },
  aurora: {
    id: "aurora",
    name: "Aurora",
    nameZh: "极光",
    blurb: "Indigo night, glass panels, teal light.",
    fonts: ["sans", "outfit"],
    display: '"Outfit", "Noto Sans SC", sans-serif',
    body: '"Outfit", "Noto Sans SC", sans-serif',
    latin: '"Outfit", "Noto Sans SC", sans-serif',
  },
  poster: {
    id: "poster",
    name: "Poster",
    nameZh: "海报",
    blurb: "Constructivist red, cropped year, stacked type.",
    fonts: ["sans", "bebas", "grotesk"],
    display: '"Bebas Neue", "Noto Sans SC", sans-serif',
    body: '"Space Grotesk", "Noto Sans SC", sans-serif',
    latin: '"Bebas Neue", "Noto Sans SC", sans-serif',
  },
  lantern: {
    id: "lantern",
    name: "Lantern",
    nameZh: "灯会",
    blurb: "Lacquer night, gold rules, warm glow.",
    fonts: ["serif", "instrument", "instrumentItalic"],
    display: '"Noto Serif SC", "Instrument Serif", serif',
    body: '"Noto Serif SC", "Noto Sans SC", serif',
    latin: '"Instrument Serif", "Noto Serif SC", serif',
  },
};

export function getStyle(id) {
  return STYLES[id] || STYLES.ink;
}

export function listStyles() {
  return Object.values(STYLES);
}

export function styleCss(style) {
  return `
${baseCss(style)}
${themeCss(style.id)}
${layoutCss(style.id)}
`;
}

function baseCss(style) {
  return `
:root {
  --display: ${style.display};
  --body: ${style.body};
  --latin: ${style.latin};
}
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: var(--body);
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}
img { max-width: 100%; }
h1, h2, h3, p { margin: 0; }
.display { font-family: var(--display); }
.latin { font-family: var(--latin); }
.kicker, .year-mark, .stat-value, .index {
  font-variant-numeric: tabular-nums;
}
.index { display: none; }
.style-swiss .index { display: block; }
.zh .kicker, .zh h1, .zh h2, .zh .stat-label { letter-spacing: 0.04em; }
.en h1 { letter-spacing: -0.035em; }
.wrap-anywhere { overflow-wrap: anywhere; word-break: break-word; }
`;
}

function themeCss(id) {
  const themes = {
    ink: `
      :root { --bg:#f3efe4; --bg2:#e7e0d0; --fg:#1c1915; --muted:#6d6558; --accent:#b4332a; --line:#d5ccba; --card:#faf7f0; }
      body { background: var(--bg); color: var(--fg); }
    `,
    neon: `
      :root { --bg:#07080d; --bg2:#10131c; --fg:#f4f7ff; --muted:#9aa3b8; --accent:#3dffe8; --accent2:#ff3d8a; --line:#243044; --card:#121722; }
      body { background: var(--bg); color: var(--fg); }
    `,
    editorial: `
      :root { --bg:#f6f1e8; --bg2:#efe6d8; --fg:#14110e; --muted:#6b6258; --accent:#c1121f; --line:#ddd2c2; --card:#fffdf8; }
      body { background: var(--bg); color: var(--fg); }
    `,
    swiss: `
      :root { --bg:#f4f4f1; --bg2:#ffffff; --fg:#111111; --muted:#5c5c5c; --accent:#e10600; --line:#111111; --card:#ffffff; }
      body { background: var(--bg); color: var(--fg); }
    `,
    film: `
      :root { --bg:#1a1410; --bg2:#241c16; --fg:#f3e6cf; --muted:#c2ae90; --accent:#d0893a; --line:#3a2d22; --card:#221910; }
      body { background: var(--bg); color: var(--fg); }
    `,
    grove: `
      :root { --bg:#e6efe3; --bg2:#d5e3d0; --fg:#1b3328; --muted:#4f6b5c; --accent:#2f6b4f; --line:#c3d4be; --card:#f4faf2; }
      body { background: var(--bg); color: var(--fg); }
    `,
    brutal: `
      :root { --bg:#f2cc00; --bg2:#ffe14a; --fg:#111111; --muted:#2a2a2a; --accent:#111111; --line:#111111; --card:#fff4a8; }
      body { background: var(--bg); color: var(--fg); }
    `,
    aurora: `
      :root { --bg:#0b1020; --bg2:#141b33; --fg:#eef3ff; --muted:#a9b6d3; --accent:#5eead4; --accent2:#a78bfa; --line:#2a3558; --card:rgba(18,26,48,.72); }
      body { background: var(--bg); color: var(--fg); }
    `,
    poster: `
      :root { --bg:#f3ead8; --bg2:#e7dcc4; --fg:#16120e; --muted:#5d5348; --accent:#d7261e; --line:#16120e; --card:#fff8ec; }
      body { background: var(--bg); color: var(--fg); }
    `,
    lantern: `
      :root { --bg:#160b0c; --bg2:#241012; --fg:#f8ecd4; --muted:#d2b48a; --accent:#e0b15a; --accent2:#b4232a; --line:#5a3030; --card:#221214; }
      body { background: var(--bg); color: var(--fg); }
    `,
  };
  return themes[id] || themes.ink;
}

function layoutCss(id) {
  return `
${scrollCss(id)}
${longCss(id)}
${cardCss(id)}
${motionCss()}
`;
}

function scrollCss(id) {
  return `
body.page-scroll { min-height: 100vh; }
.scroll-progress {
  position: fixed; top: 0; left: 0; height: 3px; width: 0;
  background: var(--accent); z-index: 20;
}
.hero {
  min-height: 100vh;
  padding: 72px 8vw 64px;
  display: grid;
  align-content: end;
  position: relative;
  overflow: hidden;
}
.hero .kicker {
  font-family: var(--latin);
  font-size: 14px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: var(--accent);
}
.hero .year-mark {
  font-family: var(--display);
  font-size: clamp(88px, 18vw, 220px);
  line-height: 0.82;
  margin: 18px 0 12px;
}
.hero h1 {
  font-family: var(--display);
  font-size: clamp(40px, 6.4vw, 84px);
  line-height: 1.05;
  max-width: 14ch;
  font-weight: 560;
}
.zh .hero h1 {
  max-width: 12em;
  font-weight: 650;
  font-size: clamp(34px, 5vw, 64px);
}
.hero .subtitle, .hero .author {
  margin-top: 18px;
  max-width: 36rem;
  color: var(--muted);
  font-size: 20px;
  line-height: 1.55;
}
.hero-aside {
  position: absolute;
  right: 8vw;
  bottom: 72px;
  width: min(32vw, 380px);
  color: var(--muted);
  font-size: 16px;
  line-height: 1.65;
}
.section {
  padding: 88px 8vw;
  position: relative;
}
.section h2 {
  font-family: var(--display);
  font-size: clamp(28px, 4vw, 48px);
  margin-bottom: 28px;
  font-weight: 560;
}
.intro-copy {
  font-size: clamp(22px, 2.4vw, 32px);
  line-height: 1.55;
  max-width: 22em;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
}
.stat {
  padding: 22px 20px 20px;
  background: var(--card);
  border: 1px solid var(--line);
  min-height: 168px;
}
.stat-value {
  font-family: var(--display);
  font-size: clamp(40px, 5vw, 64px);
  line-height: 0.95;
  color: var(--accent);
}
.stat-value.is-long { font-size: clamp(28px, 3.4vw, 42px); line-height: 1.05; }
.stat-label { margin-top: 12px; font-size: 18px; line-height: 1.35; }
.stat-note { margin-top: 8px; color: var(--muted); font-size: 14px; line-height: 1.45; }
.highlight {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 24px;
  padding: 28px 0;
  border-top: 1px solid var(--line);
}
.highlight .kicker { color: var(--accent); font-family: var(--latin); letter-spacing: 0.12em; text-transform: uppercase; font-size: 13px; padding-top: 8px; }
.highlight h3 { font-family: var(--display); font-size: clamp(26px, 3vw, 40px); line-height: 1.15; font-weight: 560; }
.highlight p { margin-top: 12px; color: var(--muted); font-size: 18px; line-height: 1.6; max-width: 38rem; }
.timeline { display: grid; gap: 0; }
.time-item {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: 20px;
  padding: 18px 0;
  border-top: 1px solid var(--line);
}
.time-when { color: var(--accent); font-family: var(--latin); letter-spacing: 0.08em; }
.time-item h3 { font-size: 22px; font-weight: 560; }
.time-item p { margin-top: 6px; color: var(--muted); }
.quote-block {
  font-family: var(--display);
  font-size: clamp(28px, 4vw, 52px);
  line-height: 1.25;
  max-width: 16em;
}
.quote-block footer { margin-top: 18px; font-family: var(--body); font-size: 16px; color: var(--muted); }
.closing-copy { font-size: 24px; line-height: 1.55; max-width: 22em; }
.site-footer {
  padding: 28px 8vw 48px;
  color: var(--muted);
  font-size: 13px;
  letter-spacing: 0.08em;
  display: flex;
  justify-content: space-between;
  gap: 16px;
  border-top: 1px solid var(--line);
}
.ornament { position: absolute; pointer-events: none; }
${scrollTheme(id)}
@media (max-width: 800px) {
  .stats-grid { grid-template-columns: 1fr 1fr; }
  .highlight, .time-item { grid-template-columns: 1fr; gap: 8px; }
  .hero, .section { padding-left: 24px; padding-right: 24px; }
  .hero-aside { position: static; width: auto; margin-top: 28px; }
}
`;
}

function scrollTheme(id) {
  const map = {
    ink: `
      .hero { background:
        radial-gradient(circle at 86% 18%, rgba(180,51,42,.08), transparent 28%),
        linear-gradient(180deg, #f7f3ea, var(--bg)); }
      .hero .year-mark { color: #241f1a; }
      .seal {
        position: absolute; top: 72px; right: 8vw; width: 92px; height: 92px;
        border: 2px solid var(--accent); color: var(--accent); border-radius: 50%;
        display: grid; place-items: center; font-family: var(--display); font-size: 22px;
        transform: rotate(-12deg);
      }
      .stat { background: transparent; border: 0; border-top: 1px solid var(--fg); border-radius: 0; }
    `,
    neon: `
      body.page-scroll { background:
        radial-gradient(circle at 80% 0%, rgba(61,255,232,.16), transparent 32%),
        radial-gradient(circle at 10% 40%, rgba(255,61,138,.12), transparent 28%),
        var(--bg); }
      .hero .year-mark { color: transparent; -webkit-text-stroke: 2px var(--accent); }
      .stat { box-shadow: inset 0 2px 0 var(--accent); }
      .stat-value { color: var(--accent); text-shadow: 0 0 18px rgba(61,255,232,.35); }
    `,
    editorial: `
      .hero { align-content: center; border-bottom: 8px solid var(--accent); }
      .mast {
        position: absolute; top: 36px; left: 8vw; right: 8vw;
        display: flex; justify-content: space-between; align-items: baseline;
        border-bottom: 1px solid var(--fg); padding-bottom: 10px;
        font-family: var(--latin); letter-spacing: 0.18em; text-transform: uppercase; font-size: 13px;
      }
      .en .hero h1 { max-width: 16ch; }
      .stat { border: 0; border-top: 3px solid var(--fg); background: transparent; padding-left: 0; }
    `,
    swiss: `
      .hero { align-content: center; }
      .hero:before {
        content: ""; position: absolute; top: 48px; left: 8vw; width: 28px; height: 28px; background: var(--accent);
      }
      .stat { border: 2px solid var(--fg); background: #fff; }
      .stat .index { display: block; font-size: 12px; letter-spacing: 0.16em; margin-bottom: 10px; }
      .highlight { grid-template-columns: 80px 1fr; }
    `,
    film: `
      body.page-scroll { background:
        radial-gradient(circle at 14px 18px, #1a1410 5px, transparent 6px) 0 0 / 28px 36px,
        radial-gradient(circle at calc(100% - 14px) 18px, #1a1410 5px, transparent 6px) 0 0 / 28px 36px,
        linear-gradient(90deg, #0e0b09 0 28px, transparent 28px calc(100% - 28px), #0e0b09 calc(100% - 28px)),
        var(--bg); }
      .hero { padding-left: 10vw; padding-right: 10vw; }
      .hero .year-mark { color: var(--accent); font-style: italic; }
      .stat { border-color: #4a3828; }
    `,
    grove: `
      .hero { background: linear-gradient(180deg, #dce8d8, var(--bg)); }
      .stat, .hero-panel { border-radius: 28px; }
      .stat { border: 0; box-shadow: 0 10px 30px rgba(27,51,40,.06); }
      .blob {
        position: absolute; width: 280px; height: 280px; border-radius: 50%;
        background: rgba(47,107,79,.12); top: 80px; right: 6vw;
      }
    `,
    brutal: `
      .hero { border-bottom: 6px solid #111; }
      .en .hero h1 { text-transform: uppercase; max-width: 12ch; }
      .zh .hero h1 { text-transform: none; max-width: 12em; }
      .stat { border: 4px solid #111; box-shadow: 8px 8px 0 #111; background: var(--card); }
      .stat-value { color: #111; }
    `,
    aurora: `
      body.page-scroll { background:
        radial-gradient(circle at 20% 10%, rgba(94,234,212,.18), transparent 28%),
        radial-gradient(circle at 80% 20%, rgba(167,139,250,.2), transparent 30%),
        var(--bg); }
      .stat { backdrop-filter: blur(16px); border-radius: 20px; }
      .hero .year-mark { background: linear-gradient(90deg, #5eead4, #a78bfa); -webkit-background-clip: text; color: transparent; }
    `,
    poster: `
      .hero .year-mark {
        position: absolute; right: 4vw; top: 8vh; font-size: clamp(140px, 28vw, 340px);
        color: rgba(215,38,30,.16); line-height: 0.75;
      }
      .en .hero h1 { position: relative; max-width: 11ch; }
      .zh .hero h1 { position: relative; max-width: 12em; }
      .band {
        position: absolute; left: -10%; right: -10%; top: 18%; height: 28px; background: var(--accent);
        transform: rotate(-8deg);
      }
      .stat { border: 0; border-left: 8px solid var(--accent); background: transparent; }
    `,
    lantern: `
      body.page-scroll { background:
        radial-gradient(circle at 50% 0%, rgba(224,177,90,.18), transparent 34%),
        var(--bg); }
      .hero { border-bottom: 1px solid var(--accent); }
      .hero .year-mark { color: var(--accent); }
      .stat { border-color: #6a3d32; }
      .lantern-glow {
        position: absolute; width: 220px; height: 220px; border-radius: 50%;
        right: 10vw; top: 90px; background: radial-gradient(circle, rgba(224,177,90,.35), transparent 68%);
      }
    `,
  };
  return map[id] || "";
}

function longCss(id) {
  return `
body.page-long {
  width: 1080px;
  margin: 0 auto;
  background: var(--bg);
  color: var(--fg);
}
.long {
  width: 1080px;
  padding: 56px 56px 48px;
  position: relative;
  overflow: hidden;
}
.long-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 24px;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
}
.long-top .kicker {
  font-family: var(--latin);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  font-size: 15px;
  color: var(--accent);
}
.long-top .year-mark {
  font-family: var(--display);
  font-size: 28px;
}
.long h1 {
  font-family: var(--display);
  font-size: 68px;
  line-height: 1.05;
  margin: 36px 0 16px;
  max-width: 12ch;
  font-weight: 620;
}
.zh .long h1 { font-size: 56px; max-width: none; }
.long .subtitle {
  font-size: 22px;
  line-height: 1.5;
  color: var(--muted);
  max-width: 28em;
}
.long .intro {
  margin-top: 28px;
  font-size: 22px;
  line-height: 1.6;
  max-width: 30em;
}
.long-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-top: 40px;
}
.long-stats.stats-4 { grid-template-columns: repeat(2, 1fr); }
.stats-grid.stats-4 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.highlight.no-kicker { grid-template-columns: 1fr; }
.long-stats .stat { min-height: 150px; }
.long-stats .stat-value { font-size: 52px; }
.long-stats .stat-value.is-long { font-size: 36px; }
.long-block { margin-top: 44px; }
.long-block h2 {
  font-family: var(--display);
  font-size: 28px;
  margin-bottom: 8px;
}
.long .highlight { grid-template-columns: 120px 1fr; padding: 20px 0; }
.long .highlight.no-kicker, .highlight.no-kicker { grid-template-columns: 1fr; }
.long .highlight h3 { font-size: 30px; }
.long .highlight p { font-size: 18px; }
.long-close {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--line);
  font-family: var(--display);
  font-size: 28px;
  line-height: 1.4;
}
.long-foot {
  margin-top: 28px;
  display: flex;
  justify-content: space-between;
  color: var(--muted);
  font-size: 14px;
  letter-spacing: 0.06em;
}
${longTheme(id)}
`;
}

function longTheme(id) {
  const map = {
    ink: `.page-long .long { background:
      radial-gradient(circle at 90% 8%, rgba(180,51,42,.08), transparent 24%), var(--bg); }
      .page-long .stat { background: transparent; border: 0; border-top: 1px solid #1c1915; }`,
    neon: `.page-long { background: #07080d; }
      .page-long .long { background:
        radial-gradient(circle at 100% 0%, rgba(61,255,232,.16), transparent 30%), #07080d; }
      .page-long .stat { box-shadow: inset 0 2px 0 #3dffe8; }`,
    editorial: `.page-long .long-top { border-bottom: 4px solid #c1121f; }
      .page-long .stat { background: transparent; border: 0; border-top: 3px solid #14110e; padding-left: 0; }`,
    swiss: `.page-long .stat { border: 2px solid #111; background: #fff; }`,
    film: `.page-long { background: #120e0b; }
      .page-long .long { margin: 0 28px; width: 1024px; padding-left: 40px; padding-right: 40px; }
      .page-long:before, .page-long:after {
        content: ""; position: absolute; top: 0; bottom: 0; width: 28px;
        background: repeating-linear-gradient(#120e0b 0 18px, #2a2118 18px 28px);
      }
      .page-long:before { left: 0; } .page-long:after { right: 0; }
      body.page-long { position: relative; }`,
    grove: `.page-long .stat { border: 0; border-radius: 24px; }`,
    brutal: `.page-long .stat { border: 4px solid #111; box-shadow: 7px 7px 0 #111; }
      .page-long h1 { text-transform: uppercase; }
      .zh.page-long h1, .page-long.zh h1 { text-transform: none; }`,
    aurora: `.page-long { background:
      radial-gradient(circle at 10% 0%, rgba(94,234,212,.16), transparent 26%),
      radial-gradient(circle at 90% 8%, rgba(167,139,250,.18), transparent 28%), #0b1020; }
      .page-long .stat { border-radius: 18px; }`,
    poster: `.page-long .long:before {
      content: attr(data-year); position: absolute; right: 36px; top: 148px;
      font-family: var(--display); font-size: 200px; line-height: .75; color: rgba(215,38,30,.16);
    }
      .page-long .stat { background: transparent; border: 0; border-left: 8px solid #d7261e; }`,
    lantern: `.page-long { background:
      radial-gradient(circle at 50% 0%, rgba(224,177,90,.2), transparent 28%), #160b0c; }
      .page-long .long-top { border-bottom-color: #e0b15a; }`,
  };
  return map[id] || "";
}

function cardCss(id) {
  return `
body.page-card { margin: 0; overflow: hidden; }
.card {
  position: relative;
  overflow: hidden;
  color: var(--fg);
  background: var(--bg);
}
.card-square {
  width: 1080px; height: 1080px; padding: 64px 68px 52px;
  display: flex; flex-direction: column; justify-content: space-between;
}
.card-wide {
  width: 1200px; height: 630px; padding: 40px 48px 32px;
  display: grid; grid-template-columns: 1.15fr .85fr; grid-template-rows: 1fr auto;
  gap: 18px 36px; align-items: stretch;
}
.card .kicker {
  font-family: var(--latin);
  letter-spacing: 0.22em;
  text-transform: uppercase;
  font-size: 18px;
  color: var(--accent);
}
.card .year-mark {
  font-family: var(--display);
  line-height: 0.8;
}
.card-square .year-mark { font-size: 132px; margin: 14px 0 10px; }
.card-wide .year-mark { font-size: 78px; margin: 8px 0 6px; }
.card h1 {
  font-family: var(--display);
  font-weight: 620;
  line-height: 1.08;
}
.card-square h1 { font-size: 54px; max-width: 16ch; }
.card-wide h1 { font-size: 40px; max-width: 16ch; }
.zh .card-square h1 { font-size: 50px; max-width: none; }
.zh .card-wide h1 { font-size: 36px; max-width: none; }
.card .subtitle { margin-top: 14px; color: var(--muted); font-size: 22px; line-height: 1.45; max-width: 22em; }
.card-wide .subtitle { font-size: 18px; margin-top: 10px; }
.card-note, .card-quote {
  margin-top: 18px;
  max-width: 28em;
  color: var(--muted);
  font-size: 20px;
  line-height: 1.5;
}
.card-quote { font-family: var(--display); color: var(--fg); font-size: 26px; line-height: 1.35; }
.card-stats { display: grid; gap: 16px; }
.card-square .card-stats { grid-template-columns: repeat(3, 1fr); }
.card-square .card-stats.is-dense { gap: 12px; }
.card-square .card-stats.stats-4 { grid-template-columns: repeat(2, 1fr); }
.card-wide .card-copy { grid-column: 1; grid-row: 1; }
.card-wide .card-stats { grid-column: 2; grid-row: 1; grid-template-columns: 1fr; align-content: center; gap: 10px; }
.card-wide .card-foot { grid-column: 1 / -1; grid-row: 2; }
.card .stat { min-height: 0; padding: 16px 14px 14px; }
.card-square .stat { min-height: 148px; }
.card-square .card-stats.is-dense .stat { min-height: 118px; padding: 14px 12px 12px; }
.card-square .stat-value { font-size: 52px; }
.card-square .card-stats.is-dense .stat-value { font-size: 42px; }
.card-square .stat-value.is-long,
.card-wide .stat-value.is-long { font-size: 30px; }
.card-wide .stat { padding: 10px 12px; }
.card-wide .stat-value { font-size: 34px; }
.card-wide .stat-label { font-size: 16px; margin-top: 6px; }
.card-wide .stat-note { font-size: 13px; margin-top: 4px; }
.card-foot {
  display: flex; justify-content: space-between; gap: 16px;
  color: var(--muted); font-size: 16px;
  padding-top: 8px;
}
${cardTheme(id)}
`;
}

function cardTheme(id) {
  const map = {
    ink: `.card { background: radial-gradient(circle at 88% 12%, rgba(180,51,42,.1), transparent 26%), #f3efe4; }
      .card .stat { background: transparent; border: 0; border-top: 1px solid #1c1915; }`,
    neon: `.card { background:
      radial-gradient(circle at 90% 10%, rgba(61,255,232,.18), transparent 30%),
      radial-gradient(circle at 10% 90%, rgba(255,61,138,.14), transparent 28%), #07080d; }
      .card .year-mark { color: transparent; -webkit-text-stroke: 2px #3dffe8; }`,
    editorial: `.card { border-top: 14px solid #c1121f; }
      .card .stat { background: transparent; border: 0; border-top: 3px solid #14110e; }`,
    swiss: `.card:before { content:""; position:absolute; top:36px; right:36px; width:28px; height:28px; background:#e10600; }
      .card .stat { border: 2px solid #111; background:#fff; }`,
    film: `.card { background: #1a1410; }
      .card .year-mark { color: #d0893a; font-style: italic; }`,
    grove: `.card { background: linear-gradient(160deg, #dce8d8, #e6efe3 50%, #f4faf2); }
      .card .stat { border: 0; border-radius: 22px; }`,
    brutal: `.card { border: 16px solid #111; }
      .card .stat { border: 4px solid #111; box-shadow: 6px 6px 0 #111; }
      .card h1 { text-transform: uppercase; }
      .zh .card h1, .card.zh h1 { text-transform: none; }`,
    aurora: `.card { background:
      radial-gradient(circle at 15% 20%, rgba(94,234,212,.2), transparent 30%),
      radial-gradient(circle at 85% 10%, rgba(167,139,250,.22), transparent 32%), #0b1020; }
      .card .year-mark { background: linear-gradient(90deg,#5eead4,#a78bfa); -webkit-background-clip:text; color:transparent; }
      .card .stat { border-radius: 16px; }`,
    poster: `.card .year-mark { position: absolute; right: 48px; top: 56px; color: rgba(215,38,30,.18); }
      .card-square .year-mark { font-size: 176px; right: 56px; top: 72px; }
      .card-wide .year-mark { font-size: 88px; right: 36px; top: 22px; }
      .card h1 { position: relative; }
      .card-square h1 { max-width: 11em; }
      .zh .card-square h1 { max-width: 8em; }
      .card-wide h1 { max-width: 12em; }
      .zh .card-wide h1 { max-width: none; }
      .card .stat { background: transparent; border: 0; border-left: 8px solid #d7261e; }`,
    lantern: `.card { background: radial-gradient(circle at 50% 0%, rgba(224,177,90,.22), transparent 36%), #160b0c; }
      .card .year-mark { color: #e0b15a; }`,
  };
  return map[id] || "";
}

function motionCss() {
  return `
@media (prefers-reduced-motion: no-preference) {
  .reveal {
    animation: rise 1ms linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 45%;
  }
  .hero .year-mark { animation: year-in 700ms cubic-bezier(.2,.7,.2,1) both; }
  .hero h1 { animation: rise-in 700ms cubic-bezier(.2,.7,.2,1) both; }
}
@keyframes rise {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: none; }
}
@keyframes rise-in {
  from { opacity: 0.01; transform: translateY(18px); }
  to { opacity: 1; transform: none; }
}
@keyframes year-in {
  from { opacity: 0.01; transform: translateY(24px) scale(.98); }
  to { opacity: 1; transform: none; }
}
body.capture .reveal, body.capture .hero .year-mark, body.capture .hero h1 {
  animation: none !important; opacity: 1 !important; transform: none !important;
}
`;
}
