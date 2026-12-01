# ChillASF Project Plan

The roadmap for ChillASF, from the first build to completion. It's updated after each stage. See [TUTORIAL.md](TUTORIAL.md) for how the project works.

**Last updated:** 30 Nov 2026
**Status:** Stage 3b done and waiting for commit approval. Next up: release Stage 3, then photograph the rest of the catalogue.

---

## Goal

A realistic, honest demo of a minimalist clothing store that:

- **Shopping:** has a complete, photographed catalogue of about 40 original products.
- **Finding products:** is easy to browse on desktop and mobile, with search, filters and collections.
- **Interactive features:** keeps the outfit builder, games and suggestions working.
- **Checkout:** has a mock checkout that never takes payment.
- **Hosting:** is published on GitHub Pages at https://shaktidata.github.io/chillasf/.

## Ground rules (apply to every stage)

- Work in small stages. Each stage is planned, approved, built, tested, reviewed, then committed and pushed.
- **Never change existing product IDs.** Only change prices, names or descriptions when asked.
- No new dependencies. Keep the plain HTML/CSS/JS with the shared `window.OF` namespace.
- Don't redesign working sections without approval.
- No fake stock, inventory or policy claims. Demo content stays clearly labelled.
- Original images only. UNIQLO was used for research only; nothing from it is copied.
- Run the full test suite at 1366, 390 and 320 px before every commit.

---

## Phase 1: Foundation ✅ Done

| Stage | Description | Status |
|---|---|---|
| 0: Initial site | Landing page, outfit builder, games, suggestions, shop, cart, mock checkout (commit `085181b`) | ✅ |
| Research | UNIQLO AU structure: audience, category, fabric line and status layers; fit and fabric naming | ✅ |
| 1: Catalogue data | 40 products with SKU, gender, subcategory, description and collections. New products isolated from the builder. Women's size guide. | ✅ |

## Phase 2: Product photography (pilot) ✅ Done

| Stage | Description | Status |
|---|---|---|
| 2A: Prompts | Photo spec, four fictional models, prompts, `_incoming/` folder | ✅ |
| 2B: Pilot photos | 6 photos converted to 960×1200 WebP, `OF.productImage()` with SVG fallback, shown in shop, quick view, cart and checkout (commit `682452c`) | ✅ |
| 2C: Shopping fixes | Neutral tiles, photographed products first, checkout panel, mobile buttons, labelled demo claims, Shop easier to reach (commit `f32df6b`) | ✅ |
| Push | `682452c` and `f32df6b` pushed to GitHub | ✅ |

## Phase 3: Shop discovery 🔶 Built, not released

| Stage | Description | Status |
|---|---|---|
| 3: Search and filters | Search, gender filter, high-to-low sort, collection chips, combined filters, reset | ✅ Approved |
| 3b: Mobile filters | "More filters" panel on mobile (860 px and narrower) | ✅ Built and tested |
| Release | Commit Stage 3 + 3b, push, then check the live site | ⬜ Waiting for approval |

**Open item:** a check of the live site on 30 Nov still showed the original version (old nav order, no "Shop the collection" button), even though `f32df6b` was pushed. At release, confirm GitHub Pages has rebuilt. Check the **Pages** settings and the **Actions** tab on GitHub.

## Phase 4: Complete the photographed catalogue ⬜ Next

The biggest remaining gap: 22 original products still show SVG drawings in the shop, and 12 newer products are hidden until they have photos.

| Stage | Description | Status |
|---|---|---|
| 4A | Photos for the **12 hidden products**. Prompts first, then generation, review and integration in one or two batches. | ⬜ |
| 4B | Photos for the **22 original products** that only have SVG art, in batches of about 6 | ⬜ |
| 4C | Optional extra shots (back, detail) for featured products, plus a small quick-view gallery | ⬜ |
| 4D | Optional photos for other colourways, which removes most "Shown in …" labels | ⬜ |

Each batch follows the same steps:
1. Write prompts in `image-prompts.md`.
2. You generate the images.
3. Review them against the checklist.
4. Convert to WebP.
5. Add `images` entries to the data.
6. Test, commit and push.

## Phase 5: Builder support for new garments ⏸ Postponed

| Stage | Description | Status |
|---|---|---|
| 5 | SVG art for the dress, skirt, hoodie, polo and tank (and others as needed), so the 16 newer products can be used in the outfit builder, games and suggestions. The dress needs to fill both the top and bottom slots. | ⏸ To be decided after the catalogue is complete |

## Phase 6: Quality and launch polish ⬜ Planned

| Stage | Description | Status |
|---|---|---|
| 6A: Tests in the repo | Move the 254 automated checks into a `tests/` folder with a short README on how to run them | ⬜ |
| 6B: Accessibility | Keyboard and screen-reader pass, focus states, colour contrast | ⬜ |
| 6C: Performance | Image sizes, lazy loading, page weight on mobile | ⬜ |
| 6D: Page metadata | Title, description and social preview image | ⬜ |
| 6E: Housekeeping | Decide whether `_source/` photos go in git, tidy the loose reference images, update README | ⬜ |
| 6F: Final QA | Full test run, manual phone check, live-site check | ⬜ |

## Phase 7: Complete ⬜

The project is complete when:

- [ ] Every product in the shop has a real product photo
- [ ] Search, filters, quick view, cart and checkout work on desktop and mobile
- [ ] The builder, games and suggestions still work
- [ ] All automated tests pass and live in the repo
- [ ] The live GitHub Pages site shows the latest version
- [ ] TUTORIAL.md and README are up to date

---

## Decisions log

| Date | Decision |
|---|---|
| 27 Nov | Keep all 24 original product IDs. Gender assigned product by product, not defaulted to unisex. |
| 27 Nov | Photos for shopping only; the builder keeps SVG art. New products stay out of the builder until they have SVG art. |
| 27 Nov | Gender filtering works like UNIQLO's: Men and Women both include unisex. |
| 27 Nov | No purple product colours forced in; product colours stay realistic. |
| 28 Nov | Pilot of 6 products with one front image each. Apparel on-model, the sling as a product-only shot. |
| 30 Nov | Photos at 960×1200 WebP rather than 1200×1500, to avoid upscaling the 1122 px originals. |
| 30 Nov | All shop tiles 4:5 on one neutral background. Photographed products first in Featured. |
| 30 Nov | Original photos in `_source/` kept out of git for now. |
| 30 Nov | Mobile filters collapse behind "More filters"; desktop unchanged. |
