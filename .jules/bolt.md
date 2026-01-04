# Bolt's Journal

## 2024-05-23 - Animation Performance
**Learning:** For entrance animations on the main content wrapper, `will-change` combined with `contain: content` ensures the browser creates a dedicated layer, minimizing repaint cost.
**Action:** Use `will-change: transform, opacity` for large animated containers to prevent main-thread jank.
