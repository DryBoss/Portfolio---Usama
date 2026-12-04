// Which page this is (set as data-page on <html> in each page's index.html), and how to reach the others.
// Links are relative, so the built site works from any folder or sub-path it is served from.

export const page = document.documentElement.dataset.page || 'home'

// home is the site's root folder; every other page is one folder down (research/, cv/…)
const ROOT = page === 'home' ? './' : '../'

// a file in public/, e.g. asset('figures/jest-mesh.jpg')
export const asset = (path) => ROOT + path

// a link to a page, optionally to an element on it: href('publications', 'p-jest-2026').
// On the same page it is just the #fragment, so the page does not reload.
export function href(id, hash = '') {
  const frag = hash ? `#${hash}` : ''
  if (id === page) return frag || './'
  return (id === 'home' ? ROOT : `${ROOT}${id}/`) + frag
}
