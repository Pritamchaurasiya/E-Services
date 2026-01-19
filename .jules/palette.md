## 2026-01-20 - Skip Link Position
**Learning:** Skip to content links must be the FIRST element in `<body>`.
**Action:** When adding skip links, ensure they precede all other content, including `<main>`, to ensure they are the first tab stop.

## 2026-01-20 - Active State Feedback
**Learning:** Interactive elements with lift effects need a counter-effect on click.
**Action:** Always pair `transform: translateY(-1px)` on hover with `transform: translateY(0)` on `:active`.
