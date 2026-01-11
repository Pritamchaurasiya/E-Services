## 2024-05-22 - Optimizing Hover Transitions
**Learning:** Adding `will-change: transform, opacity` to interactive elements like buttons that animate on hover can prevent repaints of their parent containers (especially large ones like `main` or cards).
**Action:** Always check if hover effects trigger paint on parent layers, and promote the interactive element if necessary. Remember to reset `will-change` to `auto` in reduced-motion queries to save memory.
