## 2026-02-01 - Automated Review Hallucinations
**Learning:** Automated code review systems may incorrectly identify existing project context (e.g., brand names in README.md or existing markup) as 'hallucinated' or 'new' code if the base branch (e.g., main) is empty.
**Action:** Verification against file system content or `git log` is required before acting on such feedback.
