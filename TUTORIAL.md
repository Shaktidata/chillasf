# ChillASF Tutorial

How the ChillASF store works, how to run it, and how to change it safely. This guide is updated after each stage of the project. See [PLAN.md](PLAN.md) for the roadmap.

**Last updated:** 4 Dec 2026, after Stage 4 Batch 1 (five more product photos)

---

## 1. What ChillASF is

ChillASF is a demo online clothing store for minimalist casual and smart-casual essentials. Visitors can:

- browse a shop with search, filters, collections and quick view
- dress a mannequin by dragging clothes onto it (the outfit builder)
- take a style quiz, play three short style games and get outfit suggestions
- add items to a cart and go through a mock checkout (no payment is ever taken)

It's a **demo**: prices are fictional, reviews are labelled as samples, and shipping and returns details are labelled as placeholders.

**Live site:** https://shaktidata.github.io/chillasf/ (GitHub Pages)
**Repository:** https://github.com/Shaktidata/chillasf

---

## 2. Running it

No build step, no server and no installs are needed.

- **Quickest:** double-click `index.html`.
- **Local server (optional):** in the project folder, run `python -m http.server`, then open http://localhost:8000.

Your cart, outfit, saved looks and game progress are saved in the browser's `localStorage` under `of_state_v1`. The last placed order is saved under `lastOrder`. To start fresh, clear the site's data in your browser.

**Discount codes (demo):** `WELCOME5` always works. `PLAY10` works after you win a game.

---

## 3. Project layout

```
clothing_store/
├── index.html            The whole page: hero, builder, games, suggestions, shop, reviews, FAQ, footer
├── css/styles.css        All styles. Design tokens (colours, spacing, radii) are at the top
├── js/
│   ├── data.js           Products, colours, categories, collections, looks, quiz, size guides
│   ├── main.js           Shared helpers, saved state, product photo helpers, page setup
│   ├── svg.js            SVG garment art and the mannequin (used by the builder and games)
│   ├── shop.js           Shop grid: search, filters, collections, sorting, quick view
│   ├── builder.js        Outfit builder (drag and drop onto the mannequin)
│   ├── suggest.js        Outfit suggestions and Looks of the Week
│   ├── games.js          Style quiz, capsule challenge, this-or-that, occasion match
│   ├── cart.js           Cart drawer
│   └── checkout.js       Mock checkout and order confirmation
├── assets/
│   ├── img/              Purple lifestyle photos used on the homepage
│   └── products/
│       ├── <id>/<colour>-front.webp   Production photos used by the site (960 × 1200 WebP)
│       ├── _source/      Original generated photos, kept unchanged (not in git)
│       └── _incoming/    Drop folder for new photos waiting for review and conversion (not in git)
├── image-prompts.md      Prompts and settings for generating product photos
├── TUTORIAL.md           This guide
├── PLAN.md               Project roadmap and status
├── README.md             Short technical summary
└── prompt.md             The original build brief (not used by the site)
```

The loose `.jpg`/`.png` files in the root are early design references. They aren't used by the site, and `.gitignore` keeps them out of git.

---

## 4. How the code fits together

### One shared namespace

Every script adds to a single global object, `window.OF`, for example `OF.PRODUCTS`, `OF.shop` and `OF.builder`. The scripts are classic `defer` scripts, not ES modules, because browsers block modules when a page is opened by double-clicking. Keep this pattern for new code.

### Load order

`data.js` loads first, so anything other files need during start-up (for example `OF.inBuilder`) belongs there. After that come `svg.js`, `main.js` and the feature files.

> **Lesson from Stage 1:** a helper defined in `main.js` *after* the code that restores saved state broke the whole page for anyone with a saved outfit. Shared helpers that run during start-up go in `data.js`.

### Two kinds of product image

| Where | What it shows | Why |
|---|---|---|
| Shop cards, quick view, cart, checkout | **Product photos** (WebP), falling back to SVG art | Realistic shopping experience |
| Outfit builder, games, suggestions, hero mannequin | **SVG art only** | The SVG garments layer onto the mannequin, and photos can't |

This split is deliberate. Products without SVG art (the 16 newer pieces) never appear in the builder, games or suggestions. That rule is enforced by `OF.BUILDER_PRODUCTS` and `OF.inBuilder()`.

---

## 5. Product data (`js/data.js`)

Each product is one `p({ ... })` entry. Here is a real example:

```js
p({ id: 'dress-01', name: 'Linen Shirt Dress', category: 'dresses', slot: null, price: 119,
  sku: 'CHL-W-DRS-001', gender: 'women', subcategory: 'Midi Dresses', collections: ['linen-edit', 'warm-days'],
  description: 'A midi shirt dress in breathable European linen ...',
  images: { 'sage': ['front'] },
  colours: ['sage', 'off-white', 'navy', 'black'], defaultColour: 'sage',
  formality: 2, warmth: 1, occasions: ['casual', 'weekend', 'smart-casual'], fabric: '100% European linen',
  fit: 'Relaxed', tags: ['new', 'featured'], care: '...', fitNote: '...' }),
```

| Field | Meaning |
|---|---|
| `id` | Permanent ID. **Never change an existing ID**: saved carts, outfits and curated looks refer to it. |
| `sku` | `CHL-<M/W/U/A>-<type>-<number>`, e.g. `CHL-W-DRS-001` |
| `gender` | `men`, `women` or `unisex`. Accessories use `unisex` with `category: 'accessories'`. |
| `category` / `subcategory` | Shop grouping, e.g. `bottoms` / `Chinos` |
| `price` | Whole AUD |
| `colours`, `defaultColour` | Keys from `OF.COLOURS` |
| `sizes` | Defaults to XS–XXL. Shoes and one-size items set their own. |
| `tags` | Status: `new`, `bestseller`, `featured`. No stock or inventory claims. |
| `collections` | Editorial edits: `work-week`, `linen-edit`, `warm-days`, `cool-weather` |
| `images` | Photos per colour, e.g. `{ 'sage': ['front'] }`. Empty `{}` means no photos yet. |
| `svg` | SVG art key. Only the original 24 products have one. |
| `formality`, `warmth`, `occasions`, `slot` | Used by the builder, games and suggestions |

### Current catalogue

**40 products:** 11 men's, 8 women's, 12 unisex and 9 accessories.

| | Count | Products |
|---|---|---|
| **Visible in the shop** | **33** | The 24 originals, plus the 9 newer products that have photos |
| Photographed | 11 | Pilot: `shirt-01`, `chino-01`, `dress-01`, `cardi-01`, `hoodie-01`, `sling-01`. Batch 1: `trench-01`, `polo-01`, `cargo-01`, `vest-01`, `sunnies-01` |
| Shown as SVG drawings | 22 | The original products without photos |
| **Hidden** (no photo, no SVG) | **7** | `tank-01`, `poplin-01`, `jeans-01`, `skirt-01`, `dshirt-01`, `socks-01`, `scarf-01` |

A product appears in the shop only if it has SVG art or at least one photo (`OF.hasArt()`). This stops blank cards from ever showing. `shirt-01` and `chino-01` have both SVG art and a photo: the photo is used in the shop, and the SVG art in the builder.

### Collections

`OF.COLLECTIONS` lists the collection chips:

- **Featured, New Arrivals and Bestsellers** come from each product's `tags`.
- **The edits** come from each product's `collections` list.
- `OF.inCollection(product, id)` checks either kind.

---

## 6. Product photos

### Folder conventions

| Folder | What goes in it | In git? |
|---|---|---|
| `assets/products/_incoming/` | New images straight from the image tool, named `<id>-front.png` (or `.jpeg`). They wait here until reviewed. Images on hold stay here; currently `skirt-01-front.jpeg`. | No |
| `assets/products/_source/` | The original of every image that has been integrated, moved here unchanged after conversion, e.g. `_source/trench-01-front.jpeg`. | No (kept local) |
| `assets/products/<id>/` | Production images used by the site: `<colour>-<shot>.webp`, e.g. `trench-01/stone-front.webp` | Yes |

Prompts, models and the review checklist for every image are in [`image-prompts.md`](image-prompts.md).

### Output format

Every production image is **960 × 1200 px (4:5), WebP quality 82, method 6**, typically 20–40 KB. The originals are 1122 × 1402, so 960 × 1200 avoids upscaling. Images are cropped, never stretched. On the site they use `object-fit: cover` inside 4:5 tiles.

### How the site picks an image

`OF.photoFor(product, colour)` returns the photo for that colour. If that colour wasn't photographed, it returns the default-colour photo, then any photographed colour, or `null` if there are no photos at all.

`OF.productImage(product, colour, options)` returns the HTML:

- the photo (`object-fit: cover`, so it's cropped and never stretched)
- a small **"Shown in Stone"** label when the photo is a different colour from the one selected
- the SVG art if there's no photo
- if a photo file fails to load, the page swaps in the SVG art automatically, or "Photo unavailable" for products without SVG art

### Colour variants

Each product has several colours but is usually photographed in its **default colour** only. When a shopper picks a colour without a photo (in quick view, or with the Colour filter), the default-colour photo is shown with a **"Shown in [colour]"** label. For example, the polo in white shows the navy photo labelled "Shown in Navy". The cart and checkout use the same photo without the label, because the line item already names the colour.

### Adding photos for a product

1. Generate the image from its prompt in `image-prompts.md`: 4:5 portrait, studio background (#F3F2F0).
2. Save it in `assets/products/_incoming/` as `<id>-front.png` (or `.jpeg`).
3. **Review it before converting:**
   - right product and colour
   - natural hands and face
   - no logos, text or watermark
   - consistent background and framing
   - **a true 4:5 ratio**

   If it isn't 4:5, check whether a 4:5 crop keeps the head and feet. If it can't, leave it in `_incoming/` and regenerate it. Don't stretch or force a crop.
4. Convert it: take the largest centred 4:5 crop, resize to **960 × 1200** (Lanczos), and save as **WebP quality 82**. Pillow is already installed:
   ```python
   from PIL import Image
   im = Image.open('assets/products/_incoming/dress-01-front.png').convert('RGB')
   w, h = im.size; cw = min(w, h * 4 // 5); ch = cw * 5 // 4
   im = im.crop(((w - cw) // 2, (h - ch) // 2, (w + cw) // 2, (h + ch) // 2)).resize((960, 1200), Image.LANCZOS)
   im.save('assets/products/dress-01/sage-front.webp', 'WEBP', quality=82, method=6)
   ```
5. Move the original to `assets/products/_source/<id>-front.<ext>`. Never overwrite an existing file.
6. Add `images: { '<colour>': ['front'] }` to the product in `js/data.js`, using the colour that was photographed. The product now appears in the shop, and the colour and category dropdowns pick up any new options automatically.
7. Run the tests, and check the new cards, quick view, cart and checkout on desktop and mobile.

The photographed products in each batch are listed in `image-prompts.md`.

---

## 7. The shop (`js/shop.js`)

### Filters

| Control | Rule |
|---|---|
| Search | Every word typed must appear in the product **name or description**. Capitals, accents and extra spaces are ignored, so "pique" finds the Piqué Polo. |
| Gender | **Men** = men's + unisex. **Women** = women's + unisex. **Unisex** = unisex only. |
| Collection chips | One at a time. Click the active chip again, or **All**, to clear it. |
| Category, Colour, Size, Up to $ | Standard filters |
| Sort | Featured (photographed products first), Price: low to high, Price: high to low, New |

All filters combine. For example, **Women + "linen" + Linen Edit** shows the Linen Shirt Dress and the Drawstring Relaxed Trousers. **Reset filters** appears whenever something is set and puts everything back to default.

### Mobile (860 px and narrower)

Category, colour, size, price and sort sit inside a **"More filters"** panel, a native `<details>` element that starts collapsed. When hidden filters are active, it shows a count, e.g. "More filters (2)". Desktop always shows every filter.

### Dropdown options

The category and colour lists only offer options that visible products actually have, so the Dresses category appeared automatically once the dress had a photo.

---

## 8. Design rules

- **Two themes:** the purple storefront theme for the page and a neutral "fitting room" theme for the builder. Tokens are at the top of `css/styles.css`.
- **Product tiles** use one neutral studio grey (`--product-bg: #f3f2f0`) for photos and SVG art alike. All shop tiles are 4:5.
- **Fonts:** Bodoni Moda for headings, Outfit for body text.
- **Tone:** calm, short sentences, no hype.
- **Honest content:** no fake stock counts, sample reviews are labelled, and placeholder policies are marked with an asterisk and a note.

---

## 9. Testing

Every stage so far has been checked with automated browser tests (headless Chrome via Playwright) at **1366 px, 390 px and 320 px**:

| Suite | Checks | Covers |
|---|---|---|
| Smoke | 21 | Shop, quick view, cart, builder, suggestions, games, checkout |
| Stage 1 | 27 | Original 24 products unchanged, data integrity, builder isolation |
| Stage 2 | 51 | Photo files and paths, fallbacks, quick view, cart, full checkout |
| Stage 2C | 41 | Neutral tiles, Featured order, checkout panel, mobile buttons, claims |
| Stage 3 | 67 | Search, gender, both price sorts, collections, combined filters, reset |
| Stage 3b | 47 | Mobile "More filters" panel; desktop filter controls pixel-identical with and without it |
| Stage 4 | 62 | Batch 1 photo files, pilot photos unchanged, only `images` changed in data, cards, quick view, colour fallback, SVG fallback, cart, checkout, accent-insensitive search |

**Total: 316 checks, all passing.** They also check for console errors and broken images. When a batch adds photos, the earlier suites' expected totals (visible, hidden and photographed counts) are updated to the new state. They still assert exact numbers.

> These test scripts currently live in Claude's workspace, not in this repository. Moving them into a `tests/` folder is in [PLAN.md](PLAN.md).

**Manual check before any release:**
- Open the site on a phone.
- Add a product from the shop, and one from the builder.
- Run through checkout with and without an outfit on the model.

---

## 10. Git workflow

- `main` is the only branch, and GitHub Pages publishes from it.
- Every stage is reviewed first, then committed, then pushed.
- Checkpoints so far:

| Commit | Stage |
|---|---|
| `085181b` | Initial ChillASF website |
| `682452c` | Stage 1–2B: expanded catalogue data and six pilot product photos |
| `f32df6b` | Stage 2C: improved shop layout and shopping experience |
| `13dbfe3` | Stage 3 + 3b: shop discovery and mobile filters, plus CLAUDE.md, PLAN.md and TUTORIAL.md (pushed; live) |

- `assets/products/_source/` (the original photos) and `assets/products/_incoming/` are deliberately left out of git.

---

## 11. Progress log

| Date | Stage | What changed |
|---|---|---|
| 27 Nov | 1: Catalogue data | 40-product catalogue (SKU, gender, subcategory, description, collections). New products kept out of the builder, games and suggestions. Women's size guide. |
| 28 Nov | 2A: Photo prompts | `image-prompts.md` and the `_incoming/` folder for six pilot products |
| 30 Nov | 2B: Pilot photos | Six photos converted to WebP and shown in the shop, quick view, cart and checkout, with SVG fallback |
| 30 Nov | 2C: Shopping fixes | Neutral tiles, photographed products first, no empty outfit panel in checkout, mobile buttons fixed, demo claims labelled, Shop easier to reach |
| 30 Nov | 3: Shop discovery | Search, gender filter, high-to-low sort, collection chips, combined filters, reset |
| 30 Nov | 3b: Mobile filters | "More filters" panel on mobile (860 px and narrower) |
| 1 Dec | Catalogue audit | Read-only audit of all 40 products. Data integrity confirmed. Findings recorded in PLAN.md. |
| 1 Dec | 4A: Batch 1 prompts | Six products chosen; prompts written; Models E and F added |
| 4 Dec | 4A: Batch 1 photos | Five photos integrated (trench, polo, cargo, vest, sunglasses). Skirt on hold (not 4:5). Search ignores accents. 33 products now visible. |
