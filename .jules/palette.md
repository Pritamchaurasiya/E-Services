# Palette's Journal

## 2024-05-24 - High Contrast Mode Support
**Learning:** Windows High Contrast Mode (Forced Colors) often removes background colors, making custom buttons and badges invisible if they rely solely on background-color.
**Action:** Always add `border: 1px solid transparent` to interactive elements like buttons and badges. This border becomes visible (taking the system foreground color) in High Contrast Mode while remaining invisible in standard themes.

## 2024-05-24 - Mailto Link Experience
**Learning:** Standard `mailto` links often leave users unsure of what information to provide, increasing cognitive load and friction.
**Action:** Pre-fill the `body` parameter in `mailto` links with a helpful template (e.g., `&body=Hi Team...`) to guide users and improve the contact experience.
