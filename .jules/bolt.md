# Bolt's Journal

## 2025-05-24 - Optimization of Interaction Layers
**Learning:** Avoid applying `will-change: transform, opacity` to simple interactive elements (like buttons) for hover effects. Modern browsers optimize these transitions efficiently, and permanent layer promotion wastes memory (RAM/VRAM) for little gain.
**Action:** Remove `will-change` from `:hover` transitions unless profiling shows a specific frame-drop issue that promotion solves.
