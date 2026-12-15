# Sumwell: case study

**Role:** Design and development (solo)
**Type:** Data dashboard (personal finance)
**Stack:** Next.js 16, TypeScript, Tailwind CSS v4, Recharts, PapaParse, Faker, Vercel AI SDK + Gemini, Vercel
**Links:** [Live site](https://sumwell-finance-dashboard.vercel.app) · [Code](https://github.com/shervs336/sumwell-finance-dashboard)

![Sumwell](thumbnail@2x.png)

---

## Short version (for a portfolio card)

> A personal finance dashboard: KPI cards, interactive charts, budgets and a transaction table, with filters saved in the URL. You can import your own bank CSV, which stays in your browser, or ask questions in plain English. The AI only picks filters, so every number comes from your real transactions.

---

## Problem

Bank apps show a list of transactions, not answers. People want quick answers to questions like "Am I saving more than last quarter?", "Where does my money go?" and "What did I spend on food last month?" without building a spreadsheet. Many also don't want to connect their bank account to yet another service.

## Approach

- **Answers first.** The page opens with income, spending, net saved and savings rate, each compared with the previous period of the same length. Below that come charts that explain the numbers.
- **Everything is a filter, and every filter is in the URL.** Clicking a chart slice, a merchant or a table category filters the whole page, and any view can be bookmarked or shared.
- **Private by default.** Imported CSVs are parsed, categorized and stored in the browser. There's no database and no upload.
- **Plain-English questions without made-up numbers.** Gemini returns structured filters (checked on the server), and the dashboard's own code computes the answer.

![Answer to a question](screenshots/desktop/05-ask-ai.png)

## Key decisions

| Decision | Why |
|---|---|
| The AI returns filters, not answers | Totals always match the charts and can't be invented; the server rejects invalid dates, categories and accounts. |
| Demo data generated for each visitor's date on the server (Faker, cached for a day) | Paydays, rent and weekends land on the right dates. A shifted static file produced a fake 24% income drop. |
| No database; imports in `localStorage` | $0 to run, nothing to pause, and financial data never leaves the device. |
| Previous-period comparison of the same length | "Last 90 days vs the 90 before" is fair. The comparison is hidden when there's no earlier data. |
| Fixed bills excluded from pace warnings and weekday habits | Rent on the 1st would otherwise always look "ahead of pace" and make one weekday look expensive. |
| CSV preview with column matching and skip reasons | Bank exports vary. Seeing "6 ready, 2 skipped (row 8: no amount)" before replacing data builds trust. |
| Date order decided by majority vote | One malformed date can't silently flip a whole US file to day-first. |
| Charts load when they scroll into view; updates rendered with `useDeferredValue` | Mobile Lighthouse performance went from 57 to 87–94 without dropping any features. |

## Testing

- **31 browser tests (headless Chrome), all passing:**
  - **Dashboard:** filters, URL sharing, sorting, pagination, CSV export, and the empty states and "Out" view
  - **Imports:** three bank export styles, plus persistence and reset
  - **Other:** dark mode, an AI question end to end, and phone layouts at 360 px
- **Unit tests:** date and amount parsing, date order detection, category mapping, and date ranges.

## Result

- Live and free to run (Vercel Hobby, Gemini free tier).
- **Lighthouse:** Desktop 100 / 100 / 100 / 100. Mobile 87–94 / 100 / 100 / 100.

| Dark mode | Mobile |
|---|---|
| ![Dark mode](screenshots/desktop/08-dark-mode.png) | ![Mobile](screenshots/mobile/02-cash-flow.png) |

## What I'd do next

- Editable budgets, and recategorizing a transaction with one click (remembered by merchant).
- Recurring payment detection ("You pay $78/month in subscriptions").
- Multiple imports merged with duplicate detection.
