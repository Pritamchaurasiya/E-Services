## 2024-01-16 - Skip Link Animation Performance
**Learning:** Animating `top` from a large negative value (e.g., -9999px) to 0 causes layout thrashing and poor interpolation.
**Action:** Use `transform: translateY(-100%)` for off-screen positioning and animate `transform` for smooth, composite-only transitions.
