# Interactive Fixed Navigation — Starter

This tiny project gives you a fixed navigation bar that:

- stays visible on all pages
- changes background + adds a shadow when you scroll
- has hover styles on menu items
- is responsive (hamburger menu on mobile)
- highlights the active page link

## How to run (VS Code)

1. Open this folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey (if you don’t have it).
3. Right‑click `index.html` → **Open with Live Server**.
4. A browser tab will open. Scroll and hover to see the effects. Click **About** to switch pages.

## How to reuse on more pages

- Copy `index.html` to create another page (e.g., `contact.html`).
- Keep the `<div id="site-nav-placeholder"></div>` and the `<script src="js/nav.js" defer>` line.
- The script fetches and injects `partials/nav.html`, so every page gets the same nav.

## Customize

- Change the brand name in `partials/nav.html` (the `.logo` link).
- Edit colors/spacing in `css/style.css` — look for the `:root` variables at the top.
- Add or remove links in `partials/nav.html` → `.nav-links` list.
