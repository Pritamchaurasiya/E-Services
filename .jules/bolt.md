## 2024-05-22 - Resetting will-change on Reduced Motion
**Learning:** Interactive elements or animated containers using `will-change` must reset it to `auto` within `@media (prefers-reduced-motion: reduce)` to avoid unnecessary memory consumption when animations are disabled.
**Action:** Always include a `will-change: auto` reset in the reduced motion media query for any element using `will-change`.
