## 2026-01-29 - Reduced Motion Performance
**Learning:** Simply setting `will-change: auto` in reduced motion preferences isn't enough for performance; existing `transition` and `transform` properties still trigger calculation and layout/paint operations even if layer promotion is disabled.
**Action:** Always explicitly set `transition: none` and `transform: none` (or equivalent) inside `@media (prefers-reduced-motion: reduce)` to fully optimize CPU/GPU usage for these users.
