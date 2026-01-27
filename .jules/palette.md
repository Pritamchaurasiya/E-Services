# Palette's Journal

## 2026-01-20 - Skip Link Implementation
**Learning:** Skip links must use `transform` for off-screen positioning instead of `top: -100%` to avoid layout shifts and performance issues during animation.
**Action:** Use `transform: translate(...)` for hiding/showing skip links.

## 2026-01-20 - Dark Mode Contrast
**Learning:** Primary buttons in dark mode need their text color inverted (to dark) when the primary color becomes lighter, to maintain WCAG AA contrast.
**Action:** Use a `--button-text` variable that flips based on the color scheme.

## 2026-01-27 - Service Page Print Styles
**Learning:** Service-oriented pages often need to be printed for offline reference, but `mailto` links hide the actual email address, making the printed version useless.
**Action:** Use `data-print-email` attribute and CSS generated content (`attr(data-print-email)`) to expose contact details in `@media print` blocks.
