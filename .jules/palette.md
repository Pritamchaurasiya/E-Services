## 2026-01-18 - Print Styles for Service Pages
**Learning:** Users of service-oriented portals (like CSC) likely print pages for offline reference (addresses, contact info). Default browser print styles often hide critical context (URLs behind links) or waste ink (backgrounds).
**Action:** Always add a `@media print` block that strips decorative styles (shadows, backgrounds) and explicitly exposes link targets using `content: " (" attr(href) ")";` for critical actions.

## 2026-01-23 - Branded Text Selection
**Learning:** Using brand colors for text selection (`::selection`) reinforces visual identity and creates a more polished, app-like feel compared to default system colors.
**Action:** Add `::selection` styles using `--primary-color` and `--button-text` to global styles in all projects.
