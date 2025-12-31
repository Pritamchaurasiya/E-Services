## 2024-05-23 - Starting from Scratch
**Learning:** Even an empty repository needs a good first impression. A "Coming Soon" page with semantic HTML sets the standard for accessibility from day one.
**Action:** Always ensure the entry point (index.html) is accessible, even if it's just a placeholder.

## 2024-05-24 - Motion as Micro-UX
**Learning:** Simple CSS animations can significantly enhance perceived quality without JavaScript, but must respect `prefers-reduced-motion` to be accessible.
**Action:** Always wrap entrance animations in `@media (prefers-reduced-motion: no-preference)`.
