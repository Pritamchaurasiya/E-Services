## 2026-01-29 - Automated Verification of Animated Pages
**Learning:** Initial page animations (like fade-ins) can result in blank or washed-out screenshots during automated verification if the script doesn't wait for them to complete.
**Action:** Always include `page.wait_for_timeout()` or force `prefers-reduced-motion: reduce` when verifying pages with entrance animations.
