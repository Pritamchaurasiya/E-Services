## 2026-01-13 - Interaction Performance Optimization
**Learning:** Interactive SVG icons inside buttons can cause unnecessary hit-testing overhead.
**Action:** Apply `pointer-events: none` to SVGs within interactive elements like `.cta-button` to bypass hit-testing and improve interaction responsiveness.

## 2026-01-14 - Skip Link Animation Optimization
**Learning:** Animating `top` triggers layout reflows on every frame, which is expensive for the main thread.
**Action:** Use `transform: translate` for entry animations of off-screen elements (like skip links) to utilize the compositor and avoid layout thrashing.

## 2026-01-26 - Decorative Element Hit Testing
**Learning:** Decorative SVGs (e.g., in lists) can participate in hit-testing, adding unnecessary overhead to scrolling and interaction.
**Action:** Apply `pointer-events: none` to all decorative SVG icons to remove them from the hit-test tree.
