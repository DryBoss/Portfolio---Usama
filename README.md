# Usama Ibn Aziz · CFD and heat transfer portfolio (Vite + React)

The site reads like a paper: a title page, an abstract, numbered sections, numbered equations and a
reference list. Its figures are real physics computed in the browser:

- **Fig. 1 (the landing section):** the letters of the name are a heat source. Natural convection carries
  the heat up, shown as fading threads of tracer "smoke". The cursor stirs the fluid; a click adds heat.
- **Fig. 2:** a cavity with a hot corrugated floor and a cold lid. A switch turns on a horizontal magnetic
  field, and the Lorentz force damps the flow.
- **Fig. 3:** particles carried through a porous filter by a Darcy flow; some stick to the grains.
- **Fig. 4:** a schematic (not data) of the heat transfer versus pressure loss trade-off.

With "reduce motion" or data saver on, each figure is computed ahead and shown as a still frame.

## Run it
```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # try the production build locally
```

## Edit it
- **All text** (hero, abstract, section titles, research themes, figure captions, papers, timeline, links, email;
  empty links are hidden): `src/data.js`. In titles, `*word*` is set in italics.
- **Look and layout**: `src/styles.css` (colours and fonts are at the top)
- **Sections**: `src/components/`; the figures are in `src/components/figures/`
- **The physics**: `src/sim/convection.js` (buoyancy-driven flow with a magnetic field, used by Figs. 1 and 2),
  `src/sim/porous.js` (Darcy flow and particle capture, Fig. 3), `src/sim/threads.js` (the tracer threads),
  `src/sim/palette.js` (colour maps). The hero's settings (Rayleigh number, heat loss, thread length) are at
  the top of `src/hooks/useHeroSim.js`.

## Deploy
Upload the `dist/` folder to Netlify, GitHub Pages or any static host (`base` is `./`, so it works from any path).

The previous version of the site is kept in `backup-2026-12-04/` (not part of the build; delete it when you no longer need it).
