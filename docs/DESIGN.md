# Design

Product and data design decisions for v1.0. Keep this file up to date when a decision changes.

## Business model

```
Supplier ──stock in──▶ [Warehouse stock] ──stock out (to shelf)──▶ consumed in shop (cost)
```

- The app tracks **warehouse stock only**.
- **Stock in (入库, restock):** bags received from a supplier and stored in the warehouse. Still an
  asset of the shop (can be resold, returned or put on the shelf).
- **Stock out (出库, to shelf):** bags taken out of the warehouse and opened on the shop shelf for
  customers. Fully consumed, counted as cost, not recoverable.
- Single device in 1.x. Cloud sync and multi-account sharing are post-1.0.

## Units and quantities

- Unit is the **bag** (袋). Bag weight differs per supplier, so bags are the common denominator.
- In 1.0 a quantity must be a **positive integer** (no half bags). Validation rule:
  `/^[1-9]\d*$/` and `<= MAX_QTY` (9999, typo guard). One shared `parseQty()` is used by the form,
  CSV import and file loading.
- Grams (克) come later; per-code / per-supplier bag weights will be needed for conversion.
- Stock may not go below zero: a stock out larger than the current stock is blocked. A settings
  switch may allow negative stock for back-filling history.

## Storage

Plain-text files in the app's document directory are the source of truth:

```
ledger.csv        # append-only transaction ledger
ledger.bak.csv    # previous version, written before each save
palettes.json     # palette definitions
settings.json     # settings (language, current palette, ...)
```

### ledger.csv

```csv
id,date,palette,code,kind,qty,unit,note,created_at
3f2a…,2026-11-02,MARD,A1,IN,10,bag,supplier X batch 12,2026-11-02T10:23:45.120+08:00
```

| Field | Notes |
|---|---|
| `id` | UUID. Makes future multi-device merge a simple union by id. |
| `date` | Business date `YYYY-MM-DD`, editable (back-filling). |
| `palette` | Palette id, e.g. `MARD`. |
| `code` | Color code, e.g. `A1`. |
| `kind` | `IN` or `OUT` in 1.0. Reserved: `RESALE`, `RETURN`, `ADJUST` (stocktake). |
| `qty` | Always a positive integer; direction comes from `kind`. |
| `unit` | Language-neutral token, `bag` in 1.0 (`gram` later). Shown as 袋 / bags in the UI. |
| `note` | Optional free text. |
| `created_at` | ISO timestamp, set automatically, not editable. |

- The ledger is **append-only**: mistakes are corrected with a reversing entry, never edited.
- Stored values (`kind`, `unit`) are language-neutral tokens; the UI translates them.
- Exported CSV is UTF-8 **with BOM** so Excel shows Chinese correctly.
- Import validates every row; one invalid row rejects the whole file and existing data is untouched.

### palettes.json

Color codes have **no name and no hex value** (colors vary between manufacturers, there is no
standard). Codes are grouped into series, and only the series has a name.

```json
{
  "version": 1,
  "palettes": [
    {
      "id": "MARD",
      "name": "MARD 221",
      "series": [
        { "key": "A", "name": "黄橙色", "codes": ["A1", "A2"] },
        { "key": "B", "name": "绿色", "codes": ["B1", "B2"] }
      ]
    }
  ]
}
```

Codes are listed explicitly (not generated from ranges) because numbering is not always contiguous.
`name` is the Chinese series name; an optional `nameEn` is shown when the UI language is English
(falls back to `name`).

## Screens

Bottom tabs: **Guide** (说明) · **Dashboard** (视图, default) · **Stock** (表单).

### Dashboard

Two pages switched by an animated sliding switch at the top, also swipeable. Opens on **Stats**
every time.

- **Stats:** cards for total bags, out-of-stock codes (with ratio ring), bags stocked in this month,
  bags stocked out this month. Main chart is a **bar chart of the stock distribution**: number of
  color codes with 0 / 1 / 2 / 3 / 4 / 5+ bags left (0 highlighted). Tapping a bar opens the Table
  filtered to that bucket. No pie chart in 1.0.
- **Table:** every color code with bags left, grouped by series with sticky headers and series
  totals. Search, series filter chips, "out of stock only", sort by code / bags. Tapping a row opens
  the Stock look-up for that code.

### Stock

Same sliding switch pattern: **Look up** | **Record**.

- **Look up:** pick a code → bags left, quick stock in / out buttons, recent transactions.
- **Record:** code (shows current stock), stock in / stock out, quantity stepper (whole bags), date
  (defaults to today), note, preview of the stock change, confirm. `created_at` is automatic.

### Guide

Supported palettes and series, terms, tutorial, data management (export / import / last backup),
language switch.

## Localization

- UI languages: Chinese (default) and English, switchable in Guide.
- Strings live in `src/i18n/locales/{zh,en}.ts`. `zh.ts` defines the `Dictionary` type and `en.ts`
  must match it, so a missing translation is a type error.
- Terminology: 入库 = Stock in · 出库 = Stock out · 色号 = color code · 色系 = series /
  palette · 袋 = bag · 流水 = ledger / transactions · 盘点 = stocktake.
- UI terms (en): tabs Guide / Dashboard / Stock · Stats / Table · Look up / Record ·
  "Stock in (restock)" / "Stock out (to shelf)" · "Bags left" · "Out of stock".
- English needs real localization, not word-for-word translation:
  - Plurals: `1 bag`, `0 bags`, `n bags` (Chinese has no plural: `n 袋`). Use a plural-aware helper.
  - Dates follow the language: zh `2026-11-02` / `11-02 14:05`; en `Nov 2, 2026` / `Nov 2, 14:05`.
    Times always use the 24-hour clock in both languages. Stored values stay ISO.
  - Month labels: zh `本月入库`; en `Stocked in · Nov`.
  - English strings run longer: labels must wrap or truncate gracefully, chip rows scroll
    horizontally, and no fixed-width containers for text.
  - Series display names: `nameEn` in palettes.json, e.g. A Yellow-Orange, B Green, C Blue-Cyan.

## Roadmap after 1.0

1.1 ledger history, undo (reversing entry), batch stock in · 1.2 stocktake (`ADJUST`), low-stock
alerts, days-of-stock estimate · 1.3 purchase price and consumption cost reports · 1.4 grams, resale /
return to supplier, custom palettes and display colors · 2.0 single-account cloud sync · 2.x
multi-account sharing with roles.
