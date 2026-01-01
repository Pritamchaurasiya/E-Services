## 2024-05-23 - Script Loading Optimization
**Learning:** Moving scripts to `<head>` with `defer` is a robust optimization for static sites, but requires ensuring no logic depends on `DOMContentLoaded` if the script executes after the document is parsed (which `defer` guarantees).
**Action:** When applying `defer`, always check if wrapping code in `DOMContentLoaded` is redundant and safe to remove to reduce event listener overhead.
