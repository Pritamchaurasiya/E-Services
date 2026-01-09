# Bolt's Journal

## 2026-01-04 - Initial Setup
**Learning:** The project lacks a `package.json`, so standard `pnpm` commands are unavailable. Verification must rely on Playwright scripts.
**Action:** Use Python Playwright for verification and avoid `pnpm` commands until `package.json` is added.

## 2026-01-08 - SVG Deduplication
**Learning:** Deduplicating inline SVGs with `<symbol>` and `<use>` reduced HTML payload by ~4% without visual regression.
**Action:** For repeated icons, prefer SVG symbols over inline repetition to improve cacheability and reduce DOM size.

## 2026-01-08 - Conditional Layer Promotion
**Learning:** Elements with `will-change` consume memory even when animations are disabled via `prefers-reduced-motion`.
**Action:** Always reset `will-change: auto` inside `@media (prefers-reduced-motion: reduce)` to free up compositor resources when animations are not used.
