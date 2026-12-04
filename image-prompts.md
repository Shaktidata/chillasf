# ChillASF: product photo prompts (pilot and Batch 1)

Prompts for generating original ecommerce photos of ChillASF products: the six-product pilot and the six-product Batch 1. Product data in `js/data.js` is the source of truth. If a product's name, colour or details change there, update its prompt here.

## How to use

1. Paste one **prompt** into your image tool.
2. Put the **negative prompt** in the tool's negative-prompt field. If it has none, add it to the end of the prompt as "Avoid: …".
3. Generate at a **4:5 portrait** ratio, at the highest resolution your tool offers (at least 1024 × 1280). **Check the saved file really is 4:5** (e.g. 1122 × 1402). Some tools return a different ratio. The first skirt image came back at 1003 × 1568, and no 4:5 crop of it could keep both head and feet.
4. Save as PNG or JPEG with the **exact filename** shown, in `assets/products/_incoming/`.
5. Check the image against the checklist at the bottom before saving it.

## Pilot status (final, approved)

The six prompts below are the final pilot prompts. All six images were generated, reviewed, approved and integrated.

| Product | Original (kept unchanged) | Web image |
|---|---|---|
| `shirt-01` | `assets/products/_source/shirt-01-front.png` | `assets/products/shirt-01/light-blue-front.webp` |
| `chino-01` | `assets/products/_source/chino-01-front.png` | `assets/products/chino-01/stone-front.webp` |
| `dress-01` | `assets/products/_source/dress-01-front.png` | `assets/products/dress-01/sage-front.webp` |
| `cardi-01` | `assets/products/_source/cardi-01-front.jpeg` | `assets/products/cardi-01/navy-front.webp` |
| `hoodie-01` | `assets/products/_source/hoodie-01-front.jpeg` | `assets/products/hoodie-01/grey-marl-front.webp` |
| `sling-01` | `assets/products/_source/sling-01-front.jpeg` | `assets/products/sling-01/black-front.webp` |

**Conversion settings** (Pillow, already installed): largest centred 4:5 crop, then resize to **960 × 1200** with Lanczos, saved as **WebP, quality 82, method 6**. Images are cropped, never stretched. The originals were 1122 × 1402, so 960 × 1200 avoids upscaling.

**Adding photos for more products:**
1. Convert the new image with the settings above.
2. Save it as `assets/products/<id>/<colour>-<shot>.webp`.
3. Add `images: { '<colour>': ['front'] }` to that product in `js/data.js`.

A new product appears in the shop as soon as it has an `images` entry.

## Batch 1 status (4 Dec 2026)

Five of the six Batch 1 images were reviewed, approved and integrated. The skirt is on hold.

| Product | Original (kept unchanged) | Web image | Size |
|---|---|---|---|
| `trench-01` | `assets/products/_source/trench-01-front.jpeg` | `assets/products/trench-01/stone-front.webp` | 21.3 KB |
| `polo-01` | `assets/products/_source/polo-01-front.jpeg` | `assets/products/polo-01/navy-front.webp` | 21.8 KB |
| `cargo-01` | `assets/products/_source/cargo-01-front.png` | `assets/products/cargo-01/olive-front.webp` | 23.0 KB |
| `vest-01` | `assets/products/_source/vest-01-front.png` | `assets/products/vest-01/black-front.webp` | 38.8 KB |
| `sunnies-01` | `assets/products/_source/sunnies-01-front.png` | `assets/products/sunnies-01/tortoiseshell-front.webp` | 21.4 KB |
| `skirt-01` | `assets/products/_incoming/skirt-01-front.jpeg` (on hold) | Not created | n/a |

All five integrated originals were 1122 × 1402 (4:5) and were converted with the settings above.

**Skirt: pending regeneration at 4:5.** The current image is 1003 × 1568 (ratio 0.64). The model is 1,333 px tall, but a full-width 4:5 crop is only 1,253 px tall, so any crop cuts off her head or her feet. The image is left untouched in `_incoming/`. Regenerate it with the Batch 1 skirt prompt below at a true 4:5 ratio.

**Small differences in the approved images** (accepted, not visible at card size):
- `polo-01`: the buttons are white, not the tonal navy the prompt asked for.
- `cargo-01`: the fabric reads as smooth twill rather than visible ripstop grid.

## Shared look (built into every prompt)

- **Background:** seamless light warm-grey studio paper (#F3F2F0), curving into the floor
- **Light:** large softbox from front-left, white fill from the right, daylight 5500K, soft shadow at the feet
- **Camera:** full-frame, 85mm lens, f/8, eye level, centred
- **Framing:** full length, head to toe, small margin all round (the sling is product only)
- **Shoes:** every model wears off-white leather low-top court sneakers (Batch 1's polo shot asked for off-white canvas low-tops for variety)
- **Pose:** relaxed, natural stance, calm expression, looking at the camera
- **Accessories:** product-only packshot, centred, no person, 100mm lens, f/11, gentle shadow beneath
- **Styling:** the other pieces in each outfit use ChillASF colours (off-white, stone, black, navy, charcoal, light-blue denim), so outfits look like the store's own clothes. No logos or prints anywhere.
- **Variety:** don't repeat the same model and outfit across products

**Models (fictional, reused so the catalogue looks consistent):**
- **Model A:** man, about 28, warm medium-brown skin, short black hair with a neat fade, clean-shaven, tall and lean
- **Model B:** man, about 34, fair skin, short light-brown hair, short trimmed beard, average build
- **Model C:** woman, about 27, East Asian, shoulder-length straight dark hair, slim natural build, minimal makeup
- **Model D:** woman, about 31, deep brown skin, natural curly hair in a low bun, natural build, minimal makeup
- **Model E** (added in Batch 1): man, about 26, South Asian, light-brown skin, short wavy black hair, light stubble, average athletic build
- **Model F** (added in Batch 1): woman, about 25, fair skin with light freckles, shoulder-length wavy auburn hair, natural build, minimal makeup

Batch 1 used only models in their mid-to-late 20s (A, C, E and F). B and D are still available for future batches.

If your tool supports a character or style reference, reuse your first good image as the reference for the rest. That keeps the lighting and background consistent.

## Negative prompt (use with every image)

**Current shared version** (used from Batch 1 onwards):

```
illustration, drawing, cartoon, anime, vector art, 3D render, CGI, mannequin, dress form, collage, split image, multiple views, doll-like or plastic skin, distorted or extra fingers, malformed hands, warped seams, asymmetrical collar, extra or missing buttons, melted or blurry fabric texture, plastic-looking sheen, brand logos, text, letters, labels, tags, watermark, signature, busy background, props, coloured lighting, harsh shadows, heavy retouching, cropped feet, cropped head
```

Compared with the pilot version:
- It adds `collage, split image, multiple views`.
- It replaces `shiny synthetic-looking fabric` with `plastic-looking sheen`, so fabrics meant to have a soft sheen, like satin, aren't suppressed.

**Pilot version** (used for the six pilot images, kept for reference):

```
illustration, drawing, cartoon, anime, vector art, 3D render, CGI, mannequin, dress form, doll-like or plastic skin, distorted or extra fingers, malformed hands, warped seams, asymmetrical collar, extra or missing buttons, melted or blurry fabric texture, shiny synthetic-looking fabric, brand logos, text, letters, labels, tags, watermark, signature, busy background, props, coloured lighting, harsh shadows, heavy retouching, cropped feet, cropped head
```

## Pilot prompts

### 1. Oxford Button-Down Shirt, Light Blue (`shirt-01`)
**Filename:** `shirt-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A man, about 28, warm medium-brown skin, short black hair with a neat fade, clean-shaven, tall and lean, stands relaxed facing the camera. He wears a light blue cotton oxford button-down shirt in a regular fit: soft button-down collar, single chest pocket, white buttons, curved hem worn untucked, sleeves rolled once, visible fine basketweave oxford texture. With stone-beige tapered chinos and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour, sharp fabric detail. Clean minimal catalogue style, vertical 4:5.
```

### 2. Tapered Chinos, Stone (`chino-01`)
**Filename:** `chino-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A man, about 34, fair skin, short light-brown hair, short trimmed beard, average build, stands relaxed facing the camera, one hand in his pocket. He wears stone-beige cotton twill tapered chinos: flat front, slant side pockets, belt loops, slim taper to a clean hem at the ankle, soft natural creases. With a plain off-white crew-neck t-shirt tucked in, a plain tan leather belt and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour, visible twill texture. Clean minimal catalogue style, vertical 4:5.
```

### 3. Linen Shirt Dress, Sage (`dress-01`)
**Filename:** `dress-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A woman, about 31, deep brown skin, natural curly hair in a low bun, natural build, minimal makeup, stands relaxed facing the camera. She wears a sage-green linen midi shirt dress in a relaxed fit: point collar, full button front, elbow-length rolled sleeves, self-fabric tie belt knotted at the waist, A-line skirt falling to mid-calf, natural linen slub texture and soft creases. With off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour, sharp fabric detail. Clean minimal catalogue style, vertical 4:5.
```

### 4. Fine-Knit V-Neck Cardigan, Navy (`cardi-01`)
**Filename:** `cardi-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A woman, about 27, East Asian, shoulder-length straight dark hair, slim natural build, minimal makeup, stands relaxed facing the camera. She wears a navy fine-gauge knit V-neck cardigan in a regular fit ending at the hip, fully buttoned with five tonal navy buttons, ribbed cuffs, ribbed hem and button band, smooth fine knit texture. Underneath, a plain white fitted tank. With stone-beige pleated high-waisted wide-leg trousers and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour. Clean minimal catalogue style, vertical 4:5.
```

### 5. Heavyweight Hoodie, Grey Marl (`hoodie-01`)
**Filename:** `hoodie-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A man, about 28, warm medium-brown skin, short black hair with a neat fade, clean-shaven, tall and lean, stands relaxed facing the camera, hood down. He wears a heather grey marl heavyweight cotton fleece pullover hoodie in an oversized fit: dropped shoulders, double-layer hood with two flat drawcords, kangaroo pocket, wide ribbed cuffs and hem, completely plain with no print or logo. With black straight-leg jeans and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour, visible marl texture. Clean minimal catalogue style, vertical 4:5.
```

### 6. Nylon Crossbody Sling, Black (`sling-01`)
**Filename:** `sling-01-front.png`

```
Photorealistic ecommerce product packshot, front view, no person. A small black recycled-nylon crossbody sling bag, about 25 x 15 x 7 cm, standing upright and centred: curved zip top with a matte black zip pull, flat front zip pocket, matte nylon with a subtle fine weave, adjustable 3 cm black webbing strap arranged in a neat loose loop behind the bag, black plastic side-release buckle. Completely plain, no logo or label. Seamless light warm-grey studio background (#F3F2F0), soft even softbox lighting from front-left, gentle shadow beneath the bag, 100mm lens, f/11, sharp detail, true-to-life colour. Clean minimal catalogue style, vertical 4:5, bag filling about 60% of the frame.
```

## Batch 1 prompts

Generate each at a true **4:5 portrait** ratio, at the highest resolution your tool offers (at least 1024 × 1280). Save it in `assets/products/_incoming/` with the filename shown, as PNG or JPEG. Use the current shared negative prompt.

### 1. Belted Cotton Trench, Stone (`trench-01`), Model C ✅ Integrated
**Filename:** `trench-01-front.png` (received as `.jpeg`)

```
Photorealistic ecommerce fashion photograph, front view, full length. A woman, about 27, East Asian, shoulder-length straight dark hair, slim natural build, minimal makeup, stands relaxed facing the camera. She wears a stone-beige cotton gabardine trench coat in a relaxed fit, knee length: double-breasted with tonal buttons, wide point collar, storm flap at the shoulder, self-fabric tie belt knotted at the waist, buckled cuff straps, crisp gabardine twill texture and natural drape. Underneath, a plain black fine-knit top and black straight-leg trousers, with off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour. Clean minimal catalogue style, vertical 4:5.
```

### 2. Satin Midi Skirt, Chocolate (`skirt-01`), Model F ⏳ Pending regeneration at 4:5
**Filename:** `skirt-01-front.png`

The current image (1003 × 1568) can't be cropped to 4:5 without cutting off the head or feet; see Batch 1 status. Regenerate it with this prompt and confirm the output is 4:5 before saving.

```
Photorealistic ecommerce fashion photograph, front view, full length. A woman, about 25, fair skin with light freckles, shoulder-length wavy auburn hair, natural build, minimal makeup, stands relaxed facing the camera. She wears a chocolate-brown satin midi skirt, bias cut, falling fluidly to mid-calf, smooth covered elastic waistband, soft natural sheen and gentle folds that follow the body. Tucked in, a plain white fitted ribbed tank top. With off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour, realistic satin texture. Clean minimal catalogue style, vertical 4:5.
```

### 3. Piqué Polo, Navy (`polo-01`), Model E ✅ Integrated
**Filename:** `polo-01-front.png` (received as `.jpeg`)

```
Photorealistic ecommerce fashion photograph, front view, full length. A man, about 26, South Asian, light-brown skin, short wavy black hair, light stubble, average athletic build, stands relaxed facing the camera, one hand in his pocket. He wears a navy cotton piqué polo shirt in a regular fit: ribbed collar, two-button placket with tonal buttons, ribbed sleeve cuffs, split side hem worn untucked, visible fine piqué knit texture, plain with no logo. With off-white tailored cotton shorts ending just above the knee and off-white canvas low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour. Clean minimal catalogue style, vertical 4:5.
```

### 4. Wide Cargo Trousers, Olive (`cargo-01`), Model A ✅ Integrated
**Filename:** `cargo-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A man, about 28, warm medium-brown skin, short black hair with a neat fade, clean-shaven, tall and lean, stands relaxed facing the camera. He wears olive-green cotton ripstop cargo trousers in a relaxed wide-leg fit: belt loops, zip fly, slant front pockets, a flapped bellows cargo pocket on the side of each thigh, full length breaking softly over the shoes, visible fine ripstop grid texture. With a plain black heavyweight boxy t-shirt, untucked, and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour. Clean minimal catalogue style, vertical 4:5.
```

### 5. Packable Padded Vest, Black (`vest-01`), Model F ✅ Integrated
**Filename:** `vest-01-front.png`

```
Photorealistic ecommerce fashion photograph, front view, full length. A woman, about 25, fair skin with light freckles, shoulder-length wavy auburn hair tucked behind her ears, natural build, minimal makeup, stands relaxed facing the camera. She wears a black quilted padded vest in a regular fit, zipped up: matte recycled-nylon shell, evenly spaced horizontal channel quilting with soft loft, low stand collar, full-length front zip, two side zip pockets, plain with no logo. Underneath, a charcoal fine merino crew-neck jumper, with light-blue high-rise wide-leg jeans and off-white leather low-top sneakers. Seamless light warm-grey studio background (#F3F2F0), large softbox from front-left, soft natural shadow at the feet, 85mm lens, f/8, true-to-life colour. Clean minimal catalogue style, vertical 4:5.
```

### 6. Acetate Sunglasses, Tortoiseshell (`sunnies-01`), product only ✅ Integrated
**Filename:** `sunnies-01-front.png`

```
Photorealistic ecommerce product packshot, front view, no person. A pair of rounded-square acetate sunglasses in classic tortoiseshell (mottled amber and dark brown), temples open, standing upright and centred, seen straight on from slightly above lens height. Polished acetate with depth and translucency, dark brown-grey UV400 lenses with a subtle soft reflection, small metal hinge pins. Completely plain, no logo or text. Seamless light warm-grey studio background (#F3F2F0), soft even softbox lighting from front-left, gentle natural shadow beneath the frame, 100mm lens, f/11, sharp detail, true-to-life colour. Clean minimal catalogue style, vertical 4:5, sunglasses filling about 70% of the frame width.
```

**Batch 1 details to check** (the points image tools most often get wrong):
- **Trench:** both rows of buttons line up, and the belt is knotted, not buckled.
- **Polo:** exactly two buttons, no chest logo.
- **Cargo trousers:** a pocket on each thigh.
- **Sunglasses:** both arms symmetrical, no text on the frame.
- **Skirt:** the whole figure fits a 4:5 frame.

## Checklist before saving each image

- [ ] Garment colour matches the product's photographed colour (pilot: Light Blue, Stone, Sage, Navy, Grey Marl, Black; Batch 1: Stone, Chocolate, Navy, Olive, Black, Tortoiseshell)
- [ ] Construction details are right: collar, pockets, number of buttons, hem
- [ ] Hands and fingers look natural, and the face looks like a real person
- [ ] No logos, text, labels or watermark anywhere
- [ ] Background, light and framing match the other images
- [ ] Full figure in frame, head to toe (accessories are centred, with a small margin)
- [ ] The image is a true 4:5 ratio (e.g. 1122 × 1402), so it converts without cutting anything off
- [ ] Saved as PNG or JPEG in `assets/products/_incoming/` with the exact filename
