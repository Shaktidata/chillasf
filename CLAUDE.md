# CLAUDE.md: ChillASF clothing store

Instructions for AI coding assistants working in this repository. Read this first, then:
- **[TUTORIAL.md](TUTORIAL.md):** how the project works (architecture, data model, photos, shop filters, tests)
- **[PLAN.md](PLAN.md):** roadmap, current status and decisions log

ChillASF is a demo online clothing store: plain HTML, CSS and JavaScript, no build step, published on GitHub Pages from `main`.

## Workflow (always)

1. **Plan before editing.** Inspect the relevant files, then present the plan (files to change, approach, risks). Wait for approval before modifying anything.
2. **Work in small stages.** Do only the approved stage. Don't start the next stage, and don't add unrequested features.
3. **Test, then report.** Report the exact files changed, what was done, test results and any issues found, including your own mistakes.
4. **Never commit or push unless explicitly asked.** Use the commit message given. Never force-push or rewrite history.
5. **Update the docs at the end of every stage:** the progress log and relevant sections of `TUTORIAL.md`, plus status and decisions in `PLAN.md`.
6. Ask before deleting files. Prefer moving files over deleting them.

## Hard rules

- **Never change existing product IDs.** Saved carts, outfits and curated looks depend on them.
- Don't change product names, descriptions, prices or catalogue structure unless asked.
- **No new dependencies.** Keep classic `defer` scripts sharing the `window.OF` namespace. ES modules break opening `index.html` by double-click.
- Don't redesign working sections or replace working features. Keep the purple storefront theme and existing layout.
- **Honest content only:** no fake stock, inventory or "only X left" claims. Sample reviews stay labelled. Placeholder policies stay marked as demo.
- **Original images only.** UNIQLO was a research reference only; never copy its photos, text or branding.
- Don't modify the outfit builder or games unless the stage is about them.

## Architecture gotchas

- **Load order:** `data.js` → `svg.js` → `main.js` → feature files. Helpers used while restoring saved state (e.g. `OF.inBuilder`, `OF.hasArt`) must live in `data.js`. Defining one later in `main.js` once broke the page for every user with a saved outfit.
- **Photos vs SVG:** product photos are used in the shop, quick view, cart and checkout (`OF.productImage()`, `OF.photoFor()`). The builder, games, suggestions and hero mannequin use **SVG art only**. Products without `svg` must stay out of them, which `OF.BUILDER_PRODUCTS` and `OF.inBuilder()` enforce.
- A product appears in the shop only if it has SVG art or at least one photo (`OF.hasArt()`). Products with neither stay hidden; never render blank cards.
- `OF.svg.thumb()` crashes for products without `svg`. Use `OF.productImage()` anywhere a shop product might lack SVG art.
- **Gender filter:** Men = men + unisex, Women = women + unisex, Unisex = unisex only. Accessories are `gender: 'unisex'`.
- **Mobile filters:** at 860 px and narrower, category, colour, size, price and sort sit in the `#shopMore` `<details>` panel. `shop.js` keeps it open on desktop.

## Product photos

- Drop new images in `assets/products/_incoming/` as `<id>-front.png` (or `.jpeg`). Prompts are in `image-prompts.md`.
- Convert with Pillow (already installed): largest centred 4:5 crop, resize to **960×1200** (Lanczos), **WebP quality 82, method 6**. Never stretch.
- Save as `assets/products/<id>/<colour>-<shot>.webp`. Move the original to `assets/products/_source/`, which isn't in git.
- Then add `images: { '<colour>': ['front'] }` to the product in `js/data.js`.

## Testing (before reporting any stage as done)

- Check in a real browser (headless Chrome is fine) at **1366 px, 390 px and 320 px**.
- Required: no console errors, no broken images, no horizontal page overflow.
- Re-check the core flows:
  - shop filters, search, sort and reset
  - quick view
  - adding to cart from the shop and from the builder
  - checkout with and without an outfit
  - builder, games and suggestions
- Compare against the previous version when a change should leave something visually unchanged.
- If a test fails, check whether the test or the site is wrong before "fixing" the site. Re-copy working files from the repo, not from stale copies.

## Git

- Single branch `main`; remote `origin` is `github.com/Shaktidata/chillasf`; GitHub Pages deploys from `main`.
- One commit per approved stage, with the message the user gives.
- Keep `assets/products/_source/` and the loose reference images in the root out of commits unless told otherwise.
