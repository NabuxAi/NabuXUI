# Cinema: scroll-driven film templates

Date: 2026-12-23. Asked for by Hussein: "build a cinematic site like digitalnomad.study for all my
products, but first build a series of similar templates inside nabuxui."

## Intent

Every Nabu product gets a landing page that plays as a film while you scroll: a real object, in real
material and light, with a camera that moves. The look is the one approved for NabuOS on 2026-12-23
(lapis, gold, dark clay, ray-marched in real time). Flat dashboards and tinted panels were rejected.

From digitalnomad.study we take the kind of experience only: one continuous journey, one object you
follow, very large type with a thin/heavy contrast, a permanent progress mark, and a price ticket at the
end. No code, artwork or copy is taken from it.

## What gets built

1. `packages/cinema`: a zero-dependency package, outside the pnpm workspace like `motionsites`.
   - **Engine**: ray-marched scene pass, then a depth-of-field and bloom pass; adaptive resolution.
   - **Scenes**: one physical object per product. A scene is a distance function plus a camera track.
   - **Page renderer**: `renderFilm(spec)` returns semantic HTML from plain data, with no DOM needed, so
     Next, Laravel, Go and Python products can all use it.
   - **Six templates**, each a page composition:

| Template | Composition | Fits |
|---|---|---|
| `object` | One object, text beside it | tools with one clear idea |
| `journey` | A drawn line from station to station | learning, onboarding |
| `night` | The clock runs from evening to morning | services that work while you sleep |
| `subtitle` | Widescreen frame, dialogue as subtitles | voice and conversation |
| `archive` | Centred type inside an endless hall | search and knowledge |
| `machine` | Pinned steps that drive a mechanism | flows, forms, operations |

2. `/cinema` in the playground: a gallery, and every template as a full page in English, Persian, Arabic.
3. Product pages on nabuxai.com: the 15 catalogue products, each with its own scene and its own words.
   Prices, checkout, SEO data and FAQ keep their existing logic.

## Rules

- The page is complete without JavaScript or WebGL: text in normal flow over a still poster.
- Reduced motion: no drift, no intro, the camera cuts to the frame that belongs to the text.
- Scrolling is native. Nothing hijacks the wheel.
- Keys belong to sections, not to scroll percentages, so adding a section never breaks the camera.
- Persian and Arabic are never split into letters; the composition mirrors in LTR.
- Every claim on a product page comes from that product's existing published copy.

## Approaches considered

- **three.js scenes**: familiar, but 150 KB+ and needs modelled assets for every product.
- **Pre-rendered video scrubbed by scroll**: best picture, but heavy per language and size, and it stutters on phones.
- **Ray-marched distance functions (chosen)**: about 2 KB per scene, no assets, and it is the approved look.
  The cost is GPU time, so resolution adapts and rendering stops when the picture is still or covered.

## Not in scope

Product application screens; sites another session already owns (NabuGate, Zoey, udrive.om, evdeals.om,
digiwp.com, mrchatgpt.org/agentic); Biko and Buddi, which are not Hussein's products.
