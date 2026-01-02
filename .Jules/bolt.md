## 2024-05-23 - CSS Containment for Static Content
**Learning:** Even on simple static pages, using `contain: content` on the main container explicitly signals the browser to optimize layout and paint scopes. While the impact is negligible on load, it sets a performant baseline for when content grows.
**Action:** Default to `contain: content` for main content wrappers (cards/sections) that don't need to leak layout or paint.
