## 2026-01-13 - Interaction Performance Optimization
**Learning:** Interactive SVG icons inside buttons can cause unnecessary hit-testing overhead.
**Action:** Apply `pointer-events: none` to SVGs within interactive elements like `.cta-button` to bypass hit-testing and improve interaction responsiveness.
