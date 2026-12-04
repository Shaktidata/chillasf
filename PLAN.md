# ChillASF Project Plan

The roadmap for ChillASF, from the first build to completion. It's updated after each stage. See [TUTORIAL.md](TUTORIAL.md) for how the project works.

**Last updated:** 4 Dec 2026
**Status:** Stage 4A Batch 1 integrated (5 photos) and waiting for commit approval. `skirt-01` is waiting for a 4:5 regenerated image.

**Shop totals:** 40 products, **33 visible**, **7 hidden**. 11 products are photographed, and 22 originals still show SVG drawings.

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

## Phase 3: Shop discovery ✅ Done

| Stage | Description | Status |
|---|---|---|
| 3: Search and filters | Search, gender filter, high-to-low sort, collection chips, combined filters, reset | ✅ |
| 3b: Mobile filters | "More filters" panel on mobile (860 px and narrower) | ✅ |
| Release | Committed as `13dbfe3` (with CLAUDE.md, PLAN.md and TUTORIAL.md) and pushed | ✅ |

~~**Open item:** live site showing the old version.~~ **Resolved:** checked on 4 Dec, the live site shows Stage 3 (Shop first in the nav, search, gender filter, "More filters", "Shop the collection").

## Phase 4: Complete the photographed catalogue 🔶 In progress

The biggest remaining gap: 22 original products still show SVG drawings in the shop, and 7 newer products are hidden until they have photos.

| Stage | Description | Status |
|---|---|---|
| 4A | Photos for the **12 hidden products**, in two batches | 🔶 Batch 1 integrated |
| ↳ Batch 1 | `trench-01`, `polo-01`, `cargo-01`, `vest-01`, `sunnies-01`: 5 photos integrated (960×1200 WebP), now visible. Accent-insensitive search added. 316 tests pass. | ✅ Integrated, waiting for commit approval |
| ↳ Batch 1 | `skirt-01`: the image is 1003×1568 and can't be cropped to 4:5 without cutting off the head or feet. The original is kept in `_incoming/`. | ⏳ Pending a regenerated 4:5 image |
| ↳ Batch 2 | `tank-01`, `poplin-01`, `jeans-01`, `dshirt-01`, `socks-01`, `scarf-01` (plus `skirt-01` if it's still pending) | ⬜ |
| 4B | Photos for the **22 original products** that only have SVG art, in batches of about 6 | ⬜ |
| 4C | Optional extra shots (back, detail) for featured products, plus a small quick-view gallery | ⬜ |
| 4D | Optional photos for other colourways, which removes most "Shown in …" labels | ⬜ |

Each batch follows the same steps:
1. Write prompts in `image-prompts.md`.
2. You generate the images.
3. Review them against the checklist, **including a true 4:5 ratio**.
4. Convert to WebP.
5. Add `images` entries to the data.
6. Test, commit and push.

### Catalogue audit follow-ups (1 Dec audit) ⬜

These are separate from the photography work. They're recorded here so they aren't lost.

| Finding | Products | Type |
|---|---|---|
| Quick view prints "[fit] fit.", giving "True to size fit." and "One size fit." | 5 shoes, 8 accessories | Confirmed error |
| Default fit note "True to size." on one-size accessories | `tote-01`, `beanie-01`, `watch-01`, `cap-01`, `scarf-01`, `sunnies-01` | Confirmed error |
| ~~Search needs the accent to find "Piqué"~~ | `polo-01` | ✅ Fixed in Batch 1 |
| Generic fit notes on non-regular fits; `sneaker-02` care text; White vs Off-White; footwear size range; broad SKU type codes; "Denim" vs "Jeans" naming; 7 products in no collection; `trouser-01` styled in men's looks; "Bestseller" tags in a demo | Various | Possible improvements |

## Phase 5: Builder support for new garments ⏸ Postponed

| Stage | Description | Status |
|---|---|---|
| 5 | SVG art for the dress, skirt, hoodie, polo and tank (and others as needed), so the 16 newer products can be used in the outfit builder, games and suggestions. The dress needs to fill both the top and bottom slots. | ⏸ To be decided after the catalogue is complete |

## Phase 6: Quality and launch polish ⬜ Planned

| Stage | Description | Status |
|---|---|---|
| 6A: Tests in the repo | Move the 316 automated checks into a `tests/` folder with a short README on how to run them | ⬜ |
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
| 1 Dec | Batch 1 photographs hidden products first (adds products to the shop), balanced as 2 women's, 2 men's, 1 unisex, 1 accessory. Models in their mid-to-late 20s; Models E and F added. |
| 1 Dec | Shared negative prompt updated: `collage, split image, multiple views` added; `plastic-looking sheen` replaces `shiny synthetic-looking fabric`. |
| 4 Dec | `skirt-01` image not forced into 4:5 (no crop keeps head and feet). Held for regeneration; the original is kept untouched. |
| 4 Dec | Search made accent-insensitive (small change in `shop.js`). Other audit findings kept for a separate stage. |
| 4 Dec | When batches add photos, earlier test suites' expected totals are updated to the new state, still asserting exact numbers. |
