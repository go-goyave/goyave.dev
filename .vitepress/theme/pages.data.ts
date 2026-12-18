import { createContentLoader } from 'vitepress'

// URLs of every page of the site (e.g. `/basics/routing.html`), read at build time.
// Used to know whether a page of an old version also exists in the latest version.
export default createContentLoader('**/*.md', {
  transform: (pages) => pages.map((page) => page.url),
})

export declare const data: string[]