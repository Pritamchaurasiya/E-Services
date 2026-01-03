## 2024-05-23 - CSS Containment for Layout Isolation
**Learning:** Using `contain: content` on the main content wrapper effectively isolates the layout and paint scope from the rest of the document.
**Action:** Default to applying `contain: content` to the primary `<main>` or content container in all new layouts to minimize browser reflow/repaint costs.