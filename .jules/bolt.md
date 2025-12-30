## 2024-05-23 - [Script Loading Optimization]
**Learning:** Placing scripts at the bottom of the body is a legacy pattern. Using `<script defer>` in the head achieves the same non-blocking behavior but allows the browser to discover and fetch the script earlier (in parallel with HTML parsing).
**Action:** Always prefer `<script defer>` in the head for external scripts to optimize the Critical Rendering Path.
