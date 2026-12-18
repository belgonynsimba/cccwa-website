import { pages } from '../data/site.js'

export const pageHref = (key, query) => pages[key].file + (query ? `?${new URLSearchParams(query)}` : '')
