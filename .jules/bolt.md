# Bolt's Journal

## 2024-05-24 - Empty Main Branch Review False Positives
**Learning:** Automated code review tools comparing against an empty `main` branch may incorrectly flag all files in a feature branch as "new" or "hallucinated", even when they pre-exist in the feature branch.
**Action:** When working in this repository structure (empty main, active feature branches), ensure context is clear in submission and verify against the feature branch baseline, not main.
