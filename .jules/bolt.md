# Bolt's Journal

## 2026-01-17 - Zero-Request Assets
**Learning:** For single-page static deployments without a build step, using Data URIs for assets like favicons prevents unnecessary network requests (and 404s) without adding file management overhead.
**Action:** Default to Data URIs for small, critical assets in standalone HTML files to eliminate round-trips.
