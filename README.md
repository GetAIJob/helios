# HELIOS — A Study of Light

**Live:** https://helios.risesitelab.com
**Studio:** [GrowthSite](https://risesitelab.com/)
**Contact:** https://risesitelab.com/#contact

A high-key editorial homepage concept. Light treated not as a medium but as a subject: five phenomena
(refraction, dispersion, iridescence, penumbra, eclipse) laid out as a printed monograph on ivory paper,
with a real-time glass prism in the hero.

## Stack

- Vite 5 + React 18 + TypeScript strict, pre-rendered to static HTML at build time
- Tailwind CSS v4 (`@theme` tokens)
- three.js r169 + @react-three/fiber 8, with a custom paper-grain fragment shader
- GSAP 3 ScrollTrigger (pinned plate sequence) and Lenis smooth scroll, both loaded after first paint
- Self-hosted Cormorant Garamond and JetBrains Mono

## Run

```bash
npm install
npm run dev     # localhost:5173
npm run build   # typecheck, client + SSR build, prerender, content and palette gates → dist/
```

## Behaviour

- Below 1024 px and under reduced motion the five plates stack vertically; on wider screens they form a pinned horizontal sequence.
- Under `prefers-reduced-motion` the canvas renders one still frame and its loop stops.
- The canvas loop also pauses when the hero is off-screen or the tab is hidden.
- All copy is in the static HTML and visible without JavaScript.
