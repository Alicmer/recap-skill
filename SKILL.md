---
name: recap
description: Turn short notes, a Markdown file, or a CSV of numbers into a year-in-review or recap. Produces a self-contained scroll-driven HTML page, a long vertical PNG for Xiaohongshu and WeChat, and social cards at 1080x1080 and 1200x630. Use when the user wants a personal year in review, a side-project recap, a product launch recap, or a team or creator recap, in Chinese or English.
license: MIT
compatibility: Requires Node.js 18+ and a local Chrome or Chromium install. Rendering is offline and does not call a paid API.
metadata:
  author: Alicmer
  version: "1.0.0"
---

# Recap

Build a shareable recap from the user's own notes. Work locally. Do not invent statistics.

## When to use

- Personal year in review, including 2026
- A side project's year
- A product launch recap
- A team or creator recap
- The user asks for a long image, Xiaohongshu/WeChat vertical image, or social cards

## Install

```bash
npx skills add Alicmer/recap-skill
```

Then install renderer dependencies in this skill directory:

```bash
npm install
```

Chrome or Chromium must be available. If the binary is not on the default path, set `RECAP_CHROME`.

## Steps

1. Collect the source. Prefer the user's notes, Markdown, or CSV. If they only spoke the recap, write a Markdown file in the format below.
2. Keep every number tied to what the user provided. If a figure is missing, leave it out. Do not fill gaps with guessed metrics.
3. If the material is a demo or invented example, set `fictional: true` and say the figures are not real statistics.
4. Choose a style, or leave it unset:
   - `ink` 墨色, `neon` 夜航, `editorial` 刊头, `swiss` 网格, `film` 胶片
   - `grove` 林间, `brutal` 粗野, `aurora` 极光, `poster` 海报, `lantern` 灯会
5. Render:

```bash
node bin/recap.js render path/to/input.md --style ink --out out/recap
```

6. Check the outputs:
   - `out/recap/recap.html` — self-contained scroll page
   - `out/recap/recap-long.png` — long vertical image
   - `out/recap/card-1080.png` — 1080×1080 card
   - `out/recap/card-1200.png` — 1200×630 card
7. Open the images and fix the source if text is clipped, a line is orphaned, or a glyph is missing. Then render again.
8. Return the four files to the user. Mention the style name.

## Input

Markdown with optional frontmatter is the best source:

```markdown
---
title: 把一年写成可以寄出的信
year: 2026
locale: zh
style: ink
author: 林晚
fictional: true
---

Opening paragraph.

## 数字
- 214 | 写下的页数 | 日记与草稿

## 高光
### 三月 · 第一次把稿子寄出去
Short paragraph.

## 时间线
- 一月 | 开始公开写短记

## 收束
One closing paragraph.
```

Also accepted:

- Short notes in `.txt`
- CSV with `label,value,note` or `项目,数值,说明`
- English headings: `Numbers`, `Highlights`, `Timeline`, `Quote`, `Close`

Details: [references/FORMAT.md](references/FORMAT.md)

## Demo

```bash
npm run demo
```

This renders the fictional Chinese and English examples into `out/demo/zh` and `out/demo/en`.

## Rules

- Run locally. Do not upload the user's notes.
- Do not add tracking.
- Chinese and English must both use the bundled fonts. Do not substitute unlicensed fonts.
- Sample images in `gallery/` and `examples/` are fictional.
