# Dashboard and reports

## Behavior

Real daily dashboard sales/cashflow/session/activity. Reports align sales/count/average/income/expense/net with selected period. Accessible date-selectable SVG trends aggregate long periods and query every matching record.

Phone Home starts with a charcoal store hero and a single mint transaction action, followed by the daily summary: one sky sales tile with total, transaction count and average, then a neutral cash ledger row for income, outgoing cash and net. The cashier session card, sales trend and recent activity follow. Store management moves below them as a two-column index of six destinations (products, product units, cashier session, printer, backup, settings); transactions and cashflow stay out of it because the bottom navigation already links there. Backup stays last as a quiet row instead of a full card. At 768 pixels and above the hero flattens into the page header and the analytics grid keeps the trend beside session and activity. Empty states display real zero totals and links to start selling.

The transaction and cashflow lists repeat the same data-first summary: a neutral band with the period total, a muted count or a two-item cash ledger, and no charcoal gradient. Rows lead with a status dot, keep amounts right-aligned with tabular figures, and open on tap without decorative arrows. Cashflow entries that come from a sale are reading-only and marked automatic; manual entries open the editor. Reports places the period sales tile beside the cash ledger, keeps the source switcher, and replaces the chart with a short note until the selected period has data.

## Implementation

[app/screens/reports/ReportsPage.vue](../app/screens/reports/ReportsPage.vue).

## Acceptance checks

Change period and verify card/chart/export alignment. Return from cashflow reporting to dashboard and retain a sales chart. Exclude cancelled sales.

Verify the phone/tablet section order, unit and backup navigation, responsive wrapping in both themes, and that backup remains the last Home section. Complete a sale and verify the daily total, count, average, period trend and recent activity refresh together. Check 320, 390, 768 and 1024 pixels with long store names and large monetary values.
