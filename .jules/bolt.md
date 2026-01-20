# Bolt's Journal

## 2025-01-26 - Validating Architectural Patterns
**Learning:** Memory instructions describing architectural patterns (like `will-change` usage) may represent the desired state rather than the existing code; validation against the actual codebase is required before assuming an optimization is already in place.
**Action:** Always verify if "standard" optimizations from memory are actually implemented in the current branch, and implement them if missing.

## 2026-01-26 - Favicon 404 Optimization
**Learning:** Static pages without an explicit favicon link cause browsers to request /favicon.ico, resulting in a 404 error and wasted network round-trip.
**Action:** Always include a Data URI favicon (e.g., <link rel="icon" href="data:image/svg+xml,...">) in static HTML pages to prevent unnecessary 404 requests.
