# HELIOS — A Study of Light

**Live:** https://helios.risesitelab.com
**Studio:** [GrowthSite Lab](https://risesitelab.com)
**Contact:** sergiu.manole2@gmail.com

A creative-exploration homepage. Light treated not as a medium but as a subject. Five phenomena observed from a north-facing room — refraction, dispersion, iridescence, penumbra, eclipse — laid out as a printed monograph.

---

## Creative direction

The dominant aesthetic of award-target homepages today is dark — black or deep navy backgrounds, neon or iridescent accents, cinematic vignette. **HELIOS goes the other way.** Bright ivory page, deep sepia ink, a single glass prism slowly turning at the centre of the room. Where most work in this category leans on what light *does to a dark room*, this entry asks what light *is*, in a room where it's already arrived.

Editorial monograph structure (manifesto · five phenomena · featured plate · atelier · colophon) honours the brief's "polished, intentional, modern, clean" criteria — but the palette inversion is the wager: in a thumbnail grid of dark concept entries, the ivory page is unmissable.

The hero is a triangular glass prism rendered in real-time R3F with `meshPhysicalMaterial` (transmission 0.95, ior 1.52, dispersion 1.5, attenuation toward warm cream). A single white incident beam enters from the upper left; six emissive coloured beams — red, amber, yellow, jade, azure, violet — fan out from the lower right. Dust particles drift through the spectrum, catching pigment.

This homepage is the third panel of a triptych:

- **ÆTHER** — warm refractive crystal · https://aether.risesitelab.com
- **NOCTURNE** — cool iridescent torus knot · https://nocturne.risesitelab.com
- **HELIOS** — high-key prism + spectrum · this site

---

## Stack

- Vite 5 + React 18 + TypeScript strict
- Tailwind CSS v4 (`@theme` CSS-first configuration)
- Three.js r169 + @react-three/fiber 8 + Drei 9
- Framer Motion 11 + GSAP 3 (ScrollTrigger pinned reel)
- Lenis 1.1 — smooth scroll
- Zero CMS, zero CDN images, fully static

## Run

```bash
npm install --legacy-peer-deps
npm run dev          # localhost:5173
npm run build        # → dist/
```

---

## Sections

| §  | Section          | Mechanic                                                           |
|----|------------------|--------------------------------------------------------------------|
| —  | Hero             | R3F prism + spectrum fan + word-mark with prismatic gradient        |
| 01 | Manifesto        | Word-stagger reveal · giant L drop-cap · asymmetric editorial grid  |
| 02 | Phenomena        | GSAP-pinned horizontal scroll · 5 plates · per-plate hue tinting    |
| 03 | Featured plate   | Framer parallax pin · giant `02` numeral · drop-cap long-form       |
| 04 | Atelier          | **Inverted torch reveal** — cursor casts shadow exposing dark velvet |
| 05 | Colophon         | Click-to-copy contact · prismatic divider · mono footer             |

The "shadow reveal" is the new mechanic versus ÆTHER/NOCTURNE: the page is bright, so a CSS radial-mask cuts a circle of the ivory plate to expose a dark sepia-velvet panel beneath — the inverse of the dark-page torch reveal that's becoming a category staple.

---

## Typography

- **Cormorant Garamond** — display (italic for emphasis, regular for headings)
- **Inter 300/400/500** — body
- **JetBrains Mono** — captions, plate numbers, metadata

---

## Notes

- No HDR Environment, no Bloom postprocessing — five-light setup is enough variation for the prism's transmission material to read on a bright page; bloom on a high-key bg muddies the image. Bundle saved ~70KB.
- `@react-three/postprocessing` is left in `three-vendor` chunk in `vite.config.ts` even though Bloom is unused; tree-shaking handles the rest.
- The `dispersion` PBR property uses `KHR_materials_dispersion` (Three.js r163+).
