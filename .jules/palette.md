## 2026-01-18 - Print Styles for Service Pages
**Learning:** Users of service-oriented portals (like CSC) likely print pages for offline reference (addresses, contact info). Default browser print styles often hide critical context (URLs behind links) or waste ink (backgrounds).
**Action:** Always add a `@media print` block that strips decorative styles (shadows, backgrounds) and explicitly exposes link targets using `content: " (" attr(href) ")";` for critical actions.

## 2026-01-25 - Mobile Theme Integration
**Learning:** Standard browser chrome on mobile devices can disconnect users from the app experience.
**Action:** Always implement `meta name="theme-color"` for both light and dark modes to extend the brand visual experience into the browser interface.
