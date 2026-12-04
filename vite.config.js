import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

// A multi-page site: every page is a folder with its own index.html (and an entry in src/pages/).
// To add a page, add its folder name here, create <name>/index.html and src/pages/<name>.jsx, and list it in
// `pages` in src/data.js.
const PAGES = ['research', 'publications', 'methods', 'cv']
const at = (path) => fileURLToPath(new URL(path, import.meta.url))

// Day or night, chosen before the page is painted so it never flashes the wrong colours: the visitor's last
// choice, else their system setting. Added to the <head> of every page. (src/theme.js does the switching.)
const THEME_BOOT = `(function(){var d=document.documentElement,t;try{t=localStorage.getItem('theme')}catch(e){}
if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';d.dataset.theme=t;
var m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='dark'?'#0c161d':'#fcfbf8'})()`
const themeBoot = {
  name: 'theme-boot',
  transformIndexHtml: () => [{ tag: 'script', children: THEME_BOOT, injectTo: 'head' }],
}

// base './' lets the built site work from any folder or sub-path (Netlify, GitHub Pages, etc.)
export default defineConfig({
  plugins: [react(), themeBoot],
  base: './',
  build: {
    rollupOptions: {
      input: { home: at('./index.html'), ...Object.fromEntries(PAGES.map((p) => [p, at(`./${p}/index.html`)])) },
    },
  },
})
