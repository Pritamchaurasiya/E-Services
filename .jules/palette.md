## 2026-02-03 - Staggered Animation Accessibility
**Learning:** When using `opacity: 0` for entrance animations, `prefers-reduced-motion: reduce` must explicitly force `opacity: 1` and `animation: none` to ensure content remains visible when animations are disabled.
**Action:** Always verify `reduced-motion` states for entrance animations where initial state is hidden.
