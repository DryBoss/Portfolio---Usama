# Usama Ibn Aziz · CFD and heat transfer portfolio (Vite + React)

## Run it
```bash
npm install
npm run dev        # development server
npm run build      # production build in dist/
npm run preview    # try the production build locally
```

## Edit it
- **Content** (papers, research cards, timeline, links, email; empty links are hidden): `src/data.js`
- **Look and layout**: `src/styles.css`
- **Hero text**: `hero` in `src/data.js`
- **Hero background**: a quiet live simulation of heat convection above a warm wavy floor. Solver: `src/sim/convection.js`; drawing and cursor: `src/hooks/useConvection.js`; colours: `src/sim/palette.js`
- **Sections**: `src/components/`

## Deploy
Upload the `dist/` folder to Netlify, GitHub Pages or any static host (`base` is `./`, so it works from any path).
