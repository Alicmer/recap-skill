![Recap gallery showing finished long images and social cards](gallery/hero.png)

Turn short notes, Markdown, or a CSV of numbers into a scroll-driven recap page, a long share image, and social cards.

把短笔记、Markdown 或一份数字 CSV，生成可滚动的回顾页、适合小红书和微信的长图，以及社交卡片。

## Install

```bash
npx skills add Alicmer/recap-skill
```

Clone or open this repository, then install the local renderer:

```bash
npm install
```

Node.js 18+ and Chrome or Chromium are required. Rendering stays on your machine. If Chrome is not in a default location, set `RECAP_CHROME` to the browser executable.

## Usage

```bash
npm run demo
```

That command writes a Chinese example and an English example to `out/demo/zh` and `out/demo/en`. Each folder contains:

- `recap.html` — one self-contained scroll-driven page
- `recap-long.png` — long vertical image
- `card-1080.png` — 1080×1080 card
- `card-1200.png` — 1200×630 card

Render your own file:

```bash
node bin/recap.js render examples/zh-linwan-2026.md --style ink --out out/mine
node bin/recap.js styles
```

Inputs can be Markdown, short notes, or CSV. See [references/FORMAT.md](references/FORMAT.md). The sample people, projects, and figures in `examples/` and `gallery/` are fictional.

## Styles

Ten looks, meant to be chosen rather than tweaked: `ink`, `neon`, `editorial`, `swiss`, `film`, `grove`, `brutal`, `aurora`, `poster`, `lantern`.

| Style | 名称 | Character |
| --- | --- | --- |
| ink | 墨色 | Rice paper, cinnabar, Song headlines |
| neon | 夜航 | Night field, cyan edge, condensed year |
| editorial | 刊头 | Magazine masthead and one red rule |
| swiss | 网格 | Strict grid, signal red, numbered facts |
| film | 胶片 | Warm grain and a sprocket edge |
| grove | 林间 | Sage paper and quiet panels |
| brutal | 粗野 | Safety yellow and hard offset blocks |
| aurora | 极光 | Indigo night and glass panels |
| poster | 海报 | Constructivist red and a cropped year |
| lantern | 灯会 | Lacquer night and gold rules |

## Examples

These images come from fictional sample data. The numbers are not real statistics.

![Chinese ink long image](gallery/examples/zh-ink-long.png)

![English editorial long image](gallery/examples/en-editorial-long.png)

![Lantern square card](gallery/examples/zh-lantern-card.png)

![Neon square card](gallery/examples/en-neon-card.png)

## Check

```bash
npm test
npm run check
```

`npm run check` renders the example Markdown, notes, and CSV files and fails if an output is missing.

## Fonts

Chinese and English text uses bundled fonts under the SIL Open Font License 1.1: Noto Sans SC, Noto Serif SC, Fraunces, Outfit, Space Grotesk, Bebas Neue, and Instrument Serif. License files are in [fonts/licenses](fonts/licenses). The renderer subsets those fonts into the HTML so the page stays self-contained.

## Privacy

No account, no network request at render time, and no tracking.

## Related projects

- [cover-skill](https://github.com/Alicmer/cover-skill) — single Chinese-typography covers for Xiaohongshu, Douyin, Bilibili, and WeChat.
- [carousel-skill](https://github.com/Alicmer/carousel-skill) — one outline turned into a Xiaohongshu-style multi-image carousel, a cover plus content slides.
- [deck-skill](https://github.com/Alicmer/deck-skill) — a Markdown outline turned into a designed 16:9 slide deck, with PNG slides and a PDF.
- [repo-launch-kit](https://github.com/Alicmer/repo-launch-kit) — README banners, social preview cards, a terminal demo GIF, and bilingual launch drafts.

## License

Code is MIT. See [LICENSE](LICENSE). Fonts stay under the OFL.

---

## 中文说明

Recap 在本地把你的笔记做成一份可以发出去的回顾：一张可滚动的 HTML 页、一张竖版长图，以及 1080×1080 和 1200×630 两张卡片。适合个人年度回顾、独立项目的一年、产品发布回顾，或团队与创作者回顾。2026 年终可以用，其他年份或其他主题也可以。

### 安装

```bash
npx skills add Alicmer/recap-skill
npm install
```

需要 Node.js 18 以上，以及本机的 Chrome 或 Chromium。渲染不访问网络，也不调用付费接口。

### 使用

```bash
npm run demo
```

演示命令会生成中文示例和英文示例。输出在 `out/demo/zh` 与 `out/demo/en`。

```bash
node bin/recap.js render examples/zh-linwan-2026.md --style lantern --out out/mine
```

Markdown 可用这些小节：`数字`、`高光`、`时间线`、`摘录`、`收束`。也可以直接给一段短笔记，或一份带 `项目,数值,说明` 的 CSV。格式见 [references/FORMAT.md](references/FORMAT.md)。

### 风格

`ink` 墨色、`neon` 夜航、`editorial` 刊头、`swiss` 网格、`film` 胶片、`grove` 林间、`brutal` 粗野、`aurora` 极光、`poster` 海报、`lantern` 灯会。

### 示例说明

仓库里的人物、项目和数字都是虚构样本，用来展示版式，不是真实统计。请只使用你自己提供的事实和数字。

### 相关项目

- [cover-skill](https://github.com/Alicmer/cover-skill) — 为小红书、抖音、B站和微信生成单张中文排版封面。
- [carousel-skill](https://github.com/Alicmer/carousel-skill) — 把一份提纲做成小红书风格的多图轮播：一张封面，加上内容页。
- [deck-skill](https://github.com/Alicmer/deck-skill) — 把一份 Markdown 提纲做成 16:9 演示幻灯片，导出每页 PNG 和整套 PDF。
- [repo-launch-kit](https://github.com/Alicmer/repo-launch-kit) — README 横幅、社交预览卡片、终端演示 GIF，以及中英双语发布草稿。

### 字体与许可

中英文使用可再分发的开源字体，许可证在 `fonts/licenses/`。代码使用 MIT 许可。
