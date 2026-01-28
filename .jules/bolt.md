## 2026-01-27 - Pointer Events Verification
**Learning:** When verifying `pointer-events: none` on elements, `document.elementFromPoint(x, y)` is a robust method to confirm that hit-testing bypasses the element and targets the parent, whereas computed styles only check the property value.
**Action:** Use `elementFromPoint` in Playwright scripts to verify hit-test optimizations.
