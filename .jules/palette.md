## 2026-01-18 - Print Styles for Service Pages
**Learning:** Users of service-oriented portals (like CSC) likely print pages for offline reference (addresses, contact info). Default browser print styles often hide critical context (URLs behind links) or waste ink (backgrounds).
**Action:** Always add a `@media print` block that strips decorative styles (shadows, backgrounds) and explicitly exposes link targets using `content: " (" attr(href) ")";` for critical actions.

## 2026-01-22 - Brand Consistency in Selection State
**Learning:** Default browser text selection colors can clash with the brand identity, breaking the immersive experience.
**Action:** Include a global `::selection` rule in CSS variables (using `--primary-color` and `--button-text`) to ensure text selection reinforces the visual brand language.
