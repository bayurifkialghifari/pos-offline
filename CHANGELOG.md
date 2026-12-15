# Changelog

All notable changes are recorded here. Releases follow Semantic Versioning.

## [Unreleased]

## [0.1.6] - 2026-12-15

### Fixed

- Add a Tahan Pesanan action to the Open Bills sheet so an unsaved active cart can be held without clearing it, then show the refreshed bill list after saving.

## [0.1.5] - 2026-12-11

### Changed

- Recompose Home around today's numbers: one sales tile with transaction count and average, a neutral cash ledger, cashier status, compact trend and activity, then a six-item store index and a quiet backup row.
- Replace the eight tinted store shortcut tiles with a two-column index using monochrome icons, hairline dividers and 48 px rows, moved below analytics; transactions and cashflow leave the index because bottom navigation links there.
- Limit Home accents to the mint transaction action and the sky sales tile; keep green and red for cash direction and sale status only.
- Make backup a single quiet row on Home and Settings instead of a full card with a primary button.
- Flatten the transaction and cashflow summaries into neutral bands, replacing the charcoal gradients, per-row icon wells and row arrows with status dots and signed totals.
- Render report totals as one sky sales tile beside a neutral cash ledger, and show the empty-chart note instead of an empty axis.
- Quiet the cashier screen with a neutral session card, sentence-case status and actions, and history rows without icon wells.
- Drop the duplicated store identity block from Settings and neutralize section icon colors.
- Normalize navigation labels to Indonesian: Beranda, Arus kas, Sesi kasir and Setelan.
- Remove em dashes from interface copy and retire the unused MetricCard component.
- Make receipt reprint the primary action on transaction detail and label category row controls for screen readers.
- Print the configured store name and Indonesian labels in the printer test receipt.
- Replace native browser confirmations with an in-app bottom sheet for deleting products, product categories, cashflow categories and cashflow entries.

## [0.1.4] - 2026-10-28

### Changed

- Cache manual GitHub update results locally for one hour, including rate-limit and invalid-response feedback, and restore them when reopening the app.
- Disable repeated checks during the cooldown, display the next check time, and keep changelog and update installation available. Offline connection failures remain immediately retryable.

### Fixed

- Deduplicate simultaneous update checks and avoid automatic retries of HTTP 429 responses. Distinguish exhausted GitHub quotas from other HTTP 403 failures.

## [0.1.3] - 2026-10-28

### Fixed

- Place store-management shortcuts above the daily summary on phones, tablets and desktops; keep backup last.

## [0.1.2] - 2026-10-28

### Changed

- Apply Laundry Stitch colors, rounded cards and pill controls while preserving the tablet sidebar and dashboard grids.
- Recompose phone Home with a charcoal store hero, mint transaction action, blue sales bento and management below analytics; keep backup last.
- Restyle phone Settings with a store identity hero and icon section headings while preserving profile, QRIS, PIN, theme and splash controls.
- Show installed version and manual update status inline in Settings; open the formatted bundled changelog in a focused modal shared with About.

### Fixed

- Clear stale update offers after a failed manual recheck and dismiss active dialogs before Android Back navigates away.

## [0.1.1] - 2026-10-27

### Changed

- Redesign Home as a responsive bento with store shortcuts above icon-bearing sales, cashflow, trend, cashier and activity cards.
- Keep large monetary totals readable in narrow dashboard and report cards.
- Move product units beside Products on Home and place an explicit backup card at the bottom of Home and Settings.
- Open About from a bottom Settings button in a responsive modal with shared version, changelog and manual updater content.

## [0.1.0] - 2026-10-27

### Added

- Offline Nuxt and Capacitor point of sale with native SQLite.
- Quantity and exact nominal checkout with seeded and custom units.
- Product photos, barcode scanning, thermal receipts, dynamic QRIS, and Open Bills.
- Cashier sessions, transaction voids, cashflow, and period reports.
- Portable validated ZIP backups with a durable recovery copy.
- Local PIN lock, store branding, light and dark themes.
- App version, bundled changelog, and manual verified Android updates.
- Tag-triggered signed Android APK and AAB releases with checksums.
- Product and report CSV/XLSX import/export with formula and archive validation.
- A charcoal and lime responsive interface with blue money and green/red cashflow.

### Fixed

- Generate release checksums with canonical asset filenames that the in-app updater can verify.
- Recover browser cart edits after reload interrupts an IndexedDB save, and clear the local draft after a successful backup restore.
- Preserve the previous browser database until its replacement commits atomically, so an interrupted save cannot erase products or transactions.
