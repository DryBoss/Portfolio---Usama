# Usama Ibn Aziz · CFD and heat transfer portfolio (Vite + React)

The site reads like a paper: a title page, an abstract, numbered sections, numbered equations and a
reference list. Its figures are real physics computed in the browser:

- **Fig. 1 (the home page's title):** the letters of the name are a heat source. Natural convection carries
  the heat up, shown as fading threads of tracer "smoke". The cursor stirs the fluid; a click adds heat.
- **Fig. 2:** a cavity with a hot corrugated floor and a cold lid. A switch turns on a horizontal magnetic
  field, and the Lorentz force damps the flow.
- **Fig. 3:** particles carried through a porous filter by a Darcy flow; some stick to the grains.
- **Fig. 4:** a schematic (not data) of the heat transfer versus pressure loss trade-off.

With "reduce motion" or data saver on, each figure is computed ahead and shown as a still frame.

**Day and night.** The sun/moon button in the menu bar switches between day (paper and ink) and night (a dark
page where the heat glows like embers). Until a visitor presses it, the site follows their system setting, and
it remembers their choice. Switching never restarts a simulation: the figures change colour mid-flow. The night
colours are the `[data-theme=dark]` block at the top of `src/styles.css`, and the figures' own colours are in
`src/sim/palette.js` (keep the two in step). The switching itself is `src/theme.js`, and a small script that
`vite.config.js` adds to every page sets the mode before the first paint, so a page never flashes white at night.

## Run it
```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # try the production build locally
```

## The pages
It is a multi-page site: each page is a real HTML page with its own address and title.

| Page | Address | What is on it |
|---|---|---|
| Home | `/` | Fig. 1 (the heated name), the abstract, and the contents: a list of the other pages |
| §1 Research | `/research/` | Three themes with key results and Figs. 2–4 |
| §2 Publications | `/publications/` | Five published papers (each opens to its methods, results and figures), three talks, then §2.1 the work under review and in progress |
| §3 Methods | `/methods/` | Equations, nomenclature, Table 1 (grid independence and validation) |
| §4 CV | `/cv/` | Positions with supervisors, honours, memberships, service, §4.1 skills, the CV download |

Every page ends with the contact section (the menu's Contact link jumps to it), and every page but Home with
links to the previous and next page.

## Where the content came from
Usama's Google Site, exported to `data/usama-ibn-aziz-site-export/` (December 2026), the CV embedded on it,
the first pages of the published papers, and his LinkedIn profile. The paper figures in `public/figures/` and
the CV in `public/Usama-Ibn-Aziz-CV.pdf` are copies from that export.

## Edit it
- **All text** (hero, abstract, section titles, research themes, figure captions, papers, talks, work in
  progress, timeline, honours, links, email, phone; empty links are hidden): `src/data.js`. In any text,
  `*word*` is set in italics, and Unicode sub/superscripts (Fe₃O₄, 10⁵) are typeset as real sub/superscripts.
- **A paper's figures**: put the image in `public/figures/` and add `{ src, w, h, cap }` to the paper's `figures`
  in `src/data.js` (w and h are the image's pixel size). A paper's `grid` and `validation` fill Table 1.
- **His photo**: save it in `public/` (e.g. `public/usama.jpg`: head and shoulders, portrait shape, at least
  600 px wide) and set `portrait.src` in `src/data.js` to its name. It appears beside the abstract on the home
  page; hovering or tapping shows it in false colour, like a thermal camera (`thermal: false` turns that off).
  While `src` is empty, no photo is shown.
- **The CV**: replace `public/Usama-Ibn-Aziz-CV.pdf` (keep the name, or change `cv` in `src/data.js`).
- **Look and layout**: `src/styles.css` (colours and fonts are at the top)
- **Which sections a page shows**: `src/pages/<page>.jsx`. Its title and description for search engines and link
  previews: `<page>/index.html` (the home page's is `index.html`).
- **Add a page**: create `<name>/index.html` (copy `cv/index.html` and change `data-page`, the title, the
  description and the script), create `src/pages/<name>.jsx`, add the name to `PAGES` in `vite.config.js`, and add
  it to `pages` at the end of `src/data.js` (that puts it in the menu, the contents and the previous/next links).
- **Sections**: `src/components/`; the figures are in `src/components/figures/`. Links between pages are made
  with `href()` from `src/site.js`, which keeps them relative.
- **The physics**: `src/sim/convection.js` (buoyancy-driven flow with a magnetic field, used by Figs. 1 and 2),
  `src/sim/porous.js` (Darcy flow and particle capture, Fig. 3), `src/sim/threads.js` (the tracer threads),
  `src/sim/palette.js` (colour maps). The hero's settings (Rayleigh number, heat loss, thread length) are at
  the top of `src/hooks/useHeroSim.js`.

## Deploy
Upload the `dist/` folder to Netlify, GitHub Pages or any static host (`base` is `./`, so it works from any path).
No redirect rules are needed: each page is its own `index.html` in its own folder.

The previous version of the site is kept in `backup-2026-12-04/` (not part of the build; delete it when you no longer need it).
