# ChillASF: product photo prompts (pilot, 6 images)

Prompts for generating original ecommerce photos of six ChillASF products. Product data in `js/data.js` is the source of truth. If a product's name, colour or details change there, update its prompt here.

## How to use

1. Paste one **prompt** into your image tool.
2. Put the **negative prompt** in the tool's negative-prompt field. If it has none, add it to the end of the prompt as "Avoid: …".
3. Generate at a **4:5 portrait** ratio, at the highest resolution your tool offers (at least 1024 × 1280).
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

## Shared look (built into every prompt)

- **Background:** seamless light warm-grey studio paper (#F3F2F0), curving into the floor
- **Light:** large softbox from front-left, white fill from the right, daylight 5500K, soft shadow at the feet
- **Camera:** full-frame, 85mm lens, f/8, eye level, centred
- **Framing:** full length, head to toe, small margin all round (the sling is product only)
- **Shoes:** every model wears off-white leather low-top court sneakers
- **Pose:** relaxed, natural stance, calm expression, looking at the camera

**Models (fictional, reused so the catalogue looks consistent):**
- **Model A:** man, about 28, warm medium-brown skin, short black hair with a neat fade, clean-shaven, tall and lean
- **Model B:** man, about 34, fair skin, short light-brown hair, short trimmed beard, average build
- **Model C:** woman, about 27, East Asian, shoulder-length straight dark hair, slim natural build, minimal makeup
- **Model D:** woman, about 31, deep brown skin, natural curly hair in a low bun, natural build, minimal makeup

If your tool supports a character or style reference, reuse your first good image as the reference for the rest. That keeps the lighting and background consistent.

## Negative prompt (use with every image)

```
illustration, drawing, cartoon, anime, vector art, 3D render, CGI, mannequin, dress form, doll-like or plastic skin, distorted or extra fingers, malformed hands, warped seams, asymmetrical collar, extra or missing buttons, melted or blurry fabric texture, shiny synthetic-looking fabric, brand logos, text, letters, labels, tags, watermark, signature, busy background, props, coloured lighting, harsh shadows, heavy retouching, cropped feet, cropped head
```

## Prompts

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

## Checklist before saving each image

- [ ] Garment colour matches the product (Light Blue, Stone, Sage, Navy, Grey Marl, Black)
- [ ] Construction details are right: collar, pockets, number of buttons, hem
- [ ] Hands and fingers look natural, and the face looks like a real person
- [ ] No logos, text, labels or watermark anywhere
- [ ] Background, light and framing match the other images
- [ ] Full figure in frame, head to toe (the sling is centred, with a small margin)
- [ ] Saved as PNG in `assets/products/_incoming/` with the exact filename
