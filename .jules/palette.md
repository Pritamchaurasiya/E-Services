## 2026-01-18 - Print Styles for Service Pages
**Learning:** Users of service-oriented portals (like CSC) likely print pages for offline reference (addresses, contact info). Default browser print styles often hide critical context (URLs behind links) or waste ink (backgrounds).
**Action:** Always add a `@media print` block that strips decorative styles (shadows, backgrounds) and explicitly exposes link targets using `content: " (" attr(href) ")";` for critical actions.
