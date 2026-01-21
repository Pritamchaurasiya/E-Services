# Bolt's Journal

## 2026-01-04 - Initial Setup
**Learning:** The project lacks a `package.json`, so standard `pnpm` commands are unavailable. Verification must rely on Playwright scripts.
**Action:** Use Python Playwright for verification and avoid `pnpm` commands until `package.json` is added.

## 2026-01-08 - SVG Deduplication
**Learning:** Deduplicating inline SVGs with `<symbol>` and `<use>` reduced HTML payload by ~4% without visual regression.
**Action:** For repeated icons, prefer SVG symbols over inline repetition to improve cacheability and reduce DOM size.

## 2026-01-08 - Conditional Will-Change
**Learning:** Leaving `will-change` active on large elements consumes memory even when animations are disabled via reduced motion.
**Action:** Always pair `will-change` with a reset to `auto` inside `@media (prefers-reduced-motion: reduce)` to respect user preferences and conserve resources.
