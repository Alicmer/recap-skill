# Input format

Recap accepts three local inputs. Rendering does not use the network.

## Markdown

```markdown
---
title: A quieter year, shipped in public
subtitle: Northline Notes, a fictional side project
year: 2026
locale: en
style: editorial
author: Northline
kicker: Year in review
kind: project
fictional: true
---

Opening paragraph.

## Numbers
- 18 | public builds | each one usable without a tour
- median open time: 4.2

## Highlights
### March · First public build
A plain window and a blinking cursor.

## Timeline
- Jan | Named the project | A direction, not a destination

## Quote
> Make the tool disappear, and leave the sentence.
> — design note

## Close
One closing paragraph.
```

Chinese section titles also work: `数字`, `高光`, `时间线`, `摘录`, `收束`.

## Short notes

Plain text is enough. The first short line becomes the title. Lines such as `完成委托: 27` or `27 commissions` become stats. Remaining paragraphs become highlights.

## CSV

```csv
# title: Harbor Light, launch week
# year: 2026
# locale: en
# style: swiss
# fictional: true
label,value,note
Waitlist notes,84,hand-sorted
```

Required columns: `label` and `value`. `note` is optional. Chinese headers `项目`, `数值`, `说明` also work.

## Styles

`ink`, `neon`, `editorial`, `swiss`, `film`, `grove`, `brutal`, `aurora`, `poster`, `lantern`.

If `style` is omitted, Chinese personal recaps use `ink` and English recaps use `editorial`.

## Honesty

Only use numbers the person actually provided. Mark invented demo data with `fictional: true`. Do not present sample figures as real statistics.
